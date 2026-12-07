import { z } from "zod";
import { brandGuideBlock, brandRulesBlock } from "./design.js";
import { guideVariety } from "./variety.js";


export const FILM_GUIDE_PATH = "/v1/film-guide";
export const FILM_KIT_PATH = "/v1/film-kit";

export const FILM_KIT_FILES = [
  "index.ts",
  "src/lib/motion.ts",
  "src/lib/frame.tsx",
  "src/lib/marks.tsx",
  "src/lib/ui.tsx",
  "src/lib/objects.tsx",
  "src/lib/product.tsx",
  "src/lib/depth.tsx",
  "src/lib/split.tsx",
  "src/lib/charts.tsx",
  "src/lib/type.tsx",
  "src/lib/captions.tsx",
  "src/lib/transitions.tsx",
  "src/lib/video.tsx",
  "src/lib/sound.tsx",
  "src/lib/chapters.tsx",
  "src/lib/panels.tsx",
  "src/lib/actor.tsx",
  "src/Film.tsx",
  "src/types.ts",
  "src/theme.ts",
  "src/hero/HeroSticker.tsx",
  "films/espresso-hit/Movie.tsx",
  "films/espresso-hit/scenes.tsx",
  "CATALOGUE.md",
  "catalogue/recipes-1.md",
  "catalogue/recipes-2.md",
  "catalogue/asks.md",
  "src/lib/tiles.tsx",
  "src/lib/apps.tsx",
  "src/lib/installer.tsx",
  "src/lib/screens.tsx",
  "src/lib/cards.tsx",
  "src/lib/devices.tsx",
  "src/lib/media.tsx",
  "src/lib/boards.tsx",
  "src/lib/data.tsx",
  "src/lib/grids.tsx",
  "src/lib/course.tsx",
  "src/lib/series.tsx",
  "src/lib/badges.tsx",
  "src/lib/route.tsx",
  "src/lib/calls.tsx",
] as const;
export type FilmKitFile = (typeof FILM_KIT_FILES)[number];
export const isFilmKitFile = (path: string): path is FilmKitFile => (FILM_KIT_FILES as readonly string[]).includes(path);
const kitPath = z.string().min(1);

export const FILM_GUIDE_FORMATS = ["explainer", "story", "list", "own_pictures", "cartoon"] as const;
export type FilmGuideFormat = (typeof FILM_GUIDE_FORMATS)[number];
export const FILM_GUIDE_SECTIONS = ["workflow", "steps", "story", "words", "captions", "voice", "consistency", "pictures", "motion", "density", "repair"] as const;
export type FilmGuideSection = (typeof FILM_GUIDE_SECTIONS)[number];
export const EXPLAINER_GUIDE_SECTIONS = ["workflow", "setup", "making", "rules", "example", "frame", "devices", "looks", "sounds", "defects",
  "split", "dialogue", "checklist", "method"] as const;
export type ExplainerGuideSection = (typeof EXPLAINER_GUIDE_SECTIONS)[number];
const isExplainerSection = (section: string): section is ExplainerGuideSection => (EXPLAINER_GUIDE_SECTIONS as readonly string[]).includes(section);
const isFacelessSection = (section: string): section is FilmGuideSection => (FILM_GUIDE_SECTIONS as readonly string[]).includes(section);
const EXPLAINER_SECTION_TEXT = "explainer: workflow (read it first: it lists the others), setup, making, rules, example, frame, devices, " +
  "looks, sounds, defects, split, dialogue, checklist or method (the appendix)";
export const explainerGuideSection = z.enum(EXPLAINER_GUIDE_SECTIONS).optional()
  .describe("One part of the guide instead of all of it: workflow first, which lists the others; method is the appendix");

export const RECENT_LOOKS_MAX = 5;

export const guideCatalog = z.array(z.strictObject({
  tool: z.enum(["get_ad_guide", "get_film_guide"]),
  format: z.enum(FILM_GUIDE_FORMATS).optional(),
  use_when: z.string().min(1),
  version: z.string().regex(/^[a-f0-9]{12}$/),
})).describe("Every guide this account can read, each with its version: read the one that fits the video before its first tool call");
export type GuideCatalog = z.infer<typeof guideCatalog>;

export function guideModesOf(guides: GuideCatalog | undefined): { adGuide: boolean; facelessDiy: boolean } {
  const listed = guides ?? [];
  return { adGuide: listed.some(entry => entry.tool === "get_ad_guide"),
    facelessDiy: listed.some(entry => entry.tool === "get_film_guide" && entry.format !== undefined && entry.format !== "explainer") };
}

export const filmGuideQuery = z.strictObject({
  format: z.enum(FILM_GUIDE_FORMATS).optional().describe("The video to make: explainer (the default, a coded film), story, list (facts or " +
    "tips), own_pictures (the user's own pictures) or cartoon (a drawn hero in generated pictures)"),
  section: z.enum([...FILM_GUIDE_SECTIONS, ...EXPLAINER_GUIDE_SECTIONS.filter((one): one is Exclude<ExplainerGuideSection, "workflow"> =>
    one !== "workflow")]).optional()
    .describe("One part of the format's guide instead of all of it: workflow first, which lists the others"),
}).superRefine((query, ctx) => {
  if (query.section === undefined) return;
  const explainer = query.format === undefined || query.format === "explainer";
  if (explainer ? !isExplainerSection(query.section) : !isFacelessSection(query.section))
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["section"], message: explainer ? `section of the ${EXPLAINER_SECTION_TEXT}`
      : `section of a ${query.format} guide: ${FILM_GUIDE_SECTIONS.join(", ")}` });
});
export type FilmGuideQuery = z.infer<typeof filmGuideQuery>;

export const FILM_KEPT_SOUNDS_MAX = 60;

const kitVersion =z.string().regex(/^[a-f0-9]{12}$/).describe("The kit's version: a digest of its files, which changes when any of them does");

export const filmGuide = z.strictObject({
  brand: brandGuideBlock.optional(),
  brand_rules: brandRulesBlock.optional(),
  guide: z.string().min(1).describe("The explainer guide, Markdown: the steps, the tools and routes, the rules the checks refuse"),
  method: z.string().min(1).describe("Its appendix, Markdown: the craft behind every step; one line for a story, list, own_pictures or cartoon"),
  kit_version: kitVersion,
  kit_files: z.array(z.strictObject({ path: kitPath, bytes: z.number().int().positive() }))
    .describe("The scene kit's files get_film_kit serves, in reading order"),
  kept_sounds: z.array(z.string()).max(FILM_KEPT_SOUNDS_MAX)
    .describe("Sounds your account's films made and kept, newest first: name one exactly in sfx and it plays again, made nothing new"),
  version: z.string().regex(/^[a-f0-9]{12}$/).optional()
    .describe("The guide's version: a digest of the whole guide of this format, the same whichever section is read"),
  guides: guideCatalog.optional(),
  recent_looks: z.array(z.strictObject({ look: z.string(), format: z.enum(FILM_GUIDE_FORMATS), made_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }))
    .max(RECENT_LOOKS_MAX).optional()
    .describe("The looks this account's latest faceless videos used, newest first; a different look avoids repeating them"),
  variety: guideVariety.optional(),
});
export type FilmGuide = z.infer<typeof filmGuide>;

export const filmKitQuery = z.strictObject({
  path: z.string().refine(isFilmKitFile, { message: "not a kit file: kit_files of get_film_guide lists them" }).optional()
    .describe("One kit file as kit_files of get_film_guide names it; omitted, the list of files with their size and what each holds"),
});
export type FilmKitQuery = z.infer<typeof filmKitQuery>;

export const filmKit = z.strictObject({
  kit_version: kitVersion,
  files: z.array(z.strictObject({ path: kitPath, text: z.string() })).describe("The file asked for by path; none without a path"),
  index: z.array(z.strictObject({ path: kitPath, bytes: z.number().int().positive(), about: z.string() })).optional()
    .describe("Without a path: every kit file in reading order, its size and what it holds; read each one with path"),
});
export type FilmKit = z.infer<typeof filmKit>;
