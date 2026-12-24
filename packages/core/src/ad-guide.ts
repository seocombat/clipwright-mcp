import { z } from "zod";
import { brandGuideBlock, brandRulesBlock } from "./design.js";
import { guideCatalog } from "./film-guide.js";
import { guideVariety } from "./variety.js";


export const AD_GUIDE_PATH = "/v1/ad-guide";

export const AD_GUIDE_SECTION_IDS = ["workflow", "phone_clip", "ad_scenes", "multi_shot", "ugc", "order", "script", "product_sheet", "photo_edit", "hero", "location", "props", "states", "board", "models",
  "motion_test", "shot_list", "devices", "takes", "audit", "repair", "edit", "final_check", "spend"] as const;
export type AdGuideSectionId = (typeof AD_GUIDE_SECTION_IDS)[number];

export const adGuideQuery = z.strictObject({
  section: z.enum(AD_GUIDE_SECTION_IDS).optional()
    .describe("One part of the guide, whole: workflow (the format and its questions), phone_clip (the default ad: a clip that " +
      "looks filmed on a phone), ad_scenes (that clip as a skit, a street interview or a podcast clip), multi_shot (an ad made shot by shot), ugc (the make_ugc rules) or one step of the multi-shot ad. Without it you get workflow and a list of the other sections"),
});
export type AdGuideQuery = z.infer<typeof adGuideQuery>;

export const adGuide = z.strictObject({
  brand: brandGuideBlock.optional(),
  brand_rules: brandRulesBlock.optional(),
  guide: z.string().min(1).describe("The ad guide, Markdown. Without section: the workflow (section workflow), then every other " +
    "section's id and title. With section: that part"),
  version: z.string().regex(/^[a-f0-9]{12}$/).optional().describe("The guide's version: it changes whenever any part of the guide does"),
  guides: guideCatalog.optional(),
  variety: guideVariety.optional(),
});
export type AdGuide = z.infer<typeof adGuide>;
