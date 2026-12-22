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

## Todo

Przykładowe projekty edukacyjne pokazujące, jak pracować z OpenCode:

| Id | Nazwa | Opis |
|---|---|---|
| 1 | Hello World CLI | Stwórz prostą aplikację konsolową w Node.js; naucz się podstaw pętli agenta i wydawania poleceń |
| 2 | REST API z Express | Zbuduj CRUD API; pokaż, jak agent czyta pliki, generuje kod i uruchamia testy |
| 3 | Refaktoryzacja legacy kodu | Weź istniejący projekt i poproś agenta o modernizację; naucz się trybu Plan |
| 4 | Scraper z Puppeteer | Zbieraj dane ze stron; pokaż współpracę agenta Explore z agentem Build |
| 5 | Automatyzacja testów | Dodaj testy jednostkowe do projektu bez testów; naucz się iteracyjnej pracy z agentem |
| 6 | Migracja bazy danych | Przenieś schemat z SQL do Prisma; pokaż analizę kodu i generowanie migracji |
| 7 | Dokumentacja projektu | Wygeneruj README, komentarze JSDoc i diagramy architektury |
| 8 | CLI w Go | Zbuduj narzędzie wiersza poleceń; pokaż, że OpenCode wspiera różne języki |

## Linki

- [Strona projektu](https://opencode.ai)
- [Repozytorium](https://github.com/anomalyco/opencode)
- [Dokumentacja](https://opencode.ai/docs)
