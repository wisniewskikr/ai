# T3 Code

**T3 Code** to otwarta aplikacja graficzna do sterowania agentami kodującymi (Claude Code, Codex, OpenCode i inne). Zlecasz im pracę, zatwierdzasz ich działania i przeglądasz zmiany w jednym miejscu.

**UI agentów** to nakładka na harness. T3 Code nie jest osobnym agentem: uruchamia te, które masz już zainstalowane i zalogowane.

| | |
|---|---|
| **Licencja** | MIT (open source); nazwa i logo są zastrzeżone |
| **Twórca** | T3 Tools |
| **Interfejsy** | Aplikacja desktopowa, przeglądarka, telefon (iOS, Android) |
| **Systemy** | Windows, macOS, Linux |
| **Koszt modeli** | Z Twoich subskrypcji; T3 Code nie sprzedaje tokenów |

## Harness a T3 Code

| | Harness (np. Claude Code) | T3 Code |
|---|---|---|
| **Rola** | Prowadzi pętlę agenta | Pokazuje pracę agentów i nią steruje |
| **Działa samodzielnie** | Tak | Nie, wymaga co najmniej jednego agenta |

## Możliwości

| Funkcja | Opis |
|---|---|
| **Wiele agentów** | Wspólny interfejs, zmiana modelu w trakcie wątku |
| **Wątki** | Te same na komputerze, w przeglądarce i na telefonie |
| **Worktree** | Wątek może pracować we własnym worktree |
| **Git** | Przegląd diffa, commit, push i pull request |
| **Zdalny dostęp** | Sieć lokalna, Tailscale lub T3 Connect |

## Obsługiwani agenci

- Claude Code, Codex, OpenCode, Pi
- Grok Build, Antigravity, Kiro, Muse Code, fx
- Każdy agent zgodny z ACP (Agent Client Protocol)

## Szybki start

1. Zainstaluj agenta i zaloguj się, np. `claude auth login` lub `codex login`
2. Uruchom T3 Code:

| Sposób | Polecenie |
|---|---|
| Bez instalacji | `npx t3@latest` |
| Windows (desktop) | `winget install T3Tools.T3Code` |
| macOS (desktop) | `brew install --cask t3-code` |
| Linux | Pobierz ze [strony projektu](https://t3.codes/download) |

## Bezpieczeństwo

Tryb uprawnień ustawiasz osobno dla każdego wątku:

| Tryb | Działanie |
|---|---|
| **Supervised** | Pyta o zgodę na komendy i zmiany plików |
| **Auto-accept edits** | Sam akceptuje edycje plików; o komendy może pytać |
| **Auto** | Rutynowe działania zatwierdza automatycznie, o ryzykowne pyta |
| **Full access** | Nie pyta o zgodę |

- Domyślny jest **Full access**; zmienisz to w **Settings → Threads → New threads → Permissions**
- Nie każdy agent obsługuje wszystkie tryby

## Linki

- [Strona projektu](https://t3.codes)
- [Repozytorium](https://github.com/pingdotgg/t3code)
- [Dokumentacja](https://github.com/pingdotgg/t3code/blob/main/docs/README.md)
