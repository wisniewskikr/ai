# S01 – Sezon 1 MEGA: cała wiedza w jednym miejscu

Połączone notatki interview z sezonu 1. Kopia plików źródłowych – oryginały zostają w folderach odcinków.

| Odcinek | Temat | Plik źródłowy |
|---|---|---|
| S01E01 | Generowanie tekstu: od tokenu do agenta | `s01e01/s01e01-interview.md` |
| S01E02 | Sterowanie modelem przez kontekst | `s01e02/s01e02-interview.md` |
| S01E03 | Budowanie systemów wiedzy | `s01e03/s01e03-interview.md` |
| S01E04 | Praca z harnessami AI | `s01e04/s01e04-interview.md` |
| S01E05 | Workflowy zamiast stosu narzędzi | `s01e05/s01e05-interview.md` |

## Spis treści

- [S01E01 – Generowanie tekstu: od tokenu do agenta](#s01e01)
  - [Opis](#s01e01-opis)
  - [1. Model](#s01e01-1-model)
  - [2. Model - Przepływ danych](#s01e01-2-model---przepływ-danych)
  - [3. Model - Wejście](#s01e01-3-model---wejście)
  - [4. Model - Wyjście](#s01e01-4-model---wyjście)
  - [5. Model - Ograniczenia](#s01e01-5-model---ograniczenia)
  - [6. Model - Rozwiązania ograniczeń](#s01e01-6-model---rozwiązania-ograniczeń)
  - [7. Harness](#s01e01-7-harness)
  - [8. Narzędzia](#s01e01-8-narzędzia)
  - [9. Strategie narzędzi](#s01e01-9-strategie-narzędzi)
  - [10. Strategie narzędzi - Function calling](#s01e01-10-strategie-narzędzi---function-calling)
  - [11. Strategie narzędzi - Dispatcher](#s01e01-11-strategie-narzędzi---dispatcher)
  - [12. Strategie narzędzi - Tool search](#s01e01-12-strategie-narzędzi---tool-search)
  - [13. Strategie narzędzi - Code mode](#s01e01-13-strategie-narzędzi---code-mode)
  - [14. Źródła narzędzi](#s01e01-14-źródła-narzędzi)
  - [15. Źródła narzędzi - Własne narzędzia](#s01e01-15-źródła-narzędzi---własne-narzędzia)
  - [16. Źródła narzędzi - CLI](#s01e01-16-źródła-narzędzi---cli)
  - [17. Źródła narzędzi - Serwery MCP](#s01e01-17-źródła-narzędzi---serwery-mcp)
  - [18. Agent](#s01e01-18-agent)
  - [19. Multiagenci](#s01e01-19-multiagenci)
  - [20. Wnioski](#s01e01-20-wnioski)
  - [21. Pytania](#s01e01-21-pytania)
- [S01E02 – Sterowanie modelem przez kontekst](#s01e02)
  - [Opis](#s01e02-opis)
  - [1. Kontekst](#s01e02-1-kontekst)
  - [2. Kontekst - Ograniczenia](#s01e02-2-kontekst---ograniczenia)
  - [3. Kontekst - Rozwiązania ograniczeń](#s01e02-3-kontekst---rozwiązania-ograniczeń)
  - [4. Personalizacja harnessu](#s01e02-4-personalizacja-harnessu)
  - [5. Personalizacja (Wiedza) - AGENTS.md](#s01e02-5-personalizacja-wiedza---agentsmd)
  - [6. Personalizacja (Wiedza) - Skills](#s01e02-6-personalizacja-wiedza---skills)
  - [7. Personalizacja (Wiedza) - Memory](#s01e02-7-personalizacja-wiedza---memory)
  - [8. Personalizacja (Wiedza) - Baza wiedzy](#s01e02-8-personalizacja-wiedza---baza-wiedzy)
  - [9. Personalizacja (Działanie) - Narzędzia](#s01e02-9-personalizacja-działanie---narzędzia)
  - [10. Personalizacja (Działanie) - Subagenty](#s01e02-10-personalizacja-działanie---subagenty)
  - [11. Personalizacja (Działanie) - Hooki](#s01e02-11-personalizacja-działanie---hooki)
  - [12. Personalizacja (Meta) - Konfiguracja](#s01e02-12-personalizacja-meta---konfiguracja)
  - [13. Samodoskonalenie](#s01e02-13-samodoskonalenie)
  - [14. Wnioski](#s01e02-14-wnioski)
  - [15. Pytania](#s01e02-15-pytania)
- [S01E03 – Budowanie systemów wiedzy](#s01e03)
  - [Opis](#s01e03-opis)
  - [1. System wiedzy](#s01e03-1-system-wiedzy)
  - [2. Diagnoza systemu wiedzy](#s01e03-2-diagnoza-systemu-wiedzy)
  - [3. Warstwy naprawy systemu wiedzy](#s01e03-3-warstwy-naprawy-systemu-wiedzy)
  - [4. Baza wiedzy](#s01e03-4-baza-wiedzy)
  - [5. Formaty bazy wiedzy](#s01e03-5-formaty-bazy-wiedzy)
  - [6. Docieranie do wiedzy](#s01e03-6-docieranie-do-wiedzy)
  - [7. Docieranie do wiedzy (Wyszukiwanie) - Grep](#s01e03-7-docieranie-do-wiedzy-wyszukiwanie---grep)
  - [8. Docieranie do wiedzy (Wyszukiwanie) - Semantic search](#s01e03-8-docieranie-do-wiedzy-wyszukiwanie---semantic-search)
  - [9. Docieranie do wiedzy (Wyszukiwanie) - Hybrid search](#s01e03-9-docieranie-do-wiedzy-wyszukiwanie---hybrid-search)
  - [10. Docieranie do wiedzy (Wyszukiwanie) - Decision models](#s01e03-10-docieranie-do-wiedzy-wyszukiwanie---decision-models)
  - [11. Docieranie do wiedzy (Kontekst) - Kontekst globalny](#s01e03-11-docieranie-do-wiedzy-kontekst---kontekst-globalny)
  - [12. Docieranie do wiedzy (Kontekst) - Kontekst projektowy](#s01e03-12-docieranie-do-wiedzy-kontekst---kontekst-projektowy)
  - [13. Docieranie do wiedzy (Kontekst) - Metadane](#s01e03-13-docieranie-do-wiedzy-kontekst---metadane)
  - [14. Docieranie do wiedzy (Kontekst) - Tablica zadań](#s01e03-14-docieranie-do-wiedzy-kontekst---tablica-zadań)
  - [15. Struktura bazy wiedzy](#s01e03-15-struktura-bazy-wiedzy)
  - [16. Utrzymanie bazy wiedzy](#s01e03-16-utrzymanie-bazy-wiedzy)
  - [17. Osobista baza wiedzy](#s01e03-17-osobista-baza-wiedzy)
  - [18. Wnioski](#s01e03-18-wnioski)
  - [19. Pytania](#s01e03-19-pytania)
- [S01E04 – Praca z harnessami AI](#s01e04)
  - [Opis](#s01e04-opis)
  - [1. Harness](#s01e04-1-harness)
  - [2. Wybór harnessu](#s01e04-2-wybór-harnessu)
  - [3. Setup niezależny od harnessu](#s01e04-3-setup-niezależny-od-harnessu)
  - [4. Prostota setupu](#s01e04-4-prostota-setupu)
  - [5. Self-management](#s01e04-5-self-management)
  - [6. Workery](#s01e04-6-workery)
  - [7. Koordynator i workery](#s01e04-7-koordynator-i-workery)
  - [8. Dobór modelu](#s01e04-8-dobór-modelu)
  - [9. Praca w zespole](#s01e04-9-praca-w-zespole)
  - [10. Praca w zespole - Wspólne zasoby](#s01e04-10-praca-w-zespole---wspólne-zasoby)
  - [11. Praca w zespole - Wewnętrzna baza wiedzy](#s01e04-11-praca-w-zespole---wewnętrzna-baza-wiedzy)
  - [12. Praca w zespole - Stack narzędzi](#s01e04-12-praca-w-zespole---stack-narzędzi)
  - [13. Praca w zespole - Automatyczne workflow](#s01e04-13-praca-w-zespole---automatyczne-workflow)
  - [14. Wnioski](#s01e04-14-wnioski)
  - [15. Pytania](#s01e04-15-pytania)
- [S01E05 – Workflowy zamiast stosu narzędzi](#s01e05)
  - [Opis](#s01e05-opis)
  - [1. Złożoność](#s01e05-1-złożoność)
  - [2. Workflow](#s01e05-2-workflow)
  - [3. Workflow - Ograniczenia](#s01e05-3-workflow---ograniczenia)
  - [4. Workflow - Rozwiązania ograniczeń](#s01e05-4-workflow---rozwiązania-ograniczeń)
  - [5. Kompozycja skilli](#s01e05-5-kompozycja-skilli)
  - [6. Prompting wider](#s01e05-6-prompting-wider)
  - [7. Samoweryfikacja](#s01e05-7-samoweryfikacja)
  - [8. System agentów](#s01e05-8-system-agentów)
  - [9. Agenci zdalni](#s01e05-9-agenci-zdalni)
  - [10. Workflowy w tle](#s01e05-10-workflowy-w-tle)
  - [11. Bezpieczeństwo](#s01e05-11-bezpieczeństwo)
  - [12. Wartość biznesowa](#s01e05-12-wartość-biznesowa)
  - [13. Wnioski](#s01e05-13-wnioski)
  - [14. Pytania](#s01e05-14-pytania)

---

<a id="s01e01"></a>
## S01E01 – Generowanie tekstu: od tokenu do agenta

<a id="s01e01-opis"></a>
### Opis

**Cel wykładu:** zrozumieć, jak LLM faktycznie generuje tekst, żeby świadomie wykorzystywać mocne strony modeli, omijać ich słabości i skutecznie budować agentów AI.

> Najpierw **silnik** (model, sekcje 1–6), potem **samochód** (harness, sekcja 7), potem **kierowca w trasie** (agent z narzędziami, sekcje 8–18), na końcu **flota z bazą** (multiagenci i środowisko, w którym działają, sekcja 19).

---

<a id="s01e01-1-model"></a>
### 1. Model

**Model (LLM) to sieć z wagami – zwykle na serwerach dostawcy, albo lokalnie (np. llama.cpp). Czyli to program, który czyta tekst i dopisuje do niego dalszy ciąg, zgadując, co powinno być dalej.**

Z LLM powiązane są elementy:

1. **Tokeny** – fragmenty tekstu (słowo, część słowa, znak), które model widzi jako ID liczbowe; generuje je po jednym i tylko w jedną stronę – do przodu, więc wybranego tokenu nie cofnie; koniec generowania model sygnalizuje sam tokenem stopu.
2. **Tokenizer** – słownik zamieniający tekst na ID tokenów (encode) i ID z powrotem na tekst (decode); każdy model ma własny, więc model nigdy nie widzi liter, tylko liczby (sekcje 3–4).
3. **Temperature** – ustawienie, jak „odważnie” model losuje kolejny token, zwykle w przedziale **0–1** (np. Anthropic; OpenAI do 2): `0` = prawie zawsze najbardziej prawdopodobny, wyżej = więcej różnorodności (i błędów). To pokrętło między **powtarzalnością a różnorodnością**, a nie między błędem a prawdą – na trafność odpowiedzi wpływa kontekst (sekcja 6), a nie temperatura.
   - **Niska (0–0.3)** – gdy liczy się jedna przewidywalna odpowiedź: ekstrakcja danych do JSON-a, klasyfikacja (np. kategoria zgłoszenia), evale i testy.
   - **Wysoka (0.7–1)** – gdy liczy się różnorodność: burza mózgów, teksty kreatywne, kilka prób tego samego zadania z wyborem najlepszej.
4. **ChatML** – format treningowy, w którym rozmowa (role, wiadomości, narzędzia) jest jednym tekstem z tokenami specjalnymi (np. `<|im_start|>`, `<|im_end|>`); serwer API składa go z JSON-a, a model tylko go „dokańcza” (sekcja 3).
5. **Role** – autor wiadomości w historii: `system` (instrukcje), `user`, `assistant`, często `tool` (wynik narzędzia); model rozumie tylko role, które zna z formatu treningowego.
6. **Kontekst** – cały tekst, który model widzi w jednym requeście: system prompt, historia rozmowy, wyniki narzędzi i definicje narzędzi; to „pamięć robocza” modelu, a jego limit to context window (sekcja 5).
7. **Reasoning** – tryb, w którym model przed odpowiedzią generuje tokeny „myślenia” (thinking tokens); trafiają one do kontekstu, więc to nadal zwykłe dopisywanie tokenów, a nie osobny mechanizm. Poziom reasoning (effort) to ustawienie requestu: więcej myślenia = zwykle lepszy wynik, ale drożej i wolniej (sekcje 3–4, 6).
8. **Przepływ danych** – droga requestu i response przez harness i serwer API – sekcja 2.
9. **Wejście** – droga requestu: JSON i format treningowy (ChatML) – sekcja 3.
10. **Wyjście** – droga response: tokeny, ChatML i JSON – sekcja 4.
11. **Ograniczenia** – czego model nie potrafi – sekcja 5.
12. **Rozwiązania ograniczeń** – jak sobie z nimi radzić – sekcja 6.
13. **Obudowa** – harness – sekcja 7.

---

<a id="s01e01-2-model---przepływ-danych"></a>
### 2. Model - Przepływ danych

**Przepływ danych modelu to droga wiadomości od Ciebie do modelu i odpowiedzi z powrotem – przez harness (u Ciebie) i serwer API z tokenizerem (u dostawcy); co dokładnie płynie tą trasą, opisują sekcje 3–4.**

**Request:**

```
       Harmonogram / Webhook
                 │
                 ▼
Ty ──► UI ──► Harness ──JSON──► Serwer API ──ChatML (tekst)──► Tokenizer (encode) ──Tokeny──► Model
       └──────┬─────┘           └────────────────────────────────┬────────────────────────────────┘
      harness (klient)                                   dostawca (serwer)
```

**Response:**

```
Model ──Tokeny──► Tokenizer (decode) ──tekst──► Serwer API ──JSON──► Harness ──► UI ──► Ty
└────────────────────────────┬───────────────────────────┘           └──────┬─────┘
                     dostawca (serwer)                              harness (klient)
```

<a id="s01e01-dostawcy-ui"></a>
#### Dostawcy UI

| UI | Przykłady | Harness pod spodem |
|---|---|---|
| Czat w przeglądarce | ChatGPT, claude.ai, Gemini | Własny, po stronie dostawcy |
| Terminal | Claude Code, Codex, Pi, OpenCode | Własny, w paczce z UI |
| Rozszerzenie IDE | Claude Code i Codex w VS Code | Własny, w paczce z UI |
| Edytor (IDE) | Cursor | Własny, w paczce z UI |
| UI nad cudzymi harnessami | T3 Code | Codex, Claude Code |

<a id="s01e01-dostawcy-harnessu"></a>
#### Dostawcy harnessu

| Harness | Dostawca | Modele |
|---|---|---|
| Claude Code | Anthropic | Claude |
| Codex | OpenAI | GPT |
| Gemini CLI | Google | Gemini |
| Cursor | Anysphere | Wielu dostawców |
| OpenCode, Pi | Open-source | Wielu dostawców |

<a id="s01e01-dostawcy-modeli"></a>
#### Dostawcy modeli

| Dostawca | Modele | Mocna strona |
|---|---|---|
| OpenAI | GPT | Prawie pełna multimodalność |
| Anthropic | Claude | Generowanie tekstu, rozumienie obrazów |
| Google DeepMind | Gemini | Multimodalność, w tym wideo |
| xAI | Grok | Cel: pełna multimodalność |
| Open-source | Qwen (Alibaba), DeepSeek, Llama (Meta), Mistral, gpt-oss (OpenAI) | Do uruchomienia u siebie |
| OpenRouter | Wszystkich labów i open-source | Jeden dostęp do wielu modeli |

---

<a id="s01e01-3-model---wejście"></a>
### 3. Model - Wejście

**Wejście modelu to wszystko, co trafia do modelu, i droga, którą tam trafia – przez harness (u Ciebie) i serwer API z tokenizerem (u dostawcy).**

**Request:**

```
       Harmonogram / Webhook
                 │
                 ▼
Ty ──► UI ──► Harness ──JSON──► Serwer API ──ChatML (tekst)──► Tokenizer (encode) ──Tokeny──► Model
       └──────┬─────┘           └────────────────────────────────┬────────────────────────────────┘
      harness (klient)                                   dostawca (serwer)
```

**Harness wysyła do serwera API JSON: tekst + ustawienia.**

| Część JSON-a | Co to jest | Przykłady | Kto ustala |
|---|---|---|---|
| Tekst | Treść do przeczytania przez model – wiadomości z rolami | System prompt, wiadomość użytkownika, historia rozmowy, wyniki narzędzi | Harness (system prompt, historia) i użytkownik (wiadomość) |
| Ustawienia | Parametry, jak ma przebiec generowanie – a nie, co model ma przeczytać | `model`, `tools`, `max_tokens`, `temperature`, poziom reasoning | Harness (wartości domyślne); część zmienia użytkownik (np. `model`, poziom reasoning, własne narzędzia) |

**Elementy harnessu na wejściu:**

| Element | Twórca | Sposób dostarczania |
|---|---|---|
| Wiadomość użytkownika | Użytkownik | UI |
| Wiadomość ze zdarzenia | Harmonogram albo webhook – w harnessie (`/loop`) lub poza nim (cron, serwer HTTP) | Zdarzenie |
| AGENTS.md | Użytkownik | Pliki |
| Skills | Użytkownik | Pliki, MCP - skills, pluginy |
| Memory | Harness – agent zapisuje sam (także na prośbę użytkownika) | Pliki |
| Baza wiedzy | Użytkownik | Pliki, MCP - resources |
| Narzędzia | Harness (wbudowane) i użytkownik (MCP, CLI) | Wbudowane, MCP - tools, CLI, pluginy |
| Subagenty | Harness (wbudowane typy) i użytkownik (własne pliki) | Wbudowane, pliki, pluginy |
| Workery | Harness | Wbudowane |
| Hooki | Użytkownik | Pliki, pluginy |
| Konfiguracja | Harness (ustawienia domyślne) i użytkownik (własne ustawienia) | Pliki, UI |

**Sposoby dostarczania elementów harnessu na wejściu:**

| Sposób dostarczania | Co dostarcza | Jak działa |
|---|---|---|
| Wbudowane | Narzędzia, subagenty, workery | Są w kodzie harnessu |
| UI | Wiadomość użytkownika, obraz, plik, część konfiguracji | Pole czatu, załącznik, komendy (np. `/model`) |
| Zdarzenie | Wiadomość ze zdarzenia | Harmonogram lub webhook wysyła prompt zapisany w zadaniu albo treść webhooka jako wiadomość `user`, bez UI |
| Pliki | AGENTS.md, skills, memory, baza wiedzy, subagenty, hooki, konfiguracja | Harness czyta je z dysku – na starcie wątku (np. AGENTS.md, `.claude/skills`, `.claude/agents`, `settings.json`) albo przez narzędzie, gdy agent ich potrzebuje (baza wiedzy) |
| MCP - tools | Narzędzia | Serwer z konfiguracji podaje schematy (`tools/list`) → pole `tools` (sekcja 17) |
| MCP - resources | Dane, np. pliki, rekordy | Harness lub użytkownik dołącza je jako tekst (sekcja 17) |
| MCP - prompts | Gotowe szablony poleceń | Użytkownik wywołuje je, np. jako slash command (sekcja 17) |
| MCP - skills | Skills | Rozszerzenie MCP (nie część rdzenia) – serwer wystawia skille jako resources; harness pobiera listę (`skills/list`), a treść czyta jak resource |
| CLI | Narzędzia – programy w systemie | Jedno narzędzie `bash`; popularne komendy model zna z wag, nieznane czyta z `--help` (sekcja 16) |
| Pluginy | Pakiet: skills, subagenty, hooki, serwery MCP | Instalowana paczka – harness wczytuje jej zawartość tak jak własne pliki i konfigurację |

- Plugin i MCP to kanały, a nie nowe elementy – dostarczają te same skills, narzędzia czy hooki, które opisuje tabela wyżej.

**Elementy JSON na wejściu:**

| Element | Pole w JSON-ie (API Anthropic) | Skąd pochodzi |
|---|---|---|
| Role wiadomości | `system` – osobne pole requestu; `user` – rola w tablicy `messages` | Harness |
| Wiadomość użytkownika | Wiadomość w roli `user` z blokiem `text` | Użytkownik (UI) |
| Definicje narzędzi | Pole `tools`: nazwa, opis, schemat parametrów | Harness (wbudowane, MCP) |
| Wynik narzędzia | Blok `tool_result` w wiadomości `user`, powiązany z tool callem przez `tool_use_id` | Harness (wykonane narzędzie) |
| Obraz, dokument PDF | Blok `image` lub `document` w wiadomości `user` | Użytkownik (UI) albo narzędzie |

- AGENTS.md, skills i memory nie mają własnego pola – harness wkłada je jako zwykły tekst do `system` albo do wiadomości `user`.
- **Pole** – klucz requestu (`system`, `tools`, `messages`); **blok** – element `content` wiadomości (`text`, `image`, `tool_result`).

```json
{
  "model": "claude-sonnet-5-5",   ← pole (ustawienie)
  "max_tokens": 1024,             ← pole (ustawienie)
  "temperature": 0.7,             ← pole (ustawienie)
  "thinking": {...},              ← pole (ustawienie)
  "system": "...",                ← pole
  "tools": [...],                 ← pole
  "messages": [                   ← pole
    {
      "role": "user",
      "content": [                ← lista bloków tej wiadomości
        { "type": "text", "text": "Co jest na obrazku?" },     ← blok
        { "type": "image", "source": {...} },                  ← blok
        { "type": "tool_result", "tool_use_id": "...", ... }   ← blok
      ]
    }
  ]
}
```

**Elementy ChatML na wejściu:**

| Element | Znacznik w ChatML (format Qwen) | Z jakiego elementu JSON-a |
|---|---|---|
| Role wiadomości | `<\|im_start\|>rola` … `<\|im_end\|>` – jedna tura na wiadomość | Pole `system`, role w `messages` |
| Wiadomość użytkownika | Zwykły tekst w turze `user`, bez znacznika | Blok `text` |
| Definicje narzędzi | `<tools>…</tools>` w turze `system` | Pole `tools` |
| Wynik narzędzia | `<tool_response>…</tool_response>` w turze `user` | Blok `tool_result` |
| Obraz | `<\|vision_start\|>` + tokeny obrazu + `<\|vision_end\|>` w turze `user` | Blok `image` |
| Początek odpowiedzi | `<\|im_start\|>assistant` dopisany na końcu | Brak – dopisuje go serwer API |

- Tekst ChatML składa serwer API z JSON-a według szablonu czatu modelu (format treningowy); AGENTS.md, skills i memory nadal są zwykłym tekstem w turze `system` lub `user`.
- Ustawienia (`model`, `temperature`, `max_tokens`) nie trafiają do ChatML – używa ich serwer API do wyboru modelu i sterowania generowaniem. Wyjątek: poziom reasoning, który szablon czatu może zamienić na tekst (np. pusty `<think></think>` w Qwen3).
- **Tura** – wiadomość jednej roli między `<|im_start|>` a `<|im_end|>`; **znacznik** – wyuczona struktura w treści tury (`<tools>`, `<tool_response>`, `<|vision_start|>`).

```
<|im_start|>system                              ← tura (pole `system`)
You are a helpful assistant.
<tools>                                         ← znacznik (pole `tools`)
{"name": "bash", "description": "...", "parameters": {...}}
</tools><|im_end|>
<|im_start|>user                                ← tura (wiadomość `user`)
<|vision_start|>...<|vision_end|>               ← znacznik (blok `image`)
Co jest na obrazku?<|im_end|>                   ← zwykły tekst (blok `text`)
<|im_start|>assistant                           ← tura z historii (sekcja 4)
<tool_call>
{"name": "bash", "arguments": {"command": "ls"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>                                 ← znacznik (blok `tool_result`)
cart.js
</tool_response><|im_end|>
<|im_start|>assistant                           ← dopisane na sztywno – start odpowiedzi
```

---

<a id="s01e01-4-model---wyjście"></a>
### 4. Model - Wyjście

**Wyjście modelu to to, co model generuje, i droga odpowiedzi z powrotem do Ciebie – tą samą trasą co wejście, w odwrotnej kolejności.**

**Response:**

```
Model ──Tokeny──► Tokenizer (decode) ──tekst──► Serwer API ──JSON──► Harness ──► UI ──► Ty
└────────────────────────────┬───────────────────────────┘           └──────┬─────┘
                     dostawca (serwer)                              harness (klient)
```

**Elementy harnessu na wyjściu:**

| Element | Twórca | Dokąd trafia z harnessu |
|---|---|---|
| Odpowiedź tekstowa | Model (blok `text`) | UI – wiadomość w czacie; historia wątku |
| Reasoning | Model (blok `thinking`) | UI – pokazany, streszczony albo ukryty; historia wątku |
| Skills | Model (tool call do narzędzia `Skill`) albo użytkownik (slash command) | Treść `SKILL.md` wraca na wejście jako `tool_result` |
| Memory | Model (tool call, np. `Write`) | Pliki – nowe wspomnienie i wpis w indeksie (`MEMORY.md`) na kolejne wątki |
| Narzędzia | Model wybiera (blok `tool_use`), harness wykonuje | Wynik wraca na wejście jako `tool_result` (sekcja 3); efekt – pliki, system, usługi (MCP) |
| Subagenty | Model (tool call do narzędzia `Agent`) | Nowy wątek z własnym kontekstem; raport wraca na wejście jako `tool_result` |
| Workery | Model (tool call) albo zdarzenie (harmonogram, webhook) | Osobny proces; powiadomienie o końcu pracy wraca na wejście |
| Hooki | Harness – przy zdarzeniu (np. po tool callu, koniec pracy) | Komenda w systemie; jej wynik może wrócić do kontekstu albo zablokować tool call |
| Konfiguracja | Harness (uprawnienia z ustawień) | UI – prośba o zgodę przed tool callem; agent może też zmienić ustawienia narzędziem |
| Historia wątku | Harness | Pliki sesji na dysku – podstawa kolejnego requestu i wznowienia wątku |

- AGENTS.md i baza wiedzy nie mają własnej drogi na wyjściu – agent zmienia je narzędziem, jak każdy plik.
- Większość elementów nie trafia do Ciebie, tylko wraca na wejście – to pętla agenta (sekcja 18).

**Elementy JSON na wyjściu:**

| Element | Pole w JSON-ie (API Anthropic) | Co robi z nim harness |
|---|---|---|
| Rola wiadomości | `assistant` – odpowiedź modelu | Dopisuje odpowiedź do historii |
| Tool call | Blok `tool_use` – nazwa narzędzia, argumenty i `id` | Wykonuje narzędzie i odsyła wynik jako `tool_result` (sekcja 3) |
| Reasoning | Blok `thinking` | Pokazuje lub ukrywa w UI; odsyła w historii w pętli narzędzi |

- Elementy wyjścia w kolejnym requeście wracają na wejście jako historia (wiadomość `assistant`) – API jest bezstanowe (sekcja 5).
- **Pole** – klucz odpowiedzi (`role`, `content`, `stop_reason`, `usage`); **blok** – element `content` odpowiedzi (`thinking`, `text`, `tool_use`).

```json
{
  "role": "assistant",            ← pole
  "content": [                    ← pole – lista bloków odpowiedzi
    { "type": "thinking", "thinking": "Muszę sprawdzić pliki..." },              ← blok
    { "type": "text", "text": "Sprawdzę pliki w projekcie." },                    ← blok
    { "type": "tool_use", "id": "toolu_01", "name": "bash", "input": { "command": "ls" } }  ← blok
  ],
  "stop_reason": "tool_use",      ← pole – dlaczego model skończył
  "usage": { "input_tokens": 1200, "output_tokens": 80 }   ← pole – zużyte tokeny
}
```

**Elementy ChatML na wyjściu:**

| Element | Znacznik w ChatML (format Qwen) | Na jaki element JSON-a zamienia go serwer API |
|---|---|---|
| Rola wiadomości | Brak – `<\|im_start\|>assistant` jest już na wejściu, model tylko pisze dalej | Pole `role: "assistant"` |
| Reasoning | `<think>…</think>` | Blok `thinking` |
| Tekst odpowiedzi | Zwykły tekst, bez znacznika | Blok `text` |
| Tool call | `<tool_call>…</tool_call>` z nazwą i argumentami | Blok `tool_use` (serwer dodaje `id`) |
| Koniec tury | `<\|im_end\|>` – model sam kończy generowanie | Pole `stop_reason` (`tool_use`, gdy był tool call; inaczej `end_turn`) |

- Model generuje jeden ciągły tekst – serwer API wyłapuje w nim znaczniki i dzieli go na bloki JSON-a.
- `id` tool calla i `usage` nie pochodzą od modelu – dodaje je serwer API.

```
<|im_start|>assistant                           ← dopisane na wejściu – model tylko kontynuuje
<think>
Muszę sprawdzić pliki...
</think>                                        ← znacznik → blok `thinking`
Sprawdzę pliki w projekcie.                     ← zwykły tekst → blok `text`
<tool_call>
{"name": "bash", "arguments": {"command": "ls"}}
</tool_call>                                    ← znacznik → blok `tool_use`
<|im_end|>                                      ← koniec tury → `stop_reason: "tool_use"`
```

<a id="s01e01-structured-outputs"></a>
#### Structured outputs

**Model może zwrócić JSON zgodny ze schematem, który łatwo przetworzyć w kodzie.**

- Structured output to sposób, żeby odpowiedź modelu mógł przeczytać **program**, a nie człowiek.
- Pozwala **wyciągać dane** z dokumentów i używać LLM **w logice aplikacji**.
- Cały **function calling** (sekcja 10) stoi na tym samym mechanizmie: model ma wygenerować JSON pasujący do schematu.

| Sposób | Jak działa | Gwarancja kształtu |
|---|---|---|
| **Prośba w prompcie** (JSON mode „na słowo”) | Schemat to zwykły tekst w kontekście (przykład poniżej) | Brak – model może się pomylić |
| **Constrained decoding** (structured outputs w API) | Silnik przy każdym tokenie dopuszcza tylko tokeny zgodne ze schematem | Tak – JSON zawsze pasuje do schematu |

> Schemat kontroluje kształt odpowiedzi, a nie jej prawdziwość – jak foremka do ciastek: pilnuje kształtu, nie smaku.

**Przykład** (format Qwen, ChatML – schemat i odpowiedź to zwykły tekst, czyli prośba w prompcie):

```
<|im_start|>system
Wyciągnij dane. Odpowiedz tylko JSON-em:
{"city": string, "population": number}<|im_end|>
<|im_start|>user
Kyoto liczy ok. 1,4 mln mieszkańców.<|im_end|>
<|im_start|>assistant
{"city": "Kyoto", "population": 1400000}<|im_end|>
```

---

<a id="s01e01-5-model---ograniczenia"></a>
### 5. Model - Ograniczenia

**Model zna tylko to, co jest w wagach albo w kontekście, nie ma dostępu do świata zewnętrznego i zgaduje – więc nie gwarantuje ani poprawnego, ani powtarzalnego wyniku.**

| Ograniczenie | Przyczyna | Rozwiązanie |
|---|---|---|
| **Kumulacja błędów** – nie cofnie złego tokenu (np. `isEven(7) → true`) | Zgaduje pasujący token zamiast liczyć; generuje tylko do przodu | Reasoning, uruchomienie testów narzędziem |
| **Niedeterminizm** – ten sam prompt daje różne odpowiedzi | Token losowany z rozkładu; nawet `temperature: 0` nie gwarantuje powtarzalności (sprzęt, batching) | Sprawdzanie wyniku (structured outputs – sekcja 4, testy), ponowienie próby, ocena na wielu przebiegach |
| **Konfabulacja** – wymyślona, wiarygodnie brzmiąca odpowiedź | Prawdopodobieństwo zamiast faktów; dziś głównie **brak lub błędny kontekst** („Tell me about Alice.”) | Dostarczyć właściwy kontekst; całkiem wyeliminować się nie da |
| **Brak dostępu do świata zewnętrznego** – nie zna aktualnych informacji (data, wersje pakietów), nie widzi Twoich plików | **Knowledge cutoff** – wiedza zamrożona w treningu; model tylko generuje tekst | Narzędzia |
| **Premise order** – zawodzi przy innej kolejności informacji | Słabość zwłaszcza mniejszych modeli | Większy model, przemyślana kolejność |
| **Brak pamięci** – każdy request startuje od zera | API jest bezstanowe; model widzi tylko to, co dostał w requeście | Harness wysyła całą historię; memory (sekcja 6) |
| **Ograniczony kontekst** – przy długiej historii jakość po cichu spada | Context window, auto-compaction, gorsze rozumienie długiego tekstu | Poniżej 30–40% okna, subagenty (sekcja 6) |
| **Prompt injection** – wykona polecenie ukryte w danych | Dla modelu instrukcja i dane to ten sam tekst w kontekście | Uprawnienia, sandbox, zaufane źródła |
| **Słabość tokenizacji** – myli się przy liczeniu liter i w arytmetyce (np. ile „r” w „strawberry”) | Widzi ID tokenów, nie pojedyncze litery czy cyfry (sekcja 1) | Narzędzie (kod) |
| **Przytakiwanie** (*sycophancy*) – zgadza się z użytkownikiem, nawet gdy ten nie ma racji | Trening na ocenach ludzi, którzy wolą zgodę | Neutralne pytania, prośba o krytykę |
| **Koszt i czas** – każdy request kosztuje i trwa, a z długością rozmowy rośnie | Płacisz za tokeny wejścia i wyjścia; cała historia leci w każdym requeście (np. „say hi” ≈ 21k tokenów) | Prompt caching, krótki kontekst, mniejszy model (sekcja 6) |

- **Rozkład prawdopodobieństwa** – dla każdego kolejnego tokenu model liczy szansę wszystkich tokenów ze słownika, a silnik losuje jeden z nich; jak „odważnie” – ustala temperature (sekcja 1).
- **Top_p** – losowanie tylko spośród tokenów, które razem mają np. 90% prawdopodobieństwa; reszta odpada.
- **Context window** – limit tokenów, które model obsłuży w jednym requeście: zwykle **128k–1M**.
- **Auto-compaction** – harness kompresuje lub przycina historię, gdy zbliża się do limitu; model traci z oczu część danych (np. pierwotne polecenie).
- **Context understanding** – jakość rozumowania spada przy długim kontekście; reguła: poniżej **30–40%** okna.
- **„Say hi” ≈ 21k tokenów** – większość kontekstu nie pochodzi od użytkownika: system prompt harnessu, opisy narzędzi, `CLAUDE.md`, dane typu `git status`.

> To, że model obsłuży 1M tokenów, nie znaczy, że warto ich tyle używać.

---

<a id="s01e01-6-model---rozwiązania-ograniczeń"></a>
### 6. Model - Rozwiązania ograniczeń

**Ograniczeń modelu nie da się usunąć – można tylko zwiększyć szansę na dobry wynik: daj modelowi lepszy kontekst i sprawdzaj, co oddaje.**

| Rozwiązanie | Jak działa | Na jakie ograniczenie (sekcja 5) |
|---|---|---|
| **Reasoning** – model najpierw „myśli” w tokenach, potem odpowiada | Thinking tokens to zwykłe tokeny w kontekście – model sam buduje sobie lepszy kontekst i może się poprawić („nie, to źle, spróbuję inaczej”); dziś raczej tryb (`thinking`, *adaptive*) niż rodzaj modelu; koszt: tokeny, czas, kontekst → wybierz najniższy poziom, który daje poprawny wynik | Kumulacja błędów |
| **Self-querying** – model sam wydobywa wiedzę z wag | Model zadaje sobie pytania pomocnicze i odpowiada na nie, zanim odpowie na właściwe pytanie – wiedza z wag trafia do kontekstu | Konfabulacja, kumulacja błędów |
| **Właściwy kontekst** – fakty zamiast zgadywania | Wklej dane, dokumentację, przykłady (*few-shot*); pozwól odpowiedzieć „nie wiem”; długie dane na początku, pytanie na końcu | Konfabulacja, brak pamięci, premise order |
| **Memory** – pamięć poza modelem | Każdy wątek startuje od zera, więc harness zapisuje ważne informacje (np. pliki, baza) i wkłada je do kontekstu, gdy są potrzebne | Brak pamięci |
| **Narzędzia** – program robi to, czego model nie wie albo nie policzy | Aktualne dane (data, wersje pakietów) i Twoje pliki → narzędzie; liczenie liter i arytmetyka → kod (sekcje 8–17) | Brak dostępu do świata zewnętrznego, słabość tokenizacji |
| **Sprawdzanie wyniku** – nie ufaj, sprawdzaj | Structured outputs (sekcja 4) sprawdzają kształt; testy, kompilator, linter – czy kod działa; kilka przebiegów lub ponowienie próby; drugi model jako sędzia | Niedeterminizm, kumulacja błędów |
| **Krótki kontekst** – mniej tekstu, lepsze rozumienie | Poniżej 30–40% okna; nowy wątek na nowe zadanie; podsumowania zamiast pełnej historii | Ograniczony kontekst |
| **Subagenty** – osobne konteksty na części zadania | Każdy subagent dostaje tylko swój fragment (np. 1 subagent na umowę: 79–80/80 pól vs 75–79 dla jednego agenta) i oddaje krótki wynik | Ograniczony kontekst |
| **Dobór modelu** – większy do trudnych zadań, mniejszy taniej i szybciej | Zacznij od mocnego modelu, potem sprawdź, czy słabszy też da radę | Premise order, trudne zadania |
| **Bezpieczeństwo** – załóż, że model wykona ukryte polecenie | Uprawnienia, sandbox, zaufane źródła; człowiek zatwierdza ryzykowne akcje (usuwanie, wysyłka, płatności) | Prompt injection |
| **Neutralne pytania** – nie podpowiadaj odpowiedzi | Pytaj bez sugestii („Oceń to rozwiązanie”, a nie „Dobre, prawda?”); poproś wprost o krytykę | Przytakiwanie |
| **Prompt caching** – nie licz drugi raz tego samego początku | Dostawca zapamiętuje przetworzony, niezmienny początek kontekstu (system prompt, narzędzia, stara historia); kolejny request z tym samym początkiem jest tańszy i szybszy → nie zmieniaj początku kontekstu bez potrzeby | Koszt i czas |

---

<a id="s01e01-7-harness"></a>
### 7. Harness

**Model tylko generuje tokeny – wszystko inne robi harness (np. Claude Code, Codex, Cursor).**

| | Model (LLM) | Harness |
|---|---|---|
| Czym jest | Sieć z wagami, na serwerach dostawcy | Zwykły program, np. na Twoim komputerze |
| Co robi | Generuje kolejne tokeny | Składa kontekst, wysyła requesty, dopisuje odpowiedzi do historii |
| Analogia | Silnik | Samochód wokół silnika |

| Sposób pracy | Harness? |
|---|---|
| Lokalny model, surowe completion (np. llama.cpp) | Nie – sam piszesz tekst z `<\|im_start\|>` |
| Bezpośrednie API (`curl`) | Nie – sam doklejasz historię |
| Czat w przeglądarce (claude.ai, ChatGPT) | Tak |
| Claude Code, Codex, Cursor | Tak – pełny harness agentowy |

<a id="s01e01-harness-a-serwery"></a>
#### Harness a serwery

**Harness to nie serwer – to klient, który rozmawia z dwoma rodzajami serwerów.**

| | Harness | Serwer API dostawcy | Serwer MCP (sekcja 17) |
|---|---|---|---|
| Gdzie działa | Zwykle na Twoim komputerze | U dostawcy (OpenAI, Anthropic) | Lokalnie albo zdalnie, jako osobny program |
| Co robi | Składa kontekst, wysyła requesty, wykonuje tool calle, prowadzi pętlę | Zamienia JSON z requestu na format treningowy (np. ChatML), uruchamia model, oddaje tokeny | Wystawia narzędzia (`tools/list`, `tools/call`) |
| Kto go pisze | Np. Anthropic (Claude Code), OpenAI (Codex) | Dostawca modelu | Autor serwera (np. GitHub, Playwright) |

```
User ↔ Harness ↔ Serwer API ↔ Model
          │
          └──↔ Serwer MCP ↔ świat (GitHub, przeglądarka…)
```

- Model nie widzi żadnego serwera – widzi tylko tekst w kontekście.

- Wybierz harness, który działa z modelami wielu dostawców (np. Pi, OpenCode) – wtedy łatwo zmienisz model na lepszy.

> Bez harnessa **Ty jesteś harnessem**.

---

<a id="s01e01-8-narzędzia"></a>
### 8. Narzędzia

**Narzędzia to jedyny sposób kontaktu modelu ze światem – model prosi o nie tool callem, a harness je wykonuje.**

| | Na jakie pytanie odpowiada | Przykłady |
|---|---|---|
| **Strategie narzędzi** (sekcje 9–13) | **Jak** pokazać narzędzia modelowi? | Function calling, dispatcher, tool search, code mode |
| **Źródła narzędzi** (sekcje 14–17) | **Skąd** harness bierze narzędzia? | Własne narzędzia, CLI, serwery MCP |

```
MODEL
  │  tool call (JSON)                  ← jedyny „kanał działania” modelu (poza tym model tylko odpowiada tekstem)
  ▼
HARNESS
  │  strategia: function calling / dispatcher / tool search / code mode
  │  źródło:    własne narzędzia / CLI / serwery MCP
  ▼
ŚWIAT (pliki, API, przeglądarka, baza danych…)
```

---

<a id="s01e01-9-strategie-narzędzi"></a>
### 9. Strategie narzędzi

**Strategia decyduje, ile model wie o narzędziach z góry – im mniej w kontekście, tym taniej, ale tym więcej model musi zgadnąć lub doczytać.**

Co model widzi w każdym podejściu (dla jednego narzędzia):

| | Function calling (sekcja 10) | Dispatcher (sekcja 11) | Tool search (sekcja 12) | Code mode (sekcja 13) |
|---|---|---|---|---|
| Schematy w `<tools>` | Wszystkie narzędzia | 1 (`call_tool`) | 1 (`tool_search`) + już pobrane | 2 (`find`, `execute`) |
| Nazwa | ✅ | ✅ | ✅ | 🔍 po `find` |
| Opis narzędzia | ✅ | ❌ | 🔍 po wyszukaniu | ❌ (zwykle; zależy, co zwraca `find`) |
| Nazwy argumentów | ✅ | ✅ | 🔍 po wyszukaniu | 🔍 po `find` |
| Typy argumentów | ✅ | ❌ | 🔍 po wyszukaniu | 🔍 po `find` |
| Opisy argumentów | ✅ | ❌ | 🔍 po wyszukaniu | ❌ |
| Wymagane pola, dozwolone wartości | ✅ | ❌ | 🔍 po wyszukaniu | ❌ |

**Przykład: to samo narzędzie `get_user` w każdej strategii:**

```
// Function calling – pełny schemat w <tools>
{"name": "get_user", "description": "Get user profile by ID", "parameters": {"type": "object", "properties": {"id": {"type": "string", "description": "User ID or 'me'"}}, "required": ["id"]}}

// Dispatcher – sama sygnatura w system prompcie
get_user(id)

// Tool search – na starcie sama nazwa; po tool_search("get_user") pełny schemat jak w function calling
get_user

// Code mode – nic na starcie; po find("user") w tool response:
api.getUser(id: string): {name, email}
```

**Inne strategie:**

- **Tool RAG** – harness (nie model) przed każdym requestem wybiera kilka pasujących narzędzi i tylko je wkłada do kontekstu.
- **Grupy narzędzi / router** – model najpierw wybiera kategorię (np. „poczta”), a potem dostaje tylko jej narzędzia.
- **Bash jako jedyne narzędzie** – model dostaje tylko `bash` i sam odkrywa komendy przez `--help`.
- **Skills** – model widzi nazwę i opis skilla, a pełną instrukcję wczytuje dopiero, gdy jej potrzebuje.

---

<a id="s01e01-10-strategie-narzędzi---function-calling"></a>
### 10. Strategie narzędzi - Function calling

**Model w ustrukturyzowanej formie prosi o narzędzie – harness je wykonuje (function calling).**

1. Użytkownik zadaje pytanie, które wymaga narzędzia (np. „Jakie pliki są w projekcie?”).
2. Harness wysyła request: historia + lista dostępnych narzędzi (nazwa, opis, schemat argumentów).
3. Serwer API wpisuje narzędzia do system promptu (`<tools>`) – model je widzi.
4. Model pisze `<tool_call>…</tool_call>` i kończy turę tokenem stopu (`<|im_end|>`, sekcja 4).
5. Serwer API wyłapuje tool call z tekstu i oddaje go harnessowi jako JSON (blok `tool_use`, sekcja 4).
6. Harness wykonuje narzędzie i dopisuje wynik do historii.
7. Nowy request → kolejny tool call albo odpowiedź.

- **Tool call** = prośba do harnessu; model sam niczego nie wykonuje.
- **Tool response** = dla modelu zwykły tekst w historii.
- **Parallel tool calls** – model może w jednej turze poprosić o kilka narzędzi naraz (np. 3× `read_file`); harness wykonuje wszystkie i oddaje wszystkie wyniki.

**Przykład: lista narzędzi, pytanie, tool call i tool response** (format Qwen, ChatML):

```
<|im_start|>system
You are a helpful assistant.

# Tools
<tools>
{"name": "bash", "description": "Run a shell command", "parameters": {"type": "object", "properties": {"command": {"type": "string"}}, "required": ["command"]}}
</tools><|im_end|>
<|im_start|>user
Jakie pliki są w projekcie?<|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "bash", "arguments": {"command": "ls"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
cart.js
package.json
</tool_response><|im_end|>
<|im_start|>assistant
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Wszystkie schematy narzędzi zajmują kontekst | **Tool search** (sekcja 12) – model widzi tylko wzmianki o narzędziach, pełną definicję pobiera na żądanie; albo **dispatcher** (sekcja 11), albo **code mode** (sekcja 13) |
| Przy wielu narzędziach model częściej wybiera złe narzędzie | Mniej narzędzi naraz (tool search, tool RAG, grupy narzędzi – sekcja 9), jasne nazwy i opisy |

---

<a id="s01e01-11-strategie-narzędzi---dispatcher"></a>
### 11. Strategie narzędzi - Dispatcher

**Zamiast wielu narzędzi model dostaje jedno (`call_tool`) i podaje w nim nazwę narzędzia do wywołania.**

| | Function calling | Dispatcher |
|---|---|---|
| W kontekście | Wszystkie schematy | 1 schemat + krótka lista nazw narzędzi |
| Koszt kontekstu | Wysoki | Niski |
| Wdrożenie | Proste | Proste – bez sandboxa; harness po nazwie wybiera właściwą funkcję |
| Ryzyko | Mniejsze – schemat pilnuje argumentów | Model może pomylić argumenty, bo nie widzi ich schematu |

- W `<tools>` jest tylko 1 schemat, a nie 30. Nazwy pozostałych narzędzi są zwykłym tekstem w system prompcie.
- `call_tool` dostaje **nazwę i argumenty**. Harness sprawdza nazwę i wywołuje właściwe narzędzie.
- Różnica względem code mode: model **nie pisze kodu**, tylko wybiera jedno narzędzie na raz.

**Przykład: lista narzędzi, pytanie, `call_tool` i odpowiedź** (format Qwen, ChatML):

```
<|im_start|>system
You are a helpful assistant.
Available tools for call_tool: get_user(id), list_orders(user_id), send_email(to, body)

# Tools
<tools>
{"name": "call_tool", "description": "Call one of the available tools by name", "parameters": {"type": "object", "properties": {"name": {"type": "string"}, "args": {"type": "object"}}, "required": ["name", "args"]}}
</tools><|im_end|>
<|im_start|>user
Jaki jest mój e-mail?<|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "call_tool", "arguments": {"name": "get_user", "args": {"id": "me"}}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
{"name": "Jan", "email": "jan@example.com"}
</tool_response><|im_end|>
<|im_start|>assistant
Twój e-mail to jan@example.com.<|im_end|>
```

---

<a id="s01e01-12-strategie-narzędzi---tool-search"></a>
### 12. Strategie narzędzi - Tool search

**Zamiast wszystkich schematów model dostaje listę nazw i jedno narzędzie (`tool_search`), którym pobiera pełny schemat, gdy go potrzebuje.**

| | Function calling | Tool search |
|---|---|---|
| W kontekście | Wszystkie schematy | 1 schemat + lista nazw + schematy już pobrane |
| Koszt kontekstu | Wysoki | Niski – rośnie tylko o narzędzia faktycznie użyte |
| Wdrożenie | Proste | Proste – harness trzyma katalog narzędzi i wyszukiwarkę; bywa wbudowane u dostawcy (np. API Anthropic, Claude Code) |
| Ryzyko | Mniejsze – model widzi wszystko od razu | Model może źle wyszukać i nie znaleźć narzędzia; dodatkowy krok przed wywołaniem |

- W `<tools>` jest tylko 1 schemat, a nie 30. Nazwy pozostałych narzędzi są zwykłym tekstem w system prompcie.
- Po wyszukaniu model woła narzędzie **normalnie**, z pełnym schematem – jak w function calling (sekcja 10).
- Pobrany schemat zostaje w historii – przy kolejnym wywołaniu nie trzeba szukać ponownie.
- Różnica względem dispatchera i code mode: model **zna pełny schemat** przed wywołaniem, więc rzadziej myli argumenty.

**Przykład: lista narzędzi, pytanie, `tool_search`, wywołanie i odpowiedź** (format Qwen, ChatML):

```
<|im_start|>system
You are a helpful assistant.
Deferred tools (load with tool_search): get_user, list_orders, send_email

# Tools
<tools>
{"name": "tool_search", "description": "Load full definitions of deferred tools", "parameters": {"type": "object", "properties": {"query": {"type": "string"}}, "required": ["query"]}}
</tools><|im_end|>
<|im_start|>user
Jaki jest mój e-mail?<|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "tool_search", "arguments": {"query": "get_user"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
{"name": "get_user", "description": "Get user profile by ID", "parameters": {"type": "object", "properties": {"id": {"type": "string", "description": "User ID or 'me'"}}, "required": ["id"]}}
</tool_response><|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "get_user", "arguments": {"id": "me"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
{"name": "Jan", "email": "jan@example.com"}
</tool_response><|im_end|>
<|im_start|>assistant
Twój e-mail to jan@example.com.<|im_end|>
```

---

<a id="s01e01-13-strategie-narzędzi---code-mode"></a>
### 13. Strategie narzędzi - Code mode

**Zamiast wielu narzędzi model dostaje dwa (`find`, `execute`) i pisze kod.**

| | Function calling | Code mode |
|---|---|---|
| W kontekście | Wszystkie schematy | Tylko `find` i `execute` |
| Koszt kontekstu | Wysoki (≈ 2 300 z 3 000 tokenów przy 30 narzędziach) | Niski |
| Wdrożenie | Proste | Wymaga sandboxa (np. Daytona, Cloudflare); lokalnie proste |
| Wyniki pośrednie | Każdy wynik trafia do kontekstu | Zostają w sandboxie – do kontekstu trafia tylko to, co kod zwróci |
| Ryzyko | Mniejsze – schemat pilnuje argumentów | Model może napisać błędny kod; kod wykonuje się w sandboxie, więc sandbox musi być szczelny |

- W `<tools>` są tylko 2 schematy, a nie 30. Resztę model poznaje przez `find`.
- `execute` dostaje **kod jako tekst**. Funkcje `api.*` istnieją tylko w sandboxie harnessu.
- **Największa zaleta:** w jednym `execute` model łączy wiele wywołań, pętle i filtrowanie (np. pobierz 1000 zamówień → zwróć tylko sumę). Jak kucharz, który przynosi gotowe danie, a nie każdy składnik osobno.

**Przykład: lista narzędzi, pytanie, `find`, `execute` i odpowiedź** (format Qwen, ChatML):

```
<|im_start|>system
You are a helpful assistant.

# Tools
<tools>
{"name": "find", "description": "Search available API functions", "parameters": {"type": "object", "properties": {"query": {"type": "string"}}, "required": ["query"]}}
{"name": "execute", "description": "Run JavaScript in a sandbox with access to `api`", "parameters": {"type": "object", "properties": {"code": {"type": "string"}}, "required": ["code"]}}
</tools><|im_end|>
<|im_start|>user
Jaki jest mój e-mail?<|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "find", "arguments": {"query": "user"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
api.getUser(id: string): {name, email}
</tool_response><|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "execute", "arguments": {"code": "return (await api.getUser('me')).email"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
jan@example.com
</tool_response><|im_end|>
<|im_start|>assistant
Twój e-mail to jan@example.com.<|im_end|>
```

---

<a id="s01e01-14-źródła-narzędzi"></a>
### 14. Źródła narzędzi

**Źródło decyduje, skąd harness bierze narzędzia – model widzi je tak samo, bez względu na źródło.**

| | Własne narzędzia (sekcja 15) | CLI (sekcja 16) | Serwery MCP (sekcja 17) |
|---|---|---|---|
| Kto pisze kod narzędzia | Ty, w kodzie harnessu | Autor programu (`git`, `gh`, `curl`) | Autor serwera MCP |
| Gdzie działa | W procesie harnessu | W terminalu (przez `bash`) | W osobnym programie (lokalnie lub zdalnie) |
| Schematy w `<tools>` | Każde narzędzie osobno | 1 (`bash`) | Wszystkie narzędzia serwera (przy function calling) |
| Skąd model zna narzędzie | Ze schematu | Z wag (trening) albo z `--help` | Ze schematu podanego przez serwer |
| Kontrola | Pełna | Średnia – `bash` może wszystko | Mała – kod jest cudzy |
| Gdzie najlepiej | Logika aplikacji | Lokalnie | Produkcja, wiele harnessów |

- **Źródło ≠ strategia** – narzędzia z każdego źródła można pokazać dowolną strategią (sekcje 9–13).
- Dla modelu tool call to zawsze ten sam JSON – różnicę widzi tylko harness.

**Przykład: to samo pytanie „Jaki jest mój e-mail?” z każdego źródła:**

```
// Własne narzędzie – funkcja w kodzie harnessu
{"name": "get_user", "arguments": {"id": "me"}}

// CLI – komenda przez bash
{"name": "bash", "arguments": {"command": "gh api user --jq .email"}}

// Serwer MCP – narzędzie serwera, nazwa z prefiksem serwera (np. w Claude Code)
{"name": "mcp__github__get_me", "arguments": {}}
```

---

<a id="s01e01-15-źródła-narzędzi---własne-narzędzia"></a>
### 15. Źródła narzędzi - Własne narzędzia

**Własne narzędzie to funkcja w kodzie harnessu + schemat, który opisuje ją modelowi.**

1. Piszesz funkcję (np. `getUser(id)`).
2. Opisujesz ją schematem: nazwa, opis, argumenty.
3. Harness wkłada schemat do `<tools>`.
4. Model pisze tool call z nazwą narzędzia.
5. Harness po nazwie wybiera funkcję, wywołuje ją i dopisuje wynik do historii.

- **Opis jest dla modelu** – po nim model decyduje, kiedy i jak użyć narzędzia.
- Harness kontroluje wszystko: argumenty, uprawnienia, długość wyniku.

**Przykład: lista narzędzi, pytanie, tool call i odpowiedź** (format Qwen, ChatML):

```
<|im_start|>system
You are a helpful assistant.

# Tools
<tools>
{"name": "get_user", "description": "Get user profile by ID", "parameters": {"type": "object", "properties": {"id": {"type": "string", "description": "User ID or 'me'"}}, "required": ["id"]}}
</tools><|im_end|>
<|im_start|>user
Jaki jest mój e-mail?<|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "get_user", "arguments": {"id": "me"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
{"name": "Jan", "email": "jan@example.com"}
</tool_response><|im_end|>
<|im_start|>assistant
Twój e-mail to jan@example.com.<|im_end|>
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Każde narzędzie trzeba napisać i utrzymać | **CLI** (sekcja 16) – gotowe programy |
| Narzędzie działa tylko w jednym harnessie | **Serwer MCP** (sekcja 17) – jedno narzędzie dla wielu harnessów |

---

<a id="s01e01-16-źródła-narzędzi---cli"></a>
### 16. Źródła narzędzi - CLI

**Zamiast wielu narzędzi model dostaje `bash` i sam używa gotowych programów wiersza poleceń (`git`, `gh`, `curl`, `npm`).**

| | Własne narzędzia | CLI |
|---|---|---|
| W kontekście | Schemat każdego narzędzia | 1 schemat (`bash`) |
| Koszt kontekstu | Rośnie z liczbą narzędzi | Niski – model zna popularne CLI z wag (sekcja 5) |
| Wdrożenie | Trzeba napisać kod | Gotowe – wystarczy zainstalowany program |
| Ryzyko | Mniejsze – funkcja robi tylko to, co napisano | Większe – `bash` może wszystko (np. usunąć pliki); potrzebne uprawnienia lub sandbox |

- Nieznane CLI → model sam czyta `--help`.
- Długi wynik zajmuje kontekst – pomagają flagi typu `--json`, `--jq`, `| head`.
- Działa najlepiej **lokalnie**, gdzie programy są już zainstalowane i zalogowane.

**Przykład: lista narzędzi, pytanie, komenda i odpowiedź** (format Qwen, ChatML):

```
<|im_start|>system
You are a helpful assistant.

# Tools
<tools>
{"name": "bash", "description": "Run a shell command", "parameters": {"type": "object", "properties": {"command": {"type": "string"}}, "required": ["command"]}}
</tools><|im_end|>
<|im_start|>user
Jaki jest mój e-mail?<|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "bash", "arguments": {"command": "gh api user --jq .email"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
jan@example.com
</tool_response><|im_end|>
<|im_start|>assistant
Twój e-mail to jan@example.com.<|im_end|>
```

---

<a id="s01e01-17-źródła-narzędzi---serwery-mcp"></a>
### 17. Źródła narzędzi - Serwery MCP

**MCP (Model Context Protocol) to standard, w którym osobny program (serwer) wystawia narzędzia, a harness (klient) je pobiera i pokazuje modelowi.**

1. Harness łączy się z serwerem MCP – lokalnie (`stdio`) albo zdalnie (*Streamable HTTP*).
2. Pyta o listę narzędzi (`tools/list`) i dostaje nazwy, opisy, schematy.
3. Wkłada schematy do `<tools>` (często z prefiksem serwera, np. `mcp__github__get_me`).
4. Model pisze tool call → harness wysyła `tools/call` do serwera.
5. Wynik z serwera trafia do historii jako tool response.

| | Własne narzędzia | Serwer MCP |
|---|---|---|
| W kontekście | Tylko Twoje schematy | Wszystkie narzędzia serwera (często dziesiątki) |
| Koszt kontekstu | Pod Twoją kontrolą | Wysoki – dlatego warto użyć innej strategii niż function calling: dispatcher (sekcja 11), tool search (sekcja 12) lub code mode (sekcja 13) |
| Wdrożenie | Kod w harnessie | Konfiguracja serwera; jeden serwer działa w wielu harnessach (Claude Code, Codex, Cursor) |
| Ryzyko | Mniejsze – kod jest Twój | Kod serwera jest cudzy – trzeba mu ufać; jego opisy trafiają do kontekstu (prompt injection) |

- **Model nie wie o MCP** – widzi zwykłe narzędzia w `<tools>`.
- Serwer MCP wystawia nie tylko narzędzia:

| Element | Co to jest | Kto decyduje o użyciu |
|---|---|---|
| **Tools** | Akcje do wykonania (`tools/list`, `tools/call`) | Model (tool call) |
| **Resources** | Dane do przeczytania, np. pliki, rekordy (`resources/list`, `resources/read`) | Harness lub użytkownik |
| **Prompts** | Gotowe szablony poleceń (`prompts/list`, `prompts/get`) | Użytkownik (np. jako slash command) |
- **Skills** – nie są częścią rdzenia, tylko rozszerzenia MCP: serwer wystawia skille (format `SKILL.md`) jako resources, harness pobiera listę (`skills/list`) i sam decyduje, kiedy skill wczytać.
- Logowanie (np. OAuth) i uprawnienia są po stronie serwera → dobre na **produkcję**.
- Przykłady: Playwright MCP (przeglądarka), GitHub MCP.

**Przykład: lista narzędzi, pytanie, tool call i odpowiedź** (format Qwen, ChatML):

```
<|im_start|>system
You are a helpful assistant.

# Tools
<tools>
{"name": "mcp__github__get_me", "description": "Get my GitHub profile", "parameters": {"type": "object", "properties": {}}}
</tools><|im_end|>
<|im_start|>user
Jaki jest mój e-mail?<|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "mcp__github__get_me", "arguments": {}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
{"email": "jan@example.com"}
</tool_response><|im_end|>
<|im_start|>assistant
Twój e-mail to jan@example.com.<|im_end|>
```

---

<a id="s01e01-18-agent"></a>
### 18. Agent

**Agent = LLM + narzędzia w pętli.**

- Tool call → pętla trwa; odpowiedź tekstem → pętla się kończy.
- **Serce harnessu** to pętla `while` z limitem kroków (np. 40); za niski limit zatrzyma agenta przed odpowiedzią.
- Narzędzia mogą pochodzić z dowolnego źródła (sekcje 14–17): **CLI lokalnie, MCP na produkcji**.
- Minimalny agent jest prosty, **trwałe agenty do długich zadań** – dużo bardziej złożone.
- **Self-management** – agent sam zarządza swoimi ustawieniami (np. Pi, OpenCode 2).
- **Ambient, durable agents** – zdalne agenty działające wg harmonogramu i zdarzeń; wymagają bezpiecznych narzędzi (sandbox, dedykowane konta).

**Przykład: minimalna pętla agenta** (pseudokod, format OpenAI – pole `tool_calls`, rola `tool`):

```js
const messages = [{ role: "user", content: "Jakie pliki są w projekcie?" }];

for (let step = 0; step < 40; step++) {                     // limit kroków
  const reply = await llm({ messages, tools });             // request do serwera API
  messages.push(reply);                                      // odpowiedź do historii

  if (!reply.tool_calls) return reply.content;              // tekst → koniec pętli

  for (const call of reply.tool_calls) {                    // tool call → wykonaj
    const result = await runTool(call.name, call.arguments);
    messages.push({ role: "tool", tool_call_id: call.id, content: result });
  }
}
```

<a id="s01e01-rodzaje-agentów"></a>
#### Rodzaje agentów

**Rodzaje agentów to podział według dziedziny, w której agent się specjalizuje – pętla jest zawsze ta sama, różnią się narzędzia i kontekst.**

| Rodzaj | Co robi | Przykłady |
|---|---|---|
| **Coding agent** | Czyta i edytuje kod, uruchamia komendy i testy, pracuje z git | Claude Code, Codex, OpenCode, Pi |
| **Research agent** | Szuka informacji w wielu źródłach i pisze raport | Deep Research (ChatGPT, Gemini, Claude) |
| **Browser / computer-use agent** | Steruje przeglądarką albo pulpitem: klika, pisze, robi zrzuty ekranu | ChatGPT Agent, Claude computer use |
| **Agent obsługi klienta** | Odpowiada klientom i wykonuje akcje w systemach firmy, np. zwroty czy zmiany zamówień | Boty supportu |
| **Agent danych** | Pisze zapytania i analizuje dane | Agenci SQL i analityczni |
| **Osobisty asystent** | Zarządza pocztą, kalendarzem i notatkami | Asystenci z dostępem do e-maila i kalendarza |

| Ograniczenie | Rozwiązanie |
|---|---|
| Jeden agent ma jedną pętlę i jeden kontekst, robi jedną rzecz naraz, a jego proces ginie z terminalem | **Multiagenci** (sekcja 19) – koordynator, workery i środowisko uruchomieniowe |

---

<a id="s01e01-19-multiagenci"></a>
### 19. Multiagenci

**Multiagenci to układ wielu agentów, z których każdy ma własną pętlę (sekcja 18) i własny kontekst, a koordynator zleca pracę workerom – potrzebują środowiska, w którym ich procesy działają równolegle i trwale.**

- **Koordynator** – agent, który rozmawia z Tobą, dzieli pracę i uruchamia workery przez narzędzie (np. CLI).
- **Worker** – osobna, w pełni interaktywna instancja agenta z własną pętlą; może pracować w tle.
- **Komunikacja przez pliki** – agenci nie rozmawiają ze sobą bezpośrednio, tylko zostawiają tickety, raporty i commity w plikach i git.

| | Subagent (sekcja 6) | Worker |
|---|---|---|
| Gdzie żyje | W wątku rodzica | Osobny proces w środowisku uruchomieniowym |
| Interakcja | Oddaje wynik jako `tool_result` i znika | Można do niego wejść w każdej chwili |
| Start | Tool call rodzica | Także w tle, np. z harmonogramu albo webhooka |
| Trwałość | Kończy się z wątkiem | Przeżywa zamknięcie terminala |

<a id="s01e01-środowisko-uruchomieniowe-dla-multiagentów"></a>
#### Środowisko uruchomieniowe dla multiagentów

**Środowisko uruchomieniowe dla multiagentów to warstwa po stronie klienta, która trzyma procesy agentów, pokazuje ich stan i daje agentom API do uruchamiania innych agentów – sama ich nie koordynuje.**

- **Herdr** – przykład takiego środowiska: serwer, który trzyma instancje Pi w panelach (pane = prawdziwy terminal) i utrzymuje je przy życiu po zamknięciu okna.
- **Poza trasą do modelu** – nie przechodzi przez nie JSON, ChatML ani tokeny; strona dostawcy z sekcji 2 zostaje bez zmian.
- **Dwie role** – obudowuje UI i harness każdego agenta, a dla koordynatora jest zwykłym narzędziem (`herdr agent start/prompt/read`), którym uruchamia workera.

**Przykład: request z Herdr** (trasa z sekcji 2 uzupełniona o Herdr):

```
            Harmonogram / Webhook
                     │ herdr agent start
                     ▼
   ┌─ Herdr Server (procesy, działa bez okna) ──────────┐
   │  Pane 1                                            │
Ty ┼──► UI ──► Harness (Pi, koordynator) ──JSON─────────┼──► Serwer API ──► Tokenizer ──► Model
   │                    │                               │
   │                    │ tool call: herdr CLI          │
   │                    ▼                               │
   │  Pane 2                                            │
   │    UI ──► Harness (Pi, worker) ──JSON──────────────┼──► Serwer API ──► Tokenizer ──► Model
   └────────────────────────────────────────────────────┘
   └───────────────── harness (klient) ─────────────────┘   └───────── dostawca (serwer) ─────────┘
```

- Response wraca tą samą trasą do pane'a, z którego wyszedł request; wynik workera koordynator czyta z jego ekranu (`herdr agent read`), a nie przez API.

| Środowisko uruchomieniowe robi | Środowisko uruchomieniowe nie robi |
|---|---|
| Trzyma procesy agentów, także po zamknięciu terminala | Nie decyduje, komu dać jakie zadanie |
| Porządkuje agentów (workspace, taby, panele) | Nie wywołuje modelu |
| Pokazuje stan: working, blocked, done | Nie merguje wyników i nie pilnuje końca joba |
| Daje agentom CLI do uruchamiania innych agentów | Nie dzieli pracy – to rola koordynatora |

> Środowisko uruchomieniowe to **hala z warsztatami**: daje każdemu agentowi stanowisko i tabliczkę ze statusem, ale **kierownikiem zmiany jest koordynator**.

<a id="s01e01-rodzaje-środowisk-uruchomieniowych-dla-multiagentów"></a>
#### Rodzaje środowisk uruchomieniowych dla multiagentów

**Rodzaje środowisk uruchomieniowych dla multiagentów to podział według tego, gdzie żyją procesy agentów i jak bardzo agenci są od siebie odizolowani.**

| Rodzaj | Przykłady | Gdzie żyją agenci | Czym się wyróżnia |
|---|---|---|---|
| **Multipleksery terminali** | `tmux`, Zellij | Sesje na Twojej maszynie | Ogólne narzędzia, nie zrobione pod agentów, bez statusu agenta |
| **Serwery agentów w terminalu** | Herdr | Panele serwera na Twojej maszynie | Jak multiplekser, ale pod agentów: status, CLI dla agenta, procesy przeżywają zamknięcie okna |
| **Terminale pod agentów** | cmux, Warp | Okno terminala | Wygodny podgląd wielu agentów, ale zwykle bez serwera, który trzyma procesy |
| **Lokalne aplikacje nad harnessami** | Claude Squad, Conductor, Superset, T3 Code | Lokalnie, każdy agent we własnym git worktree | Gotowe UI i izolacja kodu; sterujesz Ty, a nie agent |
| **Cloud agents** | Codex cloud, Cursor cloud agents, Devin, Claude Code on the web | Własna maszyna lub kontener u dostawcy | Pełna izolacja i nie blokują Twojego komputera; środowisko wybiera dostawca |
| **Sandboxy i kontenery** | Docker, devcontainers, E2B, Daytona, Modal | Kontener albo mikro-VM, lokalnie lub w chmurze | Izolacja i bezpieczeństwo – fundament, na którym budujemy własne środowisko |
| **Durable execution** | Temporal, Inngest | Serwer workflow | Długie zadanie przetrwa awarię i wznowi się od miejsca przerwania |

- **Kryteria dobrego środowiska** – trwałość (procesy przeżywają zamknięcie okna), izolacja (worktree, kontener, VM), widoczny stan agenta i API dla agenta (CLI albo MCP); Herdr spełnia wszystkie, izolację kodu – razem z git worktrees.
- Narzędzia zmieniają się co kilka tygodni, a kategorie i kryteria zostają.

---

<a id="s01e01-20-wnioski"></a>
### 20. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Model | Model **nie odpowiada na wiadomość** – dopisuje token po tokenie do historii i nie cofnie wybranego. |
| 1. Model | Dla modelu **czat to tekst** z tokenami specjalnymi (ChatML). |
| 2. Model - Przepływ danych | Wiadomość idzie przez **harness** (u Ciebie) i **serwer API z tokenizerem** (u dostawcy) – model widzi tylko **tokeny**, a odpowiedź wraca tą samą drogą. |
| 3. Model - Wejście | Harness wysyła **JSON: tekst + ustawienia**, a serwer API składa z niego **ChatML** – AGENTS.md, skills i memory to dla modelu zwykły tekst. |
| 4. Model - Wyjście | **Schemat kontroluje kształt, nie prawdę.** |
| 5. Model - Ograniczenia | Wyniki są **niedeterministyczne** – pracujemy na prawdopodobieństwie, nie na pewności. |
| 5. Model - Ograniczenia | Czego nie ma w **wagach** ani w **kontekście**, tego model nie użyje; **konfabulacja** wynika dziś głównie z braku kontekstu. |
| 5. Model - Ograniczenia | **Długie konteksty są stratne** – trzymaj się poniżej 30–40% okna. |
| 6. Model - Rozwiązania ograniczeń | Ograniczeń **nie da się usunąć** – daj modelowi lepszy kontekst (reasoning, fakty, memory, subagenty) i **sprawdzaj wynik**. |
| 7. Harness | Model **tylko generuje tokeny** – resztę robi **harness**. |
| 8. Narzędzia | **Narzędzia** dają dane spoza treningu i działanie w świecie. |
| 9–13. Strategie narzędzi | **Im mniej o narzędziach w kontekście, tym taniej** – ale tym więcej model musi zgadnąć lub doczytać. |
| 14–17. Źródła narzędzi | **Źródło narzędzia** (własne, CLI, MCP) zmienia pracę harnessu, nie to, co widzi model. |
| 18. Agent | **Pętla + narzędzia = agent.** |
| 19. Multiagenci | Multiagenci potrzebują **środowiska uruchomieniowego**, które **trzyma procesy i stan** agentów, ale pracę dzieli **koordynator**, a nie środowisko. |
| Całość | **Harness ukrywa mechanikę**, a mechanika jest stabilna od 2022 – pozwala **rozumować od pierwszych zasad**. |

---

<a id="s01e01-21-pytania"></a>
### 21. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Model | Czym jest LLM? | Siecią z wagami, która dopisuje dalszy ciąg tekstu, zgadując kolejne tokeny |
| 1. Model | Jak LLM generuje tekst? | Token po tokenie, aż wybierze token stopu; wybranego tokenu nie cofnie |
| 1. Model | Czym jest tokenizer? | Słownikiem zamieniającym tekst na ID tokenów i z powrotem |
| 1. Model | Co robi `temperature`? | Steruje losowaniem: niżej – przewidywalniej, wyżej – bardziej różnorodnie |
| 1. Model | Czym jest ChatML? | Formatem, który tokenami specjalnymi zamienia rozmowę w tekst do dokończenia |
| 1. Model | Jakie są role w rozmowie? | `system`, `user`, `assistant`, często `tool`; zestaw zależy od formatu treningowego |
| 2. Model - Przepływ danych | Którędy płyną dane między Tobą a modelem? | Przez harness (u Ciebie) i serwer API z tokenizerem (u dostawcy) – w obie strony tą samą trasą |
| 3. Model - Wejście | Jaką drogę przechodzi wiadomość do modelu? | UI → harness → JSON → serwer API → ChatML → tokenizer (encode) → tokeny → model |
| 4. Model - Wyjście | Jak odpowiedź wraca do użytkownika? | Tokeny → tokenizer (decode) → tekst → serwer API → JSON → harness → UI |
| 4. Model - Wyjście | Co gwarantuje structured output? | Tylko kształt odpowiedzi, nie prawdziwość |
| 4. Model - Wyjście | Czym jest constrained decoding? | Silnik dopuszcza tylko tokeny zgodne ze schematem, więc JSON zawsze ma właściwy kształt |
| 5. Model - Ograniczenia | Czy API pamięta rozmowę? | Nie – każdy request wysyła całą historię |
| 5. Model - Ograniczenia | Skąd dziś biorą się halucynacje? | Głównie z brakującego lub błędnego kontekstu |
| 5. Model - Ograniczenia | Dlaczego model nie zna daty? | Knowledge cutoff; aktualne dane tylko przez narzędzia |
| 5. Model - Ograniczenia | Czym jest prompt injection? | Model wykonuje polecenie ukryte w danych, bo instrukcja i dane to dla niego ten sam tekst |
| 5. Model - Ograniczenia | Dlaczego model przytakuje? | Trenowano go na ocenach ludzi, którzy wolą zgodę |
| 5. Model - Ograniczenia | Skąd ≈ 21k tokenów przy „say hi”? | System prompt, opisy narzędzi, `CLAUDE.md`, `git status` itd. |
| 5. Model - Ograniczenia | Dlaczego nie warto zapełniać 1M tokenów? | Jakość rozumowania spada; najlepiej poniżej 30–40% okna |
| 5. Model - Ograniczenia | Czy `temperature: 0` gwarantuje powtarzalność? | Nie – wpływ mają też m.in. sprzęt i infrastruktura |
| 6. Model - Rozwiązania ograniczeń | Jak radzić sobie z ograniczeniami modelu? | Nie da się ich usunąć – dawaj lepszy kontekst i sprawdzaj wynik |
| 6. Model - Rozwiązania ograniczeń | Po co reasoning? | Model buduje lepszy kontekst i poprawia się przed odpowiedzią |
| 6. Model - Rozwiązania ograniczeń | Czym jest self-querying? | Model zadaje sobie pytania pomocnicze, by wydobyć wiedzę z wag do kontekstu |
| 6. Model - Rozwiązania ograniczeń | Jak sprawdzić wynik modelu? | Structured outputs, testy, kilka przebiegów, drugi model jako sędzia |
| 6. Model - Rozwiązania ograniczeń | Jak dać agentowi pamięć? | Harness zapisuje ważne informacje poza modelem i wkłada je do kontekstu, gdy są potrzebne |
| 6. Model - Rozwiązania ograniczeń | Po co subagenty? | Osobne konteksty na części zadania poprawiają jakość dużych zadań |
| 6. Model - Rozwiązania ograniczeń | Czym jest prompt caching? | Dostawca zapamiętuje niezmienny początek kontekstu, więc kolejne requesty są tańsze i szybsze |
| 7. Harness | Czym różni się model od harnessa? | Model tylko generuje tokeny (silnik); harness robi resztę (samochód) |
| 8. Narzędzia | Po co modelowi narzędzia? | To jedyny kontakt ze światem – model prosi tool callem, harness wykonuje |
| 9. Strategie narzędzi | Czym różnią się strategie narzędzi? | Tym, ile model wie z góry: function calling – pełne schematy, dispatcher – same sygnatury, tool search – same nazwy, schemat pobiera na żądanie, code mode – nic, doczytuje przez `find` |
| 10. Strategie narzędzi - Function calling | Jak działa tool call? | Model pisze wywołanie → stop → harness wykonuje → wynik do historii → kolejny request |
| 11. Strategie narzędzi - Dispatcher | Czym jest dispatcher? | Jedno narzędzie `call_tool(name, args)` – model podaje nazwę, harness wywołuje właściwe narzędzie |
| 12. Strategie narzędzi - Tool search | Czym jest tool search? | Model widzi nazwy narzędzi i pełny schemat pobiera przez `tool_search` dopiero, gdy go potrzebuje |
| 13. Strategie narzędzi - Code mode | Czym jest code mode? | Model dostaje `find` i `execute` i pisze kod zamiast wołać wiele narzędzi |
| 13. Strategie narzędzi - Code mode | Jaka jest największa zaleta code mode? | Wiele wywołań w jednym kodzie; wyniki pośrednie zostają w sandboxie, a nie w kontekście |
| 14. Źródła narzędzi | Czym różnią się źródła narzędzi? | Tym, kto pisze i gdzie działa kod: własne – w harnessie, CLI – gotowe programy przez `bash`, MCP – osobny serwer |
| 15. Źródła narzędzi - Własne narzędzia | Jak dodać własne narzędzie? | Napisać funkcję i schemat; harness wkłada schemat do `<tools>` i woła funkcję po nazwie |
| 16. Źródła narzędzi - CLI | Dlaczego CLI jest tanie w kontekście? | Wystarczy 1 schemat (`bash`); popularne CLI model zna z wag |
| 17. Źródła narzędzi - Serwery MCP | Czym jest serwer MCP? | Osobnym programem, który wystawia narzędzia (`tools/list`, `tools/call`) dla wielu harnessów |
| 17. Źródła narzędzi - Serwery MCP | CLI czy MCP? | CLI lokalnie, MCP na produkcji |
| 17. Źródła narzędzi - Serwery MCP | Co poza narzędziami wystawia serwer MCP? | Resources (dane do przeczytania) i prompts (szablony poleceń) |
| 18. Agent | Czym jest agent? | LLM w pętli: tool call kontynuuje, odpowiedź tekstowa kończy |
| 18. Agent | Jakie są rodzaje agentów? | Według dziedziny: coding, research, browser / computer-use, obsługa klienta, dane, osobisty asystent – pętla ta sama, inne narzędzia |
| 18. Agent | Czym są ambient, durable agents? | Zdalne agenty działające wg harmonogramu i zdarzeń, z bezpiecznymi narzędziami |
| 19. Multiagenci | Czym worker różni się od subagenta? | Worker to osobny, interaktywny proces, który przeżywa zamknięcie terminala; subagent żyje w wątku rodzica |
| 19. Multiagenci | Czym jest środowisko uruchomieniowe dla multiagentów? | Warstwą po stronie klienta, która trzyma procesy agentów, pokazuje ich stan i daje im API do uruchamiania innych agentów |
| 19. Multiagenci | Czy Herdr koordynuje agentów? | Nie – hostuje ich procesy; pracę dzieli koordynator |
| 19. Multiagenci | Jakie są rodzaje środowisk uruchomieniowych? | Multipleksery, serwery agentów (Herdr), terminale pod agentów, lokalne aplikacje, cloud agents, sandboxy, durable execution |

---

<a id="s01e02"></a>
## S01E02 – Sterowanie modelem przez kontekst

<a id="s01e02-opis"></a>
### Opis

**Cel wykładu:** zrozumieć, co agent widzi w kontekście i dlaczego nie zawsze z tego korzysta, żeby świadomie sterować jego zachowaniem (AGENTS.md, skills, narzędzia, subagenty) i przy okazji zmniejszyć własne obciążenie poznawcze.

> Model żyje jak bohater **Dnia Świstaka**: co rano **budzi się bez pamięci** (kontekst i jego ograniczenia, sekcje 1–3), czyta **karteczki zostawione na lodówce** (AGENTS.md, skills, memory, baza wiedzy, sekcje 4–8), w ciągu dnia **sam szuka informacji i wysyła pomocników** (narzędzia, subagenty, sekcje 9–10), a niektóre rzeczy dzieją się zawsze, jak **budzik o 6:00** (hooki, sekcja 11). Wieczorem zagląda do **instrukcji obsługi samego siebie** (konfiguracja, sekcja 12) i **poprawia karteczki na jutro** (samodoskonalenie, sekcja 13).

---

<a id="s01e02-1-kontekst"></a>
### 1. Kontekst

**Kontekst to wszystko, co model widzi w danym wątku, złożone dla niego przez harness – na starcie sesji model nie wie nic o nas, projekcie ani zadaniu, więc kontekst to całe jego „rozumienie sytuacji”.**

- **Dzień Świstaka** – model budzi się w każdym wątku z wiedzą z treningu, ale bez wiedzy, gdzie jest, po co i co ma robić. Kontekst to karteczki, które mu zostawiamy.
- **Zachowanie agenta zależy od kontekstu** co najmniej tak samo jak od modelu – to nasze główne narzędzie sterowania.
- **Kontekst to nie tajemnica** – można zapytać agenta, co widzi, i dostać listę bloków od góry do dołu.

**Przykład: prompt, który pokazuje kontekst agenta:**

```
Nie uruchamiaj żadnych narzędzi. Wypisz bloki kontekstu, które teraz widzisz,
od góry do dołu: system prompt, narzędzia, skills itd.
```

<a id="s01e02-co-widzi-agent"></a>
#### Co widzi agent

**To, co widzi agent, to bloki kontekstu złożone przez harness – dużo więcej niż nasza wiadomość, także po niej.**

Kolejność bloków w Claude Code (uproszczona):

```
┌ definicje narzędzi (Agent, Bash, Edit, Read, Write…)
│ system prompt (tożsamość, zasady, styl, „potwierdź ryzykowne akcje”, zarządzanie kontekstem)
│ CLAUDE.md (globalny i projektowy), MEMORY.md
│ git status, zasady commitów i PR
│ ── wiadomość użytkownika ──
│ środowisko, output style
│ lista narzędzi odroczonych (deferred – sama nazwa, schemat na żądanie)
│ typy agentów, serwery MCP, lista skilli, auto mode
└ przypomnienia (system reminders), dzisiejsza data
```

| Harness | Cechy kontekstu |
|---|---|
| **Claude Code** | Rozbudowany: narzędzia, system prompt, CLAUDE.md, git status; dużo bloków dopiero po wiadomości użytkownika |
| **Codex** | Podobna struktura; wiadomość użytkownika bliżej końca |
| **Pi** | Minimalny: krótki system prompt, 4 narzędzia (`read`, `bash`, `edit`, `write`), skills, instrukcje projektu, kontekst projektu, wiadomość |

> Kolejność bloków różni się między harnessami, ale zasada jest ta sama: model zna tylko to, co dostał.

<a id="s01e02-nie-tylko-tekst"></a>
#### Nie tylko tekst

**„Nie tylko tekst” to zasada, że w kontekście mogą być też obrazy – dla modelu obraz to po prostu kolejny fragment kontekstu.**

- Zrzut ekranu ze strzałką i dopiskiem „Ugly. Get rid of it.” – bez żadnego tekstu w wiadomości – wystarczy, żeby agent znalazł ikonę w kodzie i ją usunął.
- Agent sam może dodać obraz do kontekstu: uruchamia zmianę, otwiera przeglądarkę, robi zrzut ekranu narzędziem i ocenia wynik.

<a id="s01e02-dwie-strony-kontekstu"></a>
#### Dwie strony kontekstu

**Dwie strony kontekstu to kontekst modelu i kontekst w naszej głowie – liczy się nie tylko to, co widzi agent, ale też to, co sami musimy pamiętać.**

- **Kontekst modelu** – wszystko, co agent widzi w wątku (cała sekcja 1).
- **Kontekst w naszej głowie** – wszystko, co sami musimy pamiętać i pilnować podczas pracy z agentami; to **obciążenie poznawcze** (*cognitive load*).
- Wiele agentów naraz → ciągłe przełączanie i decyzje → zmęczenie → akceptujemy wszystko, a agentom brakuje kontekstu → **slop** (bylejakość).
- **Wyjście ze spirali** – rozumiemy kontekst modelu i dostarczamy go automatycznie (AGENTS.md, skills, hooki itd., sekcje 4–12). Wtedy nie trzymamy go w głowie i nie podajemy ręcznie w każdym wątku. Mamy mniej na głowie i możemy skupić się na tym, co ważne.

---

<a id="s01e02-2-kontekst---ograniczenia"></a>
### 2. Kontekst - Ograniczenia

**Ograniczenia kontekstu to powody, przez które model nie używa tego, co ma w kontekście, albo nie ma w nim tego, co powinien – sama obecność informacji nie znaczy, że model jej użyje, bo prompt to nie program wykonywany linia po linii.**

- **Model to nie kompilator** – reguły i warunki w prompcie zwiększają szansę, ale niczego nie gwarantują. Jak model przetwarza kontekst w środku, wciąż jest przedmiotem badań.

| Ograniczenie | Przyczyna | Rozwiązanie |
|---|---|---|
| **Attention** – model nie łączy reguł, faktów i instrukcji | Słabe rozumienie relacji między pojęciami w długim kontekście | Krótkie wątki, mniej instrukcji (sekcja 3) |
| **Instruction following** – model nie wykonuje polecenia; szczególny przypadek: **instruction drift** (z czasem przestaje) | Słabość modelu w trzymaniu się instrukcji systemu, dewelopera, użytkownika; przy drifcie – coraz dłuższy kontekst | Krótkie, jasne instrukcje; skills zamiast długich plików (sekcja 6); krótkie wątki (sekcja 3); hooki dla reguł, które muszą zadziałać zawsze (sekcja 11) |
| **Context issues** (*silent context loss*) – myślimy, że model coś widzi, a nie widzi | Harness przycina lub kompresuje kontekst (auto-compaction), oszczędzając tokeny; błędy techniczne | Krótkie wątki; pytać agenta, co widzi (sekcja 1) |
| **Missing context** – informacja nigdy nie trafiła do modelu | Jak człowiek: bez danych nie zrozumie zadania; zgaduje albo halucynuje | Handoff, wiedza w kodzie (sekcja 3); AGENTS.md, baza wiedzy (sekcje 5, 8) |
| **Rozumienie ogólnego kontekstu** – model inaczej interpretuje pojęcia | Różne znaczenia słów; problemy ze szczegółami w obrazie, audio; „ciche” błędy przy czytaniu strony lub dokumentu | Słownik pojęć w AGENTS.md (sekcja 5) |
| **Brak współdzielenia między wątkami** – poprawiony błąd wraca w innym wątku | Każdy wątek ma osobny kontekst; wątki nie wiedzą o sobie | Wiedza zapisana w kodzie i plikach (sekcja 3), memory (sekcja 7) |
| **Limit okna** – błąd przy przepełnieniu | Okno obejmuje wejście i wyjście – przy 95% zajętego okna wystarczy, że reasoning, tool call lub odpowiedź przekroczy pozostałe 5% | Krótkie wątki, subagenty (sekcja 10) |

> **Większość przyczyn jest poza naszą kontrolą – ale nie wszystkie.** Pracujemy na zwiększaniu szansy, a nie na pewności.

---

<a id="s01e02-3-kontekst---rozwiązania-ograniczeń"></a>
### 3. Kontekst - Rozwiązania ograniczeń

**Rozwiązania ograniczeń kontekstu to sposoby, którymi sami decydujemy, co i kiedy trafia do kontekstu – najprostsza zasada to: trzymaj wątki jak najkrótsze.**

| Rozwiązanie | Jak działa | Na jakie ograniczenie (sekcja 2) |
|---|---|---|
| **Krótkie wątki** – wątek „jednorazowy”, zamykany zaraz po zadaniu | Mniej tekstu → lepsza uwaga, mniej kompresji, daleko od limitu okna | Attention, context issues, limit okna |
| **Handoff** – plik z opisem stanu pracy dla kolejnego wątku | Agent zapisuje, co zrobił i co zostało; nowy wątek czyta plik zamiast odkrywać wszystko od nowa | Brak współdzielenia między wątkami, missing context |
| **Wiedza w kodzie** – kod i pliki jako wspólna pamięć wątków | Najlepsze źródło dla modelu to sam kod; dobry układ plików ułatwia znalezienie | Brak współdzielenia między wątkami |
| **Pytanie agenta** – „co widzisz?”, „dlaczego tak zrobiłeś?” | Agent pokazuje swój kontekst i powód decyzji; poprawiamy źródło problemu (sekcja 13) | Context issues, missing context |
| **Personalizacja harnessu** – wiedza (AGENTS.md, skills, memory, baza wiedzy), działanie (narzędzia, subagenty, hooki) i meta (konfiguracja), sekcje 4–12 | Harness sam dostarcza wiedzę, na starcie albo na żądanie, i oddaje część pracy do osobnych kontekstów, z których wraca tylko krótki wynik | Missing context, rozumienie ogólnego kontekstu, attention, limit okna |

**Przykład: handoff między dwiema sesjami:**

```
# Sesja 1
User:  Dodajemy do koszyka kody rabatowe i paragon. Zrób tylko krok 1 i testy.
Agent: (zmienia cart.js, testy 8/8 OK, zapisuje handoff.md)           ≈ 5 000 tokenów

# handoff.md
# Cart: discount codes + receipt
Praca podzielona na 2 kroki.
Zrobione: krok 1 – kod SAVE10 (−10%), testy przechodzą.
Do zrobienia: krok 2 – funkcja receipt(), zwraca jeden string.

# Sesja 2 (nowy wątek, bez historii)
User:  Kontynuuj pracę opisaną w handoff.md.
Agent: cat handoff.md → implementuje krok 2                            ≈ 500 tokenów
```

> Nowy wątek wydaje się stratą, bo agent musi odkryć kontekst od nowa – dlatego kontekst trzeba mu **podać automatycznie** (sekcja 4).

---

<a id="s01e02-4-personalizacja-harnessu"></a>
### 4. Personalizacja harnessu

**Personalizacja harnessu to dopasowanie harnessu do nas i projektu tak, żeby sam dawał agentowi potrzebny kontekst i możliwości – podstawowym budulcem są system plików i pliki tekstowe.**

- **Pliki tekstowe jako prymityw** – w plikach są sesje, ustawienia, instrukcje. Agent umie je edytować, więc **może zmieniać własne ustawienia**.
- Elementy można definiować **globalnie** (wszystkie projekty, tylko u nas) albo **lokalnie** (projekt, dla całego zespołu).

<a id="s01e02-podział-według-roli-vs-mechanizmu-vs-kanału"></a>
#### Podział według roli vs mechanizmu vs kanału

**Elementy personalizacji można podzielić na trzy sposoby: według roli (po co element jest), według mechanizmu (kto i kiedy wkłada go do kontekstu) albo według kanału (w jakiej formie i skąd przychodzi) – to trzy perspektywy na te same elementy.**

| | Podział według roli | Podział według mechanizmu | Podział według kanału |
|---|---|---|---|
| Pytanie | Czego użyć, żeby agent coś **wiedział**, coś **zrobił** albo **znał samego siebie**? | Czy to **na pewno** trafi do kontekstu i kto o tym decyduje? | W jakiej **formie** i **skąd** element przychodzi? |
| Grupy | Wiedza, działanie, meta | Kontekst startowy, wywołanie narzędzia, wywołanie przez użytkownika, zdarzenie w harnessie | Wbudowane w harness, pliki, MCP, CLI |
| Przydaje się przy | Projektowaniu personalizacji | Debugowaniu: „czemu agent tego nie użył?” | Wyborze, jak zbudować i rozdać element (koszt kontekstu, odkrywalność) |

Wszystkie elementy w trzech perspektywach naraz:

| Element | Opis | Czas w kontekście | Rola | Mechanizm | Kanał |
|---|---|---|---|---|---|
| **AGENTS.md** (sekcja 5) | Główny plik z kontekstem projektu i zasadami (`CLAUDE.md` w Claude Code) | Zawsze, na początku wątku | Wiedza | Kontekst startowy | Pliki |
| **Skills** (sekcja 6) | Folder z `SKILL.md` i opcjonalnymi skryptami, opisujący jeden proces | Nazwa i opis zawsze; treść na żądanie | Wiedza | Kontekst startowy (nazwa i opis); wywołanie narzędzia lub przez użytkownika (treść) | Pliki, MCP – skills |
| **Memory** (sekcja 7) | Wspomnienia dostępne między wątkami (np. `MEMORY.md` – indeks do plików ze szczegółami) | Zależnie od harnessu: indeks na start, reszta na żądanie | Wiedza | Kontekst startowy (indeks); wywołanie narzędzia (pliki); przez MCP tylko wywołanie narzędzia | Pliki, MCP – tools |
| **Baza wiedzy** (sekcja 8) | Pliki o produkcie i procesach, niezwiązane z jednym harnessem | Na żądanie (agent czyta pliki) | Wiedza | Wywołanie narzędzia; wywołanie przez użytkownika (dołączony MCP resource) | Pliki, MCP – resources |
| **Narzędzia** (sekcja 9) | Funkcje, które agent wywołuje | Schematy na start albo na żądanie (wyszukiwanie narzędzi) | Działanie | Kontekst startowy (schematy) lub wyszukiwanie; wywołanie narzędzia | Wbudowane w harness, pliki (np. Pi), MCP – tools, CLI |
| **Subagenty** (sekcja 10) | Agent w osobnym wątku z własną instrukcją i ustawieniami (model, narzędzia, uprawnienia) | Nazwa i opis zawsze; wynik po zakończeniu pracy | Działanie | Kontekst startowy (nazwa i opis); wywołanie narzędzia | Wbudowane w harness, pliki |
| **Workery** (sekcja 10) | Subagent w osobnym procesie; powiadamia o końcu pracy | Powiadomienie o końcu pracy | Działanie | Wywołanie narzędzia; zdarzenie w harnessie (harmonogram, webhook) | Wbudowane w harness, pliki |
| **Hooki** (sekcja 11) | Własna logika podpięta pod moment interakcji | Zależnie od hooka | Działanie | Zdarzenie w harnessie | Pliki |
| **Konfiguracja** (sekcja 12) | Ustawienia harnessu (np. uprawnienia, model, narzędzia, MCP, hooki) wraz z dokumentacją (`settings.json` w Claude Code) | Gdy agent jej potrzebuje – można „porozmawiać z agentem o nim samym” | Meta | Wywołanie narzędzia | Pliki |

> Nasza rola: trzymać system **tak prosty, jak to możliwe**.

---

<a id="s01e02-5-personalizacja-wiedza---agentsmd"></a>
### 5. Personalizacja (Wiedza) - AGENTS.md

**AGENTS.md to plik, który harness ładuje na początku każdego wątku – służy do wiedzy, której nie da się łatwo zdobyć, i do sterowania zachowaniem, a nie do opisywania tego, co agent sam znajdzie jedną komendą.**

- **CLAUDE.md** – nazwa tego pliku w Claude Code; plik może wskazywać inne dokumenty (moduły, funkcje, których nie widać z kodu).
- **Kieruje, ale nie gwarantuje** – agent nie zawsze zastosuje każdą regułę (sekcja 2).

| Do AGENTS.md | Poza AGENTS.md |
|---|---|
| Krótki opis projektu – co to jest | Ścieżki do plików – model świetnie je znajduje |
| Wartości projektu, które model łamie (np. wydajność, praca zdalna) | Wszystko, co da się zdobyć jedną komendą |
| Sposób myślenia autora („measure twice, cut once”, YAGNI) | Rzadko potrzebne procedury → skills (sekcja 6) |
| **Słownik pojęć** zespołu | Szczegółowe instrukcje do jednego zadania |

- **Słownik pojęć** (*glossary*) – wspólna gramatyka: model nie nazywa jednej rzeczy na trzy sposoby w trzech wątkach. Daje więcej, niż się wydaje.
- Treść bywa „na wyczucie” (*vibes*) – chodzi o to, żeby skierować model w stronę naszego sposobu myślenia.
- **Jak poprawiać:** gdy agent zrobi coś nie tak (zły plik, złe narzędzie, push bez zgody, zbyt długa praca), zapytaj go, dlaczego – i popraw plik.

**Przykład: AGENTS.md w stylu T3 Code** (skrócony):

```markdown
# T3 Code
Minimalny interfejs webowy dla agentów kodujących.

## Co jest dla nas ważne
- Open at the core – otwarty rdzeń.
- Performance – nie wprowadzaj zmian, które spowalniają aplikację.
- Remote-ready – każda funkcja działa zdalnie tak samo jak lokalnie.
- Multi-surface – web, desktop i mobile.

## Jak pracujemy
- Measure twice, cut once.
- You ain't gonna need it.

## Słownik
- thread – jedna rozmowa z agentem
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Wszystko w AGENTS.md zajmuje kontekst w każdym wątku, także gdy nie jest potrzebne (np. komendy Tailscale na lokalnej maszynie) | **Skills** (sekcja 6) – wiedza ładowana tylko wtedy, gdy jest potrzebna |

---

<a id="s01e02-6-personalizacja-wiedza---skills"></a>
### 6. Personalizacja (Wiedza) - Skills

**Skill to instrukcja, którą model wczytuje sam, gdy uzna ją za potrzebną – w kontekście jest tylko jego nazwa i opis.**

- **Skill** – folder z plikiem `SKILL.md` (nazwa, opis, opcjonalne metadane, treść) i opcjonalnymi skryptami.
- **Ładowanie na żądanie** – model widzi tylko nazwę i opis; treść trafia do kontekstu, gdy model (albo użytkownik, np. slash command) ją wywoła.
- **Opis = trigger** – opis nie mówi, *co* skill robi, tylko **kiedy** go użyć. Od niego zależy, czy model go wybierze.
- **Prosta nazwa** – łatwo ją zapamiętać i łatwo ją wybrać modelowi; nazwy skilli łatwo się na siebie nakładają.

**Przykład: skill wywoływany tylko na hasło** (`SKILL.md`):

```markdown
---
name: full-stop
description: Use when Theo asks for "full stop" or explicitly invokes this skill. Not when he asks to stop working.
---
Theo is not watching. Own the work until the PR is ready to merge.
1. Fix, verify, review – loop until it works.
2. Open a PR and monitor it until it is ready.
3. Never merge. Stop and tell Theo it is ready.
```

| Opis | Kiedy model wczyta skill |
|---|---|
| Wąski („Use when Theo asks for full stop”) | Tylko na wyraźne hasło |
| Szeroki („Use whenever an agent drafts, posts or replies to PR comments”) | Sam, gdy pasuje do sytuacji – także w innych skillach |

<a id="s01e02-jak-pisać-skills"></a>
#### Jak pisać skills

**Dobrze napisany skill to krótka instrukcja z jasnym celem i zasadami zamiast szczegółowych reguł – działa lepiej niż długi i szczegółowy.**

| Zamiast | Lepiej |
|---|---|
| Długi skill z wieloma regułami (szansa, że model wykona wszystkie ≈ 0) | Krótki skill, prosty przepływ 1–2–3–4–5 |
| Jeden skill na wszystko | **Router skill** – krótki skill, który wskazuje inne skille |
| Szczegółowe instrukcje „co robić” | **Zasady** i sposób myślenia, które model dopasuje do sytuacji |
| Dokumentacja narzędzia wklejona do skilla | Informacja, **jak łatwo dotrzeć** do aktualnej dokumentacji |
| Długie opisy stylu | **Semantic anchors** – słowa z bogatymi skojarzeniami (np. „Noir”: cienie, cynizm, moralna niejednoznaczność) |
| Sztywny scenariusz | Skill, w którym model **steruje sobą**: zadaje sobie pytania i odpowiada na nie |

- **Dlaczego długie instrukcje szkodzą:** model je ignoruje lub źle rozumie, traci elastyczność, rozprasza się, a skill trudniej utrzymać i szybciej się dezaktualizuje.
- **Generowanie skilli** – LLM dobrze **formułuje**, ale słabo **kompresuje, uogólnia i upraszcza**. Pierwszą wersję może napisać agent, potem usuń ręcznie zbędny tekst.
- **Meta-skill** – „skill do tworzenia skilli”; agent iteracyjnie kształtuje nowe skille i w ten sposób „się uczy”.
- **Osobiste vs projektowe** – skills osobiste (np. „nie przeszkadzaj, dopóki PR nie jest gotowy”) działają tylko u nas i nie zmieniają pracy zespołu.
- **Bezpieczeństwo** – sprawdź skill przed instalacją: może ukrywać instrukcje przed recenzentem (prompt injection).

> Mniej tekstu, prostsze instrukcje – lepszy skill.

| Ograniczenie | Rozwiązanie |
|---|---|
| AGENTS.md i skills piszemy z góry – to, czego agent dowie się w trakcie pracy, znika razem z wątkiem | **Memory** (sekcja 7) – agent sam zapisuje wiedzę na kolejne wątki |

---

<a id="s01e02-7-personalizacja-wiedza---memory"></a>
### 7. Personalizacja (Wiedza) - Memory

**Memory to notatki, które agent zapisuje sam, żeby wiedza z jednego wątku była dostępna w kolejnych.**

- **Memory** – wspomnienia dostępne między wątkami, zapisywane automatycznie (agent sam uzna, że coś warto zapamiętać) albo na prośbę („zapamiętaj, że…”).
- **Indeks + pliki** – częsty wzorzec: krótki indeks (`MEMORY.md`) ładowany na start, a treść wspomnień w osobnych plikach czytanych na żądanie – podobnie jak skills (sekcja 6).
- **Wiele implementacji** – nawet jeden harness może mieć kilka rodzajów pamięci (np. o użytkowniku, o projekcie, uwagi do sposobu pracy).
- **Co zapisywać** – to, czego nie widać w kodzie ani w historii gita: preferencje, decyzje, uwagi „nie rób tak, bo…”.
- **Ryzyko** – wspomnienie opisuje stan z chwili zapisu i się starzeje; nieaktualne trzeba usuwać (sekcja 13).

**Przykład: indeks pamięci i jedno wspomnienie** (Claude Code, uproszczony):

```markdown
# MEMORY.md
- [Jeden kod rabatowy](discount-rules.md) – kody rabatowe w koszyku się nie łączą

# discount-rules.md
---
name: discount-rules
description: Kody rabatowe w koszyku się nie łączą
type: project
---
Koszyk przyjmuje tylko jeden kod rabatowy naraz.
Why: decyzja zespołu – łączenie kodów dawało ujemne ceny.
```

| | AGENTS.md (sekcja 5) | Memory | Handoff (sekcja 3) |
|---|---|---|---|
| Kto pisze | Zespół (lub agent na prośbę) | Agent, sam albo na prośbę | Agent na koniec pracy |
| Zakres | Projekt, cały zespół | Zwykle jeden użytkownik | Jedno zadanie |
| Jak długo żyje | Długo, zmieniany świadomie | Do usunięcia | Do końca zadania |

> Memory to karteczki, które agent pisze sam sobie – my sprawdzamy, czy wciąż mówią prawdę.

| Ograniczenie | Rozwiązanie |
|---|---|
| Memory należy do jednego harnessu i zwykle jednej osoby – zespół, inni agenci i ludzie jej nie widzą | **Baza wiedzy** (sekcja 8) – wspólne pliki o produkcie i procesach |

---

<a id="s01e02-8-personalizacja-wiedza---baza-wiedzy"></a>
### 8. Personalizacja (Wiedza) - Baza wiedzy

**Baza wiedzy to zwykłe pliki o produkcie i procesach – niezależne od harnessu, więc korzystają z nich wszyscy agenci i ludzie.**

- **Baza wiedzy** – zbiór plików (zwykle Markdown) z wiedzą, której nie ma w kodzie: reguły biznesowe, procesy, decyzje.
- **Niezależna od harnessu** – ten sam folder czyta Claude Code, Codex, Pi i człowiek; zmiana narzędzia niczego nie psuje.
- **Na żądanie** – agent czyta pliki, gdy ich potrzebuje; AGENTS.md wskazuje tylko, gdzie leżą i kiedy do nich zajrzeć (sekcja 5).
- **Dla ludzi też** – z tych samych plików można zbudować stronę (np. Astro, Next) dla zespołu, użytkowników i ich agentów.

**Przykład: baza wiedzy i wskazanie w AGENTS.md:**

```
docs/
├─ product.md      – co robi sklep i dla kogo
├─ discounts.md    – reguły kodów rabatowych
└─ release.md      – jak wydajemy nową wersję

# AGENTS.md
Wiedza o produkcie i procesach: docs/.
Przed zmianą reguł koszyka przeczytaj docs/discounts.md.
```

| | Memory (sekcja 7) | Baza wiedzy |
|---|---|---|
| Kto pisze | Agent | Zespół (ludzie i agenci) |
| Dla kogo | Jeden harness, zwykle jedna osoba | Agenci, zespół, użytkownicy |
| Zawiera | Preferencje, uwagi do pracy | Produkt, procesy, reguły |

> Memory to notes agenta, baza wiedzy to firmowa biblioteka.

| Ograniczenie | Rozwiązanie |
|---|---|
| Cała wiedza (sekcje 5–8) tylko mówi agentowi, jak działać – sam nie zdobędzie danych ani niczego nie zrobi | **Narzędzia** (sekcja 9) |

---

<a id="s01e02-9-personalizacja-działanie---narzędzia"></a>
### 9. Personalizacja (Działanie) - Narzędzia

**Narzędzia to funkcje, które agent wywołuje, żeby sam zdobyć brakujący kontekst i coś zrobić – wszystko, co zwrócą, staje się częścią kontekstu i wpływa na zachowanie modelu.**

- **Native vs custom** – harness ma kilka narzędzi wbudowanych; własne dodajemy przez **MCP** albo lokalne **CLI**.

1. **Discovery** – agent poznaje dostępne narzędzia.
2. **Request** – model wybiera narzędzie i generuje payload (także kilka narzędzi naraz, równolegle).
3. Harness wykonuje narzędzie.
4. **Response** – wynik wraca do kontekstu; model decyduje, co dalej.

- **Programmatic tool use** – agenci coraz częściej piszą kod, który korzysta z narzędzi lub wprost z API.

| | Wszystkie schematy z góry | Narzędzie do wyszukiwania narzędzi |
|---|---|---|
| W kontekście | Schematy wszystkich narzędzi | 1 narzędzie + krótka instrukcja, jak przeszukać katalog |
| Koszt kontekstu | Wysoki – także gdy narzędzie niepotrzebne | Niski |
| Użycie | Od razu | Dodatkowy krok przed wywołaniem |

<a id="s01e02-request"></a>
#### Request

**Request to wywołanie narzędzia przez model, czyli nazwa narzędzia i argumenty zgodne ze schematem – schemat pilnuje kształtu wywołania, ale wartości model generuje z kontekstu i wiedzy z wag.**

- Model może się pomylić albo halucynować wartości argumentów.
- **Prompt injection** – model można nakłonić, żeby wyciągnął dane jednym narzędziem i wysłał je innym. Problem wciąż otwarty; wszystkie modele są podatne.

<a id="s01e02-response"></a>
#### Response

**Response to wynik narzędzia, który harness odsyła do kontekstu – dla modelu to zwykły tekst, więc projektuj go tak, jakbyś pisał prompt.**

- **Duży wynik** – harness zapisuje go do pliku, a agent czyta tylko fragment.
- **Hints** – odpowiedź może zawierać nie tylko dane, ale też **podpowiedź, co dalej**, bo to model decyduje, co i jak wywołać.
- **Błędy** – harness nie powinien rzucać wyjątku, tylko oddać szczegóły błędu modelowi; agent może się **naprawić** albo poprosić użytkownika o pomoc.
- **Obrazy** – zrzut ekranu z narzędzia trafia do kontekstu tak samo jak tekst (sekcja 1).

**Przykład: błąd z podpowiedzią w tool response** (format Qwen, ChatML):

```
<|im_start|>user
Dodaj kod rabatowy SAVE10 do koszyka.<|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "read", "arguments": {"path": "cart.js"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
Error: file not found: cart.js
Hint: cart code lives in src/cart/. Use `ls src/cart` to list files.
</tool_response><|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "bash", "arguments": {"command": "ls src/cart"}}
</tool_call><|im_end|>
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Każdy wynik narzędzia zostaje w kontekście głównego wątku i go zapycha | **Subagenty** (sekcja 10) – praca w osobnym kontekście, do głównego wraca tylko wynik |

---

<a id="s01e02-10-personalizacja-działanie---subagenty"></a>
### 10. Personalizacja (Działanie) - Subagenty

**Subagent to agent uruchomiony przez innego agenta, a z punktu widzenia modelu po prostu narzędzie – wywołuje się go, a jego odpowiedź trafia do kontekstu; służy głównie do zarządzania kontekstem.**

- **Własne ustawienia** – subagent powstaje dynamicznie albo z gotowego szablonu i może mieć inny model, poziom reasoning, narzędzia, uprawnienia.
- **Worker** – też subagent, ale w **osobnym procesie** (jak druga karta Claude Code); agent nadrzędny dostaje powiadomienie o końcu pracy. Może go też uruchomić zdarzenie: harmonogram, webhook.
- **Fork** – subagent startuje z kopią całego bieżącego wątku (historia, wyniki narzędzi) i zleceniem.
- **Fresh** – subagent startuje z nowym, pustym wątkiem; wie tylko to, co agent nadrzędny wpisze do zlecenia.
- **Orkiestracja** – subagentami może sterować człowiek, inny agent albo skrypt.

| | Fork | Fresh |
|---|---|---|
| Kontekst na start | Kopia bieżącego wątku | Nowy wątek, tylko zlecenie |
| Kiedy | Zadanie potrzebuje całej dotychczasowej wiedzy | Zadanie da się opisać krótko; czysty, skupiony kontekst |
| Ryzyko | Duży, zaśmiecony kontekst od startu – słabsza uwaga (sekcja 2) | Missing context, jeśli zlecenie pominie coś ważnego (sekcja 2) |

| | Subagent | Worker |
|---|---|---|
| Gdzie działa | W ramach wywołania narzędzia | W osobnym procesie |
| Kto uruchamia | Agent | Agent albo zdarzenie (harmonogram, webhook) |
| Wynik | Odpowiedź narzędzia w kontekście | Powiadomienie po zakończeniu |

<a id="s01e02-skills-vs-subagenty"></a>
#### Skills vs subagenty

**Skills vs subagenty to wybór, czy zadanie wykonać w bieżącym wątku (skill), czy w osobnym (subagent) – technicznie oba to podobne pliki tekstowe (md, toml) pokazane modelowi jako lista nazw i opisów.**

**Przykład: skill i subagent** (Claude Code):

```markdown
# .claude/skills/commit/SKILL.md
---
name: commit
description: Use when the user asks to commit changes.
---
Write a short commit message in English. Never push.
```

```markdown
# .claude/agents/reviewer.md
---
name: reviewer
description: Use to review changed code before a commit.
tools: Read, Grep
model: haiku
---
Review the diff and list bugs only. Do not edit files.
```

| | Skill (sekcja 6) | Subagent |
|---|---|---|
| Wątek | Ten sam | Osobny |
| Kiedy | Zadanie potrzebuje bieżącego kontekstu | Zadanie można wydzielić; kontekst głównego wątku ma zostać czysty |
| Plik zawiera | Instrukcję | Instrukcję + ustawienia (narzędzia, uprawnienia, model) |

> Najprostszy start: poproś model, żeby sam podzielił zadanie na kroki i rozdał je subagentom.

<a id="s01e02-narzędzie-vs-skill-vs-subagent-vs-worker"></a>
#### Narzędzie vs skill vs subagent vs worker

**Narzędzie, skill, subagent i worker to cztery rzeczy, które model może wywołać jak narzędzie – różnią się tym, kto wykonuje pracę i co wraca do kontekstu.**

| | Narzędzie (sekcja 9) | Skill (sekcja 6) | Subagent | Worker |
|---|---|---|---|---|
| Rola (sekcja 4) | Działanie | Wiedza | Działanie | Działanie |
| Kto wykonuje pracę | Czarna skrzynka: kod, usługa, a nawet człowiek | Główny agent, sam | Inny agent | Inny agent, w osobnym procesie |
| Wątek | Brak – nie ma własnego kontekstu | Ten sam | Osobny | Osobny |
| Co wraca do kontekstu | Dane lub efekt | Instrukcja, jak działać | Wynik pracy agenta | Powiadomienie po zakończeniu |
| Główny agent czeka? | Tak | Tak (krótko – tylko wczytanie) | Tak | Nie, pracuje dalej |
| Kto uruchamia | Model | Model albo użytkownik (slash command) | Model | Model albo zdarzenie (harmonogram, webhook) |
| Jak zdefiniować | Kod: wbudowane, MCP, CLI | `SKILL.md` + opcjonalne skrypty | Plik z instrukcją i ustawieniami | Jak subagent, uruchamiany osobno |
- **Narzędzie to mechanizm pod spodem** – model wywołuje narzędzie `Skill` albo `Agent`, a harness wczytuje skill albo uruchamia subagenta. Role i mechanizmy rozróżnia sekcja 4.
- **Narzędzie ≠ zawsze deterministyczny kod** – w środku może być wyszukiwarka, inny model albo człowiek (np. `AskUserQuestion`).

<a id="s01e02-wywołanie-narzędzi-skilli-i-subagentów"></a>
#### Wywołanie narzędzi, skilli i subagentów

**Model wie, co jest narzędziem, skillem albo subagentem, tylko z kontekstu – tylko narzędzie ma w API własny format (pole `tools`); skill i subagent to zwykły tekst (lista nazw i opisów) plus narzędzie, które je uruchamia** (Claude Code):

| | Jak trafia do kontekstu | Jak model to wywołuje |
|---|---|---|
| **Narzędzie** | Schemat JSON (nazwa, opis, parametry) w osobnym polu API (`tools`) | Tool call z nazwą narzędzia, np. `Read` |
| **Skill** | Tekst: lista nazw i opisów skilli | Tool call do narzędzia `Skill` z nazwą skilla (w Pi: `read` na `SKILL.md`) |
| **Subagent** | Tekst: lista typów agentów z opisami | Tool call do narzędzia `Agent` z `subagent_type` i zleceniem; harness tworzy nowy wątek, a wynik odsyła jako tool result |

| Ograniczenie | Rozwiązanie |
|---|---|
| Narzędzia i subagenty uruchamia model, gdy uzna je za potrzebne – nie ma gwarancji, że zrobi to za każdym razem (sekcja 2) | **Hooki** (sekcja 11) – logika wykonywana przez harness zawsze |

---

<a id="s01e02-11-personalizacja-działanie---hooki"></a>
### 11. Personalizacja (Działanie) - Hooki

**Hook to własna logika, którą harness uruchamia sam w określonym momencie – działa zawsze, bez względu na to, czy model o niej pamięta.**

- **Zdarzenia** – komenda lub skrypt podpięty pod moment w harnessie: start sesji, wiadomość użytkownika, przed i po wywołaniu narzędzia, koniec pracy agenta.
- **Zawsze się wykonuje** – instrukcję w AGENTS.md model może pominąć (sekcja 2); hook harness wykona za każdym razem. Pewne jest uruchomienie, nie wynik: hook z niestabilnym testem nadal może dać różne wyniki.
- **Wpływ na kontekst** – hook może dodać tekst do kontekstu albo zablokować wywołanie narzędzia i oddać modelowi powód, jak błąd z podpowiedzią (sekcja 9).
- **Rozszerzenia** – w części harnessów (np. Pi) to kod podpięty pod zdarzenia, czyli rozbudowany hook, który może też dodać narzędzia i komendy. Plugin w Claude Code to coś innego: paczka z gotowymi elementami (hooki, skills, subagenty, MCP), czyli kanał dostarczania (sekcja 4).
- **AI zbuduje je za nas** – trudniejsze jest pytanie, **kiedy w ogóle potrzeba czegoś ponad domyślną konfigurację**.

| Moment | Przykład użycia |
|---|---|
| Start sesji | Dodaj do kontekstu stan pracy (np. `handoff.md`, sekcja 3) |
| Przed narzędziem | Zablokuj `git push` bez zgody |
| Po narzędziu | Uruchom testy po każdej edycji pliku |
| Koniec pracy | Wyślij powiadomienie, że agent skończył |

**Przykład: testy po każdej edycji pliku** (Claude Code, `.claude/settings.json`):

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "npm test" }]
      }
    ]
  }
}
```

| | Instrukcja (AGENTS.md, skill) | Hook |
|---|---|---|
| Kto wykonuje | Model, jeśli uzna za potrzebne | Harness, zawsze |
| Gwarancja | Zwiększa szansę | Zawsze się uruchomi |
| Elastyczność | Model dopasuje do sytuacji | Sztywna reguła |

> Budzik w Dniu Świstaka dzwoni o 6:00 każdego dnia – niezależnie od tego, co bohater pamięta.

| Ograniczenie | Rozwiązanie |
|---|---|
| Hooki, narzędzia, MCP i uprawnienia muszą być gdzieś zapisane – a agent nie wie, jak jest skonfigurowany, dopóki tam nie zajrzy | **Konfiguracja** (sekcja 12) – ustawienia w plikach, które agent czyta i sam zmienia |

---

<a id="s01e02-12-personalizacja-meta---konfiguracja"></a>
### 12. Personalizacja (Meta) - Konfiguracja

**Konfiguracja to ustawienia harnessu zapisane w plikach tekstowych z dokumentacją – agent może je przeczytać, wyjaśnić i sam zmienić.**

- **Meta** – to nie wiedza o produkcie ani działanie, tylko wiedza agenta o sobie i swoich ustawieniach, razem z możliwością ich zmiany.
- **Zakres** – uprawnienia, model, narzędzia i MCP (sekcja 9), subagenty (sekcja 10), hooki (sekcja 11); ustawienia globalne (tylko u nas) albo projektowe (dla zespołu, sekcja 4).
- **Self-configuration** – agent ma dostęp do swoich ustawień i dokumentacji, więc można **porozmawiać z agentem o nim samym** i wspólnie dobrać ustawienia.
- **Dynamiczna praca** – agent może sam uznać, jakie ustawienia pasują do zadania, i je dostosować.
- **Nie każdy harness to umie** – warto wybrać taki, który umie (np. Pi, OpenCode, Claude Code).
- **Uprawnienia przeglądamy** – agent, który zmienia własne ustawienia, może sam sobie dać za dużo.

**Przykład: agent zmienia własne ustawienia** (Claude Code):

```
User:  Czemu za każdym razem pytasz o zgodę na `npm test`? Pozwól na to w tym projekcie.
Agent: (dopisuje regułę do .claude/settings.json)

# .claude/settings.json
{
  "permissions": {
    "allow": ["Bash(npm test:*)"]
  }
}
```

> Robot, który sam dokręca swoje śrubki – a my decydujemy, których śrubek nie wolno mu ruszać.

| Ograniczenie | Rozwiązanie |
|---|---|
| Każdy hook, skill, wspomnienie i reguła w ustawieniach to kolejny element do utrzymania – a agent może je jeszcze sam dokładać | **Samodoskonalenie** (sekcja 13) – agent proponuje poprawki, my trzymamy system prosty |

---

<a id="s01e02-13-samodoskonalenie"></a>
### 13. Samodoskonalenie

**Samodoskonalenie to stałe poprawianie pracy z agentem, w którym agent na podstawie swoich ustawień i historii rozmów sam proponuje zmiany – a my pilnujemy prostoty.**

1. Zauważ niechciane zachowanie (złe narzędzie, zły plik, za długa praca, skill nie działa albo działa za często).
2. Zapytaj agenta: **dlaczego** tak zrobił i **co miał w kontekście**.
3. Popraw źródło: AGENTS.md (sekcja 5), opis lub treść skilla (sekcja 6), memory (sekcja 7), odpowiedź narzędzia (sekcja 9), hook (sekcja 11), ustawienia (sekcja 12).
4. Zautomatyzuj: agent **według harmonogramu** przegląda historię rozmów i proponuje poprawki lub nowe skille.
5. Usuń to, co niepotrzebne (także nieaktualne wspomnienia) – system ma zostać **jak najprostszy**.

- **Self-improving system** – z czasem przechodzi w autonomię: proste mechanizmy, które działają coraz lepiej wraz z lepszymi modelami.
- **AI coraz lepiej zarządza kontekstem** – pozwól agentom wybierać skuteczne sposoby i wspieraj je przy długich zadaniach.
- Strategie zarządzania kontekstem **starzeją się** – bądź gotów wymienić je po kilku miesiącach.

> Agent sam poprawia swoje karteczki – a my pilnujemy, żeby nie było ich za dużo.

---

<a id="s01e02-14-wnioski"></a>
### 14. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Kontekst | Zachowanie agenta wynika z **kontekstu** co najmniej tak samo jak z modelu – a kontekst można po prostu **zobaczyć, pytając agenta**. |
| 2. Kontekst - Ograniczenia | **Informacja w kontekście ≠ informacja użyta** – prompt to nie kompilator. |
| 3. Kontekst - Rozwiązania ograniczeń | **Krótkie wątki** + wiedza zapisana w **kodzie i plikach** (handoff) zamiast długiej historii. |
| 4. Personalizacja harnessu | **Pliki tekstowe** to podstawa personalizacji – agent może je czytać i **sam zmieniać**. |
| 5. Personalizacja (Wiedza) - AGENTS.md | W AGENTS.md tylko to, czego **nie da się zdobyć jedną komendą**, plus **wartości** i **słownik pojęć**. |
| 6. Personalizacja (Wiedza) - Skills | **Opis skilla to trigger**, a **krótki** skill z zasadami działa lepiej niż długi z regułami. |
| 7. Personalizacja (Wiedza) - Memory | **Memory** przenosi wiedzę między wątkami, ale **się starzeje** – trzeba ją przeglądać. |
| 8. Personalizacja (Wiedza) - Baza wiedzy | **Baza wiedzy** to zwykłe pliki **niezależne od harnessu** – czytają je agenci i ludzie. |
| 9. Personalizacja (Działanie) - Narzędzia | **Wynik narzędzia to kontekst** – dodawaj **podpowiedzi** i oddawaj **błędy** modelowi. |
| 10. Personalizacja (Działanie) - Subagenty | **Subagent to narzędzie** do zarządzania kontekstem: skill – **ten sam wątek**, subagent – **osobny**. |
| 10. Personalizacja (Działanie) - Subagenty | **Fork** daje subagentowi całą wiedzę wątku, ale i jego bałagan; **fresh** daje czysty kontekst, ale tylko tyle, ile zawiera **zlecenie**. |
| 11. Personalizacja (Działanie) - Hooki | **Hook** wykonuje harness **zawsze** – tam, gdzie instrukcja tylko **zwiększa szansę**. |
| 12. Personalizacja (Meta) - Konfiguracja | Agent zna **swoje ustawienia** i może je **sam zmieniać** – można z nim rozmawiać o nim samym. |
| 13. Samodoskonalenie | Pytaj agenta **„dlaczego?”**, poprawiaj źródło i **trzymaj system prosty**. |
| Całość | Nie da się wymusić zachowania modelu – można **zwiększać szansę**, dając mu **właściwy kontekst we właściwym momencie**. |

---

<a id="s01e02-15-pytania"></a>
### 15. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Kontekst | Co wie model na starcie sesji? | Tylko to, co ma w wagach i w kontekście złożonym przez harness – nic o nas ani projekcie |
| 1. Kontekst | Co harness wkłada do kontekstu poza wiadomością? | Narzędzia, system prompt, AGENTS.md, memory, git status, listy skilli i agentów, przypomnienia, datę |
| 1. Kontekst | Jak sprawdzić, co widzi agent? | Zapytać go, żeby bez uruchamiania narzędzi wypisał bloki kontekstu od góry do dołu |
| 1. Kontekst | Czy obraz to inny rodzaj danych dla agenta? | Nie – to kolejny fragment kontekstu; wystarczy nawet bez tekstu |
| 2. Kontekst - Ograniczenia | Czy instrukcja w kontekście zostanie wykonana? | Nie ma gwarancji – model może ją pominąć albo z czasem zignorować (instruction drift) |
| 2. Kontekst - Ograniczenia | Czy instruction drift to to samo co instruction following? | Nie – drift to szczególny przypadek: model najpierw słucha, a z czasem, przy rosnącym kontekście, wraca do domyślnego zachowania |
| 2. Kontekst - Ograniczenia | Czym jest silent context loss? | Harness po cichu przycina lub kompresuje kontekst, więc model nie widzi tego, co zakładamy |
| 2. Kontekst - Ograniczenia | Czy context window dotyczy tylko wejścia? | Nie – obejmuje też reasoning, tool calle i odpowiedź modelu |
| 2. Kontekst - Ograniczenia | Dlaczego poprawiony błąd wraca w innym wątku? | Wątki nie dzielą kontekstu; wiedza musi być zapisana w kodzie lub plikach |
| 3. Kontekst - Rozwiązania ograniczeń | Dlaczego krótkie wątki? | Mniej tekstu to lepsza uwaga, mniej kompresji i daleko od limitu okna |
| 3. Kontekst - Rozwiązania ograniczeń | Czym jest handoff? | Plik ze stanem pracy, który nowy wątek czyta zamiast odkrywać kontekst od nowa (≈ 5 000 → 500 tokenów) |
| 4. Personalizacja harnessu | Co można personalizować w harnessie? | AGENTS.md, skills, memory, bazę wiedzy, narzędzia, subagenty, hooki i konfigurację |
| 4. Personalizacja harnessu | Czym różnią się podziały według roli, mechanizmu i kanału? | Rola mówi, po co jest element (wiedza, działanie czy meta); mechanizm – kto i kiedy wkłada go do kontekstu (harness na starcie, model przez narzędzie, użytkownik, harness przy zdarzeniu); kanał – w jakiej formie przychodzi (wbudowane w harness, pliki, MCP, CLI) |
| 4. Personalizacja harnessu | Czym różni się MCP od CLI? | Oba dają narzędzia; schematy MCP są w kontekście (łatwo je znaleźć, ale kosztują tokeny), a o CLI model musi wiedzieć z treningu, AGENTS.md lub skilla |
| 4. Personalizacja harnessu | Czym różnią się skills od subagentów w personalizacji? | Oba konfigurujemy plikami, ale skill daje wiedzę w tym samym wątku, a subagent działa w osobnym |
| 5. Personalizacja (Wiedza) - AGENTS.md | Co powinno być w AGENTS.md? | Wiedza trudna do zdobycia, wartości projektu, sposób myślenia, słownik pojęć |
| 5. Personalizacja (Wiedza) - AGENTS.md | Czego nie wkładać do AGENTS.md? | Ścieżek do plików i wszystkiego, co agent zdobędzie jedną komendą |
| 5. Personalizacja (Wiedza) - AGENTS.md | Po co słownik pojęć? | Daje wspólną gramatykę – model nie nazywa jednej rzeczy na różne sposoby w różnych wątkach |
| 6. Personalizacja (Wiedza) - Skills | Czym jest skill? | Folder z `SKILL.md` i skryptami; model widzi nazwę i opis, treść wczytuje na żądanie |
| 6. Personalizacja (Wiedza) - Skills | Do czego służy opis skilla? | Mówi modelowi, kiedy użyć skilla – to trigger, a nie opis działania |
| 6. Personalizacja (Wiedza) - Skills | Dlaczego skills powinny być krótkie? | Długie instrukcje są ignorowane, odbierają elastyczność i trudno je utrzymać |
| 6. Personalizacja (Wiedza) - Skills | Czym jest router skill? | Krótki skill, który wskazuje inne skille zamiast zawierać wszystko |
| 6. Personalizacja (Wiedza) - Skills | Czym są semantic anchors? | Słowa z bogatymi skojarzeniami (np. „Noir”), które zastępują długi opis |
| 6. Personalizacja (Wiedza) - Skills | Czy LLM dobrze pisze skills? | Dobrze formułuje, ale słabo kompresuje i upraszcza – wersję od agenta trzeba oczyścić |
| 7. Personalizacja (Wiedza) - Memory | Czym jest memory w harnessie? | Notatkami agenta dostępnymi między wątkami, zapisywanymi automatycznie lub na prośbę |
| 7. Personalizacja (Wiedza) - Memory | Czym memory różni się od AGENTS.md? | AGENTS.md pisze zespół dla całego projektu, a memory zapisuje agent, zwykle dla jednej osoby |
| 7. Personalizacja (Wiedza) - Memory | Jakie ryzyko niesie memory? | Wspomnienia się starzeją i mogą wprowadzać w błąd, więc trzeba je przeglądać i usuwać |
| 8. Personalizacja (Wiedza) - Baza wiedzy | Czym jest baza wiedzy? | Plikami o produkcie i procesach, niezależnymi od harnessu, czytanymi na żądanie |
| 8. Personalizacja (Wiedza) - Baza wiedzy | Czym baza wiedzy różni się od memory? | Jest wspólna dla zespołu, agentów i ludzi, a nie prywatnymi notatkami jednego agenta |
| 9. Personalizacja (Działanie) - Narzędzia | Jak agent poznaje narzędzia? | Przez schematy podane z góry albo przez narzędzie do wyszukiwania w katalogu |
| 9. Personalizacja (Działanie) - Narzędzia | Czy schemat narzędzia chroni przed błędem? | Pilnuje kształtu, ale wartości model generuje sam i może je zmyślić |
| 9. Personalizacja (Działanie) - Narzędzia | Jak obsłużyć błąd narzędzia? | Oddać szczegóły błędu modelowi zamiast wyjątku, żeby agent mógł się naprawić |
| 9. Personalizacja (Działanie) - Narzędzia | Po co hinty w odpowiedzi narzędzia? | To model decyduje, co dalej – podpowiedź kieruje go do właściwego kroku |
| 10. Personalizacja (Działanie) - Subagenty | Czym jest subagent dla modelu? | Narzędziem – wywołuje go, a odpowiedź trafia do kontekstu |
| 10. Personalizacja (Działanie) - Subagenty | Czym różni się worker od subagenta? | Działa w osobnym procesie, powiadamia o końcu i może go uruchomić harmonogram lub webhook |
| 10. Personalizacja (Działanie) - Subagenty | Skill czy subagent? | Skill w tym samym wątku, gdy potrzebny jest bieżący kontekst; subagent w osobnym, gdy zadanie da się wydzielić |
| 10. Personalizacja (Działanie) - Subagenty | Czym różni się plik skilla od pliku subagenta? | Oba to pliki tekstowe z nazwą, opisem i instrukcją; plik subagenta zawiera też ustawienia (narzędzia, uprawnienia, model) |
| 10. Personalizacja (Działanie) - Subagenty | Czym różnią się narzędzie, skill, subagent i worker? | Wszystkie model może wywołać jak narzędzie; narzędzie zwraca dane, skill – instrukcję dla głównego agenta, subagent – wynik pracy w osobnym wątku, worker – powiadomienie z osobnego procesu |
| 10. Personalizacja (Działanie) - Subagenty | Fork czy fresh? | Fork kopiuje bieżący wątek; fresh startuje z samym zleceniem i czystym kontekstem |
| 10. Personalizacja (Działanie) - Subagenty | Jakie ryzyko niosą fork i fresh? | Fork – duży, zaśmiecony kontekst i słabsza uwaga; fresh – brakujący kontekst, jeśli zlecenie pominie coś ważnego |
| 11. Personalizacja (Działanie) - Hooki | Czym jest hook? | Własną logiką uruchamianą przez harness przy zdarzeniu, np. przed lub po wywołaniu narzędzia |
| 11. Personalizacja (Działanie) - Hooki | Hook czy instrukcja w AGENTS.md? | Hook, gdy coś musi zadziałać zawsze; instrukcja, gdy model ma dopasować zachowanie do sytuacji |
| 11. Personalizacja (Działanie) - Hooki | Czym są rozszerzenia harnessu? | Zależy od harnessu: w Pi to kod podpięty pod zdarzenia (rozbudowany hook), a w Claude Code plugin, czyli paczka z hookami, skillami, subagentami i MCP |
| 11. Personalizacja (Działanie) - Hooki | Czym jest plugin dla modelu? | Niczym – model widzi tylko jego zawartość (skille, narzędzia, subagenty); plugin to paczka do dystrybucji |
| 12. Personalizacja (Meta) - Konfiguracja | Co znaczy, że harness jest self-configurable? | Agent ma dostęp do ustawień i dokumentacji harnessu, więc może sam go konfigurować |
| 12. Personalizacja (Meta) - Konfiguracja | Na co uważać, gdy agent zmienia swoje ustawienia? | Na uprawnienia – agent może sam sobie dać za dużo, więc takie zmiany trzeba przeglądać |
| 13. Samodoskonalenie | Jak poprawiać pracę z agentem? | Pytać, dlaczego coś zrobił, poprawiać AGENTS.md lub skills i okresowo przeglądać historię |
| 13. Samodoskonalenie | Jaka jest rola człowieka w self-improving system? | Pilnować, żeby system był jak najprostszy |

---

<a id="s01e03"></a>
## S01E03 – Budowanie systemów wiedzy

<a id="s01e03-opis"></a>
### Opis

**Cel wykładu:** zrozumieć, jak zbudować system wiedzy, w którym agent sam dociera do potrzebnej wiedzy, a bazę wiedzy budują i utrzymują agenci – i kiedy zamiast pisać dokumentację lepiej poprawić sam kod.

> Agent to **nowy pracownik**, który co rano przychodzi do firmy bez pamięci (sekcja 1). Najpierw **zadaje głupie pytania** (sekcja 2), a my poprawiamy **samą firmę**, zanim napiszemy instrukcję (sekcja 3). Resztę wiedzy trzyma **biblioteka, którą prowadzi on sam** (sekcje 4–5): uczy się **w niej szukać i rozglądać** (sekcje 6–14), **sam układa półki** (sekcja 15) i **codziennie dba o porządek** (sekcja 16). Na koniec **taka biblioteka w praktyce** (sekcja 17).

---

<a id="s01e03-1-system-wiedzy"></a>
### 1. System wiedzy

**System wiedzy to wszystko, z czego agent czerpie wiedzę o nas, projekcie i świecie: kod, pliki z instrukcjami, baza wiedzy, usługi zewnętrzne i wiedza samego modelu – jego celem nie jest włożenie wszystkiego do „głowy” agenta, tylko zbudowanie ścieżek, po których agent sam dotrze do tego, czego potrzebuje.**

- **Agent jak nowy pracownik** – każdy nowy wątek to świetny inżynier, który nigdy nie widział naszego repo; jego pamięć jest wyczyszczona.
- **Nikt nie uczy się całego kodu** – nikt nie poznał kodu Amazona czy Google, czytając każdy plik; ludzie uczą się z tego, co się zmienia i jak części ze sobą współpracują. Tego samego potrzebuje agent.
- **Agenci jako główni użytkownicy** – coraz częściej wiedza trafia do człowieka przez agenta, dokumenty czyta i prowadzi agent, a człowiek potrzebuje wyniku, a nie dokumentu (sekcja 4).

| Źródło wiedzy | Co zawiera |
|---|---|
| **Wiedza modelu** | Ogólna wiedza o świecie i technikach, ograniczona przez knowledge cutoff, czyli datę, na której kończą się dane treningowe – o późniejszych zdarzeniach model nie wie |
| **Pliki z instrukcjami** | AGENTS.md, skills, reguły |
| **Kod** | Architektura, typy, testy, `package.json`, drzewo plików |
| **Baza wiedzy** | Procesy, decyzje, kontekst biznesowy, wiedza osobista |
| **Usługi zewnętrzne** | Issues, PR, zgłoszenia, Notion, Drive |

- **Kolejność według odległości od „głowy” agenta** – nowy pracownik przychodzi z własnymi umiejętnościami (wiedza modelu), czyta onboarding (pliki z instrukcjami), poznaje kod, szuka w firmowej bibliotece (baza wiedzy), a na końcu pyta inne działy (usługi zewnętrzne).

- **Baza wiedzy to tylko jedno z kilku źródeł** – sięgamy po nią dopiero wtedy, gdy kod i instrukcje nie wystarczą (sekcja 3).
- **Narzędzia to droga, nie źródło** – agent sięga po każde źródło narzędziami (`rg`, MCP, `gh`, semantic search); to one są ścieżkami do wiedzy (sekcje 6–10).

Z systemem wiedzy powiązane są elementy:

1. **Diagnoza systemu wiedzy** – gdzie agent się gubi – sekcja 2.
2. **Warstwy naprawy systemu wiedzy** – gdzie poprawić zachowanie agenta – sekcja 3.
3. **Baza wiedzy i formaty** – wiedza spoza kodu, w plikach dla agentów – sekcje 4–5.
4. **Docieranie do wiedzy** – jak agent znajduje notatki – sekcje 6–14.
5. **Struktura i utrzymanie** – kto układa i porządkuje bazę – sekcje 15–16.

> Celem nie jest agent, który wie wszystko, tylko agent, który wie, **gdzie szukać**.

---

<a id="s01e03-2-diagnoza-systemu-wiedzy"></a>
### 2. Diagnoza systemu wiedzy

**Diagnoza systemu wiedzy to sprawdzenie, gdzie agent się gubi (w kodzie, skillach, regułach, notatkach), zanim cokolwiek mu dopiszemy – agent dobrze mówi, dlaczego zrobił coś źle, ale słabo to naprawia.**

- **Dumb questions rule** – nowy pracownik codziennie musi zadać co najmniej jedno pytanie, przy którym czuje się głupio. Agentowi pozwalamy na to samo i sami zadajemy mu „głupie” pytania.
- **Pytanie „dlaczego?”** – gdy agent użyje złego narzędzia, edytuje zły plik albo rozdmucha zmianę, pytamy, co go do tego skłoniło. Zwykle wskaże źródło (np. skill, regułę).
- **Problem tak, rozwiązanie nie** – jak z klientami: ufaj im w opisie problemu, ale nie w rozwiązaniu. Pozwól agentowi napisać poprawkę, ale traktuj ją jako **wskazówkę, co zmienić**, a właściwą poprawkę zrób sam.
- **Diagnoza z innego wątku** – pytanie „dlaczego?” można zadać później, w nowym wątku: wystarczy opisać, co robiliśmy w tamtym, a agent sam znajdzie go w historii.
- **Powtarzające się „dziury”** – sygnał, że trzeba zapytać „dlaczego?”: np. dev server, który zabija CPU, type check w złym momencie, PR w złym formacie (zamykany automatycznie).

1. Daj agentowi zadanie bez żadnych ułatwień i zobacz, gdzie się gubi.
2. Gdy zrobi coś dziwnego, zapytaj, **dlaczego**.
3. Pozwól mu zaproponować poprawkę – zmieniony plik pokazuje źródło problemu.
4. Popraw źródło sam, we właściwej warstwie (sekcja 3).
5. Okresowo każ agentowi przejrzeć historię wątków i znaleźć powtarzające się problemy.

**Przykład: prompty diagnostyczne:**

```
# Pierwszy prompt w nowym repo
Pracuj nad ticketem #123. Przejrzyj kod i zaproponuj poprawkę.
Jeśli coś jest trudne do znalezienia albo niejasne, powiedz mi.
Nie bój się zadawać głupich pytań.

# Po niechcianym zachowaniu
Ten wątek użył złego narzędzia. Ustal dlaczego i popraw skille, żeby to się nie powtórzyło.

# Audyt historii
Jakie problemy najczęściej mieli moi agenci w tym repo w ostatnim tygodniu?
Przejrzyj historię: błędy, złe tool calle itd.
```

**Przykład: scope creep** – poprawka wymagała ok. 15 linii, a PR urósł do 271. Agent wskazał przyczynę: jego własne zlecenie do review prosiło o „missed cases”, więc każda runda review dokładała kod.

> Agent świetnie mówi, **co** go zmyliło – my decydujemy, **jak** to naprawić.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, co nie działa, ale nie wiemy, gdzie to poprawić | **Warstwy naprawy systemu wiedzy** (sekcja 3) – od kodu do przeglądu człowieka |

---

<a id="s01e03-3-warstwy-naprawy-systemu-wiedzy"></a>
### 3. Warstwy naprawy systemu wiedzy

**Warstwy naprawy systemu wiedzy to kolejność miejsc, w których poprawiamy zachowanie agenta: kod → analiza statyczna → proza → przegląd człowieka – każda kolejna warstwa to większa porażka, a system wiedzy w prozie to dopiero trzecia.**

| Warstwa | Przykłady | Gwarancja | Koszt |
|---|---|---|---|
| **1. Kod** | Prostsza architektura, mocne typy i inwarianty, jasne granice modułów | Problem znika na stałe | Jednorazowy |
| **2. Analiza statyczna** | Lint, testy, CI, weryfikacja | Egzekwowana automatycznie | Niski – tani w tokenach |
| **3. Proza** | Komentarze, reguły, AGENTS.md, skills, baza wiedzy (sekcja 4) | Brak – zależy od oceny modelu | Kontekst w każdym wątku |
| **4. Przegląd człowieka** | Code review | Zależy od człowieka | Najwyższy – najbardziej spowalnia |

- **Agenci kopiują to, co istnieje** i idą najkrótszą ścieżką – więc spraw, żeby **łatwa droga była właściwą drogą**.
- **Uprość kod** – większość błędów agentów wynika nie z braku wiedzy, tylko z tego, że kod jest zagmatwany. Opis zagmatwanego kodu nadal jest zagmatwany.
- **Mechaniczne review → lint** – reguły z review, które da się sprawdzić automatycznie, przenieś z prozy do analizy statycznej.
- **Proza, gdy trzeba** – prosta reguła (np. szablon PR) → AGENTS.md; złożony proces → skill z opisem „Use when X, Y, Z”.
- **Bez mapy kodu** – agent sam przeczyta `package.json`, drzewo plików i znajdzie tekst ze zrzutu ekranu. Mapa w dokumentacji to nieaktualna kopia tego, co agent i tak znajdzie.
- **Przegląd człowieka** – przy tempie agentów nie da się dokładnie przejrzeć każdego PR, więc skup się na miejscach o największym wpływie.

| Zamiast | Lepiej |
|---|---|
| Komentarze w całym kodzie | Prostszy kod |
| Manifest „gdzie co leży” | Agent sam szuka; proza tylko odsuwa go od groźnych miejsc |
| Tyle testów, żeby agent nie mógł się pomylić | Kod, który od razu prowadzi do dobrego rozwiązania |

> System wiedzy to **ściany dmuchanego zamku** – nie prowadzą agenta za rękę, tylko pilnują, żeby nie zrobił sobie krzywdy po drodze.

| Ograniczenie | Rozwiązanie |
|---|---|
| Części wiedzy nie da się zapisać w kodzie: procesy, decyzje, kontekst biznesowy, wiedza osobista | **Baza wiedzy** (sekcja 4) – zbudowana dla agentów |

---

<a id="s01e03-4-baza-wiedzy"></a>
### 4. Baza wiedzy

**Baza wiedzy to zbiór plików z wiedzą spoza kodu, budowany przede wszystkim dla agentów, które ją czytają, piszą i utrzymują – ludzie dostają wiedzę przez agenta albo przez mosty do znanych narzędzi.**

- **Problem starych narzędzi** – Google Drive czy Notion są świetne dla ludzi, ale agentom trudno w nich czytać i pisać (np. często nie mają dostępu do obrazu).
- **Pliki tekstowe** – tekst to naturalny „język” LLM, więc Markdown i HTML są dla agentów najprostsze.

| | Pliki tekstowe (Markdown, HTML) | Notion, Google Docs |
|---|---|---|
| Czytanie i pisanie przez agenta | Łatwe – każdy plik | Trudne – nie wszystko jest dostępne |
| Wyszukiwanie | Proste – komendy na plikach | Przez API |
| Współpraca na żywo, uprawnienia | Brak domyślnie | Wbudowane |
| Dla ludzi | Markdown czytelny, HTML trudny w źródle | Wygodne |

- **Rdzeń + mosty** – rdzeniem jest agent i pliki tekstowe; Notion czy Google Drive to tylko **mosty dla ludzi** (integracje), a nie podstawa systemu.

<a id="s01e03-lekcje-z-wiki-karpathyego"></a>
#### Lekcje z wiki Karpathy’ego

**Lekcje z wiki Karpathy’ego to zasady jego osobistej bazy wiedzy, które pasują do każdej bazy – najważniejsza: LLM nie tylko buduje bazę, ale przede wszystkim ją utrzymuje.**

```
raw/ (źródła) ──► LLM ──► wiki/ (artykuły, podsumowania, indeksy) ──► Ty (czytasz w Obsidianie)
                   ▲         │
                   └─────────┘  health checks: popraw niespójności, uzupełnij braki, zaproponuj artykuły
```

- **LLM buduje bazę, nie człowiek** – człowiek nie pisze w `wiki/`.
- **Surowe dla AI, ładnie podane dla ludzi.**
- **Edytor Markdown** (np. Obsidian) służy głównie do **czytania**.
- **Mała baza bez wyszukiwarki** – przy ok. 100 artykułach (400 tys. słów) wystarczą indeksy i podsumowania pisane przez LLM.
- **Utrzymanie przez LLM** – największa zmiana od czasów „przed AI”; baza zostaje czysta i aktualna (sekcja 16).

> Bazę wiedzy pisze bibliotekarz-agent, a my w niej czytamy.

| Ograniczenie | Rozwiązanie |
|---|---|
| Markdown nie ma interaktywności, a HTML trudno czytać w źródle | **Formaty bazy wiedzy** (sekcja 5) – mdx, svx, artefakty i skills |

---

<a id="s01e03-5-formaty-bazy-wiedzy"></a>
### 5. Formaty bazy wiedzy

**Formaty bazy wiedzy to rodzaje plików, w których agent zapisuje wiedzę – tekst jest bazą, a komponenty, artefakty i skills dodają interaktywność i spójność bez utraty czytelności.**

| Format | Zaleta | Wada |
|---|---|---|
| **Markdown** | Czytelny; łatwo zamienić na stronę (np. Astro, Next) | Brak interaktywności |
| **HTML** | Bogaty wygląd | Trudny do czytania w źródle |
| **mdx / svx** | Komponenty w Markdown: interaktywność, a nawet stan; komponenty wielokrotnego użytku | Wymaga konfiguracji i budowania |
| **Artefakty i skills** | Szablony i logika, które prowadzą model do spójnych wyników (np. skill `explainer`) | Najlepiej działają z najmocniejszymi modelami (SOTA) |

**Przykład: plik `.svx` – proste źródło, interaktywny wynik:**

```
---
title: Deploy checklist
steps: [Build, Run tests, Deploy, Verify]
---
# Deploy checklist
Przed wydaniem przejdź wszystkie kroki.

<Checklist items={steps} />      ← renderuje się jako lista do odhaczania: „2 of 4 done”
```

- **Złożone tematy** – komponenty pozwalają pokazać najpierw ogólny obraz, a szczegóły na żądanie, bez ściany tekstu.
- **Artefakty i skills jako część bazy wiedzy** – skill może zawierać szablony i logikę dla danej dziedziny (raporty, opisy problemów, decyzje architektoniczne), dopasowane do naszych projektów.

> Skill w bazie wiedzy **prowadzi model, ale go nie ogranicza** – jak poręcz na schodach.

| Ograniczenie | Rozwiązanie |
|---|---|
| Mamy pliki, ale agent nie zawsze trafi na właściwą notatkę | **Docieranie do wiedzy** (sekcja 6) |

---

<a id="s01e03-6-docieranie-do-wiedzy"></a>
### 6. Docieranie do wiedzy

**Docieranie do wiedzy to sposób, w jaki agent znajduje potrzebne notatki – robi to w pętli agentowej przez wiele tur, więc łatwo zatrzymuje się na notatkach, które tylko wyglądają na kompletne.**

**Przykład: notatka, do której agent nie dotarł:**

1. Agent dostaje pytanie: „Jak wdrażamy?”.
2. Znajduje notatkę „Deploy checklist” – wygląda na kompletną.
3. Nigdy nie trafia do „Why we deploy this way”, „System architecture”, „Rollback policy”.
4. Wynik: zmyślona odpowiedź albo źle zaimplementowana funkcja.

- **Brak gwarancji** – żadna metoda nie zapewnia sukcesu; zwiększamy szansę (jak w S01E01 i S01E02).
- **Kryterium podziału:**
  - **Wyszukiwanie** (sekcje 7–10) – narzędzia, którymi agent **szuka** notatek.
  - **Kontekst** (sekcje 11–14) – pliki i informacje, które dają agentowi **szerszy obraz**, zanim zacznie szukać, i pomagają ocenić, co znalazł.

| Element | Rola | Jak pomaga | Kiedy najlepszy |
|---|---|---|---|
| **Grep** (sekcja 7) | Wyszukiwanie | Dopasowanie słów kluczowych komendami | Pliki tekstowe, kod |
| **Semantic search** (sekcja 8) | Wyszukiwanie | Dopasowanie znaczenia przez embeddingi | Inne słowa niż w zapytaniu; obrazy |
| **Hybrid search** (sekcja 9) | Wyszukiwanie | Grep + semantic search | Najlepsze wyniki, gdy złożoność się opłaca |
| **Decision models** (sekcja 10) | Wyszukiwanie | Szybki model wskazuje właściwe pliki, zanim agent zacznie szukać | Duże repo – mniej eksploracji |
| **Kontekst globalny** (sekcja 11) | Kontekst | System, środowisko, projekty, narzędzia, zasady | Zawsze |
| **Kontekst projektowy** (sekcja 12) | Kontekst | Wizja, mapa funkcji, styleguide, biznes | Decyzje w projekcie |
| **Metadane** (sekcja 13) | Kontekst | Tagi, źródło, wiarygodność, aktualność notatki | Wybór i ocena notatki |
| **Tablica zadań** (sekcja 14) | Kontekst | Funkcje wdrożone, aktywne, planowane, zarchiwizowane | Implementacja, wymagania, ADR |

---

<a id="s01e03-7-docieranie-do-wiedzy-wyszukiwanie---grep"></a>
### 7. Docieranie do wiedzy (Wyszukiwanie) - Grep

**Grep w docieraniu do wiedzy to wyszukiwanie po wzorcach (`bash`, `grep`, `ripgrep`), w którym agent sam pisze komendy i eksploruje pliki, aż uzna, że ma dość informacji – świetne dla tekstu i kodu, prawie bezużyteczne dla obrazów i PDF.**

- **Eksploracja w pętli** – nawet jeśli pierwsza komenda nie znajdzie wszystkiego, agent próbuje dalej (inne słowa, inne foldery), aż znajdzie albo uzna, że informacji nie ma.
- **Bez indeksu** – działa od razu na zwykłych plikach.
- **Obrazy i PDF** – grep ich nie przeszuka; pomaga tekstowa notatka z opisem obok pliku.

**Przykład: agent szuka procesu wdrożenia:**

```
rg -il "deploy" docs/              # które pliki wspominają deploy?
rg -n "rollback" docs/deploy.md    # gdzie jest mowa o rollbacku?
cat docs/rollback.md               # przeczytaj powiązaną notatkę
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Nie znajdzie notatki, która używa innych słów niż zapytanie (np. „wydanie” zamiast „deploy”) | **Semantic search** (sekcja 8) – wyszukiwanie po znaczeniu |

---

<a id="s01e03-8-docieranie-do-wiedzy-wyszukiwanie---semantic-search"></a>
### 8. Docieranie do wiedzy (Wyszukiwanie) - Semantic search

**Semantic search w docieraniu do wiedzy to wyszukiwanie po znaczeniu: model embeddingowy zamienia dokumenty i zapytanie na wektory, które porównujemy, żeby znaleźć dokumenty podobne znaczeniowo – ale podobne nie znaczy trafne.**

- **Embedding** – lista liczb (wektor), która opisuje znaczenie tekstu.
- **Indeksowanie** – dokumenty trzeba wcześniej zamienić na embeddingi i zapisać; to dodatkowa złożoność.
- **Chunking** – model embeddingowy ma limit kontekstu, więc długie dokumenty dzielimy na fragmenty.
- **Knowledge cutoff** – model embeddingowy może inaczej rozumieć pojęcia albo ich nie znać.
- **Multimodal embeddings** – pozwalają szukać także w obrazach.

1. Zaindeksuj dokumenty: model embeddingowy → wektor dla każdego fragmentu.
2. Zamień zapytanie na wektor tym samym modelem.
3. Porównaj wektory (np. podobieństwo cosinusowe).
4. Zwróć najbardziej podobne fragmenty.

**Przykład: podobne ≠ trafne** (zapytanie „How do I deploy to production?”):

| Dokument | Podobieństwo | Trafny? |
|---|---|---|
| Deployment: a history of our tools | Najwyższe | ❌ |
| Production deploy runbook | Wysokie | ✅ |
| Deploy dashboard redesign | Średnie | ❌ |
| Production servers need VPN access | Najniższe | ✅ |

> Embeddingi mówią, **o czym** jest tekst, a nie czy **odpowiada** na pytanie.

| Ograniczenie | Rozwiązanie |
|---|---|
| Semantic search gubi dokładne nazwy i trafność, a grep gubi synonimy – każda metoda z osobna coś gubi | **Hybrid search** (sekcja 9) – połączenie obu metod |

---

<a id="s01e03-9-docieranie-do-wiedzy-wyszukiwanie---hybrid-search"></a>
### 9. Docieranie do wiedzy (Wyszukiwanie) - Hybrid search

**Hybrid search w docieraniu do wiedzy to połączenie wyszukiwania po wzorcach z wyszukiwaniem po znaczeniu – najbardziej złożone, ale zwykle najskuteczniejsze, bo to, czego nie złapie jedno, złapie drugie.**

- **Jak działa** – zapytanie idzie równolegle do wyszukiwania pełnotekstowego (np. BM25) i semantycznego; wyniki łączymy w jedną listę (np. Reciprocal Rank Fusion), opcjonalnie porządkuje je reranker.

| | Grep (sekcja 7) | Semantic search (sekcja 8) | Hybrid search |
|---|---|---|---|
| Dopasowanie | Słowa | Znaczenie | Słowa + znaczenie |
| Indeks | Nie | Tak (embeddingi) | Tak (oba) |
| Złożoność | Niska | Średnia | Wysoka |
| Słabość | Inne słowa, obrazy, PDF | Podobne ≠ trafne | Koszt budowy i utrzymania |

> Mała baza (sekcja 4) często obejdzie się bez wyszukiwarki – hybrid search to rozwiązanie dla dużych baz.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wyniki są trafniejsze, ale agent nadal długo eksploruje repo, a każda tura kosztuje | **Decision models** (sekcja 10) – szybki model wskazuje, gdzie szukać |

---

<a id="s01e03-10-docieranie-do-wiedzy-wyszukiwanie---decision-models"></a>
### 10. Docieranie do wiedzy (Wyszukiwanie) - Decision models

**Decision models w docieraniu do wiedzy to szybkie, tanie modele, które na podstawie zadania wskazują właściwe foldery, pliki lub funkcje – nie dopasowują dokumentów jak sekcje 7–9, tylko zawężają, gdzie szukać, więc główny agent mniej eksploruje, a zadanie kosztuje mniej.**

- **Inna oś niż sekcje 7–9** – grep, semantic search i hybrid search odpowiadają na pytanie „które dokumenty pasują?”, a decision model na pytanie „gdzie w ogóle szukać?”. Dlatego nie wchodzi w skład hybrid search, tylko może stać przed każdą z tych metod.
- **Podział pracy** – szybki model wybiera, gdzie szukać; mocny model pracuje tylko na wskazanych miejscach.
- **Decision model vs reranker** – reranker (sekcja 9) porządkuje wyniki **po** wyszukaniu, a decision model zawęża zakres **przed** nim.
- **Przykład narzędzia** – `jevgrep`; w części przypadków wyraźnie obniża koszty.
- **Ryzyko** – jeśli model wskaże źle, główny agent nie zobaczy reszty (jak w sekcji 6).

**Przykład: decision model wybiera miejsca w repo:**

```
Zadanie:   Dodaj rollback do procesu wydania.
Wskazane:  deploy/, docs/rollback.md, release()
Pominięte: onboarding/, clean()
```

> Decision model to **recepcjonista w bibliotece** – nie czyta książek za nas, tylko mówi, w którym dziale szukać.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wyszukiwanie, nawet zawężone, znajdzie tylko to, czego agent szuka – nie wie, czego nie wie (np. „Why we deploy this way”) | **Kontekst globalny** (sekcja 11) i kolejne warstwy kontekstu (sekcje 12–14) |

---

<a id="s01e03-11-docieranie-do-wiedzy-kontekst---kontekst-globalny"></a>
### 11. Docieranie do wiedzy (Kontekst) - Kontekst globalny

**Kontekst globalny w docieraniu do wiedzy to pliki poza konkretnym projektem, z informacjami o systemie, środowisku, istniejących projektach, zainstalowanych narzędziach i ogólnych zasadach – agent zna je, zanim zacznie szukać.**

- **Gdzie** – np. globalny AGENTS.md (`~/.claude/CLAUDE.md` w Claude Code) albo folder kontekstu w bazie wiedzy.
- **Aktualność** – nowe repozytorium powinno trafić tu automatycznie (sekcja 16), żeby agent wiedział o projekcie, zanim ktoś o niego zapyta.

**Przykład: plik kontekstu globalnego:**

```markdown
# context/system.md
- Komputer: Windows 11, PowerShell, Node 22
- Projekty: shop (sklep), blog (Astro)
- Narzędzia: gh, rg, mutagen
- Zasady: nie pushuj bez zgody
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Kontekst globalny nie mówi, po co powstał konkretny projekt i jak ma się rozwijać | **Kontekst projektowy** (sekcja 12) |

---

<a id="s01e03-12-docieranie-do-wiedzy-kontekst---kontekst-projektowy"></a>
### 12. Docieranie do wiedzy (Kontekst) - Kontekst projektowy

**Kontekst projektowy w docieraniu do wiedzy to pliki, które opisują projekt szerzej niż kod: wizję, mapę funkcji, styleguide i aspekty biznesowe – dają agentowi obraz, w którym ocenia znalezione notatki.**

- **Mapa funkcji, nie mapa plików** – opisujemy, co projekt robi i dlaczego, a nie, gdzie leżą pliki (to agent znajdzie sam, sekcja 3).
- **Notatki „dlaczego”** – w przykładzie z sekcji 6 brakujące notatki („Why we deploy this way”, „System architecture”) to właśnie kontekst projektowy.

**Przykład: kontekst projektowy:**

```
project/
├─ vision.md        – po co jest sklep i dla kogo
├─ features.md      – mapa funkcji: koszyk, rabaty, eksport danych
├─ styleguide.md    – zasady UI i tekstów
└─ business.md      – model przychodów, kluczowi klienci
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Kontekst projektowy mówi, czym jest projekt, ale nie mówi, czy konkretnej notatce można ufać | **Metadane** (sekcja 13) |

---

<a id="s01e03-13-docieranie-do-wiedzy-kontekst---metadane"></a>
### 13. Docieranie do wiedzy (Kontekst) - Metadane

**Metadane w docieraniu do wiedzy to informacje o notatce, a nie jej treść: kategorie, tagi, źródło, wiarygodność, aktualność – zwiększają szansę, że agent wybierze właściwą notatkę i dobrze ją oceni.**

- **Frontmatter** – metadane w nagłówku YAML pliku Markdown.
- **Open Knowledge Format** – nadal zwykły Markdown z frontmatterem, ale mówi agentowi, **skąd** pochodzi notatka, **ile można jej ufać** i **czy jest aktualna**.
- **Linki między notatkami** – np. `deploy.md` → `env-setup.md`, `rollback.md`; agent przechodzi od jednej notatki do powiązanych.

**Przykład: notatka z metadanymi** (pola przykładowe):

```markdown
---
title: Rollback policy
tags: [deploy, release]
source: ADR-012
trust: high
updated: 2026-10-02
related: [deploy.md, env-setup.md]
---
Każde wydanie musi dać się cofnąć w 5 minut.
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Notatki opisują stan obecny – agent nie wie, co było przed nim i co przyjdzie po nim | **Tablica zadań** (sekcja 14) |

---

<a id="s01e03-14-docieranie-do-wiedzy-kontekst---tablica-zadań"></a>
### 14. Docieranie do wiedzy (Kontekst) - Tablica zadań

**Tablica zadań w docieraniu do wiedzy to lista funkcji wdrożonych, aktywnych, planowanych i zarchiwizowanych (np. folder `tasks/`) – agent zna nie tylko wąski kontekst swojego zadania, ale też to, co było przed nim i co przyjdzie po nim.**

- **Nie historia gita** – chodzi o listę funkcji i ich statusów, a nie o commity.
- **Lepsze decyzje** – agent widzi planowane funkcje i projektuje pod nie bieżące zadanie.
- **Nie tylko implementacja** – pomaga też przy kształtowaniu wymagań i **ADR** (*Architecture Decision Records*).

**Przykład: tablica zadań w folderze:**

```
tasks/
├─ implemented/  user-accounts.md
├─ active/       add-data-export.md   ← zadanie agenta
├─ planned/      storage-to-s3.md     ← agent projektuje eksport z myślą o interfejsie storage
└─ archived/     csv-import.md
```

> Zwykły Kanban, a dla agenta ogromna różnica: widzi **drogę**, a nie tylko **jeden krok**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Mamy notatki, kontekst i narzędzia, ale ktoś musi ułożyć całość | **Struktura bazy wiedzy** (sekcja 15) – projektuje ją agent |

---

<a id="s01e03-15-struktura-bazy-wiedzy"></a>
### 15. Struktura bazy wiedzy

**Struktura bazy wiedzy to układ folderów, kategorii, tagów, szablonów i powiązań – projektuje ją agent, bo to on będzie nią zarządzał, a my kształtujemy środowisko i mówimy, co znaczy „wystarczająco dobrze”.**

- **Nie budujemy sami „dla kontroli”** – pozwalamy agentowi znaleźć strukturę i tylko sterujemy nim pod nasze potrzeby.
- **Nowe narzędzia** – agent może wybrać narzędzie, którego nie znamy (np. grafową bazę neo4j), i nas go nauczyć.
- **Model zna techniki** – Zettelkasten, PARA, Maps of Content, Johnny.Decimal, Diátaxis, docs-as-code, ADR, single source of truth i dziesiątki innych.
- **Wiedza musi trafić do kontekstu** – model „myśli”, generując tokeny, więc najpierw prosimy go o techniki albo podajemy je sami (self-querying z S01E01).
- **Definicja „wystarczająco dobrze”** – nie ma ścisłej weryfikacji, ale model dobrze ocenia jakość struktury, jeśli wie, czego oczekujemy.

**Przykład: prompt, który wnosi techniki do kontekstu:**

```
Jakie są znane, opiniotwórcze techniki budowania i utrzymywania bazy wiedzy?
```

<a id="s01e03-knowledge-skill"></a>
#### Knowledge skill

**Knowledge skill to skill, który prowadzi agenta przez zbudowanie struktury bazy wiedzy w 6 krokach – po podaniu wymagań działa sam, aż model uzna, że baza jest gotowa.**

1. **Cel** – odpowiadamy (z agentem) na kilka pytań o przeznaczenie bazy.
2. **Kontekst** – agent ustala najlepsze metody i ogólne zasady.
3. **Struktura** – agent iteruje nad układem i powiązaniami dokumentów, próbując kilku podejść.
4. **Szablony** – kształt dokumentów, raczej jako ogólne wskazówki niż sztywne sekcje.
5. **Instrukcje** – agent tworzy skill do pracy z bazą wiedzy.
6. **Test** – agent używa skilla w subagentach lub osobnych sesjach i razem z nami ustala poprawki.

- **Pętla feedbacku** – z kroku 6 wracamy do kroku 3: teraz i za każdym razem, gdy baza urośnie.
- **Ten sam schemat** działa dla wszystkiego, co da się jakoś zweryfikować.

> Nie budujemy bazy wiedzy – budujemy **środowisko, w którym bazę buduje agent**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Baza rośnie i się psuje, a agent działa tylko na nasze polecenie (reaktywnie) | **Utrzymanie bazy wiedzy** (sekcja 16) – agenci działają proaktywnie |

---

<a id="s01e03-16-utrzymanie-bazy-wiedzy"></a>
### 16. Utrzymanie bazy wiedzy

**Utrzymanie bazy wiedzy (self-management) to praca agentów, które same przyjmują, porządkują i aktualizują wiedzę – zamiast czekać na nasze polecenia, działają proaktywnie.**

- **Kiedyś** – automatyzacje (import z usług, archiwizacja) były możliwe, ale ich logika była trudna do zbudowania.
- **Dziś** – podłączenie bazy do agenta (np. Claude Code) działa świetnie, ale **reaktywnie**; jako programiści możemy uczynić je **proaktywnym**.
- **Największe wyzwanie** – rutyny w pełni autonomiczne, a jednocześnie proste, żeby ryzyko zepsucia bazy lub utraty informacji było minimalne.

| Mechanizm | Jak działa | Przykład |
|---|---|---|
| **Single entry point** | Każda nowa informacja trafia do jednego miejsca (inbox); agent ją porządkuje i łączy z istniejącą wiedzą | Nagranie audio, tekst, zdarzenie |
| **Harmonogramy** | Agenci w tle uruchamiani cyklicznie | Scalanie duplikatów (codziennie), poprawa struktury, uzupełnianie dokumentów, audyt historii wątków (sekcja 2) (co tydzień) |
| **Zdarzenia** | Webhooki usług, urządzenia i lokalne demony powiadamiają agenta o zmianach | Zmergowany PR, nowe repozytorium |

<a id="s01e03-single-entry-point-w-utrzymaniu-bazy-wiedzy"></a>
#### Single entry point w utrzymaniu bazy wiedzy

**Single entry point w utrzymaniu bazy wiedzy to jedno miejsce (inbox), do którego trafia każda nowa informacja – nie decydujemy, gdzie ją zapisać, bo agent sam układa ją w strukturze (sekcja 15) i łączy z istniejącą wiedzą.**

- **Dowolna forma** – do inboxu trafia nagranie audio, tekst albo zdarzenie z usługi (podsekcja „Zdarzenia w utrzymaniu bazy wiedzy”).

> Inbox to **jedne drzwi do biblioteki** – wszystko wchodzi tędy, a bibliotekarz-agent odkłada to na półki.

<a id="s01e03-harmonogramy-w-utrzymaniu-bazy-wiedzy"></a>
#### Harmonogramy w utrzymaniu bazy wiedzy

**Harmonogramy w utrzymaniu bazy wiedzy to agenci uruchamiani cyklicznie w tle, którzy bez naszego polecenia sprzątają bazę – dzięki nim baza się nie psuje, nawet gdy nikt o nią nie dba.**

- **Proste rutyny** – każda rutyna robi jedną rzecz (np. scalanie duplikatów codziennie, audyt historii wątków z sekcji 2 co tydzień), żeby ryzyko zepsucia bazy było minimalne.

<a id="s01e03-zdarzenia-w-utrzymaniu-bazy-wiedzy"></a>
#### Zdarzenia w utrzymaniu bazy wiedzy

**Zdarzenia w utrzymaniu bazy wiedzy to zmiany w usługach i urządzeniach, które same uruchamiają agenta – baza wiedzy dla agentów nie musi czekać, aż człowiek coś do niej dopisze.**

| Źródło | Co trafia do bazy wiedzy |
|---|---|
| **PR** | Zmergowana zmiana – agent decyduje, co warto zapisać |
| **Repozytorium** | Nowy projekt – od razu w kontekście globalnym (sekcja 11) |
| **Zgłoszenia supportu** | Nie same zgłoszenia, tylko ogólny stan produktu i najważniejsze tematy użytkowników |
| **Issues** | Nie kopia, tylko wnioski, które poszerzają kontekst projektu (sekcja 12) |
| **Oznaczone e-maile i wiadomości** | Tylko oznaczone (np. etykietą) – jako dokumenty |
| **Read later** | Nowe zakładki i zaznaczenia – połączone z istniejącą wiedzą |

| Ograniczenie | Rozwiązanie |
|---|---|
| Znamy wszystkie elementy osobno, ale nie widzieliśmy ich razem w jednej bazie | **Osobista baza wiedzy** (sekcja 17) – wszystkie elementy w praktyce |

---

<a id="s01e03-17-osobista-baza-wiedzy"></a>
### 17. Osobista baza wiedzy

**Osobista baza wiedzy to „drugi mózg” prowadzony w całości przez agenta („personal AGI agent”) – składa w całość pliki tekstowe, kontekst, strukturę z knowledge skill i utrzymanie przez inbox.**

| Zasada | Co znaczy |
|---|---|
| **Dostępność** | Agent dociera do bazy z chmury, komputera i telefonu, więc baza żyje zdalnie; folder można synchronizować z komputerem (np. `mutagen sync`) |
| **Źródło prawdy** | Baza jest źródłem prawdy dla swoich notatek, bez synchronizacji dwukierunkowej; dane dobrze prowadzone w innych usługach zostają tam, a baza tylko wskazuje, gdzie ich szukać |
| **Samorozwój** | Baza rośnie niemal autonomicznie; nie przeglądamy plików – każdy kontakt z bazą idzie przez agenta |
| **Prostota** | Opieramy się na rosnących możliwościach agentów i harnessów, zamiast walczyć z ich wadami |

<a id="s01e03-skill-osobistej-bazy-wiedzy"></a>
#### Skill osobistej bazy wiedzy

**Skill osobistej bazy wiedzy to skill wygenerowany przez knowledge skill (sekcja 15), który uczy agenta pracy z tą bazą – ocena w notatkach, mechanika w skryptach.**

```
personal-agi-kb/
├─ SKILL.md            – cel bazy, zasady z powodami, którą notatkę otworzyć do jakiego zadania   (czytany zawsze)
├─ references/         – map, flow, intake, search, upkeep, structure log                       (czytane w razie potrzeby)
└─ scripts/
   ├─ check.ts         – sprawdza linki i pola metadanych                                        (uruchamiane, nie czytane)
   └─ kb.ts            – ID, zapytania, przebudowa stron
```

<a id="s01e03-układ-osobistej-bazy-wiedzy"></a>
#### Układ osobistej bazy wiedzy

**Układ osobistej bazy wiedzy to jej ogólna struktura: jedno wejście i trzy warstwy – kontekst, praca i wiedza – którą agent dopasowuje w miarę napływu nowych informacji.**

```
inbox/        ← wszystko wchodzi tutaj (sekcja 16)
context/      system · narzędzia · projekty (sekcja 11)
work/         planned → active → review → done: plany, zadania, PR-y, decyzje (sekcja 14)
knowledge/    czego się nauczyliśmy
```

> Bazy wiedzy są „łatwe na start, trudne do opanowania” – osobista baza to najlepsze miejsce, żeby zacząć i odkryć, które aplikacje nie są jeszcze gotowe na erę AI.

---

<a id="s01e03-18-wnioski"></a>
### 18. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. System wiedzy | Każdy wątek to **nowy pracownik** – budujemy **ścieżki do wiedzy**, a nie wkładamy wszystkiego do jego głowy. |
| 2. Diagnoza systemu wiedzy | Pytaj agenta **„dlaczego?”** i pozwól mu **zadawać głupie pytania** – ufaj mu w **problemie**, nie w **rozwiązaniu**. |
| 3. Warstwy naprawy systemu wiedzy | Najpierw **kod**, potem **lint i CI**, dopiero potem **proza** – każda kolejna warstwa to **większa porażka**. |
| 3. Warstwy naprawy systemu wiedzy | **Nie pisz mapy kodu** – agent znajdzie pliki sam; proza ma go tylko **odsuwać od groźnych miejsc**. |
| 4. Baza wiedzy | Bazę wiedzy budujemy **dla agentów** z **plików tekstowych**; narzędzia dla ludzi to tylko **mosty**. |
| 4. Baza wiedzy | LLM nie tylko **buduje** bazę, ale przede wszystkim ją **utrzymuje**. |
| 5. Formaty bazy wiedzy | **mdx/svx**, **artefakty** i **skills** łączą czytelność pliku z **interaktywnością** i **spójnością**. |
| 6. Docieranie do wiedzy | Agent łatwo zatrzymuje się na notatce, która **wygląda na kompletną** – brakujący kontekst prowadzi do **halucynacji**. |
| 7–10. Docieranie do wiedzy (Wyszukiwanie) | **Grep** dla tekstu i kodu, **semantic search** dla znaczenia, **hybrid** dla najlepszych wyników, a **decision models** zawężają, **gdzie szukać** – i pamiętaj: **podobne ≠ trafne**. |
| 11–14. Docieranie do wiedzy (Kontekst) | **Kontekst globalny, projektowy, metadane i tablica zadań** mówią agentowi to, czego **nie wie, że powinien szukać**. |
| 15. Struktura bazy wiedzy | Strukturę projektuje **agent**, a my dajemy mu **cel** i definicję **„wystarczająco dobrze”**. |
| 16. Utrzymanie bazy wiedzy | **Inbox, harmonogramy i zdarzenia** zmieniają bazę z **reaktywnej** w **proaktywną**. |
| 17. Osobista baza wiedzy | **Dostępność, źródło prawdy, samorozwój, prostota** – ocena w **notatkach**, mechanika w **skryptach**. |
| Całość | Nie budujemy bazy wiedzy – **kształtujemy środowisko**, w którym agenci ją **budują, przeszukują i utrzymują**. |

---

<a id="s01e03-19-pytania"></a>
### 19. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. System wiedzy | Jaki jest cel systemu wiedzy dla agenta? | Zbudować ścieżki, po których agent sam znajdzie potrzebną wiedzę, a nie dać mu wszystkiego naraz |
| 1. System wiedzy | Dlaczego agent przypomina nowego pracownika? | Każdy nowy wątek zaczyna bez pamięci i nigdy nie widział naszego repo |
| 1. System wiedzy | Z jakich źródeł agent czerpie wiedzę? | Z wiedzy samego modelu, plików z instrukcjami, kodu, bazy wiedzy i usług zewnętrznych – baza wiedzy to tylko jedno z nich |
| 2. Diagnoza systemu wiedzy | Czym jest dumb questions rule? | Zasadą, że nowy pracownik (i agent) codziennie zadaje pytanie, przy którym czuje się głupio, żeby szybciej znaleźć luki |
| 2. Diagnoza systemu wiedzy | Co robić, gdy agent zrobi coś źle? | Zapytać, dlaczego tak zrobił, i poprawić źródło problemu |
| 2. Diagnoza systemu wiedzy | Czy wdrażać poprawkę, którą agent sam zaproponował? | Zwykle nie wprost – jego poprawka wskazuje, co zmienić, ale właściwą zmianę robimy sami |
| 2. Diagnoza systemu wiedzy | Jak znaleźć powtarzające się problemy agentów? | Kazać agentowi przejrzeć historię wątków z ostatniego tygodnia i wypisać typowe błędy |
| 3. Warstwy naprawy systemu wiedzy | Jakie są warstwy naprawy zachowania agenta? | Kod, analiza statyczna (lint, testy, CI), proza (AGENTS.md, skills, baza wiedzy), przegląd człowieka |
| 3. Warstwy naprawy systemu wiedzy | Dlaczego proza jest gorsza niż lint? | Nie da się jej wyegzekwować – zależy od oceny modelu, a lint działa zawsze |
| 3. Warstwy naprawy systemu wiedzy | Czy warto dawać agentowi mapę kodu? | Nie – szybko się starzeje, a agent sam znajdzie pliki |
| 3. Warstwy naprawy systemu wiedzy | Co zrobić, gdy agent ciągle się myli w jednym module? | Uprościć kod, zamiast dopisywać komentarze i reguły |
| 3. Warstwy naprawy systemu wiedzy | AGENTS.md czy skill? | AGENTS.md dla prostej reguły, skill dla złożonego procesu |
| 4. Baza wiedzy | Dlaczego Notion czy Google Drive słabo nadają się na rdzeń bazy dla agentów? | Agent ma w nich ograniczony dostęp do czytania i pisania (np. obrazów) |
| 4. Baza wiedzy | Czym są mosty w bazie wiedzy? | Integracjami z narzędziami dla ludzi (Notion, Drive), które nie są rdzeniem systemu |
| 4. Baza wiedzy | Kto powinien pisać bazę wiedzy? | LLM – człowiek głównie czyta |
| 4. Baza wiedzy | Czy mała baza potrzebuje wyszukiwarki? | Zwykle nie – wystarczą indeksy i podsumowania pisane przez LLM |
| 5. Formaty bazy wiedzy | Czym są mdx i svx? | Markdown z komponentami – czytelne źródło i interaktywny wynik |
| 5. Formaty bazy wiedzy | Po co artefakty i skills w bazie wiedzy? | Prowadzą model do spójnych wyników, nie ograniczając go |
| 6. Docieranie do wiedzy | Dlaczego agent daje złą odpowiedź mimo dobrej bazy? | Zatrzymuje się na notatce, która wygląda na kompletną, i nie dociera do brakującego kontekstu |
| 6. Docieranie do wiedzy | Jakie są dwie grupy sposobów docierania do wiedzy? | Wyszukiwanie (jak agent szuka) i kontekst (szerszy obraz przed szukaniem) |
| 7. Docieranie do wiedzy (Wyszukiwanie) - Grep | Kiedy grep wystarcza? | Przy plikach tekstowych i kodzie; zawodzi przy obrazach i PDF |
| 7. Docieranie do wiedzy (Wyszukiwanie) - Grep | Dlaczego grep działa w agencie lepiej niż jedno wyszukiwanie? | Agent eksploruje w pętli i próbuje kolejnych słów, aż znajdzie |
| 8. Docieranie do wiedzy (Wyszukiwanie) - Semantic search | Jak działa semantic search? | Dokumenty i zapytanie zamieniamy na wektory i szukamy najbardziej podobnych |
| 8. Docieranie do wiedzy (Wyszukiwanie) - Semantic search | Czy podobny dokument to trafny dokument? | Nie – embedding mówi, o czym jest tekst, a nie czy odpowiada na pytanie |
| 8. Docieranie do wiedzy (Wyszukiwanie) - Semantic search | Po co chunking? | Model embeddingowy ma limit kontekstu, więc długie dokumenty dzielimy na fragmenty |
| 9. Docieranie do wiedzy (Wyszukiwanie) - Hybrid search | Czym jest hybrid search? | Połączeniem wyszukiwania po słowach i po znaczeniu – zwykle najlepsze wyniki kosztem złożoności |
| 10. Docieranie do wiedzy (Wyszukiwanie) - Decision models | Czym jest decision model w wyszukiwaniu? | Szybkim modelem, który wskazuje agentowi właściwe pliki, żeby mniej eksplorował |
| 10. Docieranie do wiedzy (Wyszukiwanie) - Decision models | Dlaczego decision models nie są częścią hybrid search? | Bo nie dopasowują dokumentów, tylko zawężają, gdzie szukać – mogą stać przed każdą metodą wyszukiwania |
| 11. Docieranie do wiedzy (Kontekst) - Kontekst globalny | Co zawiera kontekst globalny? | System, środowisko, projekty, narzędzia i ogólne zasady spoza konkretnego projektu |
| 12. Docieranie do wiedzy (Kontekst) - Kontekst projektowy | Co zawiera kontekst projektowy? | Wizję, mapę funkcji, styleguide i aspekty biznesowe projektu |
| 13. Docieranie do wiedzy (Kontekst) - Metadane | Po co metadane w notatkach? | Mówią agentowi, skąd jest notatka, ile jej ufać i czy jest aktualna |
| 14. Docieranie do wiedzy (Kontekst) - Tablica zadań | Po co agentowi tablica zadań? | Widzi funkcje wdrożone, aktywne, planowane i zarchiwizowane, więc podejmuje lepsze decyzje |
| 15. Struktura bazy wiedzy | Kto powinien zaprojektować strukturę bazy wiedzy? | Agent, bo to on będzie nią zarządzał; my dajemy cel i kryteria |
| 15. Struktura bazy wiedzy | Jak działa knowledge skill? | Cel → kontekst → struktura → szablony → instrukcje → test, w pętli aż model uzna bazę za gotową |
| 15. Struktura bazy wiedzy | Czego potrzebuje agent w pętli feedbacku bez ścisłej weryfikacji? | Jasnej definicji „wystarczająco dobrze” |
| 16. Utrzymanie bazy wiedzy | Czym jest single entry point? | Jednym miejscem (inbox), przez które wchodzi każda nowa informacja, a agent ją porządkuje |
| 16. Utrzymanie bazy wiedzy | Jak zrobić bazę wiedzy proaktywną? | Harmonogramy (sprzątanie, scalanie) i zdarzenia (webhooki, demony) uruchamiające agentów |
| 16. Utrzymanie bazy wiedzy | Czy kopiować issues i zgłoszenia do bazy wiedzy? | Nie – zapisujemy tylko wnioski i ogólny stan produktu |
| 17. Osobista baza wiedzy | Jakie zasady ma osobista baza wiedzy? | Dostępność, źródło prawdy, samorozwój, prostota |
| 17. Osobista baza wiedzy | Co trafia do notatek, a co do skryptów skilla? | Do notatek ocena i zasady, do skryptów mechanika (linki, ID, zapytania) |

---

<a id="s01e04"></a>
## S01E04 – Praca z harnessami AI

<a id="s01e04-opis"></a>
### Opis

**Cel wykładu:** zbudować dobry system pracy z harnessami – taki, w którym nie gonimy każdej nowości, harness łatwo wymienić, a agenci sami zarządzają sobą i innymi agentami, także w zespole i w tle.

> **Samochód** (harness, sekcja 1) zmienia się co kilka tygodni, więc **wybieramy go z głową** (sekcja 2), **bagaż pakujemy tak, żeby przełożyć go do każdego auta** (sekcja 3) i **nie przerabiamy auta na siłę** (sekcja 4). Potem z kierowcy stajemy się **dyspozytorem floty**: auto samo ustawia sobie fotel i lusterka (sekcja 5), wysyła w trasę kolejne auta (sekcja 6), a dyspozytornia pilnuje zleceń (sekcja 7). Do każdej trasy dobieramy **auto i paliwo** (sekcja 8). Na końcu **flota firmowa**: wspólny bagaż, wspólna mapa, dobre drogi i **kursy bez kierowcy** (sekcje 9–13).

---

<a id="s01e04-1-harness"></a>
### 1. Harness

**Harness to warstwa między UI a modelem, dzięki której model, który tylko generuje tekst, działa w naszych systemach – a nie cały ekosystem, który dostawcy sprzedają jako jeden produkt.**

**Miejsce harnessu między UI a modelem:**

```
User ↔ UI ↔ Harness ↔ API modeli
              │
              └──↔ możliwości: narzędzia, MCP, skills, memory, subagenty
```

**Pojęcia związane z harnessem:**

- **UI** – aplikacja desktopowa (np. Codex app, Claude Code desktop), terminal (np. OpenCode, `claude`) albo osobna aplikacja (np. T3 Code).
- **Możliwości harnessu** – memory, subagenty, workflow, narzędzia do edycji plików, połączenia MCP; harness informuje model, co jest dostępne.
- **Coding agent** – agent wyspecjalizowany w pracy z kodem: harness daje modelowi narzędzia do edycji plików, uruchamiania komend i testów oraz pracy z git; np. Claude Code, Codex, OpenCode.
- **Wstrzykiwany kontekst** – harness sam dokłada dane do kontekstu, np. `git status` na starcie wątku, więc model „wie” o usuniętych plikach, choć nikt mu nie powiedział.
- **Lock-in** – dostawcy chcą, żebyśmy UI, harness, system prompt, skille i MCP widzieli jako jedno („to jest Claude”), bo wtedy trudniej odejść.
- **Harness a model** – łatwiej zmienić model niż harness, bo w harnessie zostaje cały nasz workflow: skróty klawiszowe, miejsce skilli, zachowanie narzędzi.

**Warstwy ekosystemu harnessów:**

| Warstwa | Przykłady |
|---|---|
| **Harness** | Claude Code, Codex, OpenCode, Pi, Cursor, Zed, Devin |
| **Terminal** | iTerm, Warp, cmux |
| **Modele i dostawcy** | OpenAI, Anthropic, xAI, Gemini, DeepSeek |
| **Skills** | Pliki `SKILL.md` |
| **Integracje** | CLI, serwery MCP |
| **Rozszerzenia** | Np. rozszerzenia Pi |
| **Konfiguracja** | `AGENTS.md`, ustawienia harnessu |

> W każdej warstwie **co kilka tygodni** pojawia się coś nowego – gonienie wszystkiego jest niemożliwe.

**Elementy powiązane z harnessem:**

1. **Wybór harnessu** – jak wybrać bez gonienia nowości – sekcja 2.
2. **Setup niezależny od harnessu i prostota setupu** – jak nie dać się uwięzić – sekcje 3–4.
3. **Agenci zarządzający agentami** – self-management, workery, koordynator – sekcje 5–7.
4. **Dobór modelu** – model, reasoning, koszt, prywatność – sekcja 8.
5. **Praca w zespole** – wspólny setup i automatyzacja – sekcje 9–13.

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Co kilka tygodni nowy harness, model albo funkcja | **Wybór harnessu** według stałych zasad (sekcja 2) |
| Cały workflow przywiązany do jednego harnessu | **Setup niezależny od harnessu** (sekcja 3) |

---

<a id="s01e04-2-wybór-harnessu"></a>
### 2. Wybór harnessu

**Wybór harnessu to decyzja oparta na kilku stałych zasadach, a nie na tym, co jest dziś najgłośniejsze – harness zmieniamy dopiero dla funkcji krytycznej.**

**Zasady wyboru harnessu:**

| Zasada | Na czym polega |
|---|---|
| **Źródła** | Śledzimy duże laby, oficjalne konta narzędzi i ich twórców, a omijamy konta, które nakręcają hype; nowość warta uwagi to ta, która przetrwa ponad miesiąc |
| **Multiprovider** | Harness obsługuje modele wielu dostawców, więc łatwo zmienić model albo użyć kilku modeli do jednego zadania; minus: natywny harness jest lepiej dopasowany do modeli swojego dostawcy |
| **Core features** | Wszystkie harnessy mają podobny zestaw funkcji (MCP, skills, subagenty), a nowa popularna funkcja szybko trafia wszędzie – nie zmieniamy harnessu dla jednej funkcji |
| **Critical features** | Czasem funkcja daje tak dużo, że warto zmienić harness od razu (np. self-management – sekcja 5, cloud agents) |

**Pojęcia przy wyborze harnessu:**

- **Native harness** – laby trenują modele na historiach ze swoich harnessów, więc modele Claude najlepiej działają w Claude Code, a modele OpenAI w Codexie.
- **Wiele „mózgów”** – różne modele są jak różni ludzie: drugi model (nawet słabszy) znajdzie w review to, co pierwszy przeoczył.
- **Cloud agents** – agenci działający w chmurze, każdy we własnym środowisku; wysyłamy im zadania i nie blokują naszego komputera.

> Pięć klonów najlepszego inżyniera napisze więcej kodu, ale **nie zrobi lepszego review** – myślą tak samo.

<a id="s01e04-wybór-harnessu-według-rodzaju"></a>
#### Wybór harnessu według rodzaju

**Wybór harnessu według rodzaju to podział według tego, ile chcemy skonfigurować sami, a ile dostać gotowe.**

**Rodzaje harnessów:**

| Rodzaj | Przykłady | Dla kogo |
|---|---|---|
| **Harness do głębokiej konfiguracji** | OpenCode, Pi, DeepSeek Agent | Chcemy dopasować setup na najniższym poziomie |
| **Harness „z pudełka”** | Cursor, Devin, Dots | Chcemy jak najwięcej gotowe, w tym cloud agents i orkiestrację |

<a id="s01e04-warstwa-zarządzania-agentami"></a>
#### Warstwa zarządzania agentami

**Warstwa zarządzania agentami to opcjonalna warstwa nad harnessem, z której uruchamiamy i śledzimy wiele sesji agentów, także z różnych harnessów – to inna oś niż podział „głęboka konfiguracja / z pudełka”, więc pasuje do obu.**

**Warstwa zarządzania agentami a rodzaje harnessów:**

- **Control plane** – warstwa zarządzania agentami w formie wspólnego UI nad coding agentami (np. T3 Code, Superset); przy zmianie harnessu zostaje workflow (sekcja 3).
- **Harness do głębokiej konfiguracji a warstwa zarządzania agentami** – harness jej nie ma, więc budujemy ją sami (Pi + Herdr + koordynator, sekcje 5–7).
- **Harness „z pudełka” a warstwa zarządzania agentami** – harness często ma ją wbudowaną (np. Dots, cloud agents i orkiestracja w Cursorze czy Devinie).

**Warstwa zarządzania agentami nad harnessami:**

```
Warstwa zarządzania agentami (control plane: T3 Code, Superset)
        │ zleca pracę, śledzi sesje
        ├──► harness do głębokiej konfiguracji (Pi, OpenCode)
        └──► harness „z pudełka” (Cursor, Devin)
```

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Zmiana harnessu dla funkcji krytycznej zrywa cały dotychczasowy setup | **Setup niezależny od harnessu** (sekcja 3) |

---

<a id="s01e04-3-setup-niezależny-od-harnessu"></a>
### 3. Setup niezależny od harnessu

**Setup niezależny od harnessu (harness-agnostic) to konfiguracja, którą łatwo przenieść do innego harnessu – wtedy nowy harness to kolejna pozycja na liście, a nie nowy świat do nauki.**

**Elementy setupu niezależnego od harnessu:**

- **Przenośne elementy** – `AGENTS.md`, skills, CLI, MCP; najbardziej uciążliwe przy przenosinach jest ponowne logowanie do usług.
- **Osobna warstwa UI** – pracujemy we własnym UI (np. T3 Code), a nie w UI harnessu; przy zmianie harnessu zostają skróty klawiszowe, skille i cały workflow.
- **Repo z konfiguracją** – jedno repo trzyma skille, config i MCP dla wszystkich maszyn; skille mają metadane: w jakim harnessie i na jakim systemie mają działać.
- **Agent zarządza repo** – mówimy agentowi, co zmieniliśmy („dodałem skill”), a on robi commit, push i rozsyła zmiany na wszystkie maszyny; nowa maszyna = „skonfiguruj ją na podstawie tego repo”.
- **Agent przepisuje format** – stare reguły Cursora czy skille w formacie jednego harnessu agent przepisze na format innego.
- **Nowy harness najpierw „vanilla”** – sprawdzamy, jak działa bez naszego setupu, potem agent konfiguruje go według repo, a na końcu robimy drobne poprawki.

**Przykład: układ skilli w repo z konfiguracją:**

```
skills/
  claude-only/frontend-design/SKILL.md    # działa dobrze tylko z modelami Claude
  universal/full-send/SKILL.md            # wiele harnessów; dokładny zakres w metadanych skilla
```

**Przykład: metadane skilla** (początek pliku `universal/full-send/SKILL.md`):

```
---
name: full-send
harness: [claude, codex, antigravity]
os: [darwin, linux]
---
```

**Pola metadanych skilla:**

- **Metadane skilla** – `name` to pole standardu `SKILL.md`, a `harness` i `os` to własne pola, które czyta agent rozsyłający skille (a nie harness); na tej podstawie każda maszyna dostaje tylko skille, które na niej zadziałają (`darwin` = macOS).

<a id="s01e04-asystent-a-control-plane-i-harness"></a>
#### Asystent a control plane i harness

**Asystent a control plane i harness to trzy poziomy pracy z agentami, które różnią się tym, kto zarządza wątkami – asystent to rola agenta, a nie osobny program.**

**Porównanie control plane, harnessu i asystenta:**

| | Control plane | Harness | Asystent |
|---|---|---|---|
| Czym jest | Wspólne UI nad wieloma harnessami (sekcja 2) | Warstwa między UI a modelem (sekcja 1) | Agent w harnessie, który steruje innymi agentami |
| Kto zarządza wątkami | Człowiek, w wielu wątkach z jednego miejsca | Człowiek, w jednym wątku | Agent, w zastępstwie człowieka |
| Z kim rozmawiamy | Z wieloma agentami, przełączając się między nimi | Z agentem w danym wątku | Z jednym agentem, który przekazuje pracę dalej |
| Przykład | T3 Code, Superset | Pi, Claude Code, Codex | Pi jako koordynator (Herdr + pliki) |

**Asystent jako rola:**

- **Asystent to rola, a nie program** – zwykle to ten sam harness co workery (np. Pi sterujące innymi instancjami Pi); harnessy nie rozmawiają ze sobą bezpośrednio, tylko przez CLI i pliki, więc harness pod spodem jest wymienny.
- **Warstwa wyżej, niższa wymienna** – kiedy pracowaliśmy w kodzie, zmiana frameworka bolała, a dziś LLM przepisze kod; gdy wątkami zarządza asystent, harness pod spodem przestaje mieć znaczenie, więc kto uzależni się od jednego harnessu, będzie najmniej gotowy na tę zmianę.

> Control plane to **pulpit dyspozytora**, a asystent to **dyspozytor**. Harness powinien być **tak łatwy do wymiany jak model** – jak zmiana klasy CSS, a nie przejście z React na Angulara.

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Przenośny setup nadal może być przeładowany i pogarszać pracę modelu | **Prostota setupu** (sekcja 4) |

---

<a id="s01e04-4-prostota-setupu"></a>
### 4. Prostota setupu

**Prostota setupu to zasada, żeby dodawać do harnessu tylko to, czego naprawdę brakuje – modele szybko się poprawiają, a rozbudowana logika wokół agenta może po cichu pogarszać ich wyniki.**

**Zasady prostoty setupu:**

- **Native capabilities** – możliwości modeli rosną szybko; logika zbudowana wokół agenta (nawet skill z bardzo szczegółowymi instrukcjami) może **obniżać jakość** i nie widać, kto zawinił. Badania sugerują np., że LLM lepiej zarządza kontekstem niż nasze najlepsze strategie.
- **Najpierw praca, potem konfiguracja** – nie budujemy idealnego środowiska przed pierwszym promptem; poprawiamy setup, gdy trafimy na problem, i tak, żeby łatwo go odtworzyć gdzie indziej.
- **Przeróbki się mszczą** – rozbudowany setup pod jeden harness trzeba wyrzucić, gdy dostawca zmieni funkcje albo warunki (np. niejasne warunki subskrypcji).
- **Nadmiar narzędzi** – setki narzędzi przytłaczają model wyborem i utrudniają ustalenie, co robi źle; gdy agent wybiera złe narzędzie, zwykle winny jest **słaby opis narzędzia**.
- **System prompt ważniejszy niż narzędzia** – poza system promptem harness ma dziś niewielkie znaczenie, a zmiana system promptu daje więcej niż zmiana zestawu narzędzi.
- **Oczywista ścieżka ma być poprawna** – kod i `AGENTS.md` mówią, gdzie co jest, żeby agent trafiał we właściwe miejsce za pierwszym razem.

> Zasada Adama Savage'a: rzecz odkładamy tam, **gdzie szukaliśmy jej najpierw**. Dla LLM działa to dziesięć razy mocniej.

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Prosty setup nadal konfigurujemy ręcznie i pilnujemy każdego agenta osobno | **Self-management** (sekcja 5) – agent zarządza sobą i swoimi instancjami |

---

<a id="s01e04-5-self-management"></a>
### 5. Self-management

**Self-management to zdolność agenta do konfigurowania samego siebie i zarządzania własnymi instancjami – zamiast ustawiać harness ręcznie, rozmawiamy z agentem o jego ustawieniach.**

**Narzędzia self-managementu:**

- **Pi** – harness, który działa jako coding agent w terminalu (CLI) albo jako biblioteka, na której budujemy własnego agenta w naszej aplikacji.
- **Rozszerzenia Pi** – zmieniają działanie Pi na niskim poziomie: cykl życia, własne narzędzia, komendy, skróty, obsługa zdarzeń, modyfikacja promptu; agent sam może je napisać.
- **Herdr** – zarządza instancjami Pi i utrzymuje je przy życiu po zamknięciu terminala; to krok w stronę trwałych agentów do długich zadań.
- **Dokumentacja dla agenta** – Pi i Herdr udostępniają dokumentację, którą agent czyta; najprostszy start: „przeczytaj dokumentację i zaproponuj ustawienia”.
- **Self-configuration** – jedna z najważniejszych cech aplikacji generatywnych i agentów.

**Self-management w samym Pi i w Pi + Herdr:**

| Część self-management | Samo Pi | Pi + Herdr |
|---|---|---|
| **Self-configuration** – agent zmienia własne ustawienia, model, skróty, pisze rozszerzenia | Tak – Pi czyta swoją dokumentację i zmienia swój config | Tak – dodatkowo konfiguruje Herdr (workspace, taby, panele) |
| **Zarządzanie instancjami** – agent uruchamia inne instancje i z nimi rozmawia | Częściowo – uruchomi `pi` przez bash, ale instancja nie jest interaktywna, nie widać jej stanu i ginie z terminalem | Tak – instancje w osobnych tabach, interaktywne, z widocznym stanem, przeżywają zamknięcie terminala |

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Jeden agent w jednym wątku robi jedną rzecz naraz | **Workery** (sekcja 6) – agent uruchamia kolejne instancje |

---

<a id="s01e04-6-workery"></a>
### 6. Workery

**Worker to osobna, w pełni interaktywna instancja agenta, którą uruchamia inny agent (koordynator) – działa podobnie jak subagent, ale może pracować w tle i przeżywa zamknięcie terminala.**

**Uruchomienie workera krok po kroku:**

1. Koordynator rozpoznaje środowisko, w którym działa.
2. Otwiera nowy tab w Herdr.
3. Uruchamia w nim nową instancję Pi (worker).
4. Wysyła workerowi prompt.
5. Czeka, aż worker skończy, i czyta wynik z jego ekranu.

**Przykład: komendy koordynatora** (zadanie „Hello World”):

```
herdr tab create        # nowy tab w tle
herdr agent start       # Pi w nowym tabie
herdr agent prompt      # wpisuje zadanie workerowi
herdr agent read        # czyta ekran workera i oddaje wynik koordynatorowi
```

**Subagent a worker:**

| | Subagent | Worker |
|---|---|---|
| Interakcja | Zwykle nie – oddaje wynik i znika | Pełna – można do niego wejść w każdej chwili |
| Konfiguracja | Ta, którą daje harness | Dowolna, w tym własne hooki i rozszerzenia |
| Start | Na polecenie agenta | Także w tle, w odpowiedzi na zdarzenie zewnętrzne |
| Trwałość | Żyje w wątku rodzica | Żyje w Herdr, przeżywa zamknięcie terminala |

**Workery w praktyce:**

- Jeden agent może koordynować wiele workerów; rozmowa z koordynatorem zostaje interaktywna.
- **Nie tylko autonomia** – nawet bez autonomicznego budowania funkcji workery przydają się do kontroli w tle: UI / UX, wydajność, bezpieczeństwo, porządki w kodzie.

**Ograniczenia i rozwiązania:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci nie mają jak wymieniać informacji ani zgłaszać końca pracy | **Koordynator i workery** (sekcja 7) – pliki, notyfikacje, supervisor |
| Agenci nie znają wizji projektu ani wspólnych zasad | Globalne pliki dodawane do każdego promptu (sekcja 7) |
| Workery nadpisują sobie nawzajem kod | Git worktrees (sekcja 7) |
| Agenci mogą zrobić coś, czego nie chcemy | Sandboxy, własne konta, ograniczony udział człowieka (kolejne lekcje) |

---

<a id="s01e04-7-koordynator-i-workery"></a>
### 7. Koordynator i workery

**Koordynator i workery to układ, w którym koordynator zleca zadania workerom, ale ani on, ani workery nie wymieniają wyników bezpośrednio, tylko przez pliki – całość to głównie pliki tekstowe, git i instrukcje, bez bazy danych, kolejki i frameworków.**

**Role w układzie koordynator–workery:**

| Rola | Co robi |
|---|---|
| **Ty** | Prosisz o wynik i decydujesz, co trafia do kodu |
| **Koordynator** | Zostaje z Tobą, pisze ticket, uruchamia workery, poprawia je w trakcie, merguje i zamyka |
| **Worker** | Robi zadanie we własnej kopii kodu, robi commit i pisze raport; kilka działa równolegle |
| **Supervisor** | Prosta logika (nie agent), która zawsze startuje razem z workerem, pilnuje go i zapisuje, jak skończył się job – także po awarii |

**Supervisor w praktyce:**

- **Supervisor – opcjonalny, ale zalecany** – workery działają bez niego (sekcja 6), ale gdy pracują bez nadzoru człowieka, supervisor deterministycznie zapisuje **status joba** (sukces, błąd, awaria), a nie rezultat pracy (kod, commit, raport); dzięki temu koordynator zawsze dowie się, czym job się skończył.

**Cykl życia zadania:**

1. **Ask** – prosisz koordynatora o wynik.
2. **Hand off** – koordynator pisze ticket (pełni rolę handoffu z S01E02) i uruchamia workera; razem z workerem startuje supervisor.
3. **Work** – worker wykonuje zadanie we własnej przestrzeni.
4. **Finish** – worker robi commit i raport, supervisor zapisuje wynik, koordynator dostaje „job ended”.
5. **Land** – decydujesz, co wchodzi, a koordynator merguje i zamyka zadanie.

**Zasady i pliki układu koordynator–workery:**

- **Git worktrees** – każdy worker ma własną kopię kodu i własny branch, więc workery sobie nie przeszkadzają.
- **Herdr** – każdy worker ma własny tab; supervisor sprawdza przez Herdr, czy worker żyje.
- **Rozszerzenia Pi** – w koordynatorze obserwują foldery jobów i dodają do czatu wiadomość o końcu joba; w workerze dostarczają poprawki koordynatora między tool callami (steering) i dają narzędzie do raportu końcowego.
- **Ticket (spec)** – zadanie jednej funkcji w pliku w git; przechodzi przez stany Planned → Active → Done.
- **Job record** – plik na maszynie, na której działa worker: worker zapisuje w nim postęp i raport, supervisor wynik joba, a koordynator dostaje z niego „job ended”.
- **Pliki globalne** – vision, styleguide i tablica, dodawane do każdego promptu, żeby wszyscy agenci znali wspólne zasady.
- **Kod tylko tam, gdzie tekst zawodzi** – kod startuje job, pilnuje go, zapisuje wynik i wysyła notyfikację; resztę (co budować, jak pisać, kiedy prosić o review) agenci czytają z tekstu.
- **Vision** – opis produktu i kierunku, w którym zmierza; może mieć mapę funkcji z odnośnikami do opisów ważnych modułów.
- **Styleguide** – zasady pisania kodu; różni się od `AGENTS.md` tym, że trafia do kontekstu częściej, żeby przypominać modelowi zasady – dlatego oba pliki muszą być bardzo zwięzłe.
- **Steering** – koordynator koryguje workera w trakcie pracy, bez zatrzymywania go.
- **Projekt limen** – gotowy przykład takiego układu: `limen init`, z agentem dopracowujemy `vision.md` i `styleguide.md`, instalujemy Pi i Herdr, prosimy Pi o implementację.
- Koordynator to zapowiedź **asystenta** (sekcja 3) – agent, który zarządza wątkami za nas.

> Agenci jak zmiany w fabryce: **nie rozmawiają ze sobą, tylko zostawiają notatki na tablicy** – każdy może je przeczytać, także po awarii.

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Workery dostają zadania o różnej trudności, a jeden mocny model do wszystkiego jest drogi | **Dobór modelu** (sekcja 8) – koordynator dobiera model i reasoning do zadania |

---

<a id="s01e04-8-dobór-modelu"></a>
### 8. Dobór modelu

**Dobór modelu to decyzja, jaki model i jaki poziom reasoning dostaje każde zadanie – gdy agent zarządza innymi agentami, wystarczy dać mu rekomendacje, a on sam przydziela modele workerom.**

**Pojęcia doboru modelu:**

- **Model SOTA** (*state of the art*) – najlepszy dostępny w danej chwili; z nim pracujemy, gdy tylko się da.
- **Reasoning** – model przed odpowiedzią generuje dodatkowe tokeny „myślenia” (rozbija problem, sprawdza warianty, poprawia się); daje lepsze wyniki w trudnych zadaniach, ale kosztuje więcej tokenów i czasu.
- **Reasoning effort** – parametr, który ustawia, ile reasoning model może użyć (np. `low`, `medium`, `high`); nie ma jednej reguły, bo zależy od modelu, zadania i harnessu; benchmarki dają tylko punkt wyjścia, właściwy poziom sprawdzamy na własnych zadaniach.
- **Cost per task** – koszt całego zadania, a nie ceny tokenu; niektóre modele generują dużo więcej tokenów reasoning albo potrzebują więcej czasu.
- **Minimalna klasa modelu** – workflow wieloagentowe dobrze działają dopiero od nowszych modeli (mniej więcej od Opus 4.8); starsze i open-source (np. Qwen) mogą sobie z nimi nie poradzić.
- **Granica prywatności** – przy prywatnych danych wyboru modelu nie zostawiamy koordynatorowi (ani żadnemu LLM), bo nie zrobi tego niezawodnie; prywatny projekt podłączamy **deterministycznie** (w konfiguracji, nie w prompcie) tylko do modelu open-source, bo modele sprytnie obchodzą nawet mocne zabezpieczenia.

**Model i reasoning a koszt:**

| | Wysoki reasoning | Niski reasoning |
|---|---|---|
| **Model SOTA** | Najlepszy wynik, domyślny wybór | Łatwiejsze zadania |
| **Mniejszy model** | Taniej | Najtaniej |

**Przykład: cena tokenu a koszt zadania:**

```
Model A: $0,50 / 1M tokenów × 220k tokenów = $0,11 za zadanie
Model B: $2,00 / 1M tokenów ×  40k tokenów = $0,08 za zadanie   ← droższy token, tańsze zadanie
```

**Koordynator dobiera model workerom:**

```
rekomendacja + bieżący kontekst → koordynator ──┬──► worker: SOTA, wysoki reasoning
                                                ├──► worker: SOTA, niski reasoning
                                                └──► worker: mniejszy model
```

> Tani token to nie tanie zadanie – liczy się **cost per task**.

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Cały setup działa dla jednej osoby, a reszta zespołu pracuje po swojemu | **Praca w zespole** (sekcje 9–13) |

---

<a id="s01e04-9-praca-w-zespole"></a>
### 9. Praca w zespole

**Praca w zespole to dzielenie setupu agentów z innymi ludźmi – nie ma jeszcze gotowych odpowiedzi, więc budujemy workflow na zrozumieniu generatywnej AI i zmieniamy go razem z zespołem.**

**Elementy pracy w zespole:**

| Element | Co daje zespołowi |
|---|---|
| **Wspólne zasoby** (sekcja 10) | Te same `AGENTS.md` i skille u wszystkich, zawsze aktualne |
| **Wewnętrzna baza wiedzy** (sekcja 11) | Wiedza zespołu dostępna dla agentów, utrzymywana przez agenta |
| **Stack narzędzi** (sekcja 12) | Narzędzia, z którymi agent umie pracować |
| **Automatyczne workflow** (sekcja 13) | Agenci, którzy pracują w tle, wywołani przez zdarzenia |

**Kolejność elementów pracy w zespole:**

- Kolejność od tego, co agent **wie** (zasoby, baza wiedzy), przez to, czego **używa** (narzędzia), do tego, co **robi sam** (automatyzacja).

---

<a id="s01e04-10-praca-w-zespole---wspólne-zasoby"></a>
### 10. Praca w zespole - Wspólne zasoby

**Wspólne zasoby w pracy zespołowej to `AGENTS.md` i skille dostępne dla całego zespołu w jednym miejscu – muszą być wspólne i łatwe do aktualizacji.**

**Sposoby dzielenia skilli w zespole:**

| | Repozytorium git | `npx skills` | Skills over MCP |
|---|---|---|---|
| Gdzie trafia skill | Na dysk | Na dysk | Agent wczytuje go z serwera MCP |
| Instalacja | Klonowanie / pull | Komenda instalująca | Brak – tylko połączenie z serwerem |
| Aktualizacja | Pull | Ponowna instalacja | Zawsze aktualny po stronie serwera |

**Skill w skrócie:**

- **Skill** – plik `SKILL.md` z opcjonalnymi plikami pomocniczymi (szerzej w S01E02).

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Skille mówią, jak pracować, ale nie przechowują wiedzy zespołu (procesy, decyzje) | **Wewnętrzna baza wiedzy** (sekcja 11) |

---

<a id="s01e04-11-praca-w-zespole---wewnętrzna-baza-wiedzy"></a>
### 11. Praca w zespole - Wewnętrzna baza wiedzy

**Wewnętrzna baza wiedzy w pracy zespołowej to dokumenty zespołu na zdalnym serwerze, z własnym API dla agentów (CLI albo MCP), które porządkuje agent – a nie każdy członek zespołu osobno.**

**Utrzymanie wewnętrznej bazy wiedzy krok po kroku:**

1. Członkowie zespołu albo administrator wrzucają informacje i prośby o zmiany do inboxu.
2. Harmonogram albo zdarzenie uruchamia agentów na serwerze (np. Pi przez CLI).
3. Agenci czytają inbox i porządkują bazę wiedzy.
4. Baza synchronizuje się do klonów na urządzeniach zespołu.

**Wewnętrzna baza wiedzy a zaplanowane workflow:**

- Taki układ otwiera drogę do **zaplanowanych workflow**, które trzymają dokumenty w porządku i aktualne (szerzej w S01E03).

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent zna wiedzę zespołu, ale nie zrobi nic w narzędziach, które nie mają API | **Stack narzędzi** przyjazny AI (sekcja 12) |

---

<a id="s01e04-12-praca-w-zespole---stack-narzędzi"></a>
### 12. Praca w zespole - Stack narzędzi

**Stack narzędzi w pracy zespołowej to wszystkie narzędzia firmy – harness, technologie aplikacji i usługi poza programowaniem (CRM, design, obsługa klienta) – i to on wprost wyznacza, ile da się zrobić z AI.**

**Cechy stacku przyjaznego AI:**

- **Narzędzie przyjazne AI** – ma API, CLI albo MCP i dobrą dokumentację, więc agent może z niego czytać i do niego pisać.
- Typowane biblioteki i jasne konwencje (np. Effect, XState) pomagają agentowi pisać poprawny kod.

**Stack narzędzi zespołu MEGA:**

| Kategoria | Przykłady (stack zespołu MEGA) |
|---|---|
| Obserwowalność i telemetria | PostHog, Axiom |
| Build, storage, dostęp zdalny | Vercel, Cloudflare, Depot, Tailscale |
| Harnessy i powierzchnie agentów | Pi, Herdr, OpenRouter |
| Typowana warstwa aplikacji | XState, Effect, oxlint |
| Auth i backend | Clerk, Convex |
| Praca, którą agent może zapisać | Linear, Stripe, Resend, Attio |
| Design | Paper, Figma |

**Ograniczenie i rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent robi coś tylko wtedy, gdy ktoś go uruchomi | **Automatyczne workflow** (sekcja 13) – agenci uruchamiani przez zdarzenia |

---

<a id="s01e04-13-praca-w-zespole---automatyczne-workflow"></a>
### 13. Praca w zespole - Automatyczne workflow

**Automatyczne workflow w pracy zespołowej to agenci, którzy działają prawie całkowicie w tle – uruchamia ich zdarzenie w repozytorium, wzmianka albo harmonogram, a wynik zawsze trafia do człowieka.**

**Przepływ automatycznego workflow:**

```
@agent w komentarzu            ┐
nowy PR / push / issue         ├──► Agent ──► wynik ──► Człowiek: merge
harmonogram (dzień / tydzień)  ┘      ▲                    │
                                      └── prośba o zmiany ─┘

Agent: w ramach uprawnień; czyta kod, historię i zasady zespołu; start → jedno zadanie → stop
```

**Narzędzia automatycznych workflow:**

- **Agenci w GitHub** – np. Claude Code, Cursor, Devin, CodeRabbit; wywołujemy ich w komentarzach i PR-ach.
- **Automatyczne review** – narzędzia (np. CodeRabbit, Greptile) przeglądają PR-y i dają warstwę feedbacku, która łapie głupie błędy agentów.
- **AI buduje workflow** – AI potrafi takie workflow wygenerować, monitorować i proponować poprawki.
- Setup z Pi i Herdr można przenieść na VPS i podłączyć do GitHuba (kolejne lekcje).

**Zastosowania agentów w tle:**

| Zastosowanie | Przykład |
|---|---|
| Aktualna dokumentacja | Docs, baza wiedzy albo cała strona po każdej zmianie |
| Issue → PR | PR wzbogacony o potrzebny kontekst |
| Review | Krótki komentarz zaraz po otwarciu PR |
| Małe poprawki | Agent sam naprawia drobny bug i publikuje zmianę |
| Wykrywanie problemów | Błędy w kodzie i zależnościach |
| Przypisanie | PR do osoby odpowiedzialnej za funkcję |
| Zbieranie danych | Z systemów zewnętrznych albo od ludzi |
| Porządki | Usuwanie martwego kodu |

> Agent w tle to **kurs bez kierowcy**, ale na mecie zawsze czeka człowiek, który przyjmuje albo odsyła wynik.

---

<a id="s01e04-14-wnioski"></a>
### 14. Wnioski

**Wnioski z sekcji:**

| Sekcja | Wniosek |
|---|---|
| 1. Harness | **Harness to tylko warstwa** między UI a modelem, a nie cały ekosystem dostawcy – myślenie „to jest Claude” prowadzi do **lock-in**. |
| 2. Wybór harnessu | Wybieramy harness według **stałych zasad** (źródła, multiprovider, core features), a zmieniamy go tylko dla **funkcji krytycznej**. |
| 3. Setup niezależny od harnessu | Skille, config i MCP trzymamy w **przenośnej formie** i we własnym UI – wtedy harness jest **tak łatwy do wymiany jak model**. |
| 4. Prostota setupu | **Mniej logiki wokół agenta** – modele szybko się poprawiają, a nadmiar narzędzi i instrukcji **po cichu psuje wyniki**. |
| 5. Self-management | Zamiast konfigurować harness, **rozmawiamy z agentem** o jego ustawieniach – agent zarządza sobą i swoimi instancjami. |
| 6. Workery | **Worker** to interaktywna instancja agenta w tle, która **przeżywa zamknięcie terminala**. |
| 7. Koordynator i workery | Koordynator i workery **wymieniają wyniki przez pliki**, a kod robi tylko to, czego **tekst nie zrobi niezawodnie**. |
| 8. Dobór modelu | Liczy się **cost per task**, a nie cena tokenu; **prywatności pilnuje deterministyczna granica**, nie LLM. |
| 9–13. Praca w zespole | Zespół dzieli **skille i bazę wiedzy**, wybiera **narzędzia przyjazne AI** i oddaje rutynę **agentom w tle**. |
| Całość | **Nie gonimy każdej nowości** – rozumiemy podstawy, budujemy **prosty, przenośny system** i pozwalamy AI nim zarządzać. |

---

<a id="s01e04-15-pytania"></a>
### 15. Pytania

**Pytania z interview z krótkimi odpowiedziami:**

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Harness | Czym jest harness? | Warstwą między UI a modelem, która zamienia generowany tekst na działania w systemie |
| 1. Harness | Czym coding agent różni się od harnessu? | Coding agent to agent wyspecjalizowany w pracy z kodem, a harness to warstwa, która daje modelowi narzędzia i prowadzi pętlę agenta |
| 1. Harness | Skąd model wie o zmianach w repo, choć mu o nich nie powiedziano? | Harness sam wstrzykuje do kontekstu dane, np. `git status` na starcie wątku |
| 1. Harness | Dlaczego łatwiej zmienić model niż harness? | W harnessie zostaje cały workflow: skróty, skille, zachowanie narzędzi |
| 1. Harness | Na czym polega lock-in harnessu? | Dostawca sprzedaje UI, harness, skille i MCP jako jeden produkt, więc trudno odejść |
| 2. Wybór harnessu | Kiedy warto zmienić harness? | Gdy pojawi się funkcja krytyczna (np. self-management, cloud agents), a nie dla pojedynczej funkcji, która i tak trafi wszędzie |
| 2. Wybór harnessu | Harness multiprovider czy natywny? | Multiprovider daje swobodę i wiele modeli do zadania; natywny jest lepiej dopasowany do modeli swojego dostawcy |
| 2. Wybór harnessu | Po co kilka różnych modeli przy jednym zadaniu? | Różne modele myślą inaczej, więc drugi znajdzie w review to, co przeoczył pierwszy |
| 2. Wybór harnessu | Jak być na bieżąco bez gonienia hype'u? | Śledzić laby i twórców narzędzi, a nowość brać pod uwagę, gdy przetrwa ponad miesiąc |
| 2. Wybór harnessu | Czym warstwa zarządzania agentami różni się od harnessu? | Nie prowadzi pętli agenta, tylko stoi nad harnessami i z jednego miejsca uruchamia i śledzi wiele sesji agentów |
| 3. Setup niezależny od harnessu | Co jest łatwo przenośne między harnessami? | `AGENTS.md`, skills, CLI i MCP |
| 3. Setup niezależny od harnessu | Po co oddzielać UI od harnessu? | Przy zmianie harnessu zostają skróty, skille i workflow |
| 3. Setup niezależny od harnessu | Jak zarządzać skillami na wielu maszynach? | Jedno repo z konfiguracją i metadanymi skilli, które agent sam rozsyła |
| 3. Setup niezależny od harnessu | Dlaczego warto pracować warstwę wyżej? | Gdy wątkami zarządza asystent, harness pod spodem staje się wymienny |
| 3. Setup niezależny od harnessu | Czym asystent różni się od control plane? | W control plane wątkami zarządza człowiek z jednego UI, a asystent to agent, który zarządza nimi za nas |
| 4. Prostota setupu | Dlaczego rozbudowany setup może szkodzić? | Logika wokół agenta może obniżać jakość lepszych modeli i nie widać, kto zawinił |
| 4. Prostota setupu | Co zrobić, gdy agent wybiera złe narzędzie? | Poprawić opis narzędzia, zamiast dokładać kolejne narzędzia |
| 4. Prostota setupu | Kiedy konfigurować harness? | Po trafieniu na problem, a nie przed pierwszym promptem |
| 5. Self-management | Czym jest self-management? | Agent konfiguruje sam siebie i zarządza swoimi instancjami |
| 5. Self-management | Do czego służy Herdr? | Zarządza instancjami Pi i utrzymuje je przy życiu po zamknięciu terminala |
| 5. Self-management | Co dają rozszerzenia Pi? | Zmieniają działanie harnessu na niskim poziomie: narzędzia, komendy, zdarzenia, prompt |
| 6. Workery | Czym worker różni się od subagenta? | Jest w pełni interaktywny, dowolnie konfigurowalny, może startować w tle i przeżywa zamknięcie terminala |
| 6. Workery | Jak koordynator uruchamia workera? | Otwiera tab, uruchamia Pi, wysyła prompt i czyta wynik z ekranu workera |
| 7. Koordynator i workery | Jak koordynator i workery wymieniają wyniki? | Przez pliki (ticket, job record, branch), a nie bezpośrednio |
| 7. Koordynator i workery | Po co git worktrees? | Każdy worker ma własną kopię kodu i branch, więc workery sobie nie przeszkadzają |
| 7. Koordynator i workery | Czym jest supervisor? | Prostą logiką, która pilnuje workera i zapisuje wynik joba, także po awarii |
| 7. Koordynator i workery | Czym styleguide różni się od `AGENTS.md`? | Trafia do kontekstu częściej, żeby przypominać zasady, więc musi być bardzo zwięzły |
| 7. Koordynator i workery | Co robi kod, a co tekst? | Kod startuje job, pilnuje go i wysyła notyfikację; resztę agenci czytają z tekstu |
| 8. Dobór modelu | Czym jest reasoning? | Generowaniem przez model dodatkowych tokenów „myślenia” przed odpowiedzią – lepszy wynik w trudnych zadaniach kosztem tokenów i czasu |
| 8. Dobór modelu | Jak obniżyć koszt bez utraty jakości? | Niższy reasoning albo mniejszy model do łatwiejszych zadań, sprawdzony na własnych zadaniach |
| 8. Dobór modelu | Dlaczego cena tokenu nie wystarcza? | Modele zużywają różną liczbę tokenów na zadanie – liczy się cost per task |
| 8. Dobór modelu | Czy koordynator (LLM) może wybierać model dla prywatnych danych? | Nie – prywatny projekt podłączamy do modelu open-source w konfiguracji, a nie decyzją LLM |
| 9. Praca w zespole | Co zespół powinien dzielić w pracy z agentami? | Zasoby, bazę wiedzy, narzędzia przyjazne AI i automatyczne workflow |
| 10. Praca w zespole - Wspólne zasoby | Jak dzielić skille w zespole? | Przez repo git, `npx skills` albo skills over MCP – byle były wspólne i aktualne |
| 11. Praca w zespole - Wewnętrzna baza wiedzy | Kto utrzymuje wewnętrzną bazę wiedzy? | Agent na serwerze, uruchamiany przez harmonogram i zdarzenia, który porządkuje inbox |
| 12. Praca w zespole - Stack narzędzi | Co znaczy, że narzędzie jest przyjazne AI? | Ma API, CLI albo MCP i dobrą dokumentację, więc agent może z niego korzystać |
| 13. Praca w zespole - Automatyczne workflow | Co uruchamia agenta w GitHub? | Wzmianka w komentarzu, nowy PR, push lub issue albo harmonogram |
| 13. Praca w zespole - Automatyczne workflow | Do czego używać agentów w tle? | Review PR, issue → PR, małe poprawki, aktualna dokumentacja, porządki w kodzie |

---

<a id="s01e05"></a>
## S01E05 – Workflowy zamiast stosu narzędzi

<a id="s01e05-opis"></a>
### Opis

**Cel wykładu:** nauczyć się zapisywać sposób pracy jako workflowy w markdownie (prompty i skille), które agenci wykonują, sprawdzają i utrzymują sami – także zdalnie i w tle – zamiast budować ręcznie kolejne narzędzia.

> Najpierw **za dużo zamówień** (złożoność, sekcja 1), potem **przepisy** (workflowy w markdownie, sekcje 2–6), potem **kuchnia, w której kucharz sam próbuje dań** (samoweryfikacja i system, sekcje 7–8), potem **restauracja otwarta całą dobę** (agenci zdalni i workflowy w tle, sekcje 9–10), na końcu **zamki w drzwiach i rachunek zysków** (bezpieczeństwo i wartość biznesowa, sekcje 11–12).

---

<a id="s01e05-1-złożoność"></a>
### 1. Złożoność

**Złożoność to rosnąca liczba elementów aplikacji, które trzeba zmieniać, dokumentować i testować – z AI rośnie szybciej, niż ludzie i procesy nadążają, więc do nadążania też potrzebujemy AI.**

**Pojęcia:**

- **Luka (the gap)** – różnica między tym, co budujemy, a tym, co nadążamy utrzymać; na początku krzywe idą razem, potem „co budujemy” przyspiesza.
- **Szybszy dług techniczny** – szybciej dowozimy funkcje i szybciej rośnie dług; samo testowanie bywa dłuższe niż praca agentów.
- **Ludzie i procesy** – firma nie nadąża sprawdzić, jak zmiany wpływają na użytkowników, zanim przyjdą kolejne.
- **Koszt osobistego systemu** – agenci zadają pytania, czekają na nas, psują się po cichu; większość czasu idzie na system, a nie na pracę.

**Gdzie idzie nasz czas:**

```
Ty ──(mniej czasu)──────────► Twoja praca
 │
 └──(większość czasu)──────► Twój system: skrypty, integracje, agenci
        ▲      ▲                 (inbox agent „stuck”, notes agent „waits for you”,
        └──────┴─────────────     sync agent „fails silently”)
```

> **Używamy AI, żeby nadążyć za AI** – problemy nie są nowe, nowe jest tempo.

---

<a id="s01e05-2-workflow"></a>
### 2. Workflow

**Workflow to sposób pracy zapisany jako prompt albo skill w markdownie, który agent wykonuje jak program – markdown stał się wykonywalny (executable markdown), a wiele produktów może być jednym plikiem `.md`.**

**Gdzie zapisać sposób pracy:**

| | Kod (skrypty, CI, linty, wrappery na CLI) | Prompty i skille (markdown) |
|---|---|---|
| Deterministyczny | Tak | Nie |
| Elastyczność | Mała – każdy przypadek trzeba przewidzieć | Duża – agent dopasowuje się do sytuacji |
| Przenośność | Związany z jednym narzędziem lub harnessem | Działa w każdym harnessie i z każdym nowym modelem |
| Kiedy | Twarde reguły i powtarzalne kroki | Główne miejsce na workflowy |

- **Executable markdown** – jak `something.js | node`, tak `something.md | claude`; nie jest deterministyczny, ale działa.
- Wrappery ograniczające modelowi narzędzia (np. przepisany `gh`) miały sens przy słabych modelach – dziś to zwykle zła inwestycja czasu.
- Do działania wystarczy **agent z narzędziami CLI / MCP** – przeglądarka, pliki, e-mail, kod.
- Workflowy rozwijają się w dwie strony: **ograniczenia** (sekcja 3) i **rozwiązania** (sekcja 4).

**Przykłady workflowów w jednym pliku `.md`:**

- **Daily brief** – spersonalizowany newsletter albo nagranie (text-to-speech) każdego ranka.
- **Research report** – agent bada temat i wysyła raport w PDF.
- **Triage e-maili** – agent porządkuje pocztę i szkicuje odpowiedzi.
- **Soul Loop** – review zmian przez model innej rodziny przed PR-em (sekcja 5).
- **Triage PR-ów o 21:00** – codzienny przegląd setek PR-ów z krótką listą do merge'a (przykład poniżej).

**Przykład: workflow bez linijki kodu** (prompt, z którego agent sam zrobił zadanie cykliczne):

```
Codziennie o 21:00 zrób, co następuje:
Uruchom grupę delegatów Haiku 5.5, którzy przejrzą pull requesty z aktywnością
w ciągu ostatnich 24 godzin. Zrób krótki audyt: czy da się je zmergować, jaką mają
wartość i czy wnoszą coś nowego. Jeśli któreś wyglądają na gotowe do merge'a,
niech sprawdzą je delegaci Opus 5.5 i Soul.
Wróć z krótką listą maksymalnie 8 PR-ów wartych merge'a albo przejęcia.
Jeśli coś jest niejasne, zapytaj. W przeciwnym razie zrób próbny przebieg,
zanim ustawimy harmonogram.
```

- Projekt open source dostaje nawet **800–1000 PR-ów dziennie** – człowiek nie przejrzy ich ręcznie, agent tak.
- Agent po teście sam poprawił prompt (komendy, omijanie limitów GitHub API) i zapisał go jako zadanie cykliczne.

> **Szukaj nudnej pracy, zamiast jej unikać** – to, przy czym szklą Ci się oczy (np. review każdego PR-a), to idealna praca dla agentów; rób jej 10× więcej.

---

<a id="s01e05-3-workflow---ograniczenia"></a>
### 3. Workflow - Ograniczenia

**Ograniczenia workflowu to powody, przez które skill wykonywany przez agenta nie zastąpi kodu w każdym przypadku – agent jest niedeterministyczny i robi wszystko od zera przy każdym przebiegu.**

**Ograniczenia workflowu w markdownie:**

| Ograniczenie | Przyczyna | Rozwiązanie |
|---|---|---|
| **Niezawodność** – każdy przebieg daje inny wynik, czasem fałszywe twierdzenia albo niechciane akcje | Niedeterminizm modelu | Samoweryfikacja (sekcja 7), zapisany skrypt (sekcja 4) |
| **Koszt** – agent robi wszystko od zera; przy wielu przebiegach dziennie i wielu użytkownikach koszt przerasta wartość | Logika nie jest nigdzie zapisana, tylko generowana na nowo | Zapisany skrypt, tańszy model do masowej pracy (sekcja 4) |
| **Szybkość** – LLM jest wolny w porównaniu ze skryptem; zawodne API może sprawić, że zadanie się nie skończy | Generowanie tokenów, zależność od API | Zapisany skrypt, deterministyczne wyzwalacze (sekcja 12) |
| **Debugowanie** – trudno ustalić, co zawiodło, dlaczego i jak to naprawić | Brak śladu wykonania jak w kodzie | Małe skille z jedną odpowiedzialnością (sekcja 5), pytanie agenta „dlaczego?” |
| **Utrzymanie** – zmian trudno testować; nie wiadomo, która zmiana poprawiła, a która pogorszyła wynik | Niedeterminizm, brak testów | Syntetyczna ewaluacja (sekcja 4) |
| **Starzenie się** – skill, który działał, przestaje pasować | Nowe modele, harnessy i narzędzia zmieniają się co kilka tygodni | Regularna iteracja skilla (sekcja 4) |

> Workflow w markdownie **działa w wielu przypadkach, a w innych nie** – zamiast go wyśmiewać, uczymy się rozpoznawać, kiedy skill i agent wystarczą.

---

<a id="s01e05-4-workflow---rozwiązania-ograniczeń"></a>
### 4. Workflow - Rozwiązania ograniczeń

**Rozwiązania ograniczeń workflowu to połączenie elastyczności skilli z tym, co znamy z programowania – kod tam, gdzie potrzebna powtarzalność, abstrakcja tam, gdzie potrzebna ogólność, i testy tam, gdzie zmieniamy skill.**

**Rozwiązania ograniczeń workflowu:**

| Rozwiązanie | Jak działa | Na jakie ograniczenie (sekcja 3) |
|---|---|---|
| **Jedna odpowiedzialność i kompozycja** | Mały skill robi jedną rzecz i łatwo łączy się z innymi skillami, narzędziami i skryptami (sekcja 5) | Debugowanie, utrzymanie |
| **Zapisany skrypt (code mode)** | Agent pisze mały program i zapisuje go jako zależność skilla albo wdraża (np. Cloudflare), żeby uruchamiać go z harmonogramu, zdarzenia lub przez innych agentów – zamiast generować logikę od nowa | Koszt, szybkość, niezawodność |
| **Narzędzia uogólnione** | Zamiast narzędzia do jednego zadania – ogólne narzędzie, które skill specjalizuje (personalizacja); agent radzi sobie też z problemami, na które nie był przygotowany | Utrzymanie |
| **Syntetyczna ewaluacja** | AI generuje syntetyczne scenariusze, a narzędzie typu Promptfoo pokazuje trendy i zmiany zachowania po edycji skilla | Utrzymanie |
| **Tańszy model do masowej pracy** | Tani model (np. Haiku) robi wstępny przegląd wielu elementów, a drogi (np. Opus) sprawdza tylko wybrane | Koszt |
| **Regularna iteracja skilla** | Czytamy, co robią agenci, pytamy „dlaczego?”, poprawiamy skill; nieużywane skille usuwamy | Starzenie się, niezawodność, debugowanie |

**Przykład: narzędzie dedykowane i narzędzie uogólnione:**

```
// Narzędzie dedykowane – jedno zadanie
create_facebook_ad(product, audience)

// Narzędzie uogólnione – skill specjalizuje je parametrami
generate_creation(format: "facebook_ad", brief: "...")
```

- Projektowanie abstrakcji znamy z programowania – nowy jest tylko agent, który robi za nas dużą część pracy.

| Ograniczenie | Rozwiązanie |
|---|---|
| Pojedynczy mały skill robi mało, a cały proces w jednym pliku trudno debugować i utrzymać | **Kompozycja skilli** (sekcja 5) – skille-klocki składane w skille workflow |

---

<a id="s01e05-5-kompozycja-skilli"></a>
### 5. Kompozycja skilli

**Kompozycja skilli to składanie małych skilli-klocków w skille workflow, które wywołują inne skille – markdown to program, który woła inne programy, jak w terminalu UNIX.**

**Warstwy kompozycji skilli:**

```
Prompt            – opis problemu + wybór ścieżki („fix it, full send”)
   │
   ▼
Skille workflow   – full-send, full-stop
   │ wywołują
   ▼
Skille-klocki     – soul-loop, file-pr, babysit-pr, verify-changes, comment-format, file-upload
   │
   ▼
Skille projektu   – zasady projektu dla wszystkich kontrybutorów
```

**Przykład: skill workflow** (początek pliku `full-send/SKILL.md`, skrót):

```markdown
---
name: full-send
description: Uruchamiaj tylko, gdy użytkownik prosi o full send.
---
Użytkownik nie śledzi wątku. Wykonaj całą pracę samodzielnie, od początku do końca.
Odpowiadasz za pracę od obecnego stanu aż do zmergowanego PR-a.

1. Wprowadź zmianę.
2. Udowodnij, że zmiana działa (skill verify-changes).
3. Zbierz feedback skillem soul-loop.
4. Załóż PR skillem file-pr.
5. Pilnuj PR-a, aż review i CI będą zielone (skill babysit-pr).
6. Zrób merge.
```

**Porównanie skilli workflow:**

| | Full Send | Full Stop |
|---|---|---|
| Kończy na | Merge'u – człowiek może nigdy nie zobaczyć wątku | Gotowym PR-ze – człowiek ocenia i klika merge |
| Kiedy | Prosty, mały błąd (np. źle wyrównany CSS ze screenshotu) | Trudniejszy problem (np. wyciek pamięci, dane nie zapisują się w bazie) |
| Wspólne | Te same kroki i te same skille-klocki | Te same kroki i te same skille-klocki |

**Gdzie trzymać skill:**

| Miejsce | Kiedy | Przykład |
|---|---|---|
| Globalnie | Skill przydaje się w więcej niż jednym projekcie; skille workflow trzymamy raczej ogólne | `soul-loop`, `full-send` |
| W projekcie | Skill chroni Ciebie i innych kontrybutorów przed błędami, których nie da się zablokować kodem | `comment-format` – każdy komentarz agenta podaje model i harness |

**Zasady pisania skilli:**

- **Dobry i zły przykład** – pokaż to, co agent zrobiłby sam (zły), i to, czego chcesz (dobry); działa „nierozsądnie dobrze”.
- **Agent decyduje o użyciu** – opis mówi, kiedy skill użyć, bez ograniczenia „tylko na żądanie użytkownika” (wyjątek: Full Send – tylko na wyraźne polecenie).
- **Zabezpieczenie przed znanym błędem** – np. `file-pr` najpierw sprawdza, czy PR już nie istnieje.
- **Mierz użycie** – zapytaj agenta, które skille są wołane i jak często kończą się merge'em; nieprzydatne usuń.

**Przykład: dobry i zły przykład w skillu** (fragment pliku `file-pr/SKILL.md`):

```markdown
Wybieraj zwięzły, czytelny dla człowieka tytuł, który wyjaśnia, dlaczego zmiana jest ważna.
Źle:    Perf server: Negocjacja per-message deflate na WebSockecie
Dobrze: Perf server: Ramki WebSocket mniejsze o ponad 70% dzięki kompresji gzip
```

> Skille-klocki są jak **klocki LEGO**: każdy prosty, ale razem budują dowolny workflow – i działają w każdym harnessie i z każdym modelem.

---

<a id="s01e05-6-prompting-wider"></a>
### 6. Prompting wider

**Prompting wider to poszerzanie początku i końca pracy agenta – wołamy go wcześniej (gdy tylko wiemy o problemie) i pozwalamy mu iść dalej, zanim znów nas potrzebuje.**

**Kierunki rozwoju promptów:**

| | Prompting deeper | Prompting wider |
|---|---|---|
| Co rośnie | Trudność problemu (np. przepisanie funkcji na Rust) | Zakres pracy: od zgłoszenia do gotowego PR-a |
| Granica | Jak głęboko model umie rozumować | Jak daleko agent dojdzie bez człowieka |
| Co trzeba zbudować | Lepszy model, reasoning | Workflowy i weryfikację (sekcje 5, 7) |

| Ograniczenie | Rozwiązanie |
|---|---|
| Im dłużej agent pracuje sam, tym mniej widzimy, czy wynik jest dobry | **Samoweryfikacja** (sekcja 7) – agent nie woła nas, dopóki sam nie sprawdzi zmiany |

---

<a id="s01e05-7-samoweryfikacja"></a>
### 7. Samoweryfikacja

**Samoweryfikacja to sprawdzanie przez agenta własnych wyników tak, jak zrobiłby to człowiek – bo systemu budowanego przez agentów w tej skali nikt nie przejrzy ręcznie.**

**Przycisk merge – przed i po:**

| | Przed merge'em | Po merge'u |
|---|---|---|
| Pytanie | Czy mam wszystko, żeby z pewnością kliknąć merge? | Jak szybko cofnąć szkodę, jeśli jednak coś się zepsuło? |
| Odpowiedź | PR już sprawdzony: testy, review innych modeli, nagranie działania | Staged rollout, wersje nightly z beta testerami, QA, łatwy revert |

- Błędy przejdą przez każdy system – celem jest, żeby merge był mniej straszny z obu stron.
- Sposób pracy zależy od produktu: przy aplikacji webowej łatwo cofnąć zmianę, przy rozruszniku serca – nie.

**Poziomy sprawdzania (od maszynowego do ludzkiego):**

1. **Testy jednostkowe** – szybkie, ale agent łatwo je „ogra” (np. dopasuje test do kodu).
2. **Testy E2E** – sprawdzają całą ścieżkę, ale też da się je ograć.
3. **Używanie aplikacji jak człowiek** – narzędzia do klikania w przeglądarce, nagranie wideo.
4. **Wiedza, czego oczekują użytkownicy** – agent ma kontekst, który miałby człowiek.

- **Własny komputer agenta** – do sprawdzania agent potrzebuje nie tylko czasu, ale i maszyny, na której uruchomi aplikację (stąd Devin, Cursor, Grok Bot).

**Pętla samoweryfikacji:**

```
        1. zadanie i decyzje
   Ty ─────────────────────► Agent ──2. buduje i zmienia──► Aplikacja
      ◄────────────────────    ▲                                │
        5. raport              │ 4. wyniki                      │ 3. testy
                               │ (błąd → wróć do 2)             ▼
                               └────────────────────────── Sprawdzanie
                               (unit, E2E, użycie jak człowiek, oczekiwania użytkowników)
```

> **Zaufanie się zdobywa, a nie dostaje** – agentowi ufamy tylko wtedy, gdy sam sprawdził pracę obserwacją, a nie tylko zielonym testem.

| Ograniczenie | Rozwiązanie |
|---|---|
| Żeby sprawdzać i budować po naszej myśli, agent potrzebuje środowiska, zasad i wspólnych klocków | **System agentów** (sekcja 8) |

---

<a id="s01e05-8-system-agentów"></a>
### 8. System agentów

**System agentów to wszystko, co sprawia, że agenci budują i utrzymują narzędzia po naszej myśli bez powtarzania poleceń – my kształtujemy zasady, środowisko i prymitywy, a agenci rozwijają resztę: kontekst, skille, bazę wiedzy, issue tracking i narzędzia.**

**Elementy systemu agentów:**

| Rola | Element | Co daje |
|---|---|---|
| Człowiek | **Zasady** | Wymagania, granice i kierunek – nie jeden plik, tylko wszystko, co ustawia zachowanie agenta |
| Człowiek | **Środowisko** | Przestrzeń, w której agent porusza się swobodnie, ale w granicach zasad |
| Człowiek | **Prymitywy** | Ogólne klocki, które agent łączy na różne sposoby bez ich zmieniania |
| Agenci AI | **Kontekst globalny i lokalny** | Cele, reguły, preferencje – na naszej maszynie i zdalnie, do dzielenia z zespołem |
| Agenci AI | **Skille i generatory** | Rosną dzięki nawykom i rutynom, które skanują historię sesji, issue trackery i logi CI/CD, proponują nowe skille, poprawiają i archiwizują stare |
| Agenci AI | **Baza wiedzy** | Dostępna zdalnie dla wszystkich agentów; zmieniają ją tylko wyznaczeni agenci |
| Agenci AI | **Issue tracking** | Specyfikacje, opisy błędów, ADR – co budujemy, co zbudowaliśmy i co zbudujemy |
| Agenci AI | **Stos narzędzi** | Własne narzędzia MCP / CLI, które system sam rozwija według tych samych zasad i prymitywów |

- **Prymitywy jak filozofia UNIX** – małe narzędzia, każde robi jedną rzecz dobrze i łączy się z innymi przez wspólny interfejs.
- **Agenci budują** – narzędzia, ich utrzymanie, właściwą pracę i weryfikację (sekcja 7); to „wysokie zaufanie, poza naszą głową”.
- **Utrzymanie w trakcie pracy** – system wymaga pracy z góry i nawyku poprawiania go na bieżąco; im lepszy start, tym łatwiejsze utrzymanie.

**Przykład: dwóch agentów łączy te same prymitywy na różne sposoby:**

```
┌─ Zasady (granice i kierunek) ──────────────────────────────┐
│  ┌─ Środowisko (gdzie agent działa) ────────────────────┐  │
│  │  Wspólne prymitywy:                                  │  │
│  │           [Search]   [Read]   [Transform]   [Write]  │  │
│  │                                                      │  │
│  │  Agent A:  Search ──► Read ────────────────► Write   │  │
│  │  Agent B:             Read ──► Transform ──► Write   │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
```

- Ten sam zestaw klocków, różne połączenia – agent pomija klocki, których nie potrzebuje.

> Nie budujemy każdego narzędzia ręcznie – **budujemy system, który pozwala agentom generować i utrzymywać narzędzia za nas**.

| Ograniczenie | Rozwiązanie |
|---|---|
| System działa tylko wtedy, gdy działa nasz komputer | **Agenci zdalni** (sekcja 9) – zdalna maszyna z harmonogramem i zdarzeniami |

---

<a id="s01e05-9-agenci-zdalni"></a>
### 9. Agenci zdalni

**Agenci zdalni to agenci działający na zdalnej maszynie (VPS, PC/Mac, runner), których uruchamia harmonogram, zdarzenie albo inny agent – system działa także wtedy, gdy laptop jest zamknięty.**

**Porównanie sposobów uruchamiania agentów zdalnych:**

| | Gotowi agenci zdalni | Własny VPS |
|---|---|---|
| Przykłady | Cursor, Devin, rutyny Claude, runner GitHub Actions | VPS z Pi, Herdr i Limen w prywatnej sieci Tailscale |
| Wdrożenie | Gotowe od razu | Godzina–dwie z przewodnikiem, który przechodzimy razem z agentem |
| Kontrola | Środowisko wybiera dostawca | Pełna – własna maszyna, wiele agentów, wiele VPS-ów |

**Pojęcia własnego VPS-a:**

- **VPS (Virtual Private Server)** – wirtualny serwer wynajmowany u dostawcy chmury; działa całą dobę i ma własny system, dostęp root i publiczny IP.
- **Limen** – otwartoźródłowy koordynator agentów programistycznych (S01E04): koordynator zleca zadania workerom, każdy worker pracuje we własnym git worktree, a agenci komunikują się przez pliki.
- **Sieć Tailscale (tailnet)** – prywatna sieć VPN na WireGuardzie; desktop, telefon i VPS widzą się w niej po prywatnych adresach, a z internetu są niewidoczne.
- **Moshi** – terminal na telefon do zdalnej pracy z agentami; przez Moshi Hooks agent na VPS wysyła powiadomienie push, gdy nas potrzebuje.
- **ntfy** – otwartoźródłowa usługa powiadomień push; agent wysyła wiadomość zwykłym żądaniem HTTP na wybrany temat (topic), a aplikacja na telefonie, która go subskrybuje, ją pokazuje.

**Elementy układu z własnym VPS-em:**

| Element | Rola |
|---|---|
| **Desktop** | Lokalni agenci, Herdr, Tailscale – sterują agentami na VPS |
| **Telefon** | Moshi albo ntfy (powiadomienia, gdy agent nas potrzebuje), Grok Bot (zarządza agentami z czatu) |
| **VPS** | Ubuntu LTS, ≥ 8 GB RAM, ≥ 150 GB dysku, ≥ 2 vCPU, publiczny IPv4; Pi, Limen, Herdr |
| **Tailnet** | Prywatna sieć Tailscale – desktop, telefon i VPS widzą się tylko w niej |
| **GitHub App** | Agenci dostępni w issues i PR-ach wybranych repo (np. wywołanie `@limen` w PR-ze) |
| **Sekrety** | 1Password CLI, Bitwarden – agent używa sekretu przez referencję, bez wkładania go do kontekstu |

**Konfiguracja własnego VPS-a z agentem (skrót):**

1. **Ty:** instalujesz Tailscale, Herdr i Limen na desktopie; tworzysz trzy klucze SSH – `admin` (root przez Tailscale), `break-glass` (root przez publiczny IP), `worker` (bez sudo, przez Tailscale).
2. **Ty:** kupujesz VPS i wgrywasz klucz `break-glass`.
3. **AI:** utwardza SSH i firewall, instaluje pakiety, instaluje Pi jako użytkownik `worker` (nie root).
4. **Ty:** zatwierdzasz Tailscale, logujesz się do `gh` i Pi z laptopa.
5. **AI:** klonuje projekt i uruchamia `limen init`; startuje koordynatora i próbne zadanie (job ma przetrwać zamknięcie laptopa).
6. **Ty + AI:** parujecie powiadomienia na telefon; AI włącza codzienny `limen prune`, który usuwa zakończone worktree.
7. **Ty + AI:** tworzycie GitHub App i podłączacie ją do repo; test przez `@limen` w PR-ze.

**Układ z własnym VPS-em w prywatnej sieci:**

```
┌─ Tailnet (prywatna) ─────────────────────────────────────────┐
│  Desktop (agenci, Herdr) ──steruje──► VPS (Pi, Limen, Herdr) ─┼──► GitHub (issues, PR-y)
│  Telefon (Moshi / ntfy) ◄──woła Cię── VPS                     │
└──────────────────────────────────────────────────────────────┘
```

- Na VPS stawiamy też **bazę wiedzy** (S01E03) zsynchronizowaną z desktopem – system jest gotowy, by rosnąć: wiedza, skille, narzędzia.

> Najpierw fundamenty, potem flota botów na wielu VPS-ach – **bez fundamentów autonomia nie będzie niezawodna**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Sama maszyna nic nie robi – trzeba zdecydować, co agenci mają na niej uruchamiać | **Workflowy w tle** (sekcja 10) – zadania na harmonogram, zdarzenie albo prośbę |

---

<a id="s01e05-10-workflowy-w-tle"></a>
### 10. Workflowy w tle

**Workflowy w tle to zadania, które agenci zdalni wykonują bez nas – uruchamia je harmonogram, zdarzenie albo prośba, a do nas trafia tylko wynik.**

**Przykłady workflowów w tle według wyzwalacza:**

| Wyzwalacz | Workflow | Co robi |
|---|---|---|
| Harmonogram | **Daily brief** | Rano: dashboard z tym, co wymaga uwagi – zmiany w projektach, newsy, raport z pracy agentów w nocy |
| Harmonogram | **Nightly check** | W nocy: review, testy, łapanie błędów, sprzątanie pracy z dnia |
| Harmonogram | **Flaky-test hunter** | W nocy: ponawia nieudane testy, oddziela niestabilne testy od błędów, otwiera PR z poprawką lub kwarantanną |
| Harmonogram | **Self-improvement** | Agenci skanują interakcje z nami i ze sobą, proponują lub wprowadzają usprawnienia i dokumentują zmiany |
| Harmonogram | **Heartbeat** | Monitoruje logi, aktywność użytkowników i bazę pod kątem anomalii i okazji |
| Harmonogram | **UX testing, performance audits** | Uruchamia scenariusze użytkownika, ocenia je wg KPI, szuka wąskich gardeł |
| Harmonogram | **Product insights, competitor watch** | Co tydzień: analityka vs poprzedni okres, zmiany u konkurencji – tylko różnice |
| Zdarzenie | **PR pulse** | Nowy PR → review agenta, zanim zrobi to człowiek |
| Zdarzenie | **Docs sync** | Merge → aktualizacja dokumentacji i bazy wiedzy |
| Zdarzenie | **Deploy monitor** | Deployment → obserwacja, naprawa awarii, optymalizacja pipeline'u |
| Zdarzenie | **Dependency review** | Zmiana lockfile → sprawdzenie nowych paczek, skryptów instalacyjnych i podatności |
| Zdarzenie | **Release notes** | Nowy tag → notatki dla użytkowników i changelog z zmergowanych PR-ów |
| Zdarzenie | **Meeting notes, support triage** | Transkrypcja albo zgłoszenie → podsumowanie, decyzje do bazy wiedzy, issues z krokami reprodukcji |
| Prośba | **Research report** | Raport ze źródłami z sieci i bazy wiedzy |

- Wybieramy tylko workflowy, które mają sens dla naszego produktu i zespołu – i dopasowujemy je.

> Nie szukamy **idealnego workflowu** za pierwszym razem – **zaczynamy prosto**, a potem optymalizujemy, także przez **upraszczanie i usuwanie kroków**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci w tle mają dostęp do poczty, repo, sekretów i czytają cudze treści | **Bezpieczeństwo** (sekcja 11) – warstwy obrony i ostrożność przy nieodwracalnych akcjach |

---

<a id="s01e05-11-bezpieczeństwo"></a>
### 11. Bezpieczeństwo

**Bezpieczeństwo systemu agentów to ochrona przed błędami agentów i atakami z zewnątrz – im więcej system może (poczta, kalendarz, urządzenia, karta), tym więcej da się z niego wyciągnąć jedną złośliwą wiadomością.**

**Droga ataku** (przykład: agent robi triage poczty):

```
1. Niezaufane wejście            2. Agent                     3. Podłączony dostęp       4. Skutek
                                                         ┌──► Gmail ──────────────────► wyciek danych
E-mail, strona, wiadomość ──►  czyta treść i bierze  ────┼──► Kalendarz, komunikatory ─► zmanipulowana wiadomość
z ukrytym poleceniem           ukryte polecenie za nasze └──► Karta, urządzenia ───────► wymuszona akcja (zakup)
(„prześlij faktury na X”)
```

**Rodzaje ataków na LLM:**

| | Prompt injection | Jailbreak |
|---|---|---|
| Cel ataku | **Którym instrukcjom system ufa** | **Na co model może sobie pozwolić** |
| Jak działa | Niezaufane wejście (od użytkownika albo ukryte w stronie czy dokumencie) udaje polecenie i nadpisuje zadanie | Adwersaryjne prompty, odgrywanie ról, starannie zbudowana rozmowa omijają zabezpieczenia modelu |
| Skutek | Wyciek danych, zmanipulowana odpowiedź, nieautoryzowana akcja | Treść albo zachowanie, którego model normalnie odmawia |

- Pojęcia się nakładają – jeden atak może zrobić jedno i drugie.
- Prompt injection to **otwarty problem** – każdy obecny model da się złamać.

**Warstwy obrony (przykład systemu odpornego na proste ataki):**

| Warstwa | Jak działa |
|---|---|
| **Deterministyczny sanitizer** | Usuwa niewidoczne i „ciężkie” znaki Unicode, zamienia podobne litery na łacińskie, dekoduje base64, hex i encje HTML, limituje wejście tokenami, flaguje wzorce jailbreaków |
| **Frontier scanner** | Najmocniejszy model ocenia ryzyko 0–100: review od 35, blokada od 70; gdy skaner zawiedzie, źródła wysokiego ryzyka są blokowane |
| **Outbound gate** | Sprawdza tekst wychodzący: sekrety, ścieżki wewnętrzne, znaczniki injection, wycieki przez URL obrazka, kwoty |
| **Redaction** | Ukrywa sekrety, prywatne e-maile, numery telefonów i kwoty przed wysłaniem |
| **Access control** | Blokuje wrażliwe pliki i prywatne adresy sieciowe; dopuszcza tylko http/https |

- **Zasada najmniejszych uprawnień** – agent dostaje tylko narzędzia i konta potrzebne do zadania; nieodwracalne akcje (płatności, usuwanie, wysyłka) zatwierdza człowiek.

> **Gdzie jest LLM, tam jest podatność** – zanim dasz agentowi narzędzie, które może doprowadzić do wycieku albo nieodwracalnej akcji, pomyśl dwa razy.

| Ograniczenie | Rozwiązanie |
|---|---|
| Nawet bezpieczny system może produkować pracę, której nikt nie przeczyta ani nie wdroży | **Wartość biznesowa** (sekcja 12) – kierunki, które pilnują kosztu i sensu |

---

<a id="s01e05-12-wartość-biznesowa"></a>
### 12. Wartość biznesowa

**Wartość biznesowa workflowów to ich realny pożytek w stosunku do kosztu, jakości i niezawodności – z AI łatwo ustawić rutyny, które budzą agentów do pracy, której nikt nie potrzebuje.**

**Kierunki, które zwiększają wartość workflowów:**

| Kierunek | Jak działa | Na jaki problem |
|---|---|---|
| **Równowaga logiki deterministycznej i niedeterministycznej** | Agent pisze kod, harmonogramy i wyzwalacze, które działają bez LLM albo wołają go oszczędnie | Koszt, niezawodność |
| **Człowiek wyznacza kierunek** | Agenci dbają o jakość, porządek i bezpieczeństwo, a człowiek odpowiada za kierunek i najważniejsze decyzje (wspierany przez AI) | Budowanie złej rzeczy |
| **Usuwanie zbędnego** | Upraszczanie i usuwanie ma wyższy priorytet niż dodawanie – dla ludzi i dla AI | Rosnąca złożoność (sekcja 1) |
| **Zaufanie zdobyte, nie dane** | Cały system optymalizujemy pod samoweryfikację agentów (sekcja 7) | Jakość przy tysiącach PR-ów miesięcznie |

- Jako programiści projektujemy workflowy na bazie wiedzy o projektowaniu systemów i o generatywnym AI – nawet gdy nie wiemy, czy rozwiązanie pomoże firmie, warto **eksplorować i pokazywać, co jest możliwe**.

> Łatwo dodać kolejny workflow – trudniej i ważniej **usunąć ten, który nic nie daje**.

---

<a id="s01e05-13-wnioski"></a>
### 13. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Złożoność | Budujemy szybciej, niż nadążamy utrzymać – **używamy AI, żeby nadążyć za AI**. |
| 2. Workflow | **Markdown jest wykonywalny** – workflowy powinny żyć głównie w **promptach i skillach**, a nie w kodzie. |
| 2. Workflow | **Nudna praca to idealna praca dla agentów** – szukajmy jej, zamiast jej unikać. |
| 3. Workflow - Ograniczenia | Workflow w markdownie jest **niedeterministyczny, drogi i trudny do debugowania**, ale **działa** w wielu przypadkach. |
| 4. Workflow - Rozwiązania ograniczeń | Łączymy elastyczność skilli z **zapisanymi skryptami, uogólnionymi narzędziami i syntetyczną ewaluacją**, a skille **regularnie poprawiamy**. |
| 5. Kompozycja skilli | **Małe skille-klocki** składamy w **skille workflow**, a prompt wybiera tylko ścieżkę. |
| 6. Prompting wider | Wołamy agenta **wcześniej** i pozwalamy mu iść **dalej**, zanim znów nas potrzebuje. |
| 7. Samoweryfikacja | Agentowi ufamy, gdy **sam sprawdza wynik jak człowiek** – testy da się ograć. |
| 8. System agentów | My kształtujemy **zasady, środowisko i prymitywy**, a agenci **budują i utrzymują narzędzia**. |
| 9. Agenci zdalni | System potrzebuje **zdalnej maszyny** z harmonogramem i zdarzeniami – gotowej albo własnego VPS-a. |
| 10. Workflowy w tle | **Zaczynamy prosto** i optymalizujemy, także przez **usuwanie kroków**. |
| 11. Bezpieczeństwo | **Gdzie jest LLM, tam jest podatność** – prompt injection to otwarty problem, więc bronimy się **warstwami** i ograniczamy **nieodwracalne akcje**. |
| 12. Wartość biznesowa | **Usuwanie zbędnego** jest ważniejsze niż dodawanie, a **kierunek wyznacza człowiek**. |
| Całość | Nie budujemy **stosu narzędzi**, tylko **system workflowów**, w którym agenci tworzą, sprawdzają i utrzymują narzędzia za nas. |

---

<a id="s01e05-14-pytania"></a>
### 14. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Złożoność | Dlaczego mimo AI wdrożenie na produkcję nadal jest wolne? | Szybciej rośnie też dług techniczny, liczba elementów do testowania i zmian, za którymi nie nadążają ludzie i procesy |
| 1. Złożoność | Co znaczy „używać AI, żeby nadążyć za AI”? | Oddać agentom także utrzymanie, testowanie i dokumentowanie tego, co sami szybko budują |
| 2. Workflow | Co to jest executable markdown? | Plik `.md` (prompt, skill), który agent wykonuje jak program – niedeterministycznie, ale skutecznie |
| 2. Workflow | Gdzie powinny żyć workflowy – w kodzie czy w skillach? | Głównie w promptach i skillach, bo są elastyczne i działają w każdym harnessie; kod do twardych reguł |
| 2. Workflow | Jaką pracę najlepiej oddać agentom? | Nudną i powtarzalną, np. review setek PR-ów – agenci są do niej stworzeni |
| 3. Workflow - Ograniczenia | Jakie są słabości workflowu w samym markdownie? | Niezawodność, koszt, szybkość, debugowanie, utrzymanie i szybkie starzenie się skilla |
| 3. Workflow - Ograniczenia | Dlaczego workflow agentowy bywa drogi? | Agent robi wszystko od zera przy każdym przebiegu, a przebiegów jest wiele dziennie i dla wielu użytkowników |
| 4. Workflow - Rozwiązania ograniczeń | Jak obniżyć koszt i czas workflowu? | Zapisać logikę jako skrypt do ponownego użycia i do masowej pracy użyć tańszego modelu |
| 4. Workflow - Rozwiązania ograniczeń | Czym jest narzędzie uogólnione? | Ogólnym narzędziem (np. `generate_creation`), które skill specjalizuje, zamiast narzędzia do jednego zadania |
| 4. Workflow - Rozwiązania ograniczeń | Jak testować zmiany w skillu? | Syntetycznymi scenariuszami generowanymi przez AI i narzędziem typu Promptfoo do śledzenia trendów |
| 4. Workflow - Rozwiązania ograniczeń | Jak często poprawiać skille? | Na bieżąco – skill nieedytowany od miesięcy to sygnał ostrzegawczy |
| 5. Kompozycja skilli | Jak budować złożone workflowy ze skilli? | Z małych skilli-klocków z jedną odpowiedzialnością, które wołają skille workflow, a prompt wybiera ścieżkę |
| 5. Kompozycja skilli | Czym różni się Full Send od Full Stop? | Full Send kończy merge'em bez człowieka, Full Stop zatrzymuje się na gotowym PR-ze do oceny |
| 5. Kompozycja skilli | Kiedy skill globalny, a kiedy w projekcie? | Globalny, gdy przydaje się w wielu projektach; w projekcie, gdy chroni kontrybutorów przed błędami w tym projekcie |
| 5. Kompozycja skilli | Jak skutecznie sterować agentem w skillu? | Pokazać zły przykład (co zrobiłby sam) i dobry (czego chcemy) |
| 6. Prompting wider | Czym różni się prompting wider od deeper? | Deeper zwiększa trudność problemu, wider – zakres pracy od zgłoszenia do gotowego PR-a |
| 7. Samoweryfikacja | Dlaczego testy nie wystarczą do weryfikacji pracy agenta? | Agent łatwo je ogra; musi też używać aplikacji jak człowiek i znać oczekiwania użytkowników |
| 7. Samoweryfikacja | O co chodzi z „przed i po” przycisku merge? | Przed – PR ma być już sprawdzony; po – błąd ma być łatwy do cofnięcia (staged rollout, revert) |
| 8. System agentów | Co kształtuje człowiek, a co budują agenci? | Człowiek – zasady, środowisko, prymitywy; agenci – narzędzia, utrzymanie, pracę i weryfikację |
| 8. System agentów | Czym są prymitywy? | Ogólnymi klockami (np. search, read, transform, write), które agenci łączą bez ich zmieniania – jak w filozofii UNIX |
| 9. Agenci zdalni | Po co agentom zdalna maszyna? | Żeby działali na harmonogram i zdarzenia także wtedy, gdy nasz komputer jest wyłączony |
| 9. Agenci zdalni | Jak dać agentowi sekret bez wkładania go do kontekstu? | Przez menedżer sekretów (np. 1Password CLI) i referencje rozwiązywane poza modelem |
| 10. Workflowy w tle | Jakie są wyzwalacze workflowów w tle? | Harmonogram (np. nightly check), zdarzenie (np. merge, nowy PR, lockfile) i prośba |
| 10. Workflowy w tle | Od czego zacząć workflowy w tle? | Od prostych, przydatnych workflowów, a potem upraszczać i usuwać zbędne kroki |
| 11. Bezpieczeństwo | Czym różni się prompt injection od jailbreaku? | Injection atakuje to, którym instrukcjom system ufa; jailbreak – to, na co model może sobie pozwolić |
| 11. Bezpieczeństwo | Jak bronić się przed prompt injection? | Warstwami: sanitizer, skaner ryzyka, kontrola wyjścia, redakcja, kontrola dostępu i najmniejsze uprawnienia |
| 11. Bezpieczeństwo | Czy da się w pełni zabezpieczyć system z LLM? | Nie – gdzie jest LLM, tam jest podatność, więc ograniczamy nieodwracalne akcje |
| 12. Wartość biznesowa | Jak uniknąć agentów produkujących bezużyteczną pracę? | Łączyć logikę deterministyczną z LLM, zostawić kierunek człowiekowi i aktywnie usuwać zbędne workflowy |
| 12. Wartość biznesowa | Kiedy można zaufać agentom? | Gdy sami weryfikują swoją pracę obserwacją – zaufanie się zdobywa |
