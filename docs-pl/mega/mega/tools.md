# Narzędzia dla agentów AI

Lista narzędzi do budowy agentów AI i pracy z nimi, pogrupowanych według zastosowania.

## Spis treści

- [Harnessy agentów](#harnessy-agentów)
- [UI agentów](#ui-agentów)
- [Frameworki do budowy agentów](#frameworki-do-budowy-agentów)
- [Workspace i terminal](#workspace-i-terminal)
- [CLI dla agentów](#cli-dla-agentów)
- [Przeglądarka dla agenta](#przeglądarka-dla-agenta)
- [Sandboxy i izolacja](#sandboxy-i-izolacja)
- [Observability i evale](#observability-i-evale)
- [Runtime, infrastruktura i bezpieczeństwo](#runtime-infrastruktura-i-bezpieczeństwo)
- [Wiedza i współpraca](#wiedza-i-współpraca)
- [Walidacja danych](#walidacja-danych)
- [Standardy i protokoły](#standardy-i-protokoły)

---

## Harnessy agentów

Program prowadzący pętlę agenta: model, narzędzia, kontekst, uprawnienia.

| Narzędzie | Do czego służy |
|---|---|
| **Claude Code** | Harness Anthropic w terminalu – `CLAUDE.md`, skille, hooki, tryb headless (`claude -p`) |
| **Codex** | Harness OpenAI w terminalu, z trybem headless (`codex exec`) |
| **Cursor** | Edytor kodu z wbudowanym agentem; ma też CLI do pracy bez edytora |
| **Pi** | Open-source harness dla modeli wielu dostawców, łatwy do rozszerzania; ma własny interfejs terminalowy |
| **OpenCode** | Open-source harness dla modeli wielu dostawców |
| **Gemini CLI** | Harness Google w terminalu |
| **GitHub Copilot** | Agent w IDE, CLI i jako coding agent pracujący na issues/PR-ach |
| **Aider** | Open-source agent w terminalu, mocno zintegrowany z git |
| **Amp** | Harness agentów kodujących (terminal i edytor) |

## UI agentów

Graficzna nakładka na harness – wątki, diffy i równoległe sesje zamiast gołej linii poleceń.

| Narzędzie | Do czego służy |
|---|---|
| **T3 Code** | Open-source GUI do Claude Code, Codex, OpenCode i innych; nie jest osobnym agentem |
| **Conductor** | Aplikacja do równoległych sesji agentów, każda w osobnym worktree |
| **Claude Code (desktop / web)** | Aplikacje Claude Code poza terminalem |

## Frameworki do budowy agentów

| Narzędzie | Do czego służy |
|---|---|
| **Mastra** | Framework TypeScript z gotową pamięcią i workflowami (suspend/resume) |
| **Claude Agent SDK** | Pętla i narzędzia Claude Code jako biblioteka (TS, Python) |
| **OpenAI Agents SDK** | Lekki framework OpenAI: agenci, handoffy, guardrails |
| **LangGraph** | Agenci jako graf stanów, z checkpointami |
| **Vercel AI SDK** | Biblioteka TypeScript do wywołań modeli, narzędzi i streamingu |
| **Pydantic AI** | Framework Python z typowanym structured output |
| **Google ADK** | Agent Development Kit od Google |

## Workspace i terminal

| Narzędzie | Do czego służy |
|---|---|
| **tmux** | Multiplekser terminala – sesje przeżywają zamknięcie okna |
| **Zellij** | Nowoczesny multiplekser terminala, alternatywa dla tmux |
| **Herdr** | Workspace dla wielu agentów – pane'y, sesje w tle, stan agenta (blocked / idle / working); wersja terminalowa i desktopowa |

## CLI dla agentów

| Narzędzie | Do czego służy |
|---|---|
| **git** | Kontrola wersji – historia, worktree dla workerów, odwracalne zmiany, hooki |
| **gh** (GitHub CLI) | GitHub z terminala – issues, PR-y, API |
| **rg** (ripgrep) | Szybkie wyszukiwanie tekstu w plikach |
| **fd** | Szybkie wyszukiwanie plików |
| **jq** | Odczyt i przekształcanie JSON |
| **npm / pnpm** | Menedżery pakietów Node.js – skrypty i testy |
| **uv** | Szybki menedżer pakietów i środowisk Python |
| **`npx skills`** | Instalacja i aktualizacja pakietów skilli |

## Przeglądarka dla agenta

| Narzędzie | Do czego służy |
|---|---|
| **Playwright MCP** | Sterowanie przeglądarką przez MCP – klikanie, formularze, zrzuty |
| **Chrome DevTools MCP** | Dostęp agenta do DevTools – konsola, sieć, wydajność |

## Sandboxy i izolacja

| Narzędzie | Do czego służy |
|---|---|
| **AgentFS** (Turso) | Warstwa copy-on-write nad projektem – zmiany agenta w SQLite, do przejrzenia i cofnięcia |
| **Docker / devcontainers** | Izolowane, powtarzalne środowisko dla agenta |
| **E2B** | Chmurowe sandboxy do uruchamiania kodu agenta |
| **Daytona** | Chmurowe sandboxy i środowiska dla agentów |

## Observability i evale

| Narzędzie | Do czego służy |
|---|---|
| **Langfuse** | Trace'y agentów, online evals, powiadomienia |
| **Braintrust** | Trace'y i evale agentów |
| **LangSmith** | Trace'y i evale (LangChain) |
| **Arize Phoenix** | Open-source trace'y i evale oparte na OpenTelemetry |
| **Promptfoo** | Evale i red teaming promptów z CLI |
| **Sentry** | Błędy z produkcji; webhook uruchamia agenta (error hunter) |

## Runtime, infrastruktura i bezpieczeństwo

| Narzędzie | Do czego służy |
|---|---|
| **Cloudflare Workers** | Lekki hosting zdalnego serwera MCP |
| **Cloudflare Agents SDK** (Durable Objects) | Runtime agenta: stałe ID, własny SQLite i alarm, jedna instancja |
| **SQLite** | Lekka baza na stan agenta |
| **Tailscale** | Prywatna sieć między serwerami i urządzeniami |
| **ntfy** | Powiadomienia push, np. o prośbach o zgodę |
| **1Password CLI** | Sekrety na żądanie, bez trzymania ich w plikach |

## Wiedza i współpraca

| Narzędzie | Do czego służy |
|---|---|
| **GitHub** | Repozytorium, issues, PR-y, `CODEOWNERS` – źródło pracy i wiedzy |
| **Notion** | Dokumenty dla ludzi, dostępne dla agenta przez MCP |
| **Google Docs / Drive** | Dokumenty dla ludzi, dostępne dla agenta przez MCP |
| **Context7** | Aktualna dokumentacja bibliotek przez MCP |

## Walidacja danych

| Narzędzie | Do czego służy |
|---|---|
| **Zod** | Schematy w TypeScript – structured output, walidacja w evalach |
| **Pydantic** | Schematy w Pythonie – odpowiednik Zoda |

## Standardy i protokoły

| Standard | Do czego służy |
|---|---|
| **MCP** (Model Context Protocol) | Łączenie harnessu z narzędziami i danymi |
| **A2A** (Agent2Agent) | Współpraca niezależnych agentów |
| **OAuth** | Uwierzytelnienie na zdalnym serwerze MCP |
| **`AGENTS.md`** | Wspólny plik instrukcji projektu dla wielu harnessów |
| **Agent Skills** (`SKILL.md`) | Format skilli przenośny między harnessami |
| **OpenTelemetry GenAI** | Wspólny format trace'ów wywołań modeli i agentów |
| **`llms.txt`** | Mapa produktu dla agentów użytkowników |
