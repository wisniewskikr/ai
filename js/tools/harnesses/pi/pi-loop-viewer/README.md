# pi-loop-viewer

Projekt edukacyjny nr 1 z listy [Todo](../README.md#todo).

Skrypt Node.js, który czyta strumień zdarzeń z `pi --mode json` i pokazuje kolejne kroki **pętli agenta** w czytelnej formie.

## Cel

Zobaczyć na własne oczy, jak działa pętla Pi:

1. Pi wysyła wiadomość do modelu
2. Model odpowiada tekstem lub wywołaniem narzędzi
3. Pi wykonuje narzędzia i odsyła wyniki
4. Pętla trwa, aż model nie potrzebuje kolejnych narzędzi

Zamiast surowego JSONL dostajemy podgląd: tury, wiadomości, wywołania narzędzi, wyniki i zużycie tokenów.

## Użycie

```bash
pi --mode json "Wypisz pliki w tym folderze" | node index.js
pi --mode json "..." | node index.js --live      # tekst asystenta na żywo
pi --mode json "..." | node index.js --verbose   # dodatkowo surowe zdarzenia
node index.js examples/sample.jsonl               # odtworzenie zapisanego strumienia
```

Opcje: `-l/--live`, `-v/--verbose`, `--no-color` (lub zmienna `NO_COLOR`), `-h/--help`.
Gotowe skrypty: `npm run demo`, `npm run demo:live`, `npm run demo:verbose`.

Przykładowy wynik:

```text
[session] id=1f2e... cwd=C:/projekt
▶ agent start
  ── tura 1 ──
  👤 user:      Wypisz pliki w tym folderze
  🤖 assistant: (wywołanie narzędzia)
  🔧 bash { command: "ls" }  →  ok, 42 ms
  ── tura 2 ──
  🤖 assistant: W folderze są: README.md, index.js
■ agent end (2 tury, 1 narzędzie, 1 234 tokenów)
```

## Zdarzenia do obsłużenia

| Zdarzenie | Co pokazujemy |
|---|---|
| `session` | Nagłówek sesji: `id`, `cwd` |
| `agent_start` / `agent_end` / `agent_settled` | Początek i koniec pracy agenta |
| `turn_start` / `turn_end` | Granice tur (odpowiedź modelu + jej narzędzia) |
| `message_start` / `message_end` | Wiadomości `user` i `assistant` (treść z `message_end`) |
| `message_update` | Opcjonalnie: tekst na żywo z `text_delta` |
| `tool_execution_start` / `tool_execution_end` | Nazwa narzędzia, argumenty, wynik, `isError`, `durationMs` |
| `compaction_*`, `auto_retry_*` | Informacja o kompakcji i ponowieniach |

## Wymagania techniczne

- Node.js 22.19+, bez zewnętrznych zależności
- Czytanie `stdin` jako strumienia bajtów i dzielenie rekordów **tylko po `\n`** (z obcięciem ewentualnego `\r`)
- **Nie używać** `readline` – rozpoznaje też separatory Unicode, które mogą wystąpić wewnątrz stringów JSON
- Czytać `stdout` Pi na bieżąco, żeby nie zablokować bufora potoku
- Nieznane typy zdarzeń ignorować (albo pokazywać w trybie `--verbose`)

## Plan

- [x] `index.js` – parser JSONL ze `stdin`
- [x] Formatowanie zdarzeń agenta, tur i wiadomości
- [x] Obsługa narzędzi (korelacja po `toolCallId`)
- [x] Podsumowanie na końcu: liczba tur, narzędzi, tokenów
- [x] Flagi: `--verbose` (surowe zdarzenia), `--live` (strumieniowanie tekstu)

## Materiały

- [JSON Event Stream – dokumentacja Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/json.md)
