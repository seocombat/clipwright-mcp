import { z } from "zod";
import { runId, runState, type RunSkill } from "./runs.js";

export const RUNS_PATH = "/v1/runs";

export const RUN_LIST_KINDS: Readonly<Record<RunSkill, string>> = Object.freeze({
  make_ugc: "make_ugc",
  create_actor: "create_actor",
  make_faceless: "make_faceless",
  edit_shot: "create_candidate",
  revise_long_form: "revise_run",
  generate_image: "generate_image",
  generate_video: "generate_video",
  film_stills: "preview_stills",
  film_voice: "make_voice",
  film_render: "render_film",
  film_hero: "make_film_hero",
  film_edit: "render_edit",
  film_take_frames: "take_frames",
  film_take_check: "check_take",
  film_cut: "render_cut",
  film_cut_preview: "preview_cut",
  analyze_reference: "analyze_reference",
  analyze_creator: "analyze_creator",
  find_trends: "find_trends",
});
export const RUN_LIST_KIND_NAMES = [...new Set(Object.values(RUN_LIST_KINDS))] as [string, ...string[]];
export const runListSkills = (kind: string): string[] => Object.entries(RUN_LIST_KINDS).filter(([, k]) => k === kind).map(([skill]) => skill);

export const RUN_LIST_STATES = ["running", "succeeded", "failed"] as const;
export const RUN_LIST_DEFAULT_LIMIT = 20;
export const RUN_LIST_MAX_LIMIT = 50;
export const RUN_LIST_ABOUT_CHARS = 80;

export const runListQuery = z.strictObject({
  kind: z.enum(RUN_LIST_KIND_NAMES).optional().describe("Only runs of this tool"),
  state: z.enum(RUN_LIST_STATES).optional().describe("running, succeeded or failed"),
  limit: z.coerce.number().int().min(1).max(RUN_LIST_MAX_LIMIT).optional()
    .describe(`Runs a page, ${RUN_LIST_DEFAULT_LIMIT} unless set`),
  cursor: z.string().regex(/^[A-Za-z0-9_-]{1,200}$/).optional().describe("next_cursor of the previous page"),
});
export type RunListQuery = z.infer<typeof runListQuery>;

export const runListItem = z.strictObject({
  run_id: runId,
  kind: z.string().min(1),
  state: runState,
  created_at: z.string().datetime(),
  finished_at: z.string().datetime().nullable(),
  credits_charged: z.number().int().nonnegative().nullable(),
  duration_seconds: z.number().positive().nullable(),
  file_url: z.string().url().startsWith("https://").nullable(),
  about: z.string().max(RUN_LIST_ABOUT_CHARS + 1).nullable(),
  read: z.enum(["get_run", "get_film_run"]),
});
export type RunListItem = z.infer<typeof runListItem>;

export const runList = z.strictObject({
  runs: z.array(runListItem),
  next_cursor: z.string().nullable(),
});
export type RunList = z.infer<typeof runList>;

export const runListRead = runList.extend({
  runs: z.array(runListItem.extend({ state: z.string().min(1), read: z.string().min(1) }).loose()),
}).loose();
export type RunListRead = z.infer<typeof runListRead>;
