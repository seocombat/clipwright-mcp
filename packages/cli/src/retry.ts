import { ClipwrightApiError, ClipwrightResponseError } from "@clipwright/sdk";

import { note } from "./output.js";

export const START_RESENDS = 2;
export const START_RESEND_MAX_PAUSE_S = 30;
const RESEND_PAUSES_MS = [2_000, 5_000] as const;

const pause = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

function resendPauseMs(error: unknown, resend: number): number | undefined {
  const base = RESEND_PAUSES_MS[Math.min(resend, RESEND_PAUSES_MS.length - 1)]!;
  if (error instanceof ClipwrightResponseError) return error.mayHaveTakenEffect && !error.deliveryConfirmed ? base : undefined;
  if (!(error instanceof ClipwrightApiError) || !error.retryable) return undefined;
  const seconds = error.retryAfterSeconds;
  if (seconds !== undefined && seconds > START_RESEND_MAX_PAUSE_S) return undefined;
  return Math.max(base, (seconds ?? 0) * 1000);
}

export async function startWithResend<T>(start: () => Promise<T>, wait: (ms: number) => Promise<void> = pause): Promise<T> {
  for (let resend = 0; ; resend += 1) {
    try {
      return await start();
    } catch (error) {
      const ms = resend < START_RESENDS ? resendPauseMs(error, resend) : undefined;
      if (ms === undefined) throw error;
      const seconds = Math.round(ms / 1000);
      note(error instanceof ClipwrightResponseError
        ? `no answer to the start yet; sending it again with the same idempotency key in ${seconds} s`
        : `the server asked to try again; sending the start again with the same idempotency key in ${seconds} s`);
      await wait(ms);
    }
  }
}
