export const AGENT_RULES = {
  goAhead: "get the user's go-ahead",
  estimate: "Its price is an estimate: the charge follows the finished video's measured length, above or below it; say so before the run.",
  ceiling: "Its total is the most the video can cost: the charge counts what is made and delivered.",
  ways: "show each with its price and let the user pick; an estimate is not a go-ahead",
  photo: "A photo attached in chat never reaches Clipwright",
  openings: "For several videos, never repeat an opening line.",
  links: "A finished file's link expires after 7 days: tell the user to download it.",
} as const;
export type AgentRule = keyof typeof AGENT_RULES;

export const AGENT_RULE_TOOLS: Readonly<Record<Exclude<AgentRule, "goAhead">, readonly string[]>> = {
  estimate: ["quote_ugc"],
  ceiling: ["quote_faceless"],
  ways: ["quote_faceless"],
  photo: ["create_upload"],
  openings: ["quote_ugc", "quote_faceless"],
  links: ["get_run"],
};
