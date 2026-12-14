# S03E02 – Przekładanie intencji na pracę agentów

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Przekładanie intencji](#1-przekładanie-intencji)
- [2. Intencja](#2-intencja)
- [3. Kontekst produktu](#3-kontekst-produktu)
- [4. Kontekst produktu - ADR](#4-kontekst-produktu---adr)
- [5. Kontekst produktu - Zasady](#5-kontekst-produktu---zasady)
- [6. Kontekst produktu - Prymitywy](#6-kontekst-produktu---prymitywy)
- [7. Kontekst produktu - AGENTS.md](#7-kontekst-produktu---agentsmd)
- [8. Porozumienie](#8-porozumienie)
- [9. Porozumienie - Widoczność systemu](#9-porozumienie---widoczność-systemu)
- [10. Porozumienie - Sterowanie agentem](#10-porozumienie---sterowanie-agentem)
- [11. Ewaluacja](#11-ewaluacja)
- [12. Narzędzia weryfikacji](#12-narzędzia-weryfikacji)
- [13. Pull request](#13-pull-request)
- [14. Zmiany systemu](#14-zmiany-systemu)
- [15. Wnioski](#15-wnioski)
- [16. Pytania](#16-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, jak zamienić to, czego chcemy, w pracę agentów, które zbudują właściwą rzecz za pierwszym razem – bez wielkiej specyfikacji, bez odpowiadania na każde ich pytanie i bez czytania każdej linii kodu.

> Przekładanie intencji to **zlecenie remontu doświadczonej ekipie**. Nie mówimy, jak kłaść płytki, tylko **po co remont i czym się kierować** (intencja, sekcje 1–2). Dajemy ekipie **dziennik budowy, zasady domu, katalog gotowych elementów i spis treści segregatora** (kontekst produktu: ADR, zasady, prymitywy, AGENTS.md, sekcje 3–7). Razem spisujemy **umowę, do której robimy makiety i wizualizacje** (porozumienie, sekcje 8–10), ustalamy **warunki odbioru i dajemy przyrządy pomiarowe** (ewaluacja i narzędzia weryfikacji, sekcje 11–12), a ekipa oddaje **protokół odbioru z planem zmian w instalacjach** (pull request i zmiany systemu, sekcje 13–14).

---

## Słownik pojęć

1. **Intencja** – to, czego potrzebujemy, razem z zasadami i powodem, a nie instrukcja, jak to zrobić – sekcje 1–2.
2. **Zasada** (principle) – kierunek, w którym agent ma podejmować decyzje, zostawiający mu swobodę wyboru drogi; w odróżnieniu od reguły (rule), która nakazuje jedno konkretne zachowanie; podana w prompcie (sekcja 2) albo zapisana na stałe w repozytorium (sekcja 5).
3. **Kontekst produktu** – wiedza, której agent nie wyczyta z kodu: kierunek produktu, wcześniejsze decyzje, praca zespołu, cele biznesowe – sekcja 3.
4. **ADR** (Architectural Decision Record) – krótki zapis jednej decyzji: kontekst, decyzja, konsekwencje i warunek powrotu do niej – sekcja 4.
5. **Prymityw** – ogólny klocek systemu (UI, backend, model danych), z którego agent składa zmiany, zamiast pisać kolejną implementację tego samego – sekcja 6.
6. **Inwariant** – zasada, która zawsze musi być prawdziwa w systemie (np. izolacja danych między organizacjami); w Kody wpisany na listę prymitywów – sekcja 6.
7. **AGENTS.md** – plik, który harness wczytuje na start pracy agenta; tu: krótki indeks z linkami do reszty dokumentacji – sekcja 7.
8. **Porozumienie** (agreement) – uzgodnienie z agentem zakresu, outcome, granic i dowodu zamiast szczegółowej specyfikacji – sekcja 8.
9. **Outcome** – efekt dla użytkownika: czy może zrobić to, czego potrzebuje (S03E01); tu: element porozumienia – sekcja 8.
10. **Second-order effects** – skutki uboczne zmiany: co zmiana uruchamia w innych częściach produktu – sekcja 8.
11. **Lab** – jednorazowy plik HTML, osobna aplikacja albo moduł aplikacji, w którym szybko doświadczamy wyniku zmiany – sekcja 9.
12. **Generalized steering** – techniki sterowania modelem z S01E01 (self-querying, meta-pytania, tree of thoughts), które wydobywają wiedzę z wag i każą eksplorować kontekst – sekcja 10.
13. **Dowód** – element porozumienia: ustalony sposób, w jaki wynik zostanie udowodniony; projektuje go ewaluacja (sekcja 11), a realizuje weryfikacja (sekcja 12).
14. **Weryfikacja** – sprawdzanie przez agenta własnej pracy narzędziami i zbieranie materiału dowodowego (logi, pomiary, zrzuty ekranu, nagrania) – sekcja 12.
15. **One-way door / two-way door** – zmiana, którą drogo odwrócić / którą łatwo odwrócić – sekcja 13.
16. **Zmiany systemu** (system changes, system recap) – część opisu PR, która pokazuje, jakie prymitywy zmiana dodaje, zmienia, usuwa albo składa – sekcja 14.

---

## 1. Przekładanie intencji

**Przekładanie intencji na pracę agentów to mówienie agentowi, czego potrzebujemy, jakimi zasadami ma się kierować i jak udowodni wynik – zamiast mówić mu, jak ma to zrobić, bo model w wielu obszarach potrafi więcej niż my.**

**Rola człowieka, gdy agent jest sprawniejszy od nas:**

- Praca człowieka sprowadza się głównie do **opisywania intencji** i **dawania feedbacku**.
- Agent rzadko dostaje dokładne instrukcje – podaje opcje z rekomendacją, my wybieramy kierunek, a on buduje (Review and Recommend z S03E01).
- Agent sam woła człowieka tylko przy decyzji produktowej albo architektonicznej.
- **Odpowiedzialności nie delegujemy** – wymagania przychodzą od biznesu i klientów, a przełożenie ich na pracę agentów należy do nas.

**Przykład: dwa miesiące pracy z agentami w liczbach:**

| Miara | Wartość |
|---|---|
| Długość wiadomości pisanej | ≈ 7 słów |
| Długość wiadomości dyktowanej | ≈ 150 słów |
| Wiadomości od człowieka | 4,5 tys. |
| Odpowiedzi agentów | ≈ 13,5 tys. |
| Wiadomości między agentami, bez człowieka | ≈ 27 tys. (dwa razy więcej niż odpowiedzi) |
| Czas jednej pracy agentów | od 3 do prawie 40 godzin |

**Etapy przekładania intencji:**

| Etap | Pytanie | Co dostaje agent |
|---|---|---|
| **Intencja** (sekcja 2) | Czego potrzebujemy i dlaczego? | Cel, zasady i powód |
| **Kontekst produktu** (sekcje 3–7) | Czego agent nie wyczyta z kodu? | ADR, zasady, prymitywy, AGENTS.md |
| **Porozumienie** (sekcje 8–10) | Co dokładnie ma powstać? | Zakres, outcome, granice, dowód, zestaw zadań |
| **Ewaluacja** (sekcje 11–12) | Jak udowodni, że wynik jest dobry? | Kryteria sukcesu i porażki, narzędzia weryfikacji |
| **Pull request** (sekcje 13–14) | Jak oddać wynik do szybkiego review? | Szablon PR z intencją i zmianami systemu |

**Przepływ: od intencji do pull requesta:**

```
Intencja ──► Kontekst produktu ──► Porozumienie ──► Ewaluacja ──► Pull request
```

> Agenci budują właściwą rzecz za pierwszym razem nie dzięki wielkiemu promptowi, plan mode czy specyfikacji, tylko dzięki **systemowi**: 20-liniowemu AGENTS.md, kilku zasadom, dokumentacji, ADR-om i liście prymitywów.

---

## 2. Intencja

**Intencja to opis tego, czego potrzebujemy, razem z zasadami (a nie regułami) i powodem – agent sam znajduje najlepszą drogę w granicach, które te zasady wyznaczają.**

**Przykład: reguła a zasada w tej samej sprawie:**

| Reguła | Zasada |
|---|---|
| Odpowiadaj w mniej niż 100 słowach. | Szanuj uwagę czytelnika. Każde zdanie musi zasłużyć na swoje miejsce. |
| Nigdy nie usuwaj plików. | Dopasuj ostrożność do kosztu pomyłki. |
| Używaj wypunktowań. | Pozwól treści wybrać swoją formę. |

**Reguła a zasada w porównaniu:**

| | Reguła | Zasada |
|---|---|---|
| Co wyznacza | Jedną ścieżkę | Obszar, w którym agent wybiera ścieżkę |
| W dynamicznym środowisku | Bywa za ciasna albo za wąska – agent trafia na ścianę | Agent omija przeszkodę, bo zna kierunek |
| Na czym polega | Na posłuszeństwie | Na możliwościach modelu – dzisiejsze modele same znajdą najlepszą opcję |

- **Powód** (reason) – wyjaśnienie, dlaczego zasada istnieje; pokazuje agentowi szerszy obraz i pozwala mu zrozumieć **zmienne granice**, których nie wypisaliśmy.

**Przykład: zasada i powód dla agenta, który zna sprawy zespołu:**

```
Zasada: Dziel się informacją tylko z osobami, których ona dotyczy.
Powód: Ludzie mówią coś agentowi tylko wtedy, gdy ufają, że trafi to we właściwe miejsce.
```

**Odpowiedź agenta zależnie od tego, kto czyta kanał:**

| Kanał | Odpowiedź agenta | Ile kontekstu |
|---|---|---|
| Wiadomość prywatna (1 osoba) | „Masz wizytę u lekarza o 14:00, więc przesunąłem review na 16:00.” | Pełny kontekst |
| Kanał zespołu (4 osoby) | „Adam jest niedostępny 14:00–15:00. Review przesuwa się na 16:00.” | Fakt bez powodu |
| Kanał z gośćmi spoza firmy | „Review przesuwa się na 16:00.” | Tylko to, czego potrzebują goście |

- Kanału z gośćmi nie było w zasadzie – agent sam dopasował się do niego, bo znał **powód**.

> Zasada i powód to **kompas, a nie tory**: agent nie jedzie jedną wyznaczoną ścieżką, tylko wie, dokąd iść, i omija przeszkody, których nie przewidzieliśmy.

| Ograniczenie | Rozwiązanie |
|---|---|
| Intencja w prompcie żyje w jednym wątku, a z kodu agent zna tylko **obecny stan** produktu – nie zna kierunku, wcześniejszych decyzji ani planów zespołu | **Kontekst produktu** (sekcja 3) – trwała wiedza poza kodem, którą agent sam znajduje |

---

## 3. Kontekst produktu

**Kontekst produktu to wiedza, której agent nie wyczyta z kodu – po co produkt istnieje, dokąd zmierza, co już postanowiono i z czego się składa – zapisana tak, żeby agent sam ją znalazł i podejmował decyzje zgodne z wizją produktu.**

**Czego agent nie wie, gdy ma tylko kod:**

- Jak działają usługi zewnętrzne, platformy, narzędzia i wewnętrzne bazy wiedzy.
- Dokąd zmierza produkt i nad czym zespół już pracuje.
- Jakie strategiczne decyzje biznesowe trzeba wziąć pod uwagę.
- Dlaczego funkcja wygląda tak, a nie inaczej – bez tego agent potrafi ją zmienić albo usunąć.

**Elementy kontekstu produktu:**

| Element | Na jakie pytanie agenta odpowiada | Analogia |
|---|---|---|
| **ADR** (sekcja 4) | Dlaczego jest tak, a nie inaczej? | Dziennik budowy |
| **Zasady** (sekcja 5) | Jak zdecydować w nowej sytuacji? | Zasady domu |
| **Prymitywy** (sekcja 6) | Z jakich klocków złożyć zmianę? | Katalog gotowych elementów |
| **AGENTS.md** (sekcja 7) | Gdzie to wszystko znaleźć? | Spis treści segregatora |

- ADR, zasady i prymitywy **niosą wiedzę**; AGENTS.md **prowadzi do niej** – dlatego stoi na końcu, gdy wiedzy jest już dużo.
- Pliki kontekstu **piszą i utrzymują agenci**, a ich treść pochodzi z rozmów z człowiekiem.
- Różne podejścia (ADR, zasady, kod opisujący produkt) mają ten sam cel: **większa autonomia agentów** – mniej pytań i lepsze decyzje.

---

## 4. Kontekst produktu - ADR

**ADR w kontekście produktu to folder `decisions/` z krótkimi zapisami decyzji w jednym formacie – agent czyta je przed kodowaniem, więc nie podejmuje tej samej decyzji od nowa i nie psuje funkcji zbudowanych z intencją, której nie widać w kodzie.**

**Cykl życia ADR:**

1. Człowiek omawia z agentem decyzję (np. wiele instancji triggera z różnymi credentials).
2. Agent czyta inne ADR-y i dokumenty architektury, proponuje rozwiązanie i otwarte pytania.
3. Człowiek odpowiada na pytania i zatwierdza kierunek.
4. Agent wypełnia szablon ADR.
5. Kolejny agent czyta ADR przed kodowaniem – zmiana pasuje do decyzji albo nowy ADR zastępuje stary (status `superseded`).

**Pola szablonu ADR:**

| Pole | Co zawiera |
|---|---|
| Numer · Tytuł · Status · Data | Status `accepted` albo `superseded` – zmieniamy zdanie i to jest w porządku |
| Kontekst | Sytuacja, tło, przypadek użycia, potrzeba użytkownika |
| Decyzja | Rozważane opcje, wybrana opcja i dlaczego |
| Konsekwencje | Co wynika z decyzji, także koszty |
| Wróć do decyzji, gdy | Warunek powrotu (exit criterion): koszt za wysoki, nowy mechanizm, nowa technologia lub framework |

**Przykład: ADR o enablements** (plik w `docs/contributing/decisions/`, numer, data i treść przykładowe):

```markdown
# 0042. Enablements – wiele instancji triggera
Status: accepted · Data: 2026-11-20

## Kontekst
Paczka ma trigger (e-mail, zdarzenie innej paczki, harmonogram). Użytkownik chce
włączyć ten sam trigger kilka razy, z różnymi credentials.

## Decyzja
Nowy prymityw `enablements`: trigger włączony z wybranymi credentials.
Jeden trigger może mieć wiele enablements.

## Konsekwencje
Istniejące triggery trzeba zmigrować (krok auto-enable).

## Wróć do decyzji, gdy
Liczba enablements na organizację spowolni dispatch triggerów.
```

**ADR w różnych zespołach:**

- **Z ADR** – ADR-y dobrze działają ze skillem do przepytywania (np. `/grill-with-docs`) przy podejmowaniu decyzji, także w zespole; bez nich agenci zmieniają albo usuwają funkcje, których intencji nie widać w kodzie.
- **Bez ADR** – przy bardzo dużej skali (np. 2 500+ PR-ów miesięcznie) rosnące archiwum decyzji **rozprasza agentów**; wtedy lepiej sprawdzają się zasady (sekcja 5).

> ADR to **decyzja z datą ważności**: chroni przed ciągłym wracaniem do tego samego tematu, ale nie jest święta – warunek powrotu mówi, kiedy ją zmienić.

| Ograniczenie | Rozwiązanie |
|---|---|
| Gdy archiwum ADR rośnie, agent czyta coraz więcej przeszłości, a nowe sytuacje i tak nie mają swojego ADR | **Zasady** (sekcja 5) – krótka, trwała wskazówka, jak decydować w każdej podobnej sytuacji |

---

## 5. Kontekst produktu - Zasady

**Zasady w kontekście produktu to zasady (sekcja 2) zapisane na stałe w repozytorium – każda na osobnej, celowo krótkiej stronie – więc agent stosuje je w każdym zadaniu, a nie tylko w wątku, w którym je podaliśmy.**

**Cechy dobrej zasady w repozytorium:**

- **Jedna zasada = jedna strona**, krótka, z linkami do powiązanej dokumentacji.
- **Wąska i ważna** – dotyczy właśnie tego codebase, a nie programowania w ogóle.
- **Powstaje z powtarzającego się problemu** – np. agent ciągle dodaje „fallback na wszelki wypadek”.
- Indeks zasad przydaje się głównie ludziom – agent zwykle od razu listuje pliki.

**Przykład: zasada cleanup** (plik z folderu zasad):

```markdown
# Cleanup
Gdy nowy sposób zastępuje stary, migracja nie jest skończona, dopóki stary nie zniknie.
Nie zostawiaj fallbacku „na wszelki wypadek”.
Powiązane: szablon PR – sekcje „Cleanup” i „Co usunąć”.
```

**Przykłady zasad i problemów, które usuwają:**

| Zasada | Problem bez zasady |
|---|---|
| **Cleanup** | Agent dodaje nowy mechanizm obok starego i codebase tylko rośnie |
| **Prompt w błędzie** | Użytkownik widzi błąd, ale nie może skopiować gotowego promptu dla swojego agenta |
| **Bez breaking changes** | Zmiana psuje kod pisany przez użytkowników platformy |

**Zasady jako trwała wskazówka (durable guidance):**

- Zasadę da się zamienić w coś trwalszego niż tekst: **skill**, **typy**, **projekt środowiska** i **samoweryfikację** agenta.
- To alternatywa dla archiwum decyzji (sekcja 4) – zamiast przeszłości agent dostaje kierunek.

**ADR a zasady w porównaniu:**

| | ADR (sekcja 4) | Zasady |
|---|---|---|
| Co zapisuje | Jedną decyzję w jej kontekście | Kierunek dla wielu decyzji |
| Rośnie z czasem | Tak – archiwum | Wolno – kilka wąskich stron |
| Ryzyko | Rozprasza agenta przy dużej skali | Za ogólna zasada niczego nie zmienia |
| Najlepiej gdy | Decyzja jest duża i łatwo ją podważyć | Ten sam problem wraca w wielu zadaniach |

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent wie, jak decydować, ale nie wie, jakie klocki już istnieją – więc pisze kolejną implementację tego samego | **Prymitywy** (sekcja 6) – lista klocków systemu z kodem i dokumentacją |

---

## 6. Kontekst produktu - Prymitywy

**Prymitywy w kontekście produktu to lista wszystkich klocków systemu, każdy z linkiem do kodu i dokumentacji – agent składa z nich zmianę, zamiast wymyślać nowy klocek.**

**Przykład: trzy implementacje tego samego** (combo box w PayPal):

- W jednej firmie były **trzy różne combo boxy** (pole z autouzupełnianiem), na różnych bibliotekach.
- Odpowiedzią był **jeden dobry prymityw** – biblioteka Downshift, której potem użyło wielu ludzi.
- Wniosek: gdy kilka implementacji tego samego nie stanie się wspólnym prymitywem, **będzie ich tylko więcej** – a agenci mnożą je szybciej niż ludzie.

**Przykład: plik `primitives.yaml` w Kody** (codebase ponad 1 mln linii):

| Miara | Wartość |
|---|---|
| Prymitywy | 58 |
| Grupy | 5 – surfaces (API, UI, serwer MCP), identity (logowanie, OAuth), assistants, runtime, storage |
| Inwarianty | 13 (np. izolacja danych per organizacja, allow-lista hostów integracji) |
| Długość pliku | 862 linie |

**Przykład: kształt jednego wpisu** (fragment `primitives.yaml`, nazwy przykładowe):

```yaml
- name: enablements
  group: identity
  purpose: Trigger paczki włączony z wybranymi credentials
  code:
    - src/enablements/
  docs:
    - docs/primitives/enablements.md
```

**Jak agent używa listy prymitywów:**

1. Prompt zadania mówi, których prymitywów dotyczy zmiana.
2. Agent otwiera `primitives.yaml` i od razu ma kod i dokumentację – bez ręcznego szukania.
3. Agent składa zmianę z istniejących prymitywów.
4. Gdy doda nowy klocek albo dokumentację, sam dopisuje wpis – plik utrzymują agenci.

**Prymitywy w praktyce:**

- **Każdy produkt ma własne prymitywy** – UI, backend, model danych; prymitywem jest też komponent UI i encja w modelu danych.
- **Łączenie prymitywów** – prawie takie same klocki warto połączyć albo dać im wspólnego rodzica (np. sekrety i credentials OAuth → prymityw `credentials` z wieloma rodzajami); czasem prostszy system to świadomie osobne klocki.
- **Kod jako opis produktu** – podobny efekt daje codebase, który sam opisuje kształt produktu (np. schematy Effect i Domain Driven Design).

> Prymitywy to **katalog gotowych elementów**: ekipa składa kuchnię z tego, co jest w katalogu, zamiast stolarować czwartą wersję tej samej szafki.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiedzy jest dużo (ADR, zasady, prymitywy), a wrzucenie jej całej do kontekstu kosztuje i rozprasza uwagę agenta | **AGENTS.md jako indeks** (sekcja 7) – agent otwiera tylko strony potrzebne w zadaniu |

---

## 7. Kontekst produktu - AGENTS.md

**AGENTS.md w kontekście produktu to krótki indeks (do 20 linii, pilnowanych w CI), który mówi agentowi, gdzie leży reszta wiedzy – agent otwiera tylko strony potrzebne w danym zadaniu.**

- AGENTS.md działa na innej osi niż sekcje 4–6: **nie niesie wiedzy, tylko do niej prowadzi**.
- Agenci lubią dopisywać do AGENTS.md wszystko – dlatego **CI odrzuca plik dłuższy niż 20 linii**.
- Mniej tekstu w kontekście to nie tylko mniejszy koszt – liczy się, **na co agent kieruje uwagę**.

**Co zawiera AGENTS.md:**

| Część | Po co |
|---|---|
| Czym jest projekt | Jedno-dwa zdania o produkcie |
| Lokalna bramka | Jedna komenda, którą każdy agent uruchamia przy zmianach |
| Linki | „Jeśli robisz X, zajrzyj tu” – zasady, ADR, prymitywy, weryfikacja |

**Przykład: AGENTS.md jako indeks** (plik `AGENTS.md`, nazwy ścieżek i komend przykładowe):

```markdown
# Kody
Platforma paczek z triggerami i asystentami dla organizacji.

Przed każdym commitem uruchom: `pnpm check`

- Zasady: docs/principles/
- Decyzje (ADR): docs/contributing/decisions/
- Prymitywy: primitives.yaml
- Weryfikacja zmian: skill `control-kody`
- Pull request: .github/pull_request_template.md
```

**Droga agenta od AGENTS.md do wiedzy:**

```
AGENTS.md ──link──► docs/principles/cleanup.md        (sekcja 5)
    │
    ├──link──► docs/contributing/decisions/0042-…md   (sekcja 4)
    │
    └──link──► primitives.yaml ──► kod i dokumentacja prymitywu   (sekcja 6)
```

> AGENTS.md to **spis treści segregatora**, a nie segregator – jeśli rośnie, ktoś wkłada do niego dokumenty zamiast linków.

| Ograniczenie | Rozwiązanie |
|---|---|
| Kontekst mówi agentowi, jak jest i jak decydować, ale nie mówi, co ma powstać w tym zadaniu – wymagania przychodzą od biznesu i klientów | **Porozumienie** (sekcja 8) – uzgodniony zakres, outcome, granice i dowód |

---

## 8. Porozumienie

**Porozumienie to uzgodnienie z agentem zakresu, outcome, granic i dowodu zamiast szczegółowej specyfikacji – a agent pomaga nam je wypracować.**

**Specyfikacja a porozumienie w porównaniu:**

| | Specyfikacja | Porozumienie |
|---|---|---|
| Co opisuje | Jak zrobić, krok po kroku | Co ma powstać i jak to udowodnimy |
| Kto pisze | Człowiek | Człowiek z agentem |
| Wiedza | Tylko nasza | Nasza + wiedza modelu i dostępny kontekst |
| Wynik | Jeden plan | Zestaw zadań, którymi agent zarządza, rozdzielając je innym agentom |

**Elementy porozumienia** (przykład: prywatność w kanałach z sekcji 2):

| Element | Pytanie | Przykład |
|---|---|---|
| **Zakres** | Czego dotyczy zmiana? | Odpowiedzi agenta w wiadomościach prywatnych, kanałach zespołu i kanałach z gośćmi |
| **Outcome** | Co zmieni się dla użytkownika? | Każdy odbiorca widzi tylko to, co go dotyczy |
| **Granice** | Czego nie robimy? | Nie zmieniamy uprawnień kanałów; powód nieobecności nie wychodzi poza wiadomość prywatną |
| **Dowód** | Jak udowodnimy wynik? (sekcja 11) | Scenariusze dla trzech rodzajów kanałów; zero wzmianek o powodzie poza wiadomością prywatną |

**Jak wypracować porozumienie:**

| Sposób | Co daje | Sekcja |
|---|---|---|
| **Widoczność systemu** | Widzimy, co mamy, co chcemy i czy porozumienie to oddaje | Sekcja 9 |
| **Sterowanie agentem** | Agent wydobywa wiedzę z wag i eksploruje kontekst | Sekcja 10 |

**Cel obu sposobów – myślenie systemowe:**

- Zbieramy jak najwięcej materiałów – nie po to, żeby je czytać, tylko żeby **agent miał więcej kontekstu**, także spoza naszych kompetencji.
- Szukamy **ślepych punktów**, **edge case'ów**, **second-order effects** i **ukrytych okazji**.
- Patrzymy na funkcję nie osobno, tylko na to, **jak łączy się z resztą produktu**.

> Porozumienie to **umowa z ekipą remontową**: zakres, efekt, czego nie ruszamy i jak odbierzemy pracę – a nie instrukcja, jak trzymać pędzel.

---

## 9. Porozumienie - Widoczność systemu

**Widoczność systemu w porozumieniu to pokazanie zmiany w formie innej niż ściana tekstu – wizualizacji, porównania, grafu albo labu – żeby człowiek i agent zobaczyli, czego zmiana dotyka i co uruchamia, zanim zacznie się praca.**

**Pytania, na które odpowiada widoczność systemu:**

- **Co mamy?** – obecny stan (drzewo plików, przepływ wywołań, ekran).
- **Co chcemy?** – stan docelowy (pseudokod, szkic UI).
- **Czy porozumienie to oddaje?** – różnica między nimi (diff, przepływ).

**Formy widoczności systemu:**

| Forma | Jak działa | Przykład |
|---|---|---|
| **Wizualizacje** | Rozmowa wizualna zamiast ściany tekstu – agent wybiera najmniejszy widok, który wyjaśnia sprawę | Skill `/show-me` (HumanLayer); modele od Opus 5.5 świetnie przedstawiają kontekst wizualnie |
| **Porównania** | Zestawienie „teraz” i „proponowane” obok siebie | Logika backendu, zrzuty ekranu, interaktywne komponenty z design systemu lub storybooka |
| **Grafy i diagramy** | Warstwowy graf w HTML: przejście od ogólnych pojęć do szczegółów; stan strony mówi agentowi, na czym się skupiamy | Codebase jako moduły → miejsca → pojedynczy węzeł z połączeniami |
| **Lab** | Miejsce, w którym **doświadczamy** wyniku i bardzo szybko iterujemy; może mieć wbudowanego agenta | Pojedynczy `lab.html`, osobna aplikacja albo moduł `/lab` |

**Grafy i lab w praktyce:**

- **Framework grafu** najlepiej zaprojektuje flota agentów, dopasowując go do rodzaju danych; warto go kilka razy poprawić, żeby nadawał się do wielokrotnego użycia.
- **Lab agents-first** – lab zapisuje artefakty (wyniki uruchomień, transkrypcje, zrzuty ekranu), więc agent dostaje z niego szybki feedback i kontekst.

**Pętla labu** (przykład: lab prywatności kanałów):

```
Agent kodujący ──zmienia prompt──► Lab (wbudowany agent, scenariusz w sekundach) ──zapisuje──► Artefakty
      ▲                                    │                                                  (runs/0014.json,
      │                                    ▼                                                   transcript.md,
      │                             My: próbujemy wyniku                                       screenshot.png)
      │                                                                                             │
      └─────────────────────────────────────────── czyta artefakty ─────────────────────────────────┘
```

> Lab to **makieta mieszkania w skali 1:1**: zamiast czytać opis kuchni, wchodzimy do niej i od razu widzimy, że szafka zasłania okno.

| Ograniczenie | Rozwiązanie |
|---|---|
| Narzędzie pokazuje system, ale samo nie daje porozumienia – potrzebny jest zestaw zadań, a agent musi najpierw wydobyć to, co wie i co jest w kontekście | **Sterowanie agentem** (sekcja 10) – techniki, które ładują wiedzę modelu i każą eksplorować kontekst |

---

## 10. Porozumienie - Sterowanie agentem

**Sterowanie agentem w porozumieniu to stosowanie technik generalized steering (S01E01), które każą agentowi załadować wiedzę z wag i przeszukać dostępny kontekst, zanim powstanie zestaw zadań.**

**Techniki sterowania agentem:**

| Technika | Jak działa | Na czym się opiera |
|---|---|---|
| **Oczywiste pytania** | Pytamy o to, co już wiemy, żeby wiedza trafiła do wątku; potem prosimy o listę modułów, funkcji, pojęć i uruchamiamy subagenty, które wchodzą głębiej | Self-querying |
| **Parafraza** | Dyktujemy wszystko, co wiemy o celu; agent przeformułowuje to i wzbogaca dostępnym kontekstem | Meta-pytania |
| **Dzielenie i scalanie** | Najpierw szeroka eksploracja, potem połączenie trafnych wyników – kilka razy | Tree of thoughts |
| **Modele mentalne** | Agent eksploruje przez brzytwę Ockhama, myślenie od pierwszych zasad, second-order thinking, inwersję | Wiedza z wag |

**Przykład: parafraza** (prompt po podyktowaniu celu):

```
Przeformułuj to, co właśnie powiedziałem, własnymi słowami.
Uzupełnij to tym, co znajdziesz w ADR-ach, zasadach i primitives.yaml.
Wypisz, czego nie powiedziałem, a co wynika z kontekstu.
```

**Od zabawy do automatu:**

1. Zostajemy ciekawi i „bawimy się” z agentem, aż wynik nas zadowoli.
2. Po drodze wyciągamy zasady, które działają.
3. Gdy proces jest pewny, agenci grają sami ze sobą (self-play).

| Ograniczenie | Rozwiązanie |
|---|---|
| Uzgodniony zakres, outcome i granice nic nie znaczą, jeśli wyniku nie da się udowodnić bez oszukiwania i bez czytania każdej zmiany | **Ewaluacja** (sekcja 11) – ustalamy, jak wynik zostanie udowodniony |

---

## 11. Ewaluacja

**Ewaluacja to zaprojektowanie dowodu: ustalenie, jak agent udowodni, że wynik zgadza się z porozumieniem, i zapewnienie mu wiedzy i narzędzi, żeby to zrobić – tak budujemy zaufanie bez czytania każdej zmiany.**

**Co uwzględnić przy projektowaniu dowodu:**

| Czynnik | Co uwzględnić |
|---|---|
| **Możliwości modeli** | Dobrze piszą kod, używają narzędzi, widzą wzorce w danych multimodalnych; testują w dynamicznych scenariuszach i zbierają materiał dowodowy: logi, pomiary, zrzuty ekranu, nagrania |
| **Ograniczenia modeli** | Gubią szczegóły, nie śledzą wielu zmiennych i instrukcji naraz, nie są konsekwentne, nie wiedzą o tym, czego nie ma w kontekście |
| **Zasoby** | Modele kosztują pieniądze i czas; kompilacja, sandboxy czy emulacja wymagają sprzętu → sprawdzamy tylko to, co naprawdę ważne |
| **Narzędzia, które mamy** | Lintery, type checkery, kompilatory, testy jednostkowe, środowisko deweloperskie, konta testowe, maszyny dla agentów |
| **Narzędzia, których potrzebujemy** | Gdy coś blokuje agentowi weryfikację, najpierw budujemy mu narzędzie (sekcja 12), np. środowisko testowe albo zdalną maszynę czy przeglądarkę |
| **Metryki** | Mają oddawać rzeczywistość – np. UI mierzymy w kodzie, bo LLM na zrzucie ekranu nie widzi szczegółów; przy zmianie w bazie patrzymy na historię mutacji rekordów |
| **Definicja sukcesu** | Bez niej agent idzie za daleko albo nie dość daleko – np. buduje feature flagi, backfille czy zabezpieczenia, które w tym produkcie nie mają sensu |
| **Definicja porażki** | Kiedy dobry jakościowo materiał dowodowy i tak oznacza porażkę – zależy od kontekstu, więc agent sam tego nie zgadnie |

**Przykład: dowód dla prywatności kanałów** (sekcje 2 i 8):

| | Przykład |
|---|---|
| Metryka | Liczba wzmianek o powodzie nieobecności w kanale zespołu i kanale z gośćmi – liczona w kodzie |
| Sukces | Każdy z trzech rodzajów kanałów dostaje właściwą ilość kontekstu |
| Porażka | Choć jedna wzmianka o wizycie u lekarza poza wiadomością prywatną, nawet gdy reszta odpowiedzi jest poprawna |

**Zasady ewaluacji:**

- **Co da się sprawdzić deterministycznie, sprawdzamy kodem** – chyba że mamy mocny powód, by robić inaczej.
- Ewaluacja jest droga do zbudowania i do powtarzania, więc część pracy to **wyciąganie ogólnych narzędzi i skilli**, które da się użyć ponownie.

> Ewaluacja to **warunki odbioru zapisane przed remontem**: inspektor wie z góry, co mierzy i kiedy odrzuca pracę – nie zgaduje na miejscu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent wie, co ma udowodnić, ale nie ma czym – nie uruchomi aplikacji, nie zaloguje się, nie przetestuje wdrożenia | **Narzędzia weryfikacji** (sekcja 12) – skill i CLI, którymi agent sam sprawdza swoją pracę |

---

## 12. Narzędzia weryfikacji

**Narzędzia weryfikacji to skille i CLI, którymi agent sam sprawdza swoją pracę tak, jak dawniej robił to programista – a agent rozbudowuje je, gdy trafia na przeszkodę.**

**Jak weryfikował programista i czego potrzebuje agent:**

| Programista przed agentami | Odpowiednik dla agenta |
|---|---|
| Testy jednostkowe i integracyjne, TDD | Te same testy w lokalnej bramce (sekcja 7) |
| Ręczne klikanie w aplikacji, uruchamianie komend | CLI do sterowania aplikacją (np. Control Kody) – nie tylko computer use |
| Skrypt seedujący bazę | Komenda, która ustawia aplikację w potrzebnym stanie |
| Storybook z komponentami | Mapa funkcji: gdzie jest kod, jak działa, jak to przetestować ręcznie |
| Sprawdzenie na stagingu | Testy na preview deploy konkretnego PR-a |

**Elementy weryfikacji w Kody:**

- **Control Kody** – skill i wbudowane CLI do weryfikacji (np. komendy `doctor`, `dev`, `login`, `request`); większość komend dopisali agenci.
- **Friction log** – miejsce, w którym agent zgłasza utrudnienie („trudno było to przetestować”); zgłoszenia zamieniają się w nowe funkcje CLI.
- **Mapa funkcji** (feature map) – opis, gdzie w kodzie są funkcje i jak je przetestować.
- **Oczekiwanie weryfikacji** – dokumentacja mówi wprost, że agent **ma** zweryfikować pracę, i jak to zrobić.

**Pętla friction logu:**

```
Agent (zadanie) ──weryfikuje pracę──► Control Kody (skill + CLI)
      │                                        ▲
      │ zgłasza: „trudno to przetestować”      │ dopisuje komendę
      ▼                                        │
Friction log ──── bierze zgłoszenie ────► Agent (poprawka)
```

**Weryfikacja zmiany krok po kroku:**

1. Lokalna bramka i testy jednostkowe.
2. Control Kody w lokalnej przeglądarce i przez CLI, na danych z seeda.
3. Otwarcie PR z opisem testów (sekcja 13).
4. Testy na preview deploy – agent z własnej maszyny sprawdza wdrożoną wersję.
5. Utrudnienia po drodze trafiają do friction logu.

> Narzędzia weryfikacji to **przyrządy pomiarowe ekipy**: bez poziomicy i miernika ekipa może tylko powiedzieć „chyba równo”.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zweryfikowana zmiana musi trafić do review w formie, którą człowiek i reviewer AI szybko zrozumieją, a nie jako lista zmienionych plików | **Pull request** (sekcja 13) – szablon, który zaczyna się od intencji |

---

## 13. Pull request

**Pull request to protokół odbioru pracy agenta według stałego szablonu – zaczyna się od intencji, a nie od listy zmian, żeby człowiek i reviewer AI od razu wiedzieli, po co zmiana powstała i ile ryzyka niesie.**

**Pola szablonu PR:**

| Pole | Co zawiera |
|---|---|
| **Intencja** | Cel zmiany: co chcemy osiągnąć i jaki ma być outcome |
| **Drzwi** | One-way door albo two-way door |
| **Cleanup** | Czy po zmianie trzeba coś posprzątać (zasada cleanup, sekcja 5) |
| **Co usunąć** | Co zniknie, gdy cleanup się skończy |
| **Dlaczego** | Co w intencji wymaga tej zmiany |
| **Podsumowanie** | Kilka krótkich punktów: co się zmieniło |
| **Powiązane issues** | `Closes`, `Fixes`, `Resolves` albo samo odwołanie |
| **Testy** | Jak zweryfikowano pracę (sekcja 12) |
| **Zmiany systemu** | Opcjonalne dla zmian nietrywialnych – w praktyce prawie zawsze (sekcja 14) |

**Drzwi i cleanup:**

- **Two-way door** – zmiana tania do odwrócenia (np. przeniesienie strony w inne miejsce).
- **One-way door** – zmiana droga do odwrócenia: dane zapisane w bazie, publiczny kontrakt API, migracja usuwająca dane → wysokie ryzyko, dokładniejsze review.
- **Cleanup** – agenci lubią rozbudowywać codebase, więc usuwanie musi być jawne; długą migrację śledzi issue na GitHubie, a osobny agent co tydzień szuka kodu do usunięcia.

**Przykład: opis prostego PR według szablonu** (zmniejszenie przycisku kopiowania):

```markdown
## Intencja
Przycisk kopiowania w bloku kodu ma mniej zasłaniać kod.

## Drzwi
Two-way door – łatwo odwrócić.

## Cleanup
Nie dotyczy.

## Dlaczego
Przycisk zasłaniał końcówki długich linii.

## Podsumowanie
- Przycisk kopiowania w bloku kodu jest o połowę mniejszy.

## Powiązane issues
Closes #812

## Testy
- Testy jednostkowe.
- Lokalna przeglądarka: blok kodu w czacie i w dokumentacji.
```

> Szablon PR to **protokół odbioru**: najpierw „po co i jakie ryzyko”, dopiero potem „co zrobiono” – reviewer wie, na co patrzeć.

| Ograniczenie | Rozwiązanie |
|---|---|
| Podsumowanie i diff mówią, co zmieniło się w kodzie, ale nie pokazują, co zmieniło się w systemie – przy dużej zmianie trzeba by i tak czytać kod | **Zmiany systemu** (sekcja 14) – mapa prymitywów, których dotyka zmiana, i przepływ zmiany |

---

## 14. Zmiany systemu

**Zmiany systemu to ostatnia część opisu PR, która pokazuje, jakie prymitywy (sekcja 6) zmiana dodaje, rozszerza, składa albo usuwa, z poziomem ryzyka i diagramem przepływu – dzięki niej robimy review systemu, a nie kodu.**

**Elementy zmian systemu:**

- **Prymitywy** – każdy z grupą z `primitives.yaml` i rodzajem zmiany.
- **Ryzyko** – np. wysokie, gdy zmiana dodaje prymityw albo jest one-way door.
- **Przepływ zmiany** – diagram sekwencji: kto co wywołuje.

**Przykład: zmiany systemu w PR o enablements** (ADR z sekcji 4):

```
Zmiany systemu · nowy prymityw · ryzyko: wysokie

  + enablements          identity   dodany
  ~ D1 app database      storage    rozszerzony – nowe tabele
  ○ RBAC                 identity   złożony (compose)
  ○ org access grants    identity   złożony (compose)
```

**Przykład: przepływ zmiany – migracja enablements** (diagram sekwencji z PR):

```
Admin (RBAC)                         Enablements
     │                                    │
     │──── migrate: dry run ─────────────►│
     │──── migrate: notify ──────────────►│
     │──── migrate: apply (auto-enable) ─►│
     │                                    │
```

**Review kodu a review systemu:**

| | Review kodu | Review systemu |
|---|---|---|
| Na co patrzymy | Linie w diffie | Prymitywy i przepływ |
| Pytanie | Czy kod jest poprawny? | Czy system daje użytkownikowi outcome, którego chcemy? |
| Kto sprawdza szczegóły | Człowiek | Testy, weryfikacja agenta (sekcja 12), reviewer AI |

> Z właściwymi prymitywami i systemem, który daje oczekiwany outcome, wystarczy **krótka rozmowa i jedna decyzja** – agenci zbudują właściwą rzecz za pierwszym razem.

---

## 15. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Przekładanie intencji | Gdy agent potrafi więcej niż my, mówimy mu **czego potrzebujemy, czym się kierować i jak udowodni wynik**, a nie jak ma to zrobić. |
| 2. Intencja | **Zasada z powodem** daje agentowi kierunek i pozwala mu obsłużyć sytuacje, których **reguła** nie przewidziała. |
| 3. Kontekst produktu | Z kodu agent zna tylko **obecny stan** – kierunek, decyzje i klocki produktu trzeba zapisać tak, żeby **sam je znalazł**. |
| 4. Kontekst produktu - ADR | **ADR** chroni przed podejmowaniem tej samej decyzji od nowa, a **warunek powrotu** mówi, kiedy ją zmienić. |
| 5. Kontekst produktu - Zasady | **Krótka zasada na osobnej stronie** usuwa powtarzający się problem (np. fallback zamiast cleanup) bez rosnącego archiwum. |
| 6. Kontekst produktu - Prymitywy | **Lista prymitywów z kodem i dokumentacją** sprawia, że agent **składa** zmianę z klocków zamiast pisać kolejną implementację. |
| 7. Kontekst produktu - AGENTS.md | **AGENTS.md to indeks do 20 linii**, a nie magazyn wiedzy – agent otwiera tylko to, czego potrzebuje. |
| 8. Porozumienie | Zamiast specyfikacji **porozumienie: zakres, outcome, granice i dowód**, wypracowane razem z agentem. |
| 9. Porozumienie - Widoczność systemu | **Wizualizacje, porównania, grafy i lab** pokazują, czego zmiana dotyka, **zanim zacznie się praca**. |
| 10. Porozumienie - Sterowanie agentem | **Oczywiste pytania, parafraza, dzielenie i scalanie, modele mentalne** wydobywają wiedzę modelu i kontekst. |
| 11. Ewaluacja | Bez **dowodu** porozumienie nic nie znaczy; co da się sprawdzić **deterministycznie**, sprawdzamy kodem. |
| 12. Narzędzia weryfikacji | Agent potrzebuje **własnych narzędzi weryfikacji**, które sam rozbudowuje przez **friction log**. |
| 13. Pull request | PR zaczyna się od **intencji i rodzaju drzwi**, a jawny **cleanup** nie pozwala codebase tylko rosnąć. |
| 14. Zmiany systemu | **Zmiany systemu** pozwalają robić **review systemu, a nie kodu**. |
| Całość | Agenci budują właściwą rzecz za pierwszym razem dzięki **systemowi** (intencja, kontekst, porozumienie, dowód), a nie dzięki **wielkiej specyfikacji**. |

---

## 16. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Przekładanie intencji | Co mówimy agentowi zamiast instrukcji „jak”? | Czego potrzebujemy, jakimi zasadami ma się kierować i jak udowodni wynik |
| 1. Przekładanie intencji | Na co człowiek poświęca większość pracy z agentami? | Na opisywanie intencji i dawanie feedbacku |
| 1. Przekładanie intencji | Czy odpowiedzialność za wynik można oddać agentowi? | Nie – przełożenie wymagań biznesu na pracę agentów i odpowiedzialność zostają przy człowieku |
| 2. Intencja | Czym zasada różni się od reguły? | Reguła wyznacza jedną ścieżkę, zasada obszar, w którym agent sam wybiera najlepszą drogę |
| 2. Intencja | Po co podawać powód zasady? | Agent widzi szerszy obraz i sam dopasowuje się do granic, których nie wypisaliśmy (np. goście w kanale) |
| 3. Kontekst produktu | Czego agent nie wyczyta z kodu? | Kierunku produktu, wcześniejszych decyzji, planów zespołu i celów biznesowych |
| 3. Kontekst produktu | Jakie elementy składają się na kontekst produktu? | ADR, zasady, prymitywy i AGENTS.md jako indeks do nich |
| 4. Kontekst produktu - ADR | Czym jest ADR? | Krótkim zapisem decyzji: kontekst, decyzja, konsekwencje i warunek powrotu |
| 4. Kontekst produktu - ADR | Po co w ADR warunek powrotu? | Żeby decyzja nie była święta – mówi, kiedy do niej wrócić |
| 4. Kontekst produktu - ADR | Kiedy ADR-y mogą szkodzić? | Przy bardzo dużej skali rosnące archiwum rozprasza agentów |
| 5. Kontekst produktu - Zasady | Jak zapisać zasadę w repozytorium? | Jedna zasada na krótkiej stronie, wąska, z linkami do powiązanej dokumentacji |
| 5. Kontekst produktu - Zasady | Jaki problem usuwa zasada cleanup? | Agent nie zostawia starego mechanizmu „na wszelki wypadek” – migracja kończy się usunięciem starego |
| 5. Kontekst produktu - Zasady | ADR czy zasady? | ADR dla dużych decyzji w ich kontekście, zasady dla problemów, które wracają w wielu zadaniach |
| 6. Kontekst produktu - Prymitywy | Czym jest prymityw? | Ogólnym klockiem systemu, z którego agent składa zmiany zamiast pisać nową implementację |
| 6. Kontekst produktu - Prymitywy | Co zawiera wpis w liście prymitywów? | Nazwę, grupę, cel oraz linki do kodu i dokumentacji |
| 6. Kontekst produktu - Prymitywy | Co zrobić z prawie identycznymi prymitywami? | Połączyć je albo dać im wspólnego rodzica (np. `credentials`), chyba że osobne są prostsze |
| 7. Kontekst produktu - AGENTS.md | Co powinien zawierać AGENTS.md? | Czym jest projekt, lokalną bramkę i linki do reszty dokumentacji |
| 7. Kontekst produktu - AGENTS.md | Jak pilnować, żeby AGENTS.md nie urósł? | Sprawdzenie w CI, które odrzuca plik dłuższy niż 20 linii |
| 8. Porozumienie | Czym porozumienie różni się od specyfikacji? | Opisuje zakres, outcome, granice i dowód, a nie kroki; powstaje razem z agentem |
| 8. Porozumienie | Czego szukamy, wypracowując porozumienie? | Ślepych punktów, edge case'ów, second-order effects i ukrytych okazji |
| 9. Porozumienie - Widoczność systemu | Jakie są formy widoczności systemu? | Wizualizacje, porównania, grafy i diagramy, lab |
| 9. Porozumienie - Widoczność systemu | Czym lab różni się od wizualizacji? | W labie doświadczamy wyniku i iterujemy w sekundach, a agent czyta jego artefakty |
| 10. Porozumienie - Sterowanie agentem | Jakie techniki sterowania agentem pomagają w porozumieniu? | Oczywiste pytania, parafraza, dzielenie i scalanie, modele mentalne |
| 10. Porozumienie - Sterowanie agentem | Po co pytać agenta o rzeczy, które znamy? | Żeby wiedza trafiła do wątku; potem subagenty wchodzą głębiej |
| 11. Ewaluacja | Co trzeba ustalić, projektując dowód? | Możliwości i ograniczenia modeli, zasoby, narzędzia, metryki, definicję sukcesu i porażki |
| 11. Ewaluacja | Dlaczego LLM nie wystarczy do oceny UI ze zrzutu ekranu? | Nie widzi szczegółów – pomiary trzeba robić w kodzie |
| 11. Ewaluacja | Po co definicja sukcesu? | Bez niej agent idzie za daleko (np. zbędne feature flagi) albo nie dość daleko |
| 12. Narzędzia weryfikacji | Jakie narzędzia weryfikacji potrzebuje agent? | Odpowiedniki tego, czego używał programista: testy, CLI do sterowania aplikacją, seed bazy, mapę funkcji, testy na preview deploy |
| 12. Narzędzia weryfikacji | Czym jest friction log? | Miejscem, w którym agent zgłasza utrudnienia; zgłoszenia zamieniają się w poprawki narzędzi |
| 13. Pull request | Od czego zaczyna się opis PR? | Od intencji – po co zmiana i jaki outcome |
| 13. Pull request | Czym różni się one-way door od two-way door? | One-way door drogo odwrócić (dane, publiczne API, migracja usuwająca dane), two-way door – tanio |
| 13. Pull request | Po co w PR pole cleanup? | Żeby usuwanie starego kodu było jawne i codebase nie rósł bez końca |
| 14. Zmiany systemu | Co pokazują zmiany systemu w PR? | Prymitywy dodane, rozszerzone, złożone lub usunięte, ryzyko i diagram przepływu |
| 14. Zmiany systemu | Dlaczego zmiany systemu ułatwiają review? | Człowiek ocenia system i outcome, a szczegóły kodu sprawdzają testy i reviewerzy AI |
