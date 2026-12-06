import { readFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";

import {
  adGuideQuery, analyzeCreatorRequest, analyzeReferenceRequest, ASSET_BYTES_ROUTE_VIDEO_MAX_BYTES, ASSET_ROLES, assetListQuery, type AssetPutMediaType, type AssetRole,
  checkFilmInput, createAssetRequest, createCutInput, createFilmDraftInput, filmCutInput, filmCutPreviewInput, filmCutRunInput,
  filmEditInput, filmGuideQuery, filmKitQuery, filmRenderInput, filmVoiceInput, findTrendsInput, generateImageRequest,
  generateVideoRequest, makeUgcInput, putFilmFilesInput, quoteVideoRequest, takeCheckInput, takeFramesInput, updateCutInput, uploadIntentRequest,
} from "@clipwright/core";
import { ClipwrightResponseError, type ClipwrightClient } from "@clipwright/sdk";
import { Option, type Command } from "commander";

import { commandLine, fail, outputMode, unverifiedFailure } from "./output.js";
import { buildPayload, type PayloadOptions, type RequestSchema, templateOf, withPayloadOptions } from "./payload.js";
import { startWithResend } from "./retry.js";
import { failIfFailed, READ_COMMAND, saveFile, waitUntilDone, type WaitKind, type WaitOptions, withWaitOptions } from "./wait.js";

type Sdk = ClipwrightClient;
type Body = Record<string, unknown>;
type Read = { state: string; error?: unknown; credits_charged?: unknown };

const print = (value: unknown): void => console.log(JSON.stringify(value, null, 2));
export const sameCommand = (): string => commandLine(process.argv.slice(2));

export function withAttemptOption(command: Command, parse: (flag: string) => (raw: string) => number): Command {
  return command
    .addOption(new Option("--attempt <n>", "attempt number, 1 by default: another number starts a NEW paid run; " +
      "the same command and number return the run already started").argParser(parse("--attempt")).conflicts("retry"))
    .addOption(new Option("--retry <n>", "the same as --attempt").argParser(parse("--retry")).hideHelp());
}
export const attemptOf = (opts: { attempt?: number; retry?: number }): number | undefined => opts.attempt ?? opts.retry;

export async function confirmDestructive(opts: { yes?: boolean }, summary: string, words: readonly string[]): Promise<void> {
  if (opts.yes === true) return;
  const command = commandLine(words);
  if (process.stdin.isTTY === true && process.stderr.isTTY === true && outputMode() === "text") {
    const prompt = createInterface({ input: process.stdin, output: process.stderr });
    const answer = await prompt.question(`${summary} This cannot be undone. Continue? [y/N] `).catch(() => "");
    prompt.close();
    if (/^y(es)?$/i.test(answer.trim())) return;
    fail({ code: "cancelled", message: "Nothing was deleted.", fix: [`Run ${command} --yes once the user agrees.`] });
  }
  fail({ code: "confirmation_required", message: `${summary} This cannot be undone, so it needs --yes. Nothing was deleted.`,
    resume: `${command} --yes`, fix: ["Show the user what will be deleted and get a clear yes.", `Then run ${command} --yes.`] });
}

interface StartSpec {
  name: string;
  description: string;
  schema: RequestSchema;
  quote: (sdk: Sdk, body: Body) => Promise<unknown>;
  start: (sdk: Sdk, body: Body, attempt: number | undefined) => Promise<Read>;
  keyed: boolean;
  wait: WaitKind;
  idOf: (read: Read) => string;
  fileOf?: (read: Read) => string | undefined;
}

interface Registry {
  client: () => Sdk;
  parse: (flag: string) => (raw: string) => number;
  parseCredits: (raw: string) => number;
  templates: Map<string, RequestSchema>;
}

const hasMaxCredits = (schema: RequestSchema): boolean => {
  const json = schema.toJSONSchema({ io: "input", unrepresentable: "any" }) as { properties?: Record<string, unknown> };
  return json.properties !== undefined && "max_credits" in json.properties;
};

function startCommand(program: Command, registry: Registry, spec: StartSpec): void {
  registry.templates.set(spec.name, spec.schema);
  const command = withPayloadOptions(program.command(spec.name).description(spec.description))
    .option("--dry-run", "print the quote of this exact request instead of starting it; spends nothing");
  if (hasMaxCredits(spec.schema)) {
    command.addOption(new Option("--max-credits <n>", "the most this call may cost; a call that reserves more is refused and nothing is charged")
      .argParser(registry.parseCredits));
  }
  if (spec.keyed) withAttemptOption(command, registry.parse);
  withWaitOptions(command, spec.fileOf !== undefined);
  command.action(async (opts: PayloadOptions & WaitOptions & { dryRun?: boolean; maxCredits?: number; attempt?: number; retry?: number }) => {
    const body = buildPayload(opts);
    if (opts.maxCredits !== undefined) body.max_credits = opts.maxCredits;
    const sdk = registry.client();
    if (opts.dryRun === true) {
      print(await spec.quote(sdk, body));
      return;
    }
    const attempt = attemptOf(opts);
    let started: Read;
    try {
      started = spec.keyed ? await startWithResend(() => spec.start(sdk, body, attempt)) : await spec.start(sdk, body, attempt);
    } catch (error) {
      if (!(error instanceof ClipwrightResponseError)) throw error;
      fail(unverifiedFailure(error, sameCommand(), spec.keyed), [`error: ${error.message}`]);
    }
    const id = spec.idOf(started);
    if (opts.wait !== true && opts.output === undefined) {
      print(started);
      return;
    }
    const done = await waitUntilDone(sdk, spec.wait, id, started, opts.timeout);
    print(done);
    failIfFailed(id, done, spec.keyed
      ? `To try again, ask the user, then run the same command with --attempt ${(attempt ?? 1) + 1}: that is a new paid run.`
      : "To try again, run its quote first and ask the user: a new start may be charged again.");
    if (opts.output !== undefined) await saveDelivered(spec.wait, id, spec.fileOf?.(done), opts.output);
  });
}

async function saveDelivered(kind: WaitKind, id: string, url: string | undefined, path: string): Promise<void> {
  const resume = commandLine([READ_COMMAND[kind], id, "--output", path]);
  if (url === undefined) {
    fail({ code: "no_file", message: `${id} succeeded without a file to save`, details: { id },
      fix: [`Read it with ${commandLine([READ_COMMAND[kind], id])}; what it delivered is in that answer.`] });
  }
  await saveFile(url, path, resume);
}

function quoteCommand(program: Command, registry: Registry, name: string, description: string, schema: RequestSchema,
  quote: (sdk: Sdk, body: Body) => Promise<unknown>): void {
  registry.templates.set(name, schema);
  withPayloadOptions(program.command(name).description(description)).action(async (opts: PayloadOptions) => {
    print(await quote(registry.client(), buildPayload(opts)));
  });
}

function readCommand(program: Command, registry: Registry, name: string, description: string,
  read: (sdk: Sdk, id: string) => Promise<unknown>, wait?: { kind: WaitKind; fileOf?: (read: Read) => string | undefined }): void {
  const command = program.command(`${name} <id>`).description(description);
  if (wait !== undefined) withWaitOptions(command, wait.fileOf !== undefined);
  command.action(async (id: string, opts: WaitOptions) => {
    const sdk = registry.client();
    const first = await read(sdk, id);
    if (wait === undefined || (opts.wait !== true && opts.output === undefined)) {
      print(first);
      return;
    }
    const done = await waitUntilDone(sdk, wait.kind, id, first as Read, opts.timeout);
    print(done);
    failIfFailed(id, done, "Read what went wrong in error; to try again, start it anew after the user agrees.");
    if (opts.output !== undefined) await saveDelivered(wait.kind, id, wait.fileOf?.(done), opts.output);
  });
}

function bodyCommand(program: Command, registry: Registry, name: string, description: string, schema: RequestSchema,
  call: (sdk: Sdk, body: Body, id?: string) => Promise<unknown>, withId = false): void {
  registry.templates.set(name, schema);
  withPayloadOptions(program.command(withId ? `${name} <id>` : name).description(description))
    .action(async (...args: unknown[]) => {
      const id = withId ? args[0] as string : undefined;
      const opts = (withId ? args[1] : args[0]) as PayloadOptions;
      print(await call(registry.client(), buildPayload(opts), id));
    });
}

function deleteCommand(program: Command, registry: Registry, name: string, what: string, call: (sdk: Sdk, id: string) => Promise<void>): void {
  program.command(`${name} <id>`).description(`delete ${what}; asks first at a terminal, needs --yes anywhere else`)
    .option("--yes", "confirm the deletion; it cannot be undone")
    .action(async (id: string, opts: { yes?: boolean }) => {
      await confirmDestructive(opts, `Delete ${what} ${id}?`, [name, id]);
      await call(registry.client(), id);
      print({ deleted: id });
    });
}

const as = <T>(body: Body): T => body as T;
const idField = (field: string) => (read: Read): string => String((read as unknown as Record<string, unknown>)[field]);
const runId = idField("run_id");
const runFile = (read: Read): string | undefined => {
  const run = read as { final_output?: { video_url?: string } | null; generation?: { url?: string } };
  return run.final_output?.video_url ?? run.generation?.url;
};
const filmFile = (read: Read): string | undefined => {
  const run = read as { film?: { video_url: string }; voice?: { audio_url: string } };
  return run.film?.video_url ?? run.voice?.audio_url;
};

function sniffAsset(bytes: Uint8Array): AssetPutMediaType | undefined {
  const at = (offset: number, ...values: number[]): boolean => values.every((value, index) => bytes[offset + index] === value);
  if (at(0, 0x89, 0x50, 0x4e, 0x47)) return "image/png";
  if (at(0, 0xff, 0xd8, 0xff)) return "image/jpeg";
  if (at(0, 0x1a, 0x45, 0xdf, 0xa3)) return "video/webm";
  if (at(4, 0x66, 0x74, 0x79, 0x70)) return at(8, 0x71, 0x74, 0x20, 0x20) ? "video/quicktime" : "video/mp4";
  return undefined;
}

export function registerNativeCommands(program: Command, registry: Registry): void {
  const templates = registry.templates;

  readCommand(program, registry, "get-run", "read a run as JSON; --wait waits until it succeeds or fails (free)",
    (sdk, id) => sdk.getRun(id), { kind: "run", fileOf: runFile });
  quoteCommand(program, registry, "quote-ugc", "price a presenter video request without spending credits", makeUgcInput,
    (sdk, body) => sdk.quoteUgc(as(body)));
  startCommand(program, registry, { name: "make-ugc", description: "start a presenter video (paid) and print the run at once; --wait waits for it",
    schema: makeUgcInput, quote: (sdk, body) => sdk.quoteUgc(as(body)), start: (sdk, body, attempt) => sdk.startUgc(as(body), { attempt }),
    keyed: true, wait: "run", idOf: runId, fileOf: runFile });

  quoteCommand(program, registry, "quote-trends", "price a trend search: 0 when a search of the same query from the last 24 hours answers it",
    findTrendsInput, (sdk, body) => sdk.quoteTrends(as(body)));
  startCommand(program, registry, { name: "find-trends", description: "search for reels that took off on a topic (paid after the free ones); " +
    "prints the search at once, --wait waits for its ranking", schema: findTrendsInput, quote: (sdk, body) => sdk.quoteTrends(as(body)),
    start: (sdk, body) => sdk.findTrends(as(body)), keyed: false, wait: "trend", idOf: idField("search_id") });
  readCommand(program, registry, "get-trend-search", "read a trend search and its ranking (free)", (sdk, id) => sdk.getTrendSearch(id),
    { kind: "trend" });
  program.command("trend-niches").description("list the account's saved niches, the primary first (free)")
    .action(async () => print(await registry.client().getTrendNiches()));
  quoteCommand(program, registry, "quote-analysis", "price a reference analysis without spending credits", analyzeReferenceRequest,
    (sdk, body) => sdk.quoteAnalysis(as(body)));
  startCommand(program, registry, { name: "analyze-reference", description: "break down a reel by link or asset (paid); prints the analysis at once, " +
    "--wait waits until it is done", schema: analyzeReferenceRequest, quote: (sdk, body) => sdk.quoteAnalysis(as(body)),
    start: (sdk, body) => sdk.analyzeReference(as(body)), keyed: false, wait: "analysis",
    idOf: idField("analysis_id") });
  readCommand(program, registry, "get-reference-analysis", "read a reference analysis (free)", (sdk, id) => sdk.getReferenceAnalysis(id),
    { kind: "analysis" });
  quoteCommand(program, registry, "quote-creator-profile", "price a creator profile without spending credits", analyzeCreatorRequest,
    (sdk, body) => sdk.quoteCreatorProfile(as(body)));
  startCommand(program, registry, { name: "analyze-creator", description: "profile a creator from a profile or video link (paid); --wait waits for it",
    schema: analyzeCreatorRequest, quote: (sdk, body) => sdk.quoteCreatorProfile(as(body)), start: (sdk, body) => sdk.analyzeCreator(as(body)),
    keyed: false, wait: "creator", idOf: idField("profile_id") });
  readCommand(program, registry, "get-creator-profile", "read a creator profile (free)", (sdk, id) => sdk.getCreatorProfile(id),
    { kind: "creator" });
  deleteCommand(program, registry, "delete-creator-profile", "the creator profile", (sdk, id) => sdk.deleteCreatorProfile(id));

  program.command("list-generation-models").description("list the image and clip models with their sizes and prices (free)")
    .action(async () => print(await registry.client().listGenerationModels()));
  quoteCommand(program, registry, "quote-image", "price one image without spending credits", generateImageRequest,
    (sdk, body) => sdk.quoteImage(as(body)));
  startCommand(program, registry, { name: "generate-image", description: "generate one image (paid); --wait waits for it, --output saves it",
    schema: generateImageRequest, quote: (sdk, body) => sdk.quoteImage(as(body)),
    start: (sdk, body, attempt) => sdk.generateImage(as(body), { attempt }), keyed: true, wait: "run", idOf: runId, fileOf: runFile });
  quoteCommand(program, registry, "quote-video", "price one clip without spending credits", quoteVideoRequest,
    (sdk, body) => sdk.quoteVideo(as(body)));
  startCommand(program, registry, { name: "generate-video", description: "generate one clip (paid); --wait waits for it, --output saves it",
    schema: generateVideoRequest, quote: (sdk, body) => sdk.quoteVideo(as(body)),
    start: (sdk, body, attempt) => sdk.generateVideo(as(body), { attempt }), keyed: true, wait: "run", idOf: runId, fileOf: runFile });

  const film = (name: string, description: string, schema: RequestSchema, quote: (sdk: Sdk, body: Body) => Promise<unknown>,
    start: (sdk: Sdk, body: Body, attempt: number | undefined) => Promise<Read>, fileOf?: (read: Read) => string | undefined): void =>
    startCommand(program, registry, { name, description, schema, quote, start, keyed: true, wait: "film", idOf: runId,
      ...(fileOf !== undefined && { fileOf }) });
  quoteCommand(program, registry, "quote-voice", "price a voice take without spending credits", filmVoiceInput, (sdk, body) => sdk.quoteVoice(as(body)));
  film("make-voice", "record a voice take with word timings (paid); --output saves the audio", filmVoiceInput,
    (sdk, body) => sdk.quoteVoice(as(body)), (sdk, body, attempt) => sdk.makeVoice(as(body), { attempt }), filmFile);
  quoteCommand(program, registry, "quote-edit", "price an edit of your clips without spending credits", filmEditInput, (sdk, body) => sdk.quoteEdit(as(body)));
  film("render-edit", "cut your clips, voice and captions into one vertical video (paid); --output saves it", filmEditInput,
    (sdk, body) => sdk.quoteEdit(as(body)), (sdk, body, attempt) => sdk.renderEdit(as(body), { attempt }), filmFile);
  bodyCommand(program, registry, "create-cut", "create a cut record: the brief and the slots of the shot plan (free)", createCutInput,
    (sdk, body) => sdk.createCut(as(body)));
  readCommand(program, registry, "get-cut", "read a cut record with its voice, takes, previews, renders and next call (free)",
    (sdk, id) => sdk.getCut(id));
  bodyCommand(program, registry, "update-cut", "replace a cut record's brief, slots or both (free)", updateCutInput,
    (sdk, body, id) => sdk.updateCut(id!, as(body)), true);
  bodyCommand(program, registry, "check-cut", "check a cut sheet against your voice, pictures and takes; starts nothing (free)", filmCutInput,
    (sdk, body) => sdk.checkCut(as(body)));
  quoteCommand(program, registry, "quote-cut", "price rendering a checked cut sheet, line by line", filmCutRunInput, (sdk, body) => sdk.quoteCut(as(body)));
  film("render-cut", "render a checked cut sheet to one vertical video with its sound (paid); --output saves it", filmCutRunInput,
    (sdk, body) => sdk.quoteCut(as(body)), (sdk, body, attempt) => sdk.renderCut(as(body), { attempt }), filmFile);
  quoteCommand(program, registry, "quote-cut-preview", "price stills of a cut sheet and how many are free", filmCutPreviewInput,
    (sdk, body) => sdk.quotePreviewCut(as(body)));
  film("preview-cut", "draw stills of a cut sheet as the video shows them (free up to the daily allowance of stills, then paid)", filmCutPreviewInput,
    (sdk, body) => sdk.quotePreviewCut(as(body)), (sdk, body, attempt) => sdk.previewCut(as(body), { attempt }));
  quoteCommand(program, registry, "quote-take-check", "price checking a clip against its prompt", takeCheckInput, (sdk, body) => sdk.quoteTakeCheck(as(body)));
  film("check-take", "check a clip against its prompt and list defects with their seconds (paid)", takeCheckInput,
    (sdk, body) => sdk.quoteTakeCheck(as(body)), (sdk, body, attempt) => sdk.checkTake(as(body), { attempt }));
  film("take-frames", "draw a clip's frames on contact sheets, each labelled with its second (free)", takeFramesInput,
    (sdk, body) => sdk.quoteTakeFrames(as(body)), (sdk, body, attempt) => sdk.takeFrames(as(body), { attempt }));
  bodyCommand(program, registry, "create-film-draft", "create a film draft for your own scene code (free)", createFilmDraftInput,
    (sdk, body) => sdk.createFilmDraft(as(body)));
  readCommand(program, registry, "get-film-draft", "read a film draft (free)", (sdk, id) => sdk.getFilmDraft(id));
  program.command("list-film-drafts").description("list the account's live film drafts, the last changed first, and how many it may keep (free)")
    .action(async () => print(await registry.client().listFilmDrafts()));
  deleteCommand(program, registry, "delete-film-draft", "the film draft", (sdk, id) => sdk.deleteFilmDraft(id));
  bodyCommand(program, registry, "put-film-files", "change a draft's files, anchors, sounds or captions on the revision you read (free)",
    putFilmFilesInput, (sdk, body, id) => sdk.putFilmFiles(id!, as(body)), true);
  bodyCommand(program, registry, "check-film", "check a draft revision on a delivered voice before stills or a render (free)", checkFilmInput,
    (sdk, body, id) => sdk.checkFilm(id!, as(body)), true);
  quoteCommand(program, registry, "quote-render", "price rendering a film draft", filmRenderInput, (sdk, body) => sdk.quoteRender(as(body)));
  film("render-film", "render a film draft on its voice (paid); --output saves it", filmRenderInput,
    (sdk, body) => sdk.quoteRender(as(body)), (sdk, body, attempt) => sdk.renderFilm(as(body), { attempt }), filmFile);
  readCommand(program, registry, "get-film-run", "read a voice, edit, cut, film, check or frames run and what it delivered (free)",
    (sdk, id) => sdk.getFilmRun(id), { kind: "film", fileOf: filmFile });
  bodyCommand(program, registry, "get-film-kit", "list the scene kit's files, or read one with --set path=<file> (free)", filmKitQuery,
    (sdk, body) => sdk.getFilmKit(as(body)));
  bodyCommand(program, registry, "get-film-guide", "read the film guide, or one format or section of it (free)", filmGuideQuery,
    (sdk, body) => sdk.getFilmGuide(as(body)));
  bodyCommand(program, registry, "get-ad-guide", "read the ad guide's index, or one section with --set section=<name> (free)", adGuideQuery,
    (sdk, body) => sdk.getAdGuide(as(body)));

  withPayloadOptions(program.command("create-asset").description("save an asset from a generation, an upload or a url, or from a local file " +
    "with --from-file (free)"))
    .option("--from-file <path>", "a local PNG, JPEG, MP4, MOV or WebM file instead of --file/--set")
    .addOption(new Option("--role <role>", "with --from-file: what the asset is").choices(ASSET_ROLES))
    .option("--name <text>", "with --from-file: the asset's name")
    .addOption(new Option("--rights-confirmed", "with --from-file: you may use the people and works in it").conflicts("analysisOnly"))
    .option("--analysis-only", "with --from-file: keep it for reference analysis only")
    .action(async (opts: PayloadOptions & { fromFile?: string; role?: AssetRole; name?: string; rightsConfirmed?: boolean; analysisOnly?: boolean }) => {
      if (opts.fromFile === undefined) {
        print(await registry.client().createAsset(as(buildPayload(opts))));
        return;
      }
      if (opts.role === undefined || opts.name === undefined || (opts.rightsConfirmed !== true && opts.analysisOnly !== true)) {
        fail({ code: "missing_input", message: "--from-file needs --role, --name and one of --rights-confirmed or --analysis-only. Nothing was sent.",
          fix: ["Add --role, --name and --rights-confirmed (or --analysis-only for a reel kept only for analysis)."] });
      }
      let bytes: Uint8Array<ArrayBuffer>;
      try {
        bytes = new Uint8Array(readFileSync(opts.fromFile));
      } catch (error) {
        fail({ code: "file_unreadable", message: `${opts.fromFile} cannot be read: ${error instanceof Error ? error.message : String(error)}`,
          fix: ["Pass --from-file a readable PNG, JPEG, MP4, MOV or WebM file."] });
      }
      const mediaType = sniffAsset(bytes);
      if (mediaType === undefined) {
        fail({ code: "invalid_value", message: `${opts.fromFile} is not a PNG, JPEG, MP4, MOV or WebM file (checked by its first bytes)`,
          fix: ["Pass a PNG, JPEG, MP4, MOV or WebM file."] });
      }
      if (bytes.byteLength > ASSET_BYTES_ROUTE_VIDEO_MAX_BYTES) {
        fail({ code: "invalid_value", message: `${opts.fromFile} is ${bytes.byteLength} bytes; --from-file sends at most ` +
          `${ASSET_BYTES_ROUTE_VIDEO_MAX_BYTES}. Nothing was sent.`,
          fix: ["For a larger clip, run clipwright create-asset with source.put set to its media_type, bytes and sha256 " +
            "(clipwright template create-asset shows the fields), PUT the file to the link it returns, then read it with clipwright get-asset."] });
      }
      const meta = opts.analysisOnly === true ? { role: opts.role, name: opts.name, analysis_only: true as const }
        : { role: opts.role, name: opts.name, rights_confirmed: true as const };
      print(await registry.client().createAssetFromBytes(bytes, mediaType, meta));
    });
  templates.set("create-asset", createAssetRequest);
  bodyCommand(program, registry, "list-assets", "list the account's assets, newest first, with its usage of the caps (free)", assetListQuery,
    (sdk, body) => sdk.listAssets(as(body)));
  readCommand(program, registry, "get-asset", "read one asset with a fresh link, or its pending state (free)", (sdk, id) => sdk.getAsset(id));
  deleteCommand(program, registry, "delete-asset", "the asset", (sdk, id) => sdk.deleteAsset(id));
  bodyCommand(program, registry, "create-upload", "get a signed PUT for a local file of the declared type, size and sha256 (free)",
    uploadIntentRequest, (sdk, body) => sdk.createUpload(as(body)));
  readCommand(program, registry, "get-upload", "read one upload with a fresh link; after a PUT it also confirms it (free)",
    (sdk, id) => sdk.getUpload(id));
  deleteCommand(program, registry, "delete-upload", "the upload", (sdk, id) => sdk.deleteUpload(id));
  deleteCommand(program, registry, "delete-run-media", "the files of the finished run", (sdk, id) => sdk.deleteRunMedia(id));

  program.command("template <command>")
    .description("print the request a command takes: its JSON Schema and a request to fill in, with the fields still to fill (free, offline)")
    .action((name: string) => {
      const schema = templates.get(name);
      if (schema === undefined) {
        fail({ code: "unknown_command", message: `${name} takes no request file`,
          choices: { flag: "<command>", values: [...templates.keys()].sort() },
          fix: [`Pass one of the commands that take --file: ${[...templates.keys()].sort().join(", ")}.`] });
      }
      print(templateOf(name, schema));
    });
}
