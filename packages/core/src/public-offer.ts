import { z } from "zod";

export const PUBLIC_OFFER_PATH = "/v1/public/offer";

const credits = z.number().int().nonnegative();
const cents = z.number().int().nonnegative();

export const publicOfferResponse = z.strictObject({
  updated_at: z.iso.date(),
  currency: z.literal("usd"),
  trial: z.strictObject({ credits }),
  packs: z.array(z.strictObject({ credits: credits.positive(), price_cents: cents.positive() })).min(1),
  plans: z.array(z.strictObject({
    id: z.string().min(1),
    monthly_credits: credits.positive(),
    monthly_price_cents: cents.positive(),
    yearly_price_cents: cents.positive(),
  })).min(1),
  video: z.strictObject({
    credits_per_second_from: credits.positive(),
    credits_per_second_default: credits.positive(),
    minimum_credits: credits,
  }),
  pack_credits_expire: z.boolean(),
  plan_credits_carry_over: z.boolean(),
  retention_days: z.number().int().positive(),
  default_output: z.strictObject({ width: z.number().int().positive(), height: z.number().int().positive() }),
});
export type PublicOfferResponse = z.infer<typeof publicOfferResponse>;

export const publicOfferRead = z.looseObject({
  updated_at: z.string().min(1),
  currency: z.string().min(1),
  trial: z.looseObject({ credits }),
  packs: z.array(z.looseObject({ credits, price_cents: cents })),
  plans: z.array(z.looseObject({ id: z.string().min(1), monthly_credits: credits, monthly_price_cents: cents, yearly_price_cents: cents })),
  video: z.looseObject({ credits_per_second_from: credits, credits_per_second_default: credits, minimum_credits: credits }),
  pack_credits_expire: z.boolean().optional(),
  plan_credits_carry_over: z.boolean().optional(),
  retention_days: z.number().int().nonnegative(),
  default_output: z.looseObject({ width: z.number().int().positive(), height: z.number().int().positive() }),
});
export type PublicOfferRead = z.infer<typeof publicOfferRead>;
