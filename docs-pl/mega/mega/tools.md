# Narzędzia zewnętrzne – fabryka agentów AI

Lista narzędzi zewnętrznych wymienionych w [agents-factory.md](./agents-factory.md), pogrupowanych według zastosowania.

## Spis treści

- [Harnessy agentów](#harnessy-agentów)
- [Frameworki do budowy agentów](#frameworki-do-budowy-agentów)
- [Workspace i terminal](#workspace-i-terminal)
- [CLI dla agentów](#cli-dla-agentów)
- [Observability i błędy](#observability-i-błędy)
- [Runtime, infrastruktura i bezpieczeństwo](#runtime-infrastruktura-i-bezpieczeństwo)
- [Wiedza i współpraca](#wiedza-i-współpraca)
- [Walidacja danych](#walidacja-danych)
- [Standardy i protokoły](#standardy-i-protokoły)

---

## Harnessy agentów

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Claude Code** | Harness Anthropic – prowadzi pętlę agenta w terminalu, obsługuje `CLAUDE.md`, skille, hooki i tryb headless (`claude -p`) | 4, 7, 14, 23, 25, 59, 63 |
| **Codex** | Harness OpenAI do pracy z agentem w terminalu, z trybem headless (`codex exec`) | 7, 63 |
| **Cursor** | Edytor kodu z wbudowanym agentem AI | 7 |
| **Pi** | Open-source harness obsługujący modele wielu dostawców, do rozszerzania | 7, 8, 26, 59 |
| **OpenCode** | Open-source harness obsługujący modele wielu dostawców | 8 |

## Frameworki do budowy agentów

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Mastra** | Framework TypeScript do budowy własnych agentów z gotową pamięcią i workflowami (suspend/resume) | 26, 28 |

## Workspace i terminal

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **tmux** | Multiplekser terminala – sesje i pane'y przeżywają zamknięcie okna | 32, 61 |
| **Zellij** | Nowoczesny multiplekser terminala, alternatywa dla tmux | 32, 61 |
| **Herdr** | Workspace do trzymania pane'ów i procesów agentów obok Main | 32, 61 |

## CLI dla agentów

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **git** | System kontroli wersji – historia zmian, worktree dla workerów, odwracalne zmiany, hooki przed commitem | 4, 7, 32, 60, 63, 64, 66, 76 |
| **gh** (GitHub CLI) | Obsługa GitHuba z terminala (issues, PR-y) – model zna go z treningu | 20, 63 |
| **rg** (ripgrep) | Szybkie wyszukiwanie tekstu w plikach (grep) | 20 |
| **npm / pnpm** | Menedżery pakietów Node.js; uruchamiają testy i bramkę przed commitem | 23, 25 |
| **`npx skills`** | Instalacja i aktualizacja pakietów skilli | 59 |
| **`npx kody ship-pr`** | Przykładowy deterministyczny program prowadzący PR od draftu do wdrożenia | 50 |

## Observability i błędy

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Langfuse** | Zapis trace'ów agentów, online evals i powiadomienia o problemach | 38, 58 |
| **Braintrust** | Platforma do trace'ów i evali agentów | 38 |
| **Sentry** | Zbieranie błędów z produkcji; webhook uruchamia agenta (error hunter) | 52 |

## Runtime, infrastruktura i bezpieczeństwo

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Cloudflare Workers** | Lekki hosting zdalnego serwera MCP | 21 |
| **Durable Object** (Cloudflare) | Gotowy runtime agenta: stałe ID, własny SQLite i alarm, jedna instancja | 56 |
| **SQLite** | Lekka baza danych na stan agenta | 56 |
| **Tailscale** | Prywatna sieć między serwerami i urządzeniami agentów | 56 |
| **ntfy** | Powiadomienia push, np. o prośbach agenta o zgodę | 56 |
| **1Password CLI** | Pobieranie sekretów na żądanie, bez trzymania ich w plikach | 56 |
| **AgentFS** | Warstwa zapisu nad projektem tylko do odczytu – zmiany agenta da się przejrzeć i cofnąć | 60 |

## Wiedza i współpraca

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **GitHub** | Repozytorium, issues, PR-y i `CODEOWNERS` – źródło pracy i wiedzy agentów | 9, 48, 63, 68 |
| **Notion** | Baza wiedzy dla ludzi – „most” do plików Markdown | 9, 11 |
| **Google Docs / Drive** | Dokumenty dla ludzi – „most” i usługa zewnętrzna z wiedzą | 9, 11 |

## Walidacja danych

| Narzędzie | Do czego służy | Sekcje |
|---|---|---|
| **Zod** | Biblioteka TypeScript do schematów – structured output i walidacja w evalach | 27, 39 |

## Standardy i protokoły

| Standard | Do czego służy | Sekcje |
|---|---|---|
| **MCP** (Model Context Protocol) | Standard łączenia harnessu z narzędziami i danymi | 8, 20, 21, 22, 59, 75 |
| **A2A** (Agent2Agent) | Protokół współpracy niezależnych agentów | 34, 35 |
| **OAuth** | Uwierzytelnienie użytkownika na zdalnym serwerze MCP | 21 |
| **`llms.txt`** | Mapa produktu dla agentów użytkowników | 75 |
