# S01E01 – Generowanie tekstu: od tokenu do agenta

## Spis treści

- [Opis](#opis)
- [1. Model](#1-model)
- [2. Model - Przepływ danych](#2-model---przepływ-danych)
- [3. Model - Wejście](#3-model---wejście)
- [4. Model - Wyjście](#4-model---wyjście)
- [5. Model - Ograniczenia](#5-model---ograniczenia)
- [6. Model - Rozwiązania ograniczeń](#6-model---rozwiązania-ograniczeń)
- [7. Harness](#7-harness)
- [8. Narzędzia](#8-narzędzia)
- [9. Strategie narzędzi](#9-strategie-narzędzi)
- [10. Strategie narzędzi - Function calling](#10-strategie-narzędzi---function-calling)
- [11. Strategie narzędzi - Dispatcher](#11-strategie-narzędzi---dispatcher)
- [12. Strategie narzędzi - Tool search](#12-strategie-narzędzi---tool-search)
- [13. Strategie narzędzi - Code mode](#13-strategie-narzędzi---code-mode)
- [14. Źródła narzędzi](#14-źródła-narzędzi)
- [15. Źródła narzędzi - Własne narzędzia](#15-źródła-narzędzi---własne-narzędzia)
- [16. Źródła narzędzi - CLI](#16-źródła-narzędzi---cli)
- [17. Źródła narzędzi - Serwery MCP](#17-źródła-narzędzi---serwery-mcp)
- [18. Agent](#18-agent)
- [19. Multiagenci](#19-multiagenci)
- [20. Wnioski](#20-wnioski)
- [21. Pytania](#21-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, jak LLM faktycznie generuje tekst, żeby świadomie wykorzystywać mocne strony modeli, omijać ich słabości i skutecznie budować agentów AI.

> Najpierw **silnik** (model, sekcje 1–6), potem **samochód** (harness, sekcja 7), potem **kierowca w trasie** (agent z narzędziami, sekcje 8–18), na końcu **flota z bazą** (multiagenci i środowisko, w którym działają, sekcja 19).

**Jak łączą się sekcje:**

- **1. Model → 2. Model - Przepływ danych** – model działa zwykle u dostawcy, więc najpierw pytamy, jaką drogą trafia do niego wiadomość i jak wraca odpowiedź.
- **2. Model - Przepływ danych → 3. Model - Wejście** – znamy już trasę, więc pytamy, co dokładnie nią płynie i w jakiej postaci trafia do modelu.
- **3. Model - Wejście → 4. Model - Wyjście** – wiemy już, co model dostaje, więc pytamy, co oddaje i jak odpowiedź wraca do Ciebie.
- **4. Model - Wyjście → 5. Model - Ograniczenia** – wyjście to tylko wygenerowany tekst, który serwer API i harness przetwarzają, ale nikt nie sprawdza jego prawdziwości – stąd słabości modelu.
- **5. Model - Ograniczenia → 6. Model - Rozwiązania ograniczeń** – ograniczeń nie da się usunąć, więc szukamy sposobów, żeby je obejść.
- **6. Model - Rozwiązania ograniczeń → 7. Harness** – większość rozwiązań (historia, memory, sprawdzanie wyniku, narzędzia) musi wykonać ktoś poza modelem, czyli harness.
- **7. Harness → 8. Narzędzia** – harness wykonuje tool calle, a narzędzia rozwiązują najważniejsze ograniczenie: brak dostępu do świata.
- **8. Narzędzia → 9–13. Strategie narzędzi** – schematy narzędzi zajmują kontekst, więc pytamy, jak pokazać narzędzia modelowi.
- **9–13. Strategie narzędzi → 14–17. Źródła narzędzi** – wiemy już, jak pokazać narzędzia, więc pytamy, skąd harness je bierze.
- **14–17. Źródła narzędzi → 18. Agent** – gdy model ma narzędzia, a harness wywołuje je w pętli, powstaje agent.
- **18. Agent → 19. Multiagenci** – jeden agent ma jedną pętlę i jeden kontekst, a jego proces ginie z terminalem, więc większą pracę dzielimy między wielu agentów i dajemy im środowisko, w którym działają równolegle i trwale.

---

## 1. Model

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
7. **Przepływ danych** – droga requestu i response przez harness i serwer API – sekcja 2.
8. **Wejście** – droga requestu: JSON i format treningowy (ChatML) – sekcja 3.
9. **Wyjście** – droga response: tokeny, ChatML i JSON – sekcja 4.
10. **Ograniczenia** – czego model nie potrafi – sekcja 5.
11. **Rozwiązania ograniczeń** – jak sobie z nimi radzić – sekcja 6.
12. **Obudowa** – harness – sekcja 7.

---

## 2. Model - Przepływ danych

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

### Dostawcy UI

| UI | Przykłady | Harness pod spodem |
|---|---|---|
| Czat w przeglądarce | ChatGPT, claude.ai, Gemini | Własny, po stronie dostawcy |
| Terminal | Claude Code, Codex, Pi, OpenCode | Własny, w paczce z UI |
| Rozszerzenie IDE | Claude Code i Codex w VS Code | Własny, w paczce z UI |
| Edytor (IDE) | Cursor | Własny, w paczce z UI |
| UI nad cudzymi harnessami | T3 Code | Codex, Claude Code |

### Dostawcy harnessu

| Harness | Dostawca | Modele |
|---|---|---|
| Claude Code | Anthropic | Claude |
| Codex | OpenAI | GPT |
| Gemini CLI | Google | Gemini |
| Cursor | Anysphere | Wielu dostawców |
| OpenCode, Pi | Open-source | Wielu dostawców |

### Dostawcy modeli

| Dostawca | Modele | Mocna strona |
|---|---|---|
| OpenAI | GPT | Prawie pełna multimodalność |
| Anthropic | Claude | Generowanie tekstu, rozumienie obrazów |
| Google DeepMind | Gemini | Multimodalność, w tym wideo |
| xAI | Grok | Cel: pełna multimodalność |
| Open-source | Qwen (Alibaba), DeepSeek, Llama (Meta), Mistral, gpt-oss (OpenAI) | Do uruchomienia u siebie |
| OpenRouter | Wszystkich labów i open-source | Jeden dostęp do wielu modeli |

---

## 3. Model - Wejście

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

## 4. Model - Wyjście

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

### Structured outputs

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

## 5. Model - Ograniczenia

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

## 6. Model - Rozwiązania ograniczeń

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

## 7. Harness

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

### Harness a serwery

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

## 8. Narzędzia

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

## 9. Strategie narzędzi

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

## 10. Strategie narzędzi - Function calling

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

## 11. Strategie narzędzi - Dispatcher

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

## 12. Strategie narzędzi - Tool search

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

## 13. Strategie narzędzi - Code mode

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

## 14. Źródła narzędzi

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

## 15. Źródła narzędzi - Własne narzędzia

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

## 16. Źródła narzędzi - CLI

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

## 17. Źródła narzędzi - Serwery MCP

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

## 18. Agent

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

### Rodzaje agentów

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

## 19. Multiagenci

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

### Środowisko uruchomieniowe dla multiagentów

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

### Rodzaje środowisk uruchomieniowych dla multiagentów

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

## 20. Wnioski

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

## 21. Pytania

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
