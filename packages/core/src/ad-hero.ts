import { z } from "zod";
import { assetId } from "./asset-identity.js";

export const AD_HERO_SOURCES = ["rotated", "default", "asked for", "user's own"] as const;
const MANY_PEOPLE = /\b(?:women|men|people|persons|heroes|heroines|presenters|girls|boys|guys|couple|family|friends)\b/iu;

export const adHero = z.strictObject({
  person: z.string().trim().min(1).max(200).refine(text => !MANY_PEOPLE.test(text), "one person; each ad records its own hero")
    .describe("One person, as cast"),
  voice: z.string().trim().min(1).max(200).describe("The narrator's voice id, or the words for their on-camera voice"),
  source: z.enum(AD_HERO_SOURCES).describe("Its lock-line tag"),
  asset_id: assetId.optional().describe("The user's own photo of them"),
  narrator: z.string().trim().min(1).max(200).optional().describe("In split: the off-screen narrator's voice id"),
});
export type AdHero = z.infer<typeof adHero>;
export const storedAdHero = z.object(adHero.shape);
