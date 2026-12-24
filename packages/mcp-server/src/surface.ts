import { createAssetRequest, FILM_EDIT_MAX_CLIPS, filmEditInput } from "@clipwright/core";
import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

import { absentPattern, CHATGPT_AD_GUIDE, CHATGPT_CREATE_ASSET, CHATGPT_GET_FILM_RUN, CHATGPT_QUOTE_EDIT, CHATGPT_TAKE_FRAMES, tellAnswer,
  tellListedTool } from "./surface-texts.js";

export type Surface = "chatgpt";

export const CHATGPT_SURFACE_TOOLS: ReadonlySet<string> = new Set([
  "quote_ugc", "plan_reference_remake", "quote_workflow_plan", "quote_trends", "quote_analysis", "quote_image", "quote_actor", "quote_film_hero",
  "prepare_workflow_plan", "approve_workflow_plan", "get_workflow_plan", "get_workflow", "list_workflows",
  "get_run", "list_runs", "get_trend_search", "trend_niches", "get_reference_analysis", "get_account", "list_prices", "list_actors",
  "get_actor_defaults", "set_actor_defaults", "list_voices", "list_moves", "list_generation_models", "brand_kit", "extract_brand",
  "list_assets", "get_asset", "describe_tool", "send_feedback",
  "quote_video", "quote_edit", "get_ad_guide", "take_frames", "get_film_run", "create_asset",
]);

export const CHATGPT_OFF_TOOLS: ReadonlySet<string> = new Set([
  "make_ugc", "run_workflow_plan", "analyze_reference", "find_trends", "generate_image", "create_actor", "make_film_hero", "make_faceless",
  "generate_video", "upscale", "revise_run", "create_candidate", "analyze_creator", "make_voice", "render_film", "render_cut", "render_edit",
  "check_take", "preview_cut", "preview_stills", "quote_faceless", "quote_upscale", "quote_revision", "quote_candidate",
  "quote_creator_profile", "quote_cut", "quote_cut_preview", "quote_render", "quote_stills", "quote_take_check", "quote_voice",
  "create_ad", "get_ad", "update_ad", "create_cut", "get_cut", "update_cut", "check_cut", "create_film_draft", "get_film_draft",
  "list_film_drafts", "delete_film_draft", "put_film_files", "check_film", "get_film_guide", "get_film_kit", "list_template_sounds",
  "get_creator_profile", "get_run_shots", "upload_image", "create_upload", "get_upload", "update_asset",
  "delete_actor", "delete_asset", "delete_creator_profile", "delete_run_media", "delete_upload",
]);

const SURFACE_TOOLS: Readonly<Record<Surface, ReadonlySet<string>>> = { chatgpt: CHATGPT_SURFACE_TOOLS };
const OFF_TOOLS: Readonly<Record<Surface, ReadonlySet<string>>> = { chatgpt: CHATGPT_OFF_TOOLS };

const { voice: _voice, ad_id: _ad, max_credits: _ceiling, clips: editClips, ...editFields } = filmEditInput.shape;
const { slot: _slot, ...editClip } = editClips.element.shape;

const SURFACE_OMITS: Readonly<Record<Surface, Readonly<Record<string, readonly string[]>>>> = { chatgpt: { quote_video: ["voice_run_id"] } };

const SURFACE_INPUTS: Readonly<Record<Surface, Readonly<Record<string, { paramsSchema?: z.ZodType; description: string }>>>> = { chatgpt: {
  quote_edit: { description: CHATGPT_QUOTE_EDIT, paramsSchema: z.strictObject({
    clips: z.array(z.strictObject(editClip)).min(1).max(FILM_EDIT_MAX_CLIPS).describe(editClips.description!), ...editFields }) },
  get_film_run: { description: CHATGPT_GET_FILM_RUN },
  take_frames: { description: CHATGPT_TAKE_FRAMES },
  create_asset: { description: CHATGPT_CREATE_ASSET, paramsSchema: z.strictObject({
    source: z.strictObject({ url: z.string().url().startsWith("https://").max(2048)
      .describe("The picture's own https link: a PNG or JPEG file, not the page it is on.") }),
    role: createAssetRequest.shape.role, name: createAssetRequest.shape.name,
    rights_confirmed: z.literal(true).describe("true, only after the person says they may use the picture and anyone in it.") }) },
  get_ad_guide: { description: CHATGPT_AD_GUIDE, paramsSchema: z.strictObject({ section: z.enum(["ad_scenes"]).optional()
    .describe("ad_scenes: the clip as a skit, a street interview or a podcast clip. Without it, the method of the ad.") }) },
} };

interface RegisteredInput {
  shape?: Record<string, unknown>;
  omit?: (keys: Record<string, true>) => unknown;
  "~standard"?: { validate: (value: unknown) => unknown };
}
type Handler = (args: unknown, ctx: unknown) => Promise<SurfaceAnswer>;
interface Registered {
  inputSchema?: RegisteredInput;
  handler: Handler;
  _meta?: Record<string, unknown>;
  remove: () => void;
  update: (updates: { paramsSchema?: unknown; description?: string; callback?: Handler; _meta?: Record<string, unknown> }) => void;
}

export interface SurfaceAnswer { content: unknown[]; structuredContent?: Record<string, unknown>; isError?: boolean; [key: string]: unknown }
export type KeptToolCall = (tool: string, args: unknown, ctx: unknown) => Promise<{ args: Record<string, unknown>; answer: SurfaceAnswer }>;
export interface SurfaceExtension {
  register: (server: McpServer, call: KeptToolCall) => void;
  answers?: Readonly<Record<string, (args: Record<string, unknown>, answer: SurfaceAnswer) => Promise<SurfaceAnswer>>>;
  meta?: Readonly<Record<string, Record<string, unknown>>>;
}

const registeredTools = (server: McpServer): Record<string, Registered> => {
  const registered = (server as unknown as { _registeredTools?: Record<string, Registered> })._registeredTools;
  if (registered === undefined) throw new Error("the MCP SDK no longer keeps its registered tools where a surface can drop them");
  return registered;
};

const leftOff = new WeakMap<McpServer, { names: ReadonlySet<string>; pattern: RegExp | undefined }>();
const told = (server: McpServer, handler: Handler): Handler => async (args, ctx) => {
  const off = leftOff.get(server);
  return off === undefined ? await handler(args, ctx) : tellAnswer(await handler(args, ctx), off.pattern, off.names);
};

export function extendSurface(server: McpServer, extension: SurfaceExtension): void {
  const registered = registeredTools(server);
  const originals = new Map(Object.entries(registered).map(([name, tool]) => [name, tool]));
  const handlers = new Map(Object.entries(registered).map(([name, tool]) => [name, tool.handler]));
  for (const [name, rewrite] of Object.entries(extension.answers ?? {})) {
    const tool = registered[name], handler = handlers.get(name);
    if (tool === undefined || handler === undefined) continue;
    tool.update({ callback: async (args, ctx) => await rewrite(args as Record<string, unknown>, await handler(args, ctx)) });
  }
  for (const [name, meta] of Object.entries(extension.meta ?? {})) {
    const tool = registered[name];
    if (tool !== undefined) tool.update({ _meta: { ...tool._meta, ...meta } });
  }
  const call: KeptToolCall = async (name, args, ctx) => {
    const tool = originals.get(name), handler = handlers.get(name);
    if (tool === undefined || handler === undefined) throw new Error(`the surface keeps no ${name}`);
    const checked = await tool.inputSchema?.["~standard"]?.validate(args) as { value?: unknown; issues?: { message: string }[] } | undefined;
    if (checked?.issues !== undefined) throw new Error(checked.issues.map((issue) => issue.message).join("; "));
    const value = (checked === undefined ? args : checked.value) as Record<string, unknown>;
    return { args: value, answer: await handler(value, ctx) };
  };
  extension.register(server, call);
  for (const [name, tool] of Object.entries(registeredTools(server))) {
    if (!originals.has(name)) tool.update({ callback: told(server, tool.handler) });
  }
}

type ListHandler = (request: unknown, extra: unknown) => Promise<{ tools: { name: string; description?: string; inputSchema?: unknown }[] }>;
export function tellSurfaceList(server: McpServer): void {
  const handlers = (server.server as unknown as { _requestHandlers?: Map<string, ListHandler> })._requestHandlers;
  const list = handlers?.get("tools/list");
  if (handlers === undefined || list === undefined) throw new Error("the MCP SDK no longer keeps a tools/list handler to wrap");
  handlers.set("tools/list", async (request, extra) => {
    const answer = await list(request, extra);
    const pattern = leftOff.get(server)?.pattern;
    return { ...answer, tools: answer.tools.map((tool) => tellListedTool(tool, pattern)) };
  });
}

export function keepSurfaceTools(server: McpServer, surface: Surface): void {
  const registered = registeredTools(server);
  const kept = SURFACE_TOOLS[surface];
  const names = new Set([...OFF_TOOLS[surface], ...Object.keys(registered).filter((name) => !kept.has(name))]);
  leftOff.set(server, { names, pattern: absentPattern(names) });
  for (const [name, tool] of Object.entries(registered)) {
    if (!kept.has(name)) {
      tool.remove();
      continue;
    }
    const shape = tool.inputSchema?.shape;
    const omitted = ["max_credits", ...SURFACE_OMITS[surface][name] ?? []].filter((field) => shape !== undefined && field in shape);
    if (omitted.length > 0) {
      if (tool.inputSchema?.omit === undefined) throw new Error(`${name} takes ${omitted.join(", ")} in a schema the surface cannot narrow`);
      tool.update({ paramsSchema: tool.inputSchema.omit(Object.fromEntries(omitted.map((field) => [field, true as const]))) });
    }
    if (Object.hasOwn(SURFACE_INPUTS[surface], name)) tool.update(SURFACE_INPUTS[surface][name]!);
    tool.update({ callback: told(server, tool.handler) });
  }
}
