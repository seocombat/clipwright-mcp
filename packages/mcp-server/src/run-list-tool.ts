import type { McpServer } from "@modelcontextprotocol/server";
import type { ClipwrightClient } from "@clipwright/sdk";
import { RUN_LIST_MAX_LIMIT, RUN_LIST_STATES, type RunListQuery } from "@clipwright/core";
import { z } from "zod";

import { withFailureReport } from "./format.js";

export const RUN_LIST_TOOL_PAGE = 10;

export const LIST_RUNS_DESCRIPTION = `Free. This account's runs, newest first, ${RUN_LIST_TOOL_PAGE} a page: run_id, kind (the tool that started it), ` +
  "state, credits, length, file_url while the file lives, about (the head of its script, prompt or link) and read (the tool that reads it " +
  "whole). Filter by kind and state; next_cursor continues. Finds a run from an earlier session.";

export function registerRunListTool(server: McpServer, client: ClipwrightClient): void {
  server.registerTool("list_runs", {
    title: "List runs",
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    description: LIST_RUNS_DESCRIPTION,
    inputSchema: {
      kind: z.string().min(1).optional().describe("A tool name, such as make_faceless"),
      state: z.enum(RUN_LIST_STATES).optional(),
      limit: z.number().int().min(1).max(RUN_LIST_MAX_LIMIT).optional(),
      cursor: z.string().min(1).optional(),
    },
  }, async query => withFailureReport(async () => ({ content: [{ type: "text" as const,
    text: JSON.stringify(await client.listRuns({ ...query, limit: query.limit ?? RUN_LIST_TOOL_PAGE } as RunListQuery)) }] })));
}
