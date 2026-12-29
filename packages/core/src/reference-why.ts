import { z } from "zod";

import { MAX_REFERENCE_SUMMARY_CHARS } from "./reference-profile.js";

export const REFERENCE_GENRES = ["story", "humor", "education", "review", "ad", "other"] as const;
export type ReferenceGenre = (typeof REFERENCE_GENRES)[number];
export const REFERENCE_PART_ROLES = {
  story: ["hook", "setup", "escalation", "twist", "payoff", "ending", "cta", "other"],
  humor: ["hook", "setup", "build_up", "punchline", "tag", "cta", "other"],
  education: ["hook", "claim", "explanation", "step", "example", "result", "cta", "other"],
  review: ["hook", "subject", "pros", "cons", "comparison", "verdict", "cta", "other"],
  ad: ["hook", "problem", "solution", "demo", "proof", "offer", "cta", "other"],
  other: ["hook", "main", "ending", "cta", "other"],
} as const satisfies Record<ReferenceGenre, readonly string[]>;
export type ReferencePartRole = (typeof REFERENCE_PART_ROLES)[ReferenceGenre][number];
export const referencePartRole = z.enum([...new Set(Object.values(REFERENCE_PART_ROLES).flat())] as [ReferencePartRole, ...ReferencePartRole[]]);
export const MAX_REFERENCE_PARTS = 12;

export const REFERENCE_WHY_VERDICTS = ["yes", "no", "too_early", "unknown"] as const;
export type ReferenceWhyVerdict = (typeof REFERENCE_WHY_VERDICTS)[number];
export const REFERENCE_HYPOTHESES = ["format_change", "viewers_recognise", "viewers_apply_to_self", "viewers_dispute", "viewers_want_more",
  "discussion", "shares", "comment_funnel"] as const;
export type ReferenceHypothesis = (typeof REFERENCE_HYPOTHESES)[number];
export const REFERENCE_WHY_LINE_KINDS = ["author_level", "comment_rate", "share_rate", "like_rate", "top_comments", ...REFERENCE_HYPOTHESES, "parts",
  "watch_time", "rewatches", "traffic_sources", "paid_promotion", "format_growth"] as const;

export const referenceGenre = z.strictObject({ kind: z.enum(REFERENCE_GENRES)
  .describe("education teaches how to do something, or explains a fact or an idea, in words said or shown; a routine or a process shown without " +
    "explaining it is other."), confidence: z.enum(["high", "medium", "low"]) });
export const referencePart = z.strictObject({ role: referencePartRole, start_s: z.number().nonnegative(), end_s: z.number().positive(),
  summary: z.string().max(MAX_REFERENCE_SUMMARY_CHARS).describe("What happens in this part, as read from the reel; not measured.") });

const pointer = z.strictObject({ of: z.enum(["part", "line"]), index: z.number().int().nonnegative().describe("Index into parts or lines."),
  text: z.string().min(1) });
export const referenceWhy = z.strictObject({
  verdict: z.enum(REFERENCE_WHY_VERDICTS).describe("Whether the reel took off against its author's usual views: too_early when it is too young to " +
    "tell, unknown when the numbers to compare are missing or too small."),
  genre: referenceGenre,
  mechanic: z.string().max(MAX_REFERENCE_SUMMARY_CHARS).nullable().describe("What the reel runs on, in general terms, to use with a subject of your " +
    "own. Read from the reel, not measured, and not a proven cause of its views; null when it was not read."),
  parts: z.array(referencePart).max(MAX_REFERENCE_PARTS).describe("The reel in its genre's own parts, in order; empty when they could not be read."),
  lines: z.array(z.strictObject({
    basis: z.enum(["measured", "hypothesis", "unknown"]).describe("hypothesis is a possible reason, never a proven cause."),
    kind: z.enum(REFERENCE_WHY_LINE_KINDS),
    text: z.string().min(1),
    evidence: z.array(z.string().min(1)).describe("Where to check the line: a path in this answer, or the platform:id of an earlier reel of the author."),
  })),
  carry_over: z.array(pointer).describe("What to take into a new video; currently always empty."),
  leave: z.array(pointer).describe("What not to take."),
});
export type ReferenceWhy = z.infer<typeof referenceWhy>;
