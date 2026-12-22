# Narzędzia zewnętrzne – fabryka agentów AI

Lista narzędzi do budowy agentów AI i pracy z nimi, pogrupowanych według zastosowania. Kolumna „Sekcje” wskazuje miejsca w [agents-factory.md](./agents-factory.md); „—” oznacza narzędzie spoza przewodnika.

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

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Claude Code** | Harness Anthropic w terminalu – `CLAUDE.md`, skille, hooki, tryb headless (`claude -p`) | 4, 7, 14, 23, 25, 59, 63 |
| **Codex** | Harness OpenAI w terminalu, z trybem headless (`codex exec`) | 7, 63 |
| **Cursor** | Edytor kodu z wbudowanym agentem; ma też CLI do pracy bez edytora | 7 |
| **Pi** | Open-source harness dla modeli wielu dostawców, łatwy do rozszerzania; ma własny interfejs terminalowy | 7, 8, 26, 59 |
| **OpenCode** | Open-source harness dla modeli wielu dostawców | 8 |
| **Gemini CLI** | Harness Google w terminalu | — |
| **GitHub Copilot** | Agent w IDE, CLI i jako coding agent pracujący na issues/PR-ach | — |
| **Aider** | Open-source agent w terminalu, mocno zintegrowany z git | — |
| **Amp** | Harness agentów kodujących (terminal i edytor) | — |

## UI agentów

Graficzna nakładka na harness – wątki, diffy i równoległe sesje zamiast gołej linii poleceń.

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **T3 Code** | Open-source GUI do Claude Code, Codex, OpenCode i innych; nie jest osobnym agentem | — |
| **Conductor** | Aplikacja do równoległych sesji agentów, każda w osobnym worktree | — |
| **Claude Code (desktop / web)** | Aplikacje Claude Code poza terminalem | — |

## Frameworki do budowy agentów

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Mastra** | Framework TypeScript z gotową pamięcią i workflowami (suspend/resume) | 26, 28 |
| **Claude Agent SDK** | Pętla i narzędzia Claude Code jako biblioteka (TS, Python) | — |
| **OpenAI Agents SDK** | Lekki framework OpenAI: agenci, handoffy, guardrails | — |
| **LangGraph** | Agenci jako graf stanów, z checkpointami | — |
| **Vercel AI SDK** | Biblioteka TypeScript do wywołań modeli, narzędzi i streamingu | — |
| **Pydantic AI** | Framework Python z typowanym structured output | — |
| **Google ADK** | Agent Development Kit od Google | — |

## Workspace i terminal

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **tmux** | Multiplekser terminala – sesje przeżywają zamknięcie okna | 32, 61 |
| **Zellij** | Nowoczesny multiplekser terminala, alternatywa dla tmux | 32, 61 |
| **Herdr** | Workspace dla wielu agentów – pane'y, sesje w tle, stan agenta (blocked / idle / working); wersja terminalowa i desktopowa | 32, 61 |

## CLI dla agentów

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **git** | Kontrola wersji – historia, worktree dla workerów, odwracalne zmiany, hooki | 4, 7, 32, 60, 63, 64, 66, 76 |
| **gh** (GitHub CLI) | GitHub z terminala – issues, PR-y, API | 20, 63 |
| **rg** (ripgrep) | Szybkie wyszukiwanie tekstu w plikach | 20 |
| **fd** | Szybkie wyszukiwanie plików | — |
| **jq** | Odczyt i przekształcanie JSON | — |
| **npm / pnpm** | Menedżery pakietów Node.js – skrypty i testy | 23, 25 |
| **uv** | Szybki menedżer pakietów i środowisk Python | — |
| **`npx skills`** | Instalacja i aktualizacja pakietów skilli | 59 |

## Przeglądarka dla agenta

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Playwright MCP** | Sterowanie przeglądarką przez MCP – klikanie, formularze, zrzuty | — |
| **Chrome DevTools MCP** | Dostęp agenta do DevTools – konsola, sieć, wydajność | — |

## Sandboxy i izolacja

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **AgentFS** (Turso) | Warstwa copy-on-write nad projektem – zmiany agenta w SQLite, do przejrzenia i cofnięcia | 60 |
| **Docker / devcontainers** | Izolowane, powtarzalne środowisko dla agenta | — |
| **E2B** | Chmurowe sandboxy do uruchamiania kodu agenta | — |
| **Daytona** | Chmurowe sandboxy i środowiska dla agentów | — |

## Observability i evale

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Langfuse** | Trace'y agentów, online evals, powiadomienia | 38, 58 |
| **Braintrust** | Trace'y i evale agentów | 38 |
| **LangSmith** | Trace'y i evale (LangChain) | — |
| **Arize Phoenix** | Open-source trace'y i evale oparte na OpenTelemetry | — |
| **Promptfoo** | Evale i red teaming promptów z CLI | — |
| **Sentry** | Błędy z produkcji; webhook uruchamia agenta (error hunter) | 52 |

## Runtime, infrastruktura i bezpieczeństwo

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Cloudflare Workers** | Lekki hosting zdalnego serwera MCP | 21 |
| **Cloudflare Agents SDK** (Durable Objects) | Runtime agenta: stałe ID, własny SQLite i alarm, jedna instancja | 56 |
| **SQLite** | Lekka baza na stan agenta | 56 |
| **Tailscale** | Prywatna sieć między serwerami i urządzeniami | 56 |
| **ntfy** | Powiadomienia push, np. o prośbach o zgodę | 56 |
| **1Password CLI** | Sekrety na żądanie, bez trzymania ich w plikach | 56 |

## Wiedza i współpraca

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **GitHub** | Repozytorium, issues, PR-y, `CODEOWNERS` – źródło pracy i wiedzy | 9, 48, 63, 68 |
| **Notion** | Dokumenty dla ludzi, dostępne dla agenta przez MCP | 9, 11 |
| **Google Docs / Drive** | Dokumenty dla ludzi, dostępne dla agenta przez MCP | 9, 11 |
| **Context7** | Aktualna dokumentacja bibliotek przez MCP | — |

## Walidacja danych

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Zod** | Schematy w TypeScript – structured output, walidacja w evalach | 27, 39 |
| **Pydantic** | Schematy w Pythonie – odpowiednik Zoda | — |

## Standardy i protokoły

| Standard | Do czego służy | Sekcje |
|---|---|---|
| **MCP** (Model Context Protocol) | Łączenie harnessu z narzędziami i danymi | 8, 20, 21, 22, 59, 75 |
| **A2A** (Agent2Agent) | Współpraca niezależnych agentów | 34, 35 |
| **OAuth** | Uwierzytelnienie na zdalnym serwerze MCP | 21 |
| **`AGENTS.md`** | Wspólny plik instrukcji projektu dla wielu harnessów | — |
| **Agent Skills** (`SKILL.md`) | Format skilli przenośny między harnessami | — |
| **OpenTelemetry GenAI** | Wspólny format trace'ów wywołań modeli i agentów | — |
| **`llms.txt`** | Mapa produktu dla agentów użytkowników | 75 |
