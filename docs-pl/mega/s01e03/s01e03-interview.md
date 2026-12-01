# S01E03 – Budowanie systemów wiedzy

## Spis treści

- [Opis](#opis)
- [1. System wiedzy](#1-system-wiedzy)
- [2. Diagnoza systemu wiedzy](#2-diagnoza-systemu-wiedzy)
- [3. Warstwy naprawy systemu wiedzy](#3-warstwy-naprawy-systemu-wiedzy)
- [4. Baza wiedzy](#4-baza-wiedzy)
- [5. Formaty bazy wiedzy](#5-formaty-bazy-wiedzy)
- [6. Docieranie do wiedzy](#6-docieranie-do-wiedzy)
- [7. Docieranie do wiedzy (Wyszukiwanie) - Grep](#7-docieranie-do-wiedzy-wyszukiwanie---grep)
- [8. Docieranie do wiedzy (Wyszukiwanie) - Semantic search](#8-docieranie-do-wiedzy-wyszukiwanie---semantic-search)
- [9. Docieranie do wiedzy (Wyszukiwanie) - Hybrid search](#9-docieranie-do-wiedzy-wyszukiwanie---hybrid-search)
- [10. Docieranie do wiedzy (Wyszukiwanie) - Decision models](#10-docieranie-do-wiedzy-wyszukiwanie---decision-models)
- [11. Docieranie do wiedzy (Kontekst) - Kontekst globalny](#11-docieranie-do-wiedzy-kontekst---kontekst-globalny)
- [12. Docieranie do wiedzy (Kontekst) - Kontekst projektowy](#12-docieranie-do-wiedzy-kontekst---kontekst-projektowy)
- [13. Docieranie do wiedzy (Kontekst) - Metadane](#13-docieranie-do-wiedzy-kontekst---metadane)
- [14. Docieranie do wiedzy (Kontekst) - Tablica zadań](#14-docieranie-do-wiedzy-kontekst---tablica-zadań)
- [15. Struktura bazy wiedzy](#15-struktura-bazy-wiedzy)
- [16. Utrzymanie bazy wiedzy](#16-utrzymanie-bazy-wiedzy)
- [17. Osobista baza wiedzy](#17-osobista-baza-wiedzy)
- [18. Wnioski](#18-wnioski)
- [19. Pytania](#19-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, jak zbudować system wiedzy, w którym agent sam dociera do potrzebnej wiedzy, a bazę wiedzy budują i utrzymują agenci – i kiedy zamiast pisać dokumentację lepiej poprawić sam kod.

> Agent to **nowy pracownik**, który co rano przychodzi do firmy bez pamięci (sekcja 1). Najpierw **zadaje głupie pytania** (sekcja 2), a my poprawiamy **samą firmę**, zanim napiszemy instrukcję (sekcja 3). Resztę wiedzy trzyma **biblioteka, którą prowadzi on sam** (sekcje 4–5): uczy się **w niej szukać i rozglądać** (sekcje 6–14), **sam układa półki** (sekcja 15) i **codziennie dba o porządek** (sekcja 16). Na koniec **taka biblioteka w praktyce** (sekcja 17).

**Jak łączą się sekcje:**

- **1. System wiedzy → 2. Diagnoza systemu wiedzy** – celem są ścieżki do wiedzy, a nie wiedza „w głowie” agenta, więc najpierw sprawdzamy, gdzie agent się gubi.
- **2. Diagnoza systemu wiedzy → 3. Warstwy naprawy systemu wiedzy** – wiemy, co nie działa, ale nie wiemy, gdzie to poprawić: w kodzie, w testach czy w dokumentacji.
- **3. Warstwy naprawy systemu wiedzy → 4. Baza wiedzy** – części wiedzy (procesy, decyzje, kontekst biznesowy, wiedza osobista) nie da się zapisać w kodzie, więc potrzebna jest baza wiedzy, zbudowana dla agentów.
- **4. Baza wiedzy → 5. Formaty bazy wiedzy** – baza dla agentów to pliki tekstowe, więc pytamy, w jakich formatach je pisać, żeby służyły też ludziom.
- **5. Formaty bazy wiedzy → 6. Docieranie do wiedzy** – mamy pliki, ale agent nie zawsze trafi na właściwą notatkę, więc pytamy, jak do niej dociera.
- **6. Docieranie do wiedzy → 7–10. Docieranie do wiedzy (Wyszukiwanie)** – najpierw narzędzia, którymi agent szuka: metody dopasowania od grepa po wyszukiwanie hybrydowe (sekcje 7–9), z których każda łata słabość poprzedniej, a potem decision models (sekcja 10), które obniżają koszt eksploracji, bo zawężają, gdzie szukać.
- **10. Docieranie do wiedzy (Wyszukiwanie) - Decision models → 11–14. Docieranie do wiedzy (Kontekst)** – wyszukiwanie, nawet zawężone przez decision model, znajdzie tylko to, czego agent szuka; szerszy obraz (system, projekt, wiarygodność notatek, plany) musi dostać z kontekstu.
- **14. Docieranie do wiedzy (Kontekst) - Tablica zadań → 15. Struktura bazy wiedzy** – mamy notatki, kontekst i narzędzia, ale ktoś musi ułożyć całość: robi to agent, bo to on będzie nią zarządzał.
- **15. Struktura bazy wiedzy → 16. Utrzymanie bazy wiedzy** – struktura z czasem się psuje, a agent działa tylko na nasze polecenie, więc utrzymanie trzeba zautomatyzować.
- **16. Utrzymanie bazy wiedzy → 17. Osobista baza wiedzy** – znamy wszystkie elementy, więc składamy je w jedną bazę wiedzy na przykładzie „drugiego mózgu”.

---

## 1. System wiedzy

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

## 2. Diagnoza systemu wiedzy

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

## 3. Warstwy naprawy systemu wiedzy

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

## 4. Baza wiedzy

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

### Lekcje z wiki Karpathy’ego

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

## 5. Formaty bazy wiedzy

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

## 6. Docieranie do wiedzy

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

## 7. Docieranie do wiedzy (Wyszukiwanie) - Grep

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

## 8. Docieranie do wiedzy (Wyszukiwanie) - Semantic search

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

## 9. Docieranie do wiedzy (Wyszukiwanie) - Hybrid search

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

## 10. Docieranie do wiedzy (Wyszukiwanie) - Decision models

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

## 11. Docieranie do wiedzy (Kontekst) - Kontekst globalny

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

## 12. Docieranie do wiedzy (Kontekst) - Kontekst projektowy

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

## 13. Docieranie do wiedzy (Kontekst) - Metadane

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

## 14. Docieranie do wiedzy (Kontekst) - Tablica zadań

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

## 15. Struktura bazy wiedzy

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

### Knowledge skill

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

## 16. Utrzymanie bazy wiedzy

**Utrzymanie bazy wiedzy (self-management) to praca agentów, które same przyjmują, porządkują i aktualizują wiedzę – zamiast czekać na nasze polecenia, działają proaktywnie.**

- **Kiedyś** – automatyzacje (import z usług, archiwizacja) były możliwe, ale ich logika była trudna do zbudowania.
- **Dziś** – podłączenie bazy do agenta (np. Claude Code) działa świetnie, ale **reaktywnie**; jako programiści możemy uczynić je **proaktywnym**.
- **Największe wyzwanie** – rutyny w pełni autonomiczne, a jednocześnie proste, żeby ryzyko zepsucia bazy lub utraty informacji było minimalne.

| Mechanizm | Jak działa | Przykład |
|---|---|---|
| **Single entry point** | Każda nowa informacja trafia do jednego miejsca (inbox); agent ją porządkuje i łączy z istniejącą wiedzą | Nagranie audio, tekst, zdarzenie |
| **Harmonogramy** | Agenci w tle uruchamiani cyklicznie | Scalanie duplikatów (codziennie), poprawa struktury, uzupełnianie dokumentów, audyt historii wątków (sekcja 2) (co tydzień) |
| **Zdarzenia** | Webhooki usług, urządzenia i lokalne demony powiadamiają agenta o zmianach | Zmergowany PR, nowe repozytorium |

### Single entry point w utrzymaniu bazy wiedzy

**Single entry point w utrzymaniu bazy wiedzy to jedno miejsce (inbox), do którego trafia każda nowa informacja – nie decydujemy, gdzie ją zapisać, bo agent sam układa ją w strukturze (sekcja 15) i łączy z istniejącą wiedzą.**

- **Dowolna forma** – do inboxu trafia nagranie audio, tekst albo zdarzenie z usługi (podsekcja „Zdarzenia w utrzymaniu bazy wiedzy”).

> Inbox to **jedne drzwi do biblioteki** – wszystko wchodzi tędy, a bibliotekarz-agent odkłada to na półki.

### Harmonogramy w utrzymaniu bazy wiedzy

**Harmonogramy w utrzymaniu bazy wiedzy to agenci uruchamiani cyklicznie w tle, którzy bez naszego polecenia sprzątają bazę – dzięki nim baza się nie psuje, nawet gdy nikt o nią nie dba.**

- **Proste rutyny** – każda rutyna robi jedną rzecz (np. scalanie duplikatów codziennie, audyt historii wątków z sekcji 2 co tydzień), żeby ryzyko zepsucia bazy było minimalne.

### Zdarzenia w utrzymaniu bazy wiedzy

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

## 17. Osobista baza wiedzy

**Osobista baza wiedzy to „drugi mózg” prowadzony w całości przez agenta („personal AGI agent”) – składa w całość pliki tekstowe, kontekst, strukturę z knowledge skill i utrzymanie przez inbox.**

| Zasada | Co znaczy |
|---|---|
| **Dostępność** | Agent dociera do bazy z chmury, komputera i telefonu, więc baza żyje zdalnie; folder można synchronizować z komputerem (np. `mutagen sync`) |
| **Źródło prawdy** | Baza jest źródłem prawdy dla swoich notatek, bez synchronizacji dwukierunkowej; dane dobrze prowadzone w innych usługach zostają tam, a baza tylko wskazuje, gdzie ich szukać |
| **Samorozwój** | Baza rośnie niemal autonomicznie; nie przeglądamy plików – każdy kontakt z bazą idzie przez agenta |
| **Prostota** | Opieramy się na rosnących możliwościach agentów i harnessów, zamiast walczyć z ich wadami |

### Skill osobistej bazy wiedzy

**Skill osobistej bazy wiedzy to skill wygenerowany przez knowledge skill (sekcja 15), który uczy agenta pracy z tą bazą – ocena w notatkach, mechanika w skryptach.**

```
personal-agi-kb/
├─ SKILL.md            – cel bazy, zasady z powodami, którą notatkę otworzyć do jakiego zadania   (czytany zawsze)
├─ references/         – map, flow, intake, search, upkeep, structure log                       (czytane w razie potrzeby)
└─ scripts/
   ├─ check.ts         – sprawdza linki i pola metadanych                                        (uruchamiane, nie czytane)
   └─ kb.ts            – ID, zapytania, przebudowa stron
```

### Układ osobistej bazy wiedzy

**Układ osobistej bazy wiedzy to jej ogólna struktura: jedno wejście i trzy warstwy – kontekst, praca i wiedza – którą agent dopasowuje w miarę napływu nowych informacji.**

```
inbox/        ← wszystko wchodzi tutaj (sekcja 16)
context/      system · narzędzia · projekty (sekcja 11)
work/         planned → active → review → done: plany, zadania, PR-y, decyzje (sekcja 14)
knowledge/    czego się nauczyliśmy
```

> Bazy wiedzy są „łatwe na start, trudne do opanowania” – osobista baza to najlepsze miejsce, żeby zacząć i odkryć, które aplikacje nie są jeszcze gotowe na erę AI.

---

## 18. Wnioski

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

## 19. Pytania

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
