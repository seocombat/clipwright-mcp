import type { McpServer } from '@modelcontextprotocol/server';
import type { ClipwrightClient } from '@clipwright/sdk';
import { presenterRequestShape, priceLine, type PriceEntry } from '@clipwright/core';
import { WORKFLOW_METHODS, workflowToolInputs, WORKFLOW_TOOL_DESCRIPTIONS } from '@clipwright/core/workflows';
import { formatGetRun, withFailureReport, type McpToolResponse } from './format.js';

const json = (value: unknown): McpToolResponse => ({ content: [{ type: 'text', text: JSON.stringify(value) }] });
const toolConfig = (prices: readonly PriceEntry[]) => <Name extends keyof typeof workflowToolInputs>(name: Name, title: string, readOnlyHint: boolean) => ({
    title, description: [WORKFLOW_TOOL_DESCRIPTIONS[name], priceLine(name, prices)].filter((part) => part !== null).join(' '),
    inputSchema: workflowToolInputs[name],
    annotations: { readOnlyHint, destructiveHint: false, openWorldHint: false },
});
const needsPresenter = (document: { method: { method_id: string }; brief: { native?: { skill: string } | undefined } }): boolean =>
    document.brief.native?.skill === 'make_ugc' ||
    WORKFLOW_METHODS.some(method => method.id === document.method.method_id && method.binding.skill === 'make_ugc');
export function registerWorkflowTools(server: McpServer, client: ClipwrightClient, prices: readonly PriceEntry[],
    refusePresenter: (words: string | undefined) => McpToolResponse | undefined): void {
    const config = toolConfig(prices);
    server.registerTool('list_workflows', config('list_workflows', 'List workflow methods', true),
        async () => withFailureReport(async () => json(await client.listWorkflows())));
    server.registerTool('get_workflow', config('get_workflow', 'Read a workflow method', true),
        async ({ method_id }) => withFailureReport(async () => json(await client.getWorkflow(method_id))));
    server.registerTool('prepare_workflow_plan', { ...config('prepare_workflow_plan', 'Create or save a workflow plan', false),
        inputSchema: workflowToolInputs.prepare_workflow_plan.safeExtend(presenterRequestShape) },
        async ({ document, plan_id, base_version, presenter_request }) => withFailureReport(async () =>
            (needsPresenter(document) ? refusePresenter(presenter_request) : undefined) ?? json(plan_id === undefined
            ? await client.createWorkflowPlan({ document })
            : await client.saveWorkflowPlan(plan_id, { document, base_version: base_version! }))));
    server.registerTool('plan_reference_remake', { ...config('plan_reference_remake', 'Compile a reference remake plan', false),
        inputSchema: workflowToolInputs.plan_reference_remake.safeExtend(presenterRequestShape) },
        async ({ presenter_request, ...request }) => withFailureReport(async () =>
            refusePresenter(presenter_request) ?? json(await client.planReferenceRemake(request))));
    server.registerTool('get_workflow_plan', config('get_workflow_plan', 'Read a workflow plan', true),
        async ({ plan_id }) => withFailureReport(async () => json(await client.getWorkflowPlan(plan_id))));
    server.registerTool('approve_workflow_plan', config('approve_workflow_plan', 'Approve a workflow revision', false),
        async ({ plan_id, ...approval }) => withFailureReport(async () => json(await client.approveWorkflowPlan(plan_id, approval))));
    server.registerTool('quote_workflow_plan', config('quote_workflow_plan', 'Quote a workflow run', true),
        async ({ plan_id }) => withFailureReport(async () => json(await client.quoteWorkflowPlan(plan_id))));
    server.registerTool('run_workflow_plan', config('run_workflow_plan', 'Start a paid workflow run', false),
        async ({ plan_id, ...request }) => withFailureReport(async () => {
            const launched = await client.runWorkflowPlan(plan_id, request);
            return formatGetRun(launched.run, launched.receipt);
        }));
}
