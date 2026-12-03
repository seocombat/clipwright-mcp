import type { CommanderError } from "commander";
import { PUBLIC_APP_BASE_URL, rateLimitedError } from "@clipwright/core";
import { ClipwrightApiError, ClipwrightResponseError } from "@clipwright/sdk";

import { formatApiError, formatSchemaError } from "./format.js";

export type OutputMode = "json" | "text";

export function outputMode(): OutputMode {
  const forced = process.env.CLIPWRIGHT_OUTPUT?.trim().toLowerCase();
  if (forced === "json" || forced === "text") return forced;
  return process.stdout.isTTY === true && process.stderr.isTTY === true ? "text" : "json";
}

export type FailureNext =
  | { command: string; body: Record<string, unknown>; add: string[] }
  | { method: string; path: string; body: Record<string, unknown>; add: string[] };

export interface CliFailure {
  code: string;
  message: string;
  retryable: boolean;
  fix: string[];
  resume?: string;
  choices?: { flag: string; values: string[] };
  http_status?: number;
  retry_after_seconds?: number;
  next_action?: string;
  next?: FailureNext;
  issues?: unknown[];
  warnings?: string[];
  details?: Record<string, unknown>;
  run?: unknown;
}

export const shellWord = (word: string): string =>
  (/^[\w@%+=:,./-]+$/.test(word) || /^<[\w .-]+>$/.test(word) ? word : `'${word.replaceAll("'", "'\\''")}'`);
export const commandLine = (words: readonly string[]): string => ["clipwright", ...words].map(shellWord).join(" ");

const KEY_TOKEN = /cw_[A-Za-z0-9_-]{8,}/g;
export function scrubKeys(text: string): string {
  const key = process.env.CLIPWRIGHT_API_KEY;
  const withoutKey = key !== undefined && key.length >= 8 ? text.replaceAll(key, "cw_…") : text;
  return withoutKey.replace(KEY_TOKEN, "cw_…");
}
const scrubDeep = (value: unknown): unknown =>
  typeof value === "string" ? scrubKeys(value)
    : Array.isArray(value) ? value.map(scrubDeep)
      : value !== null && typeof value === "object"
        ? Object.fromEntries(Object.entries(value).map(([field, inner]) => [field, scrubDeep(inner)])) : value;

export function note(line: string): void {
  console.error(outputMode() === "json" ? JSON.stringify({ note: scrubKeys(line) }) : scrubKeys(line));
}

export function warn(text: string): void {
  console.error(outputMode() === "json" ? JSON.stringify({ warning: scrubKeys(text) }) : `warning: ${scrubKeys(text)}`);
}

export function emitFailure(failure: CliFailure, prose: string[] = [failure.message]): void {
  if (outputMode() === "json") {
    console.error(JSON.stringify({ ok: false, error: scrubDeep(failure) }));
    return;
  }
  for (const line of prose) console.error(scrubKeys(line));
}

type FailureInput = Omit<CliFailure, "retryable" | "fix"> & { retryable?: boolean; fix?: string[] };

export function fail(failure: FailureInput, prose?: string[]): never {
  const full: CliFailure = { retryable: false, fix: [failure.message], ...failure };
  if (full.fix.length === 0) full.fix = [full.message];
  emitFailure(full, prose ?? [full.message]);
  process.exit(1);
}

export function commanderFailure(error: CommanderError): CliFailure {
  const message = error.message.replace(/^error: /, "");
  const flag = /option '(--?[A-Za-z][\w-]*)/.exec(message)?.[1] ?? /'(--?[A-Za-z][\w-]*)'/.exec(message)?.[1];
  const allowed = /Allowed choices are (.+)\.$/.exec(message)?.[1];
  const codes: Record<string, string> = {
    "commander.unknownOption": "unknown_option",
    "commander.unknownCommand": "unknown_command",
    "commander.missingArgument": "missing_argument",
    "commander.optionMissingArgument": "missing_argument",
    "commander.missingMandatoryOptionValue": "missing_option",
    "commander.conflictingOption": "conflicting_options",
    "commander.excessArguments": "unexpected_argument",
    "commander.invalidArgument": allowed === undefined ? "invalid_value" : "invalid_choice",
  };
  if (error.code === "commander.help") {
    return { code: "missing_command", message: "no command given", retryable: false,
      fix: ["Run clipwright --help for the commands, or clipwright guided --goal <text> to pick one from a goal."] };
  }
  const code = codes[error.code] ?? "invalid_usage";
  const quoted = /'([^']+)'/.exec(message)?.[1];
  const fix = allowed !== undefined && flag !== undefined
    ? [`Pass ${flag} one of: ${allowed}.`]
    : code === "unknown_option" || code === "unknown_command" || code === "unexpected_argument"
      ? ["Run the command with --help for what it takes; this CLI refuses anything it does not know."]
      : error.code === "commander.missingArgument" && quoted !== undefined
        ? [`Pass <${quoted}> after the command.`, "Run the command with --help for its arguments."]
        : (code === "missing_option" || code === "missing_argument") && quoted !== undefined
          ? [`Pass ${quoted}.`, "Run the command with --help for its flags."]
          : [`${message.charAt(0).toUpperCase()}${message.slice(1)}`, "Run the command with --help for its flags."];
  return {
    code, message, retryable: false, fix,
    ...(allowed !== undefined && flag !== undefined && { choices: { flag, values: allowed.split(", ") } }),
  };
}

export const commandOf = (tool: string): string => tool.replaceAll("_", "-");

function apiFix(report: ReturnType<ClipwrightApiError["report"]>, next: FailureNext | undefined, takesFile: boolean): string[] {
  if (report.code === "unauthorized") {
    return [`Create a key at ${PUBLIC_APP_BASE_URL}/api-keys and export it: export CLIPWRIGHT_API_KEY=cw_...`,
      "Then run clipwright account, which is free, to confirm the key works."];
  }
  if (report.code === rateLimitedError.shape.error.shape.code.value) {
    const wait = report.retry_after_seconds === undefined ? "a few seconds" : `${report.retry_after_seconds} seconds`;
    return [`Wait ${wait}, then run the same command again unchanged.`];
  }
  if (report.code === "max_credits_exceeded" && report.hold_credits !== undefined) {
    return [`This call reserves ${report.hold_credits} credits, above --max-credits ${report.max_credits ?? 0}.`,
      `Show the user the quote; with their go-ahead, run the same command with --max-credits ${report.hold_credits}.`];
  }
  if (next !== undefined && "command" in next && !takesFile) {
    const args = Object.keys(next.body).length > 0 ? " with error.next.body's values as its arguments" : "";
    return [report.next_action, `Run ${next.command}${args}.`];
  }
  if (next !== undefined) {
    const where = "command" in next ? `run ${next.command} --file <that file>` : `send ${next.method} ${next.path} with it`;
    return [report.next_action,
      `Write error.next.body to a file${next.add.length > 0 ? `, set ${next.add.join(", ")} in it` : ""}, then ${where}.`];
  }
  return [report.next_action];
}

export function apiFailure(error: ClipwrightApiError, commands: ReadonlyMap<string, boolean>): CliFailure {
  const report = error.report();
  const { status: _status, code, message, retryable, next_action, retry_after_seconds, issues, warnings, next: serverNext,
    ...details } = report;
  const next: FailureNext | undefined = serverNext === undefined ? undefined
    : commands.has(commandOf(serverNext.action))
      ? { command: `clipwright ${commandOf(serverNext.action)}`, body: serverNext.body, add: serverNext.add }
      : { method: serverNext.method, path: serverNext.path, body: serverNext.body, add: serverNext.add };
  return {
    code, message: clip(message), retryable, fix: apiFix(report, next, serverNext !== undefined && commands.get(commandOf(serverNext.action)) === true), http_status: error.status, next_action,
    ...(retry_after_seconds !== undefined && { retry_after_seconds }),
    ...(next !== undefined && { next }),
    ...(issues !== undefined && { issues }),
    ...(warnings !== undefined && { warnings }),
    ...(Object.keys(details).length > 0 && { details }),
  };
}

const MESSAGE_MAX = 500;
const clip = (text: string): string => (text.length > MESSAGE_MAX ? `${text.slice(0, MESSAGE_MAX - 1)}…` : text);

export function unverifiedFailure(error: ClipwrightResponseError, resume: string | undefined, keyed: boolean): CliFailure {
  if (!error.mayHaveTakenEffect) {
    return { code: error.deliveryConfirmed ? "response_unverified" : "network_error", message: error.message, retryable: true,
      fix: ["Nothing was charged and no run was created: run the same command again."] };
  }
  const fromStdin = process.argv.some((word, at) => word === "--file=-" || (word === "--file" && process.argv[at + 1] === "-"));
  const fix = keyed
    ? [`Run ${resume ?? "the same command"} again unchanged: it sends the same idempotency key and returns the run it may have started instead of starting another.`,
      ...(fromStdin ? ["Pipe the same request in again, or save it to a file and pass --file <path>: a different request is a new key and a new paid run."] : []),
      "Do not pass another --attempt: a new attempt is a new paid run."]
    : ["The call may have gone through. For a paid one, run its quote command with the same input first: 0 means repeating it " +
        "costs nothing (a trend search of the same query within 24 hours returns the earlier one); any other price means ask the user before repeating.",
      "For a free one, read what it made before repeating it."];
  return { code: "response_unverified", message: error.message, retryable: keyed, fix, ...(keyed && resume !== undefined && { resume }) };
}

const DRAFT_CAP = {
  message: "this account already keeps as many live film drafts as it may, so no draft was created",
  nextAction: "Run clipwright list-film-drafts, then clipwright delete-film-draft <id> --yes on one you no longer need (free; runs " +
    "made from it keep their files), then run this command again; or wait until a draft lapses, a week after its last change. " +
    "Nothing was charged.",
};

export function failureOf(error: unknown, commands: ReadonlyMap<string, boolean>): { failure: CliFailure; prose: string[] } | undefined {
  if (error instanceof ClipwrightApiError) {
    const failure = apiFailure(error, commands);
    return { failure, prose: [formatApiError(error, failure.code === "film_draft_cap_reached" ? DRAFT_CAP : undefined)] };
  }
  if (error instanceof ClipwrightResponseError) {
    return { failure: unverifiedFailure(error, undefined, false), prose: [`error: ${error.message}`] };
  }
  const schema = formatSchemaError(error);
  if (schema !== undefined) {
    const issues = (error as { issues: { path?: unknown[]; message?: string }[] }).issues
      .map((issue) => ({ path: Array.isArray(issue.path) ? issue.path.join(".") : "", message: issue.message ?? "invalid" }));
    return {
      failure: { code: "schema_rejected", message: "the request was rejected before it was sent", retryable: false, issues,
        fix: issues.map((issue) => `Fix ${issue.path || "the input"}: ${issue.message}`) },
      prose: [schema],
    };
  }
  if (outputMode() === "text") {
    if (error instanceof Error) {
      error.message = scrubKeys(error.message);
      if (error.stack !== undefined) error.stack = scrubKeys(error.stack);
    }
    return undefined;
  }
  const cause = error instanceof Error && error.cause instanceof Error ? `: ${error.cause.message}` : "";
  const message = scrubKeys(`${error instanceof Error ? error.message : String(error)}${cause}`);
  const network = error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError" ||
    (error.name === "TypeError" && /fetch failed/i.test(message)));
  return network
    ? { failure: { code: "network_error", message, retryable: true, fix: ["Check the network and the API address, then run the same command again."] }, prose: [] }
    : { failure: { code: "internal_error", message, retryable: false, fix: ["Run clipwright feedback --kind wrong with the command and this message."] }, prose: [] };
}
