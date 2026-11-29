import { readFileSync } from "node:fs";

import type { Command } from "commander";

import { fail } from "./output.js";

export interface RequestSchema {
  toJSONSchema(params: { io: "input"; unrepresentable: "any" }): unknown;
  safeParse(value: unknown): { error?: { issues: readonly { path: readonly PropertyKey[] }[] } | undefined };
}

export interface PayloadOptions { file?: string; set?: string[] }

const collect = (value: string, previous: string[] = []): string[] => [...previous, value];

export function withPayloadOptions(command: Command): Command {
  return command
    .option("--file <path>", "the request as a JSON file, as clipwright template <command> prints it; - reads it from stdin")
    .option("--set <field=value>", "set one field over --file: a.b=text is a string, a.b:=<json> is JSON (a number, true, a list); " +
      "a number segment is a list index; repeat it for more fields", collect);
}

const FORBIDDEN_SEGMENTS = new Set(["__proto__", "constructor", "prototype"]);
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function readJson(path: string): unknown {
  let text: string;
  try {
    text = readFileSync(path === "-" ? 0 : path, "utf8");
  } catch (error) {
    fail({ code: "file_unreadable", message: `${path} cannot be read: ${error instanceof Error ? error.message : String(error)}. Nothing was sent.`,
      fix: ["Pass --file a readable JSON file, or - to read the request from stdin."] });
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    fail({ code: "file_unreadable", message: `${path} is not JSON. Nothing was sent.`,
      fix: ["Fix the JSON in the file; clipwright template <command> prints a request to start from."] });
  }
}

export function parseSet(raw: string): { path: (string | number)[]; value: unknown } {
  const at = raw.indexOf("=");
  const json = at > 0 && raw[at - 1] === ":";
  const key = at < 0 ? "" : raw.slice(0, json ? at - 1 : at);
  const usage = { code: "invalid_value", fix: ["Write --set field=text for a string or --set field:=<json> for any other value, e.g. --set duration_s:=5."] };
  if (key === "" || key.split(".").some((segment) => segment === "")) {
    fail({ ...usage, message: `--set expects field=value, got ${JSON.stringify(raw)}` });
  }
  const segments = key.split(".");
  const forbidden = segments.find((segment) => FORBIDDEN_SEGMENTS.has(segment));
  if (forbidden !== undefined) fail({ ...usage, message: `--set cannot name the field ${forbidden}` });
  const text = raw.slice(at + 1);
  let value: unknown = text;
  if (json) {
    try {
      value = JSON.parse(text) as unknown;
    } catch {
      fail({ ...usage, message: `--set ${key}:= expects JSON after :=, got ${JSON.stringify(text)}` });
    }
  }
  return { path: segments.map((segment) => (/^(0|[1-9]\d*)$/.test(segment) ? Number(segment) : segment)), value };
}

function setAt(target: Record<string, unknown> | unknown[], path: (string | number)[], value: unknown, shown: string): void {
  let node: Record<string, unknown> | unknown[] = target;
  for (const [index, segment] of path.entries()) {
    const last = index === path.length - 1;
    if (typeof segment === "number" && !Array.isArray(node)) {
      fail({ code: "invalid_value", message: `--set ${shown}: ${path.slice(0, index).join(".") || "the request"} is not a list`,
        fix: ["Use a number segment only inside a list."] });
    }
    const container = node as Record<string | number, unknown>;
    if (last) {
      container[segment] = value;
      return;
    }
    const nextIsIndex = typeof path[index + 1] === "number";
    const existing = container[segment];
    if (existing === undefined) {
      container[segment] = nextIsIndex ? [] : {};
    } else if (!(Array.isArray(existing) || isRecord(existing))) {
      fail({ code: "invalid_value", message: `--set ${shown}: ${path.slice(0, index + 1).join(".")} already holds a value that is not an object`,
        fix: ["Set the field itself, or remove it from --file first."] });
    }
    node = container[segment] as Record<string, unknown> | unknown[];
  }
}

export function buildPayload(opts: PayloadOptions): Record<string, unknown> {
  const loaded = opts.file === undefined ? {} : readJson(opts.file);
  if (!isRecord(loaded)) {
    fail({ code: "file_unreadable", message: `${opts.file ?? "--file"} must hold a JSON object. Nothing was sent.`,
      fix: ["Put the request in a JSON object; clipwright template <command> prints one."] });
  }
  for (const raw of opts.set ?? []) {
    const { path, value } = parseSet(raw);
    setAt(loaded, path, value, raw);
  }
  return loaded;
}

type Json = Record<string, unknown>;

function starter(schema: Json): unknown {
  if ("const" in schema) return schema.const;
  if ("default" in schema) return schema.default;
  if (Array.isArray(schema.enum) && schema.enum.length > 0) return schema.enum[0];
  const branches = (schema.anyOf ?? schema.oneOf ?? schema.allOf) as Json[] | undefined;
  if (Array.isArray(branches)) return starter(branches.find((branch) => branch.type !== "null") ?? branches[0]!);
  switch (schema.type) {
    case "object": return objectStarter(schema);
    case "array": return [];
    case "string": return "";
    case "number": case "integer": return typeof schema.minimum === "number" ? schema.minimum : 0;
    case "boolean": return false;
    default: return null;
  }
}

function objectStarter(schema: Json): Json {
  const properties = (schema.properties ?? {}) as Record<string, Json>;
  const required = Array.isArray(schema.required) ? schema.required as string[] : [];
  return Object.fromEntries(required.filter((key) => key in properties).map((key) => [key, starter(properties[key]!)]));
}

export function templateOf(command: string, schema: RequestSchema, example: Json = {}): Json {
  const json = schema.toJSONSchema({ io: "input", unrepresentable: "any" }) as Json;
  const payload = { ...objectStarter(json), ...example };
  const fill = schema.safeParse(payload).error?.issues.map((issue) => issue.path.map(String).join(".") || "(request)") ?? [];
  return { command, schema: json, payload, fill: [...new Set(fill)] };
}
