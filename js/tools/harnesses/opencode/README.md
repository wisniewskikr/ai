# OpenCode

**OpenCode** to otwarty harness agenta AI do kodowania. Dajesz mu cel i folder roboczy, a on czyta pliki, uruchamia komendy i edytuje kod.

**Harness** to program wokół modelu: prowadzi pętlę agenta, udostępnia narzędzia, składa kontekst i zapisuje sesje.

| | |
|---|---|
| **Licencja** | MIT (open source) |
| **Twórca** | Anomaly |
| **Interfejsy** | Terminal, aplikacja desktopowa, przeglądarka |
| **Modele** | Wielu dostawców; OpenCode nie narzuca żadnego |

## Wbudowani agenci

| Agent | Typ | Rola |
|---|---|---|
| **Build** | główny | Domyślny; pisze i zmienia kod |
| **Plan** | główny | Analizuje i planuje, nie edytuje plików projektu |
| **General** | sub-agent | Research i zadania wieloetapowe |
| **Explore** | sub-agent | Przeszukuje kod i sieć, nie edytuje plików |

## Szybki start

```bash
npm install -g @opencode/cli
cd sciezka/do/projektu
opencode
```

Przy pierwszym uruchomieniu:

1. `/connect` – połącz dostawcę modelu
2. `/models` – wybierz model

## Konfiguracja

| Zakres | Plik |
|---|---|
| Globalna | `~/.config/opencode/opencode.json` |
| Projektowa | `opencode.json` lub `.opencode/opencode.json` |

## Bezpieczeństwo

- Agent Build domyślnie **nie pyta o zgodę** na użycie narzędzi, także poza folderem roboczym
- Wyjątek: odczyt plików `.env` wymaga zgody
- Reguły zmienisz w konfiguracji uprawnień (`allow`, `ask`, `deny`)

## Linki

- [Strona projektu](https://opencode.ai)
- [Repozytorium](https://github.com/anomalyco/opencode)
- [Dokumentacja](https://opencode.ai/docs)
