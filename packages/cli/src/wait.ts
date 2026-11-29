import { closeSync, openSync, rmSync, renameSync, writeFileSync } from "node:fs";

import { FAILED_STATE, isTerminal, RUN_WAIT_MAX_SECONDS } from "@clipwright/core";
import { ClipwrightApiError, type ClipwrightClient } from "@clipwright/sdk";
import { Option, type Command } from "commander";

import { commandLine, fail, note } from "./output.js";

export type WaitKind = "run" | "film" | "trend" | "analysis" | "creator";

export const READ_COMMAND: Record<WaitKind, string> = {
  run: "get-run", film: "get-film-run", trend: "get-trend-search", analysis: "get-reference-analysis", creator: "get-creator-profile",
};

export const DEFAULT_WAIT_SECONDS = 600;
const POLL_MS = 5_000;

export interface WaitOptions { wait?: boolean; timeout?: number; output?: string }

export function withWaitOptions(command: Command, output: boolean): Command {
  command
    .option("--wait", "wait until it succeeds or fails, then print it")
    .addOption(new Option("--timeout <seconds>", `how long --wait waits (default ${DEFAULT_WAIT_SECONDS}); the work goes on after it`)
      .argParser(parseSeconds));
  if (output) command.option("--output <path>", "wait, then save the delivered file here");
  return command;
}

function parseSeconds(raw: string): number {
  const parsed = Number.parseInt(raw, 10);
  if (!/^[1-9]\d*$/.test(raw) || !Number.isSafeInteger(parsed)) {
    fail({ code: "invalid_value", message: `--timeout expects a whole number of seconds, 1 or more, got ${raw}`,
      fix: ["Pass --timeout a whole number of seconds, for example --timeout 900."] });
  }
  return parsed;
}

type Readable = { state: string };

function reader(sdk: ClipwrightClient, kind: WaitKind, id: string, waitSeconds: number): Promise<Readable> {
  switch (kind) {
    case "run": return sdk.getRun(id, { wait_seconds: waitSeconds });
    case "film": return sdk.getFilmRun(id);
    case "trend": return sdk.getTrendSearch(id, { wait_seconds: waitSeconds });
    case "analysis": return sdk.getReferenceAnalysis(id, { wait_seconds: waitSeconds });
    case "creator": return sdk.getCreatorProfile(id, { wait_seconds: waitSeconds });
  }
}

const DEADLINE = Symbol("deadline");

async function readBefore<T>(read: Promise<T>, ms: number): Promise<T | typeof DEADLINE> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const expired = new Promise<typeof DEADLINE>((resolve) => { timer = setTimeout(() => resolve(DEADLINE), ms); });
  try {
    return await Promise.race([read, expired]);
  } finally {
    clearTimeout(timer);
  }
}

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export async function waitUntilDone<T extends Readable>(sdk: ClipwrightClient, kind: WaitKind, id: string, first: T,
  timeoutSeconds = DEFAULT_WAIT_SECONDS): Promise<T> {
  const deadline = Date.now() + timeoutSeconds * 1000;
  let current = first;
  let seen = current.state;
  let quick = false;
  while (!isTerminal(current.state)) {
    const left = deadline - Date.now();
    if (left <= 0) {
      const resume = commandLine([READ_COMMAND[kind], id, "--wait"]);
      fail({ code: "wait_timeout", retryable: true, resume, details: { id, state: current.state },
        message: `${id} is still ${current.state} after ${timeoutSeconds} s; it goes on without this command`,
        fix: [`Run ${resume} to keep waiting; nothing was cancelled and nothing more is charged.`] });
    }
    const serverWait = Math.min(RUN_WAIT_MAX_SECONDS, Math.floor(left / 1000));
    if (kind === "film" || serverWait < 1 || quick) await sleep(Math.min(POLL_MS, left));
    const asked = Date.now();
    try {
      const answer = await readBefore(reader(sdk, kind, id, Math.max(serverWait, 0)), Math.max(deadline - Date.now(), 0));
      if (answer === DEADLINE) continue;
      current = answer as T;
      quick = Date.now() - asked < 1_000;
    } catch (error) {
      if (!(error instanceof ClipwrightApiError) || !error.retryable) throw error;
      await sleep(Math.min(Math.max(POLL_MS, (error.retryAfterSeconds ?? 0) * 1000), Math.max(deadline - Date.now(), 0)));
      continue;
    }
    if (current.state !== seen) {
      seen = current.state;
      note(`state: ${current.state}`);
    }
  }
  return current;
}

export function failIfFailed(id: string, read: Readable & { error?: unknown; credits_charged?: unknown }, again: string): void {
  if (read.state !== FAILED_STATE) return;
  const reason = typeof read.error === "string" ? read.error : read.error !== null && typeof read.error === "object" &&
    "message" in read.error ? String((read.error as { message: unknown }).message) : "it failed";
  fail({ code: "run_failed", message: `${id} failed: ${reason}`, run: read,
    details: { id, credits_charged: read.credits_charged ?? null }, fix: [again] });
}

export async function saveFile(url: string, path: string, resume: string): Promise<void> {
  const part = `${path}.part-${process.pid}`;
  let created = false;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(300_000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    const fd = openSync(part, "wx");
    created = true;
    try {
      writeFileSync(fd, bytes);
    } finally {
      closeSync(fd);
    }
    renameSync(part, path);
  } catch (error) {
    if (created) rmSync(part, { force: true });
    fail({ code: "download_failed", retryable: true, resume,
      message: `the file could not be saved to ${path}: ${error instanceof Error ? error.message : String(error)}`,
      fix: [`Run ${resume} to read a fresh link and save it again; the delivered file is kept for 7 days.`] });
  }
  note(`saved ${path}`);
}
