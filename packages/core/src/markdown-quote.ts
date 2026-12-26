export function quotePlain(text: string, max = 90): string {
  const chars = Array.from(text.replace(/[“”]/g, "'").replace(/\s+/g, " ").replace(/\|/g, "/").trim());
  if (chars.length === 0) return "—";
  return `“${chars.length > max ? `${chars.slice(0, max - 1).join("")}…` : chars.join("")}”`;
}

export const escapeMarkdown = (text: string): string =>
  text.replace(/[\\`*_[\]()<>#!~@]|:(?=\/\/)|&(?=#?[a-z0-9]+;)/gi, "\\$&").replace(/(www)\./gi, "$1\\.");

export const quoteThirdParty = (text: string, max = 90): string => escapeMarkdown(quotePlain(text, max));
