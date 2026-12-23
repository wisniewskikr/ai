import config from "../../config.json" with { type: "json" };

export function normalizeName(rawName: string | null): string {
  const singleLineName = (rawName ?? "").replace(/[\s\p{Cc}]+/gu, " ").trim();
  return singleLineName.slice(0, config.maxNameLength) || config.defaultName;
}

export function createGreeting(name: string): string {
  return `Hello, ${name}!`;
}
