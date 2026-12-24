import { Client } from "@modelcontextprotocol/client";
import { CLIENT_CAPABILITIES_META_KEY, CLIENT_INFO_META_KEY, createMcpHandler, InMemoryTransport, isLegacyRequest, JSONRPC_VERSION, PROTOCOL_VERSION_META_KEY,
  ProtocolErrorCode, type Tool, WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/server";
import { ClipwrightClient } from "@clipwright/sdk";

import { createServer, type CreateServerOptions } from "./server.js";

import { knownPrices, offeredBy } from "./offer.js";

export { BASE_PRICES, knownPrices, offeredBy } from "./offer.js";
export { invalidArgumentsReport } from "./invalid-arguments.js";
export { CARD_MIME, CARD_TOLD, cardHtml, declaresUi } from "./card.js";
export { CHATGPT_SURFACE_TOOLS, type KeptToolCall, type Surface, type SurfaceAnswer, type SurfaceExtension } from "./surface.js";
export type { McpServer } from "@modelcontextprotocol/server";
export type { SkillCatalog } from "@modelcontextprotocol/server/ext/skills";
export { loadSkills } from "@modelcontextprotocol/server/ext/skills/node";
export { formatGetRun, withFailureReport } from "./format.js";

export const HOSTED_FULL_LIST_OPTIONS = { fileAccess: "refuse", ownAgent: true, adGuide: true, facelessDiy: true } as const satisfies CreateServerOptions;
export const STDIO_FULL_LIST_OPTIONS = { ...HOSTED_FULL_LIST_OPTIONS, fileAccess: "local" } as const satisfies CreateServerOptions;

export async function listTools(options: CreateServerOptions): Promise<Tool[]> {
  const sdk = new ClipwrightClient({ apiKey: "cw_unused", baseUrl: "http://unused.invalid", clientId: "tool-list" });
  const server = createServer(sdk, options);
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  const client = new Client({ name: "clipwright-tool-list", version: "0.0.0" });
  await Promise.all([server.connect(serverSide), client.connect(clientSide)]);
  try {
    return (await client.listTools()).tools;
  } finally {
    await client.close();
    await server.close();
  }
}

export async function catalogTools(priceList: { readonly prices: readonly unknown[] }): Promise<Tool[]> {
  const prices = knownPrices(priceList);
  if (prices === undefined) throw new Error("the price list leaves a base tool unpriced");
  const offered = offeredBy(prices);
  const modes = Object.entries(HOSTED_FULL_LIST_OPTIONS).flatMap(([mode, on]) => (on === true ? [mode as keyof typeof offered] : []));
  const closed = modes.filter(mode => !offered[mode]);
  if (closed.length > 0) throw new Error(`the price list does not sell ${closed.join(", ")}: the catalogs would list tools no account can use`);
  return listTools({ ...STDIO_FULL_LIST_OPTIONS, prices });
}

export async function handleRemoteRequest(client: ClipwrightClient, request: Request, parsedBody?: unknown,
  offered: Omit<CreateServerOptions, "fileAccess"> = {}): Promise<Response> {
  const server = createServer(client, { fileAccess: "refuse", ...offered });
  const transport = new WebStandardStreamableHTTPServerTransport({ enableJsonResponse: true });
  await server.connect(transport);
  try {
    return await transport.handleRequest(request, parsedBody === undefined ? {} : { parsedBody });
  } finally {
    await server.close();
  }
}

export const MODERN_CLIENT_NAME = /^[a-z0-9][a-z0-9.-]{0,39}$/;

const MODERN_REVISION = "2026-07-28";

export interface ModernRequest { client: string | undefined; protocolVersion: string; served: boolean }

export async function modernRequestOf(request: Request, parsedBody: unknown): Promise<ModernRequest | undefined> {
  const message = parsedBody as { method?: unknown; params?: { _meta?: Record<string, unknown> } } | null | undefined;
  if (request.method !== "POST" || typeof message?.method !== "string" || Array.isArray(parsedBody)) return undefined;
  if (await isLegacyRequest(request, parsedBody)) return undefined;
  const meta = message.params?._meta;
  const info = meta?.[CLIENT_INFO_META_KEY] as { name?: unknown } | undefined;
  const inBody = meta?.[PROTOCOL_VERSION_META_KEY], header = request.headers.get("mcp-protocol-version");
  const claimed = inBody ?? header;
  const agreed = inBody === undefined || header === null || inBody === header;
  return { client: typeof info?.name === "string" ? info.name : undefined, protocolVersion: typeof claimed === "string" ? claimed : "unknown",
    served: message.method !== "initialize" && claimed === MODERN_REVISION && agreed };
}

export type Completed = "version-header" | "method-header" | "name-header" | "meta-version" | "capabilities";
const NAME_SOURCE: ReadonlyMap<string, string> = new Map([["tools/call", "name"], ["prompts/get", "name"], ["resources/read", "uri"],
  ["tasks/get", "taskId"], ["tasks/update", "taskId"], ["tasks/cancel", "taskId"]]);
const HEADER_SAFE = /^[\x21-\x7e](?:[\x20-\x7e]*[\x21-\x7e])?$/;
export const nameHeader = (name: string): string =>
  HEADER_SAFE.test(name) && !(name.startsWith("=?base64?") && name.endsWith("?=")) ? name : `=?base64?${Buffer.from(name, "utf8").toString("base64")}?=`;
const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

export function completeModernRequest(sent: Headers, body: unknown): { headers: Headers; body: unknown; completed: Completed[] } {
  const headers = new Headers(sent), completed: Completed[] = [];
  const message = body as { id?: unknown; method: string; params?: unknown };
  if (message.id === undefined) return { headers, body, completed };
  const fill = (what: Completed, header: string, value: string | undefined): void => {
    if (value === undefined || headers.has(header)) return;
    headers.set(header, value);
    completed.push(what);
  };
  const params = message.params === undefined ? {} : message.params;
  const source = NAME_SOURCE.get(message.method), name = source === undefined || !isObject(params) ? undefined : params[source];
  fill("version-header", "mcp-protocol-version", MODERN_REVISION);
  fill("method-header", "mcp-method", HEADER_SAFE.test(message.method) ? message.method : undefined);
  fill("name-header", "mcp-name", typeof name === "string" ? nameHeader(name) : undefined);
  if (!isObject(params) || (params._meta !== undefined && !isObject(params._meta))) return { headers, body, completed };
  const meta = { ...params._meta };
  if (meta[PROTOCOL_VERSION_META_KEY] === undefined) {
    meta[PROTOCOL_VERSION_META_KEY] = MODERN_REVISION;
    completed.push("meta-version");
  }
  if (meta[CLIENT_CAPABILITIES_META_KEY] === undefined) {
    meta[CLIENT_CAPABILITIES_META_KEY] = {};
    completed.push("capabilities");
  }
  const info = meta[CLIENT_INFO_META_KEY];
  if (!isObject(info) || typeof info.name !== "string" || typeof info.version !== "string") delete meta[CLIENT_INFO_META_KEY];
  return { headers, body: { ...message, params: { ...params, _meta: meta } }, completed };
}

export const LISTENS_PER_ACCOUNT = 4;
export const LISTEN_LIFETIME_MS = 10 * 60 * 1000;
const LISTEN_LIMIT = { code: ProtocolErrorCode.InternalError, message: "Subscription limit reached" } as const;

function heldFor(body: ReadableStream<Uint8Array>, lifetimeMs: number, release: () => void): ReadableStream<Uint8Array> {
  const reader = body.getReader();
  let ended = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const end = (): void => {
    if (ended) return;
    ended = true;
    clearTimeout(timer);
    release();
  };
  const settle = (controller: ReadableStreamDefaultController<Uint8Array>, error?: unknown): void => {
    end();
    try {
      if (error === undefined) controller.close();
      else controller.error(error);
    } catch {
    }
  };
  return new ReadableStream<Uint8Array>({
    start(controller) {
      timer = setTimeout(() => {
        settle(controller);
        void reader.cancel().catch(() => undefined);
      }, lifetimeMs);
      timer.unref?.();
      void (async () => {
        try {
          for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
            if (!ended) controller.enqueue(chunk.value);
          }
          settle(controller);
        } catch (error) {
          settle(controller, error);
        }
      })();
    },
    async cancel(reason) {
      end();
      await reader.cancel(reason);
    },
  });
}

export function createModernHandler(onerror: (error: Error) => void,
  limits: { listensPerAccount?: number; listenLifetimeMs?: number } = {}):
  (client: ClipwrightClient, request: Request, parsedBody: unknown, offered: Omit<CreateServerOptions, "fileAccess">, account: string) =>
    Promise<Response> {
  const perAccount = limits.listensPerAccount ?? LISTENS_PER_ACCOUNT;
  const lifetimeMs = limits.listenLifetimeMs ?? LISTEN_LIFETIME_MS;
  const listens = new Map<string, number>();
  const contexts = new WeakMap<Request, { client: ClipwrightClient; offered: Omit<CreateServerOptions, "fileAccess"> }>();
  const handler = createMcpHandler(({ requestInfo }) => {
    const context = requestInfo === undefined ? undefined : contexts.get(requestInfo);
    if (context === undefined) throw new Error("a 2026 MCP request reached the handler without its client");
    return createServer(context.client, { fileAccess: "refuse", ...context.offered });
  }, { legacy: "reject", responseMode: "json", onerror });
  return async (client, request, parsedBody, offered, account) => {
    contexts.set(request, { client, offered });
    const message = parsedBody as { id?: unknown; method?: unknown } | null | undefined;
    if (message?.method !== "subscriptions/listen") return await handler.fetch(request, { parsedBody });
    const open = listens.get(account) ?? 0;
    if (open >= perAccount) return Response.json({ jsonrpc: JSONRPC_VERSION, error: LISTEN_LIMIT, id: message.id ?? null });
    listens.set(account, open + 1);
    let released = false;
    const release = (): void => {
      if (released) return;
      released = true;
      const left = (listens.get(account) ?? 1) - 1;
      if (left > 0) listens.set(account, left);
      else listens.delete(account);
    };
    let response: Response;
    try {
      response = await handler.fetch(request, { parsedBody });
    } catch (error) {
      release();
      throw error;
    }
    if (response.body === null || !(response.headers.get("content-type") ?? "").includes("text/event-stream")) {
      release();
      return response;
    }
    return new Response(heldFor(response.body, lifetimeMs, release), { status: response.status, statusText: response.statusText, headers: response.headers });
  };
}
