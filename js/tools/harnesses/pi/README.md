# Pi

**Pi** to minimalistyczny, rozszerzalny harness agenta AI działający w terminalu. Dajesz mu cel i folder roboczy, a on czyta pliki, uruchamia komendy i edytuje kod.

**Harness** to program wokół modelu: prowadzi pętlę agenta, udostępnia narzędzia, składa kontekst i zapisuje sesje.

| | |
|---|---|
| **Licencja** | MIT (open source) |
| **Twórca** | Earendil Inc. |
| **Język** | TypeScript |
| **Wymagania** | Node.js 22.19+ |
| **Modele** | Wielu dostawców: subskrypcja, klucz API lub model lokalny |

## Filozofia

- **Mały rdzeń** – dostajesz solidne podstawy, resztę dodajesz sam
- **Pi dopasowuje się do Ciebie** – nie odwrotnie
- **Świadome braki** – nie ma wbudowanych sub-agentów ani plan mode; możesz zainstalować pakiet albo poprosić Pi, by sam je zbudował

## Jak działa

1. Wysyłasz wiadomość
2. Pi składa kontekst: prompt systemowy, historia, narzędzia, pliki `AGENTS.md`
3. Model odpowiada tekstem lub wywołaniem narzędzi
4. Pi wykonuje narzędzia i odsyła wyniki do modelu
5. Pętla trwa, aż model nie potrzebuje kolejnych narzędzi

Domyślnie włączone narzędzia:

| Narzędzie | Działanie |
|---|---|
| `read` | Czyta pliki |
| `bash` | Uruchamia komendy |
| `edit` | Zmienia fragmenty plików |
| `write` | Zapisuje pliki |

## Pi a model

Pi **nie ma własnego modelu** – najpierw podłączasz dostawcę.

| Warstwa | Przykłady |
|---|---|
| **Harness** | Pi, Claude Code |
| **Dostawca** | Anthropic, OpenAI, OpenRouter |
| **Model** | Claude Opus, GPT |

Sposoby podłączenia:

| Sposób | Jak |
|---|---|
| **Subskrypcja** | `/login` i logowanie na konto, np. Claude Pro/Max, ChatGPT, GitHub Copilot |
| **Klucz API** | `/login` lub zmienna środowiskowa, np. `ANTHROPIC_API_KEY` |
| **OpenRouter** | `/login openrouter` lub `OPENROUTER_API_KEY`; jedno konto do modeli wielu firm |
| **Model lokalny** | Własny endpoint w `models.json`, np. llama.cpp |

Wybór modelu w nowej sesji (gdy nie wskażesz go przy starcie):

1. Model z ustawień (`defaultProvider` i `defaultModel`)
2. Domyślny model podłączonego dostawcy
3. Brak dostawcy = brak modelu, Pi nie odpowie

## Szybki start

Instalacja na Windows:

```powershell
powershell -c "irm https://pi.dev/install.ps1 | iex"
```

Instalacja na macOS / Linux:

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

Instalacja przez npm:

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

Uruchomienie:

```bash
cd sciezka/do/projektu
pi
```

Przy pierwszym uruchomieniu wpisz `/login`, aby połączyć dostawcę modelu.

## Podstawowe komendy

| Komenda | Działanie |
|---|---|
| `/model` | Wybór modelu |
| `/new`, `/resume` | Nowa sesja / powrót do zapisanej |
| `/tree` | Powrót do wcześniejszego punktu rozmowy i nowa gałąź |
| `/compact` | Streszczenie starszej historii |
| `!komenda` | Uruchamia komendę i dodaje wynik do rozmowy |
| `pi --continue` | Wznawia ostatnią sesję z bieżącego folderu |

## Rozszerzanie

| Mechanizm | Do czego służy |
|---|---|
| **`AGENTS.md`** | Stałe instrukcje, globalne lub projektowe (działa też `CLAUDE.md`) |
| **Szablony promptów** | Własne komendy `/nazwa` z plików Markdown |
| **Skille** | Instrukcje ładowane na żądanie |
| **Rozszerzenia** | Moduły TypeScript: narzędzia, komendy, zdarzenia, UI |
| **Serwery MCP** | Zewnętrzne narzędzia (`pi mcp add`) |
| **Motywy** | Kolory terminala |
| **Pakiety Pi** | Zestawy powyższych* z npm lub git (`pi install`) |

\* Rozszerzenia, skille, szablony promptów i motywy.

Konfiguracja: `~/.pi/agent/` (globalna) i `.pi/` (projektowa).

## Tryby pracy

| Tryb | Uruchomienie | Zastosowanie |
|---|---|---|
| Interaktywny | `pi` | Praca w terminalu |
| Print | `pi --print "..."` | Skrypty, sama odpowiedź końcowa |
| JSON | `pi --mode json "..."` | Strumień zdarzeń JSONL |
| RPC | `pi --mode rpc` | Sterowanie z innego procesu |
| SDK | Biblioteka TypeScript | Pi wewnątrz własnej aplikacji |

## Bezpieczeństwo

- Pi **nie pyta o zgodę** przed każdym wywołaniem narzędzia
- Działa z uprawnieniami Twojego użytkownika, także poza folderem roboczym
- Zaufanie do projektu (project trust) decyduje tylko o ładowaniu zasobów z `.pi/`; nie ogranicza narzędzi
- Do niezaufanego kodu i pracy bez nadzoru użyj kontenera, VM lub sandboxa

## Todo

Projekty edukacyjne, od najłatwiejszego:

| ID | Projekt | Wyjaśnienie |
|---|---|---|
| 1 | `pi-loop-viewer` | Skrypt Node.js, który czyta strumień z `pi --mode json` i pokazuje kolejne kroki pętli agenta. |
| 2 | `pi-project-assistant` | Plik `AGENTS.md` i szablon `/review`, które pokazują, jak Pi składa kontekst. |
| 3 | `pi-commit-skill` | Skill z zasadami pisania commitów, ładowany tylko na żądanie. |
| 4 | `pi-custom-tool` | Rozszerzenie z własnym narzędziem, np. `add_note`, które model sam wywołuje. |
| 5 | `pi-command-guard` | Rozszerzenie, które pyta o zgodę przed niebezpieczną komendą, np. `rm -rf`. |
| 6 | `pi-plan-mode` | Komenda `/plan`, która blokuje `edit`, `write` i `bash`, by agent tylko planował. |
| 7 | `pi-repo-agent` | Aplikacja CLI na SDK Pi, która odpowiada na pytania o repozytorium, używając tylko narzędzi do odczytu. |

## Linki

- [Strona projektu](https://pi.dev)
- [Repozytorium](https://github.com/earendil-works/pi)
- [Dokumentacja](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/index.md)
