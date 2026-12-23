import { appendFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import config from "../../config.json" with { type: "json" };

type LogLevel = "INFO" | "WARN" | "ERROR";

const projectRoot = resolve(import.meta.dirname, "../..");
const logFile = resolve(projectRoot, config.logFile);

mkdirSync(dirname(logFile), { recursive: true });

function formatTimestamp(date: Date): string {
  // The Swedish locale formats dates as YYYY-MM-DD HH:mm:ss.
  return date.toLocaleString("sv-SE");
}

export function log(level: LogLevel, message: string): void {
  const line = `[${formatTimestamp(new Date())}] [${level}] ${message}`;
  console.log(line);
  appendFileSync(logFile, `${line}\n`);
}
