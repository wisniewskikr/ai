# S01E05 – Workflowy zamiast stosu narzędzi

## Spis treści

- [Opis](#opis)
- [1. Złożoność](#1-złożoność)
- [2. Workflow](#2-workflow)
- [3. Workflow - Ograniczenia](#3-workflow---ograniczenia)
- [4. Workflow - Rozwiązania ograniczeń](#4-workflow---rozwiązania-ograniczeń)
- [5. Kompozycja skilli](#5-kompozycja-skilli)
- [6. Prompting wider](#6-prompting-wider)
- [7. Samoweryfikacja](#7-samoweryfikacja)
- [8. System agentów](#8-system-agentów)
- [9. Agenci zdalni](#9-agenci-zdalni)
- [10. Workflowy w tle](#10-workflowy-w-tle)
- [11. Bezpieczeństwo](#11-bezpieczeństwo)
- [12. Wartość biznesowa](#12-wartość-biznesowa)
- [13. Wnioski](#13-wnioski)
- [14. Pytania](#14-pytania)

---

## Opis

**Cel wykładu:** nauczyć się zapisywać sposób pracy jako workflowy w markdownie (prompty i skille), które agenci wykonują, sprawdzają i utrzymują sami – także zdalnie i w tle – zamiast budować ręcznie kolejne narzędzia.

> Najpierw **za dużo zamówień** (złożoność, sekcja 1), potem **przepisy** (workflowy w markdownie, sekcje 2–6), potem **kuchnia, w której kucharz sam próbuje dań** (samoweryfikacja i system, sekcje 7–8), potem **restauracja otwarta całą dobę** (agenci zdalni i workflowy w tle, sekcje 9–10), na końcu **zamki w drzwiach i rachunek zysków** (bezpieczeństwo i wartość biznesowa, sekcje 11–12).

**Jak łączą się sekcje:**

- **1. Złożoność → 2. Workflow** – budujemy szybciej, niż nadążamy utrzymać, więc pytamy, jak oddać agentom powtarzalną pracę – zapisując ją jako workflow w markdownie.
- **2. Workflow → 3. Workflow - Ograniczenia** – markdown wykonywany przez agenta działa, ale jest niedeterministyczny, więc pytamy, co może pójść źle.
- **3. Workflow - Ograniczenia → 4. Workflow - Rozwiązania ograniczeń** – ograniczeń nie da się usunąć, więc łączymy elastyczność skilli z tym, co znamy z programowania: kodem, abstrakcją i testami.
- **4. Workflow - Rozwiązania ograniczeń → 5. Kompozycja skilli** – najważniejsze rozwiązanie to małe skille z jedną odpowiedzialnością, więc pytamy, jak złożyć z nich większe workflowy.
- **5. Kompozycja skilli → 6. Prompting wider** – złożone workflowy (np. Full Send) pozwalają agentowi przejść całą drogę od problemu do PR-a, więc pytamy, jak wcześnie go wołać i jak daleko puszczać samego.
- **6. Prompting wider → 7. Samoweryfikacja** – im dłużej agent pracuje bez nas, tym mniej widzimy, więc to agent musi sprawdzać swój wynik.
- **7. Samoweryfikacja → 8. System agentów** – żeby agent mógł sam sprawdzać i budować po naszej myśli, potrzebuje środowiska, zasad i prymitywów, czyli systemu.
- **8. System agentów → 9. Agenci zdalni** – system ma działać, gdy laptop jest zamknięty, więc potrzebuje zdalnej maszyny.
- **9. Agenci zdalni → 10. Workflowy w tle** – mamy maszynę, harmonogram i zdarzenia, więc pytamy, jakie workflowy agenci mają na nich uruchamiać.
- **10. Workflowy w tle → 11. Bezpieczeństwo** – agenci w tle mają dostęp do poczty, repozytoriów i sekretów i czytają cudze treści, więc pytamy, jak się bronić przed atakami i błędami.
- **11. Bezpieczeństwo → 12. Wartość biznesowa** – nawet bezpieczny system może produkować pracę, której nikt nie potrzebuje, więc pytamy, kiedy workflowy naprawdę się opłacają.

---

## 1. Złożoność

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

## 2. Workflow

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

## 3. Workflow - Ograniczenia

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

## 4. Workflow - Rozwiązania ograniczeń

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

## 5. Kompozycja skilli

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

## 6. Prompting wider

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

## 7. Samoweryfikacja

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

## 8. System agentów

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

## 9. Agenci zdalni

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

## 10. Workflowy w tle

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

## 11. Bezpieczeństwo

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

## 12. Wartość biznesowa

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

## 13. Wnioski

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

## 14. Pytania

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
