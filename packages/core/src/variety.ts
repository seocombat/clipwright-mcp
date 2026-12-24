import { z } from "zod";
import { themeSeedHash } from "./skill-theme.js";

export const VARIETY_GUIDES = ["ad", "story", "list", "cartoon"] as const;
export type VarietyGuide = (typeof VARIETY_GUIDES)[number];

export const HERO_PAIR_VOICE = /, voice (narrator_[a-z_]+)$/u;

export const VARIETY_AXES = {
  ad: {
    hook_shape: ["Bag POV", "Product reveal", "Enter close", "Jump into frame", "Hand over mouth", "Walking remark", "Ground pickup",
      "Result first", "Process first"],
    hero: ["a woman in her 20s or 30s, voice narrator_en_kind_girl", "a woman in her 40s or 50s, voice narrator_en_wise_lady",
      "a man in his 20s or 30s, voice narrator_en_brisk_man", "a man in his 40s or 50s, voice narrator_en_brisk_man",
      "a man in his 60s or older, voice narrator_en_storyteller"],
    voice_layout: ["on_camera", "split", "narrator"],
    light: ["warm window light from the side", "soft overcast daylight", "bright daylight", "low late-afternoon sun", "a clean studio key"],
    caption_style: ["outline", "banner", "badge"],
    caption_emphasis: ["the spoken word boxed", "2 to 4 words, no box"],
  },
  story: { look: ["cinematic_photo", "painted_storybook", "graphic_novel", "documentary_archive", "miniature_diorama", "silhouette",
    "folk_woodcut", "editorial_collage", "mannequin", "gouache_dread", "ink_manga"] },
  list: { look: ["photo_chapters", "type_cards", "paper_cut", "desk_top_down", "archive_callouts", "myth_fact_cards", "editorial_collage"] },
  cartoon: { look: ["flat_2d", "paper_puppet", "chalkboard_doodle", "anime_cel", "watercolor_kids", "sticker_pop", "cgi_3d"] },
} as const satisfies Record<VarietyGuide, Record<string, readonly string[]>>;

export function isVarietyGuide(guide: string): guide is VarietyGuide {
  return (VARIETY_GUIDES as readonly string[]).includes(guide);
}

export const VARIETY_RECENT_MAX = 3;

export function varietyOrder(seed: string, axis: string, options: readonly string[], recent: readonly string[] = []): string[] {
  const keyed = options.map(option => ({ option, key: themeSeedHash(`${seed}:${axis}:${option}`) }));
  const order = keyed.sort((a, b) => a.key - b.key || (a.option < b.option ? -1 : 1)).map(entry => entry.option);
  const same = axis === "hero" ? (entry: string) => entry.split(", voice ", 1)[0]!.toLowerCase() : (entry: string) => entry;
  const used = [...new Set(recent.flatMap(entry => options.find(option => same(option) === same(entry)) ?? []))].reverse();
  return [...order.filter(entry => !used.includes(entry)), ...used];
}

export const BRAND_KEPT_AXES: Readonly<Partial<Record<VarietyGuide, readonly string[]>>> = { ad: ["hero"] };

export const heroEntry = (hero: { person: string; voice: string }): string => `${hero.person}, voice ${hero.voice}`;

export function varietyMenus(guide: VarietyGuide, seed: string, used: Readonly<Record<string, readonly string[]>> = {},
  brandSeed?: string, keptHero?: string): GuideVariety["menus"] {
  const kept = brandSeed === undefined ? [] : BRAND_KEPT_AXES[guide] ?? [];
  return Object.entries(VARIETY_AXES[guide] as Readonly<Record<string, readonly string[]>>).map(([axis, options]) => {
    if (brandSeed === undefined || !kept.includes(axis)) return { axis, order: varietyOrder(seed, axis, options, used[axis] ?? []) };
    const order = varietyOrder(brandSeed, axis, options);
    return { axis, order: axis === "hero" && keptHero ? [keptHero, ...order.filter(entry => entry !== keptHero)] : order, kept: true as const };
  });
}

export function hookShapeOf(shot: string | null | undefined): string | null {
  const text = (shot ?? "").trim().replace(/^hook\s*[:=-]\s*/iu, "").toLowerCase();
  const names = [...VARIETY_AXES.ad.hook_shape].sort((a, b) => b.length - a.length);
  return names.find(name => text.startsWith(name.toLowerCase()) && !/[\p{L}\p{N}]/u.test(text.charAt(name.length))) ?? null;
}

export const guideVariety = z.strictObject({
  menus: z.array(z.strictObject({
    axis: z.string().min(1).describe("The menu: hook_shape, hero (a hero and the voice pinned to it), voice_layout, light, caption_style, " +
      "caption_emphasis or look"),
    order: z.array(z.string().min(1)).min(1).describe("Its entries in the order to try them for this video"),
    kept: z.literal(true).optional().describe("The saved brand's own: the same in every video, its pick tagged [default]; another only when the user asks"),
  })),
  recent: z.array(z.strictObject({
    kind: z.enum(["ad", "faceless"]),
    saved_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe("When its plan was saved"),
    finished: z.boolean().describe("Whether its video is rendered"),
    made_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe("When its video was rendered"),
    hook_shape: z.string().nullable().optional().describe("The ad's hook shape, read from the start of slot 1's shot; null when it names none"),
    format: z.string().optional(),
    look: z.string().nullable().optional(),
  })).max(VARIETY_RECENT_MAX).optional().describe("The account's latest saved videos, finished or not, newest first"),
}).describe("Your defaults' order for this account's next video: in each menu take the first entry that fits the brief and the user's " +
  "words, for the k-th video of one request the k-th that fits, and tag it [rotated]");
export type GuideVariety = z.infer<typeof guideVariety>;
