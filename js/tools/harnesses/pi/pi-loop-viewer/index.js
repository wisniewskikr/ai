#!/usr/bin/env node
// pi-loop-viewer – czytelny podgląd pętli agenta z `pi --mode json`.
//
// Użycie:
//   pi --mode json "prompt" | node index.js [--live] [--verbose] [--no-color]
//   node index.js [opcje] zapis.jsonl
//
// Bez zewnętrznych zależności. JSONL dzielimy wyłącznie po "\n" (bez readline,
// bo ten traktuje U+2028/U+2029 jako końce linii, a mogą być wewnątrz stringów JSON).

import { createReadStream } from "node:fs";

// ───────────────────────────── opcje ─────────────────────────────

const argv = process.argv.slice(2);
const opts = { verbose: false, live: false, color: undefined, file: undefined };

for (const arg of argv) {
  if (arg === "--verbose" || arg === "-v") opts.verbose = true;
  else if (arg === "--live" || arg === "-l") opts.live = true;
  else if (arg === "--no-color") opts.color = false;
  else if (arg === "--color") opts.color = true;
  else if (arg === "--help" || arg === "-h") {
    process.stdout.write(
      [
        "pi-loop-viewer – podgląd pętli agenta Pi",
        "",
        "Użycie:",
        '  pi --mode json "prompt" | node index.js [opcje]',
        "  node index.js [opcje] plik.jsonl",
        "",
        "Opcje:",
        "  -l, --live      strumieniuj tekst asystenta na żywo (text_delta)",
        "  -v, --verbose   pokazuj surowe zdarzenia (także nieznane)",
        "      --no-color  wyłącz kolory ANSI",
        "  -h, --help      ta pomoc",
        "",
      ].join("\n"),
    );
    process.exit(0);
  } else if (arg.startsWith("-")) {
    process.stderr.write(`Nieznana opcja: ${arg} (zobacz --help)\n`);
    process.exit(2);
  } else if (!opts.file) opts.file = arg;
  else {
    process.stderr.write(`Nadmiarowy argument: ${arg}\n`);
    process.exit(2);
  }
}

const useColor = opts.color ?? (process.stdout.isTTY && !process.env.NO_COLOR);

// ───────────────────────────── kolory / formatowanie ─────────────────────────────

const ansi = (code) => (s) => (useColor ? `\x1b[${code}m${s}\x1b[0m` : String(s));
const c = {
  dim: ansi("2"),
  bold: ansi("1"),
  red: ansi("31"),
  green: ansi("32"),
  yellow: ansi("33"),
  blue: ansi("34"),
  magenta: ansi("35"),
  cyan: ansi("36"),
};

/** 1234567 -> "1 234 567" */
const num = (n) => String(Math.round(n ?? 0)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

/** Polska odmiana: plural(2, "tura", "tury", "tur") -> "tury" */
function plural(n, one, few, many) {
  if (n === 1) return one;
  const d = n % 10;
  const dd = n % 100;
  if (d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14)) return few;
  return many;
}
const count = (n, one, few, many) => `${num(n)} ${plural(n, one, few, many)}`;

const truncate = (s, max) => (s.length > max ? s.slice(0, max - 1) + "…" : s);
const oneLine = (s) => String(s).replace(/\s*[\r\n]+\s*/g, " ⏎ ").trim();

/** Argumenty narzędzia w stylu `{ command: "ls" }` */
function formatArgs(args, max = 160) {
  if (args === undefined) return "";
  if (args === null || typeof args !== "object" || Array.isArray(args)) {
    return truncate(oneLine(JSON.stringify(args)), max);
  }
  const keys = Object.keys(args);
  if (keys.length === 0) return "{}";
  const parts = keys.map((k) => {
    const v = args[k];
    const key = /^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k);
    let val = JSON.stringify(v) ?? String(v);
    if (typeof v === "string" && v.length > 80) val = JSON.stringify(v.slice(0, 79) + "…");
    return `${key}: ${val}`;
  });
  return truncate(`{ ${parts.join(", ")} }`, max);
}

/** Tekst z treści wiadomości (string albo tablica bloków). */
function textOf(content) {
  if (content == null) return "";
  if (typeof content === "string") return content;
  if (!Array.isArray(content)) return "";
  return content
    .map((b) => {
      if (b?.type === "text") return b.text ?? "";
      if (b?.type === "image") return `[obraz ${b.mimeType ?? ""}]`;
      return "";
    })
    .filter(Boolean)
    .join("\n");
}

// ───────────────────────────── wyjście ─────────────────────────────

const out = (s = "") => process.stdout.write(s + "\n");

// Zamknięty potok (np. `| head`) – kończymy po cichu.
process.stdout.on("error", (err) => {
  if (err.code === "EPIPE") process.exit(0);
  throw err;
});

const INDENT = "  ";
const LABEL_W = 11; // szerokość "assistant: "

/** Wypisuje wiadomość z etykietą, kolejne linie wyrównane pod treścią. */
function printLabeled(icon, label, text, colorFn = (s) => s) {
  const head = `${INDENT}${icon} ${(label + ":").padEnd(LABEL_W)}`;
  const pad = " ".repeat(INDENT.length + 3 + LABEL_W);
  const lines = String(text).replace(/\r\n/g, "\n").split("\n");
  out(head + colorFn(lines[0]));
  for (const line of lines.slice(1)) out(pad + colorFn(line));
}
const contPad = " ".repeat(INDENT.length + 3 + LABEL_W);

// ───────────────────────────── stan ─────────────────────────────

const newStats = () => ({ turns: 0, tools: 0, toolErrors: 0, tokens: 0, cost: 0 });

const state = {
  session: newStats(), // cała sesja (wszystkie przebiegi agenta)
  run: newStats(), // bieżący przebieg (agent_start → agent_end)
  agentRuns: 0,
  turnNo: 0,
  /** toolCallId -> { name, args, startedAt } */
  tools: new Map(),
  /** toolCallId -> args z bloku toolCall w wiadomości asystenta (zapasowe źródło argumentów) */
  toolCallArgs: new Map(),
  live: null, // { printed: boolean, atLineStart: boolean } dla bieżącej wiadomości asystenta
  sawAnything: false,
  summaryPrinted: false,
};

function addUsage(usage) {
  if (!usage) return;
  const tokens = usage.totalTokens ?? (usage.input ?? 0) + (usage.output ?? 0) + (usage.cacheRead ?? 0) + (usage.cacheWrite ?? 0);
  const cost = usage.cost?.total ?? 0;
  for (const s of [state.run, state.session]) {
    s.tokens += tokens;
    s.cost += cost;
  }
}

function statsText(s) {
  const parts = [count(s.turns, "tura", "tury", "tur"), count(s.tools, "narzędzie", "narzędzia", "narzędzi")];
  if (s.toolErrors) parts.push(c.red(count(s.toolErrors, "błąd", "błędy", "błędów")));
  parts.push(count(s.tokens, "token", "tokeny", "tokenów"));
  if (s.cost > 0) parts.push(`$${s.cost.toFixed(4)}`);
  return parts.join(", ");
}

/** Kończy ewentualną linię strumieniowanego tekstu, zanim wypiszemy coś innego. */
function breakLive() {
  if (state.live && !state.live.atLineStart) {
    process.stdout.write("\n");
    state.live.atLineStart = true;
  }
}

// ───────────────────────────── obsługa zdarzeń ─────────────────────────────

function handleEvent(ev) {
  state.sawAnything = true;

  if (opts.verbose) {
    breakLive();
    const raw = JSON.stringify(ev);
    out(c.dim(`  · ${truncate(raw, 2000)}`));
    if (state.live) state.live.atLineStart = true;
  }

  switch (ev.type) {
    case "session":
      out(c.bold(`[session] id=${ev.id ?? "?"} cwd=${ev.cwd ?? "?"}`) + c.dim(ev.version != null ? ` v${ev.version}` : ""));
      break;

    case "agent_start":
      state.agentRuns++;
      state.run = newStats();
      out(c.green("▶ agent start"));
      break;

    case "agent_end": {
      breakLive();
      const retry = ev.willRetry ? c.yellow(" – nastąpi ponowienie") : "";
      out(c.green(`■ agent end (${statsText(state.run)})`) + retry);
      state.summaryPrinted = state.agentRuns <= 1;
      break;
    }

    case "agent_settled":
      out(ev.aborted ? c.red("✖ agent settled (przerwano)") : c.dim("✔ agent settled"));
      break;

    case "turn_start":
      state.turnNo++;
      state.run.turns++;
      state.session.turns++;
      out(c.dim(`${INDENT}── tura ${state.turnNo} ──`));
      break;

    case "turn_end":
      // Treść już pokazana w message_end, narzędzia w tool_execution_end.
      break;

    case "message_start":
      onMessageStart(ev.message);
      break;

    case "message_update":
      onMessageUpdate(ev);
      break;

    case "message_end":
      onMessageEnd(ev.message);
      break;

    case "tool_execution_start":
      breakLive();
      state.tools.set(ev.toolCallId, { name: ev.toolName, args: ev.args, startedAt: Date.now() });
      if (opts.live) out(c.dim(`${INDENT}🔧 ${ev.toolName} ${formatArgs(ev.args)} …`));
      break;

    case "tool_execution_update":
      // Wyniki cząstkowe – widoczne tylko w --verbose (surowe zdarzenie).
      break;

    case "tool_execution_end":
      onToolEnd(ev);
      break;

    case "compaction_start":
      breakLive();
      out(c.magenta(`${INDENT}🗜  kompakcja start (powód: ${ev.reason ?? "?"})`));
      break;

    case "compaction_end": {
      breakLive();
      let msg;
      if (ev.result) {
        const r = ev.result;
        msg = `kompakcja ok: ${num(r.tokensBefore)} → ~${num(r.estimatedTokensAfter)} tokenów`;
      } else if (ev.aborted) msg = "kompakcja przerwana";
      else msg = `kompakcja nieudana: ${ev.errorMessage ?? "?"}`;
      if (ev.willRetry) msg += " (ponowienie promptu)";
      out((ev.result ? c.magenta : c.red)(`${INDENT}🗜  ${msg}`));
      break;
    }

    case "auto_retry_start":
      breakLive();
      out(
        c.yellow(
          `${INDENT}↻ ponowienie ${ev.attempt}/${ev.maxAttempts} za ${num(ev.delayMs)} ms` +
            (ev.errorMessage ? ` – ${oneLine(ev.errorMessage)}` : ""),
        ),
      );
      break;

    case "auto_retry_end":
      breakLive();
      out(
        ev.success
          ? c.yellow(`${INDENT}↻ ponowienie udane (próba ${ev.attempt})`)
          : c.red(`${INDENT}↻ ponowienia wyczerpane (próba ${ev.attempt}): ${oneLine(ev.finalError ?? "?")}`),
      );
      break;

    case "summarization_retry_scheduled":
      breakLive();
      out(
        c.yellow(
          `${INDENT}↻ ponowienie podsumowania ${ev.attempt}/${ev.maxAttempts} za ${num(ev.delayMs)} ms` +
            (ev.errorMessage ? ` – ${oneLine(ev.errorMessage)}` : ""),
        ),
      );
      break;

    case "summarization_retry_attempt_start":
      breakLive();
      out(c.yellow(`${INDENT}↻ próba podsumowania (${ev.source ?? "?"}${ev.reason ? `, ${ev.reason}` : ""})`));
      break;

    case "summarization_retry_finished":
      breakLive();
      out(c.yellow(`${INDENT}↻ ponawianie podsumowania zakończone`));
      break;

    case "thinking_level_changed":
      breakLive();
      out(c.dim(`${INDENT}⚙ poziom myślenia: ${ev.level}`));
      break;

    case "session_info_changed":
      breakLive();
      out(c.dim(`${INDENT}⚙ nazwa sesji: ${ev.name ?? "(brak)"}`));
      break;

    default:
      // queue_update, entry_appended i nieznane typy – ignorujemy (w --verbose widać surowe zdarzenie).
      break;
  }
}

function onMessageStart(msg) {
  if (msg?.role !== "assistant") return;
  if (opts.live) state.live = { printed: false, atLineStart: true };
}

function onMessageUpdate(ev) {
  if (!opts.live || !state.live) return;
  const e = ev.assistantMessageEvent;
  if (e?.type !== "text_delta" || !e.delta) return;

  const live = state.live;
  let chunk = e.delta.replace(/\r\n/g, "\n");
  if (!live.printed) {
    process.stdout.write(`${INDENT}🤖 ${"assistant:".padEnd(LABEL_W)}`);
    live.printed = true;
  } else if (live.atLineStart) {
    process.stdout.write(contPad);
  }
  // Wcięcie kolejnych linii; jeśli delta kończy się "\n", wcięcie dopiszemy przy następnej delcie.
  const endsWithNl = chunk.endsWith("\n");
  if (endsWithNl) chunk = chunk.slice(0, -1);
  process.stdout.write(chunk.replace(/\n/g, "\n" + contPad) + (endsWithNl ? "\n" : ""));
  live.atLineStart = endsWithNl;
}

function onMessageEnd(msg) {
  if (!msg) return;

  switch (msg.role) {
    case "user":
      breakLive();
      printLabeled("👤", "user", textOf(msg.content) || c.dim("(pusta wiadomość)"), c.cyan);
      break;

    case "assistant":
      onAssistantEnd(msg);
      break;

    case "toolResult":
      // Wyniki narzędzi pokazujemy przy tool_execution_end.
      break;

    case "custom":
      breakLive();
      if (msg.display !== false) printLabeled("🧩", msg.customType ?? "custom", textOf(msg.content), c.dim);
      break;

    case "bashExecution":
      breakLive();
      out(`${INDENT}💲 ${msg.command}  →  exit ${msg.exitCode ?? "?"}`);
      break;

    case "compactionSummary":
    case "branchSummary":
      breakLive();
      printLabeled("📝", msg.role, truncate(oneLine(msg.summary ?? ""), 200), c.dim);
      break;

    default:
      if (opts.verbose) {
        breakLive();
        printLabeled("❔", msg.role ?? "?", truncate(oneLine(textOf(msg.content)), 200), c.dim);
      }
  }
}

function onAssistantEnd(msg) {
  const content = Array.isArray(msg.content) ? msg.content : [];
  const live = state.live;
  state.live = null;

  addUsage(msg.usage);

  for (const b of content) {
    if (b?.type === "toolCall") state.toolCallArgs.set(b.id, { name: b.name, args: b.arguments });
  }

  const text = content
    .filter((b) => b?.type === "text")
    .map((b) => b.text ?? "")
    .join("\n")
    .trim();
  const thinking = content
    .filter((b) => b?.type === "thinking")
    .map((b) => (b.redacted ? "[zredagowane]" : b.thinking ?? ""))
    .join(" ")
    .trim();
  const toolCalls = content.filter((b) => b?.type === "toolCall");

  if (live?.printed) {
    // Tekst już wypisany na żywo – tylko domykamy linię.
    if (!live.atLineStart) process.stdout.write("\n");
  } else {
    if (thinking && opts.verbose) printLabeled("💭", "thinking", truncate(oneLine(thinking), 300), c.dim);
    if (text) printLabeled("🤖", "assistant", text);
    else if (toolCalls.length) {
      const n = toolCalls.length;
      printLabeled("🤖", "assistant", c.dim(n === 1 ? "(wywołanie narzędzia)" : `(wywołanie ${n} ${plural(n, "narzędzia", "narzędzi", "narzędzi")})`));
    } else if (msg.stopReason !== "error" && msg.stopReason !== "aborted") {
      printLabeled("🤖", "assistant", c.dim("(pusta odpowiedź)"));
    }
  }

  if (msg.stopReason === "error") {
    out(c.red(`${contPad}✖ błąd: ${oneLine(msg.errorMessage ?? "nieznany")}`));
  } else if (msg.stopReason === "aborted") {
    out(c.red(`${contPad}✖ przerwano`));
  } else if (msg.stopReason === "length") {
    out(c.yellow(`${contPad}⚠ ucięto – limit długości odpowiedzi`));
  }

  if (opts.verbose && msg.usage) {
    const u = msg.usage;
    out(
      c.dim(
        `${contPad}↳ ${msg.provider ?? "?"}/${msg.model ?? "?"} · in ${num(u.input)} · out ${num(u.output)}` +
          ` · cache r/w ${num(u.cacheRead)}/${num(u.cacheWrite)} · stop=${msg.stopReason}`,
      ),
    );
  }
}

function onToolEnd(ev) {
  breakLive();
  const started = state.tools.get(ev.toolCallId);
  state.tools.delete(ev.toolCallId);
  const fromCall = state.toolCallArgs.get(ev.toolCallId);
  state.toolCallArgs.delete(ev.toolCallId);

  const name = ev.toolName ?? started?.name ?? fromCall?.name ?? "?";
  const args = started?.args ?? ev.args ?? fromCall?.args;

  state.run.tools++;
  state.session.tools++;
  if (ev.isError) {
    state.run.toolErrors++;
    state.session.toolErrors++;
  }

  const duration =
    ev.durationMs != null ? `${num(ev.durationMs)} ms` : started ? `~${num(Date.now() - started.startedAt)} ms` : "nie uruchomiono";
  const status = ev.isError ? c.red(`błąd, ${duration}`) : c.green(`ok, ${duration}`);
  out(`${INDENT}🔧 ${c.bold(name)} ${c.dim(formatArgs(args))}  →  ${status}`);

  const resultText = textOf(ev.result?.content).trim();
  if (resultText) {
    const lines = resultText.split(/\r?\n/);
    const maxLines = opts.verbose ? 20 : ev.isError ? 3 : 1;
    const shown = lines.slice(0, maxLines).map((l) => truncate(l, 160));
    const more = lines.length > maxLines ? ` (+${num(lines.length - maxLines)} linii)` : "";
    const colorFn = ev.isError ? c.red : c.dim;
    shown.forEach((l, i) => out(colorFn(`${INDENT}   ${i === 0 ? "↳" : " "} ${l}${i === shown.length - 1 ? more : ""}`)));
  }
}

function finish() {
  breakLive();
  for (const [id, t] of state.tools) {
    out(c.yellow(`${INDENT}🔧 ${t.name} ${formatArgs(t.args)}  →  nie zakończono (${id})`));
  }
  if (!state.sawAnything) {
    process.stderr.write("pi-loop-viewer: brak zdarzeń na wejściu (czy użyto `pi --mode json`?)\n");
    return;
  }
  if (state.agentRuns > 1 || !state.summaryPrinted) {
    out(c.bold(`Σ sesja (${count(state.agentRuns, "przebieg", "przebiegi", "przebiegów")} agenta): ${statsText(state.session)}`));
  }
}

// ───────────────────────────── parser JSONL ─────────────────────────────

let lineNo = 0;

function handleLine(line) {
  lineNo++;
  if (line.endsWith("\r")) line = line.slice(0, -1);
  if (line.trim() === "") return;
  let ev;
  try {
    ev = JSON.parse(line);
  } catch (err) {
    breakLive();
    process.stderr.write(`pi-loop-viewer: linia ${lineNo} to nie JSON (${err.message}): ${truncate(line, 120)}\n`);
    return;
  }
  if (!ev || typeof ev !== "object" || typeof ev.type !== "string") {
    if (opts.verbose) out(c.dim(`  · (rekord bez typu) ${truncate(line, 200)}`));
    return;
  }
  try {
    handleEvent(ev);
  } catch (err) {
    process.stderr.write(`pi-loop-viewer: błąd obsługi zdarzenia "${ev.type}" (linia ${lineNo}): ${err.stack ?? err}\n`);
  }
}

const input = opts.file ? createReadStream(opts.file) : process.stdin;
// Strumień bajtów + dekoder UTF-8 w trybie strumieniowym (znaki wielobajtowe mogą być rozcięte między chunkami).
const decoder = new TextDecoder("utf-8");
let buffer = "";

input.on("data", (chunk) => {
  buffer += decoder.decode(chunk, { stream: true });
  let start = 0;
  let nl;
  while ((nl = buffer.indexOf("\n", start)) !== -1) {
    handleLine(buffer.slice(start, nl));
    start = nl + 1;
  }
  buffer = buffer.slice(start);
});

input.on("end", () => {
  buffer += decoder.decode();
  if (buffer.length) handleLine(buffer);
  buffer = "";
  finish();
});

input.on("error", (err) => {
  process.stderr.write(`pi-loop-viewer: błąd odczytu wejścia: ${err.message}\n`);
  process.exit(1);
});
