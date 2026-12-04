# S01E04 – Praca z harnessami AI

## Spis treści

- [Opis](#opis)
- [1. Harness](#1-harness)
- [2. Wybór harnessu](#2-wybór-harnessu)
- [3. Setup niezależny od harnessu](#3-setup-niezależny-od-harnessu)
- [4. Prostota setupu](#4-prostota-setupu)
- [5. Self-management](#5-self-management)
- [6. Workery](#6-workery)
- [7. Koordynator i workery](#7-koordynator-i-workery)
- [8. Dobór modelu](#8-dobór-modelu)
- [9. Praca w zespole](#9-praca-w-zespole)
- [10. Praca w zespole - Wspólne zasoby](#10-praca-w-zespole---wspólne-zasoby)
- [11. Praca w zespole - Wewnętrzna baza wiedzy](#11-praca-w-zespole---wewnętrzna-baza-wiedzy)
- [12. Praca w zespole - Stack narzędzi](#12-praca-w-zespole---stack-narzędzi)
- [13. Praca w zespole - Automatyczne workflow](#13-praca-w-zespole---automatyczne-workflow)
- [14. Wnioski](#14-wnioski)
- [15. Pytania](#15-pytania)

---

## Opis

**Cel wykładu:** zbudować dobry system pracy z harnessami – taki, w którym nie gonimy każdej nowości, harness łatwo wymienić, a agenci sami zarządzają sobą i innymi agentami, także w zespole i w tle.

> **Samochód** (harness, sekcja 1) zmienia się co kilka tygodni, więc **wybieramy go z głową** (sekcja 2), **bagaż pakujemy tak, żeby przełożyć go do każdego auta** (sekcja 3) i **nie przerabiamy auta na siłę** (sekcja 4). Potem z kierowcy stajemy się **dyspozytorem floty**: auto samo ustawia sobie fotel i lusterka (sekcja 5), wysyła w trasę kolejne auta (sekcja 6), a dyspozytornia pilnuje zleceń (sekcja 7). Do każdej trasy dobieramy **auto i paliwo** (sekcja 8). Na końcu **flota firmowa**: wspólny bagaż, wspólna mapa, dobre drogi i **kursy bez kierowcy** (sekcje 9–13).

**Jak łączą się sekcje:**

- **1. Harness → 2. Wybór harnessu** – harnessów, modeli i funkcji przybywa co kilka tygodni, więc potrzebujemy zasad, żeby wybrać harness bez gonienia każdej nowości.
- **2. Wybór harnessu → 3. Setup niezależny od harnessu** – zasady mówią, że harness zmienimy, gdy pojawi się funkcja krytyczna, więc setup musi dać się przenieść.
- **3. Setup niezależny od harnessu → 4. Prostota setupu** – przenośny setup nadal może być przeładowany, a nadmiar logiki wokół agenta psuje wyniki modelu.
- **4. Prostota setupu → 5. Self-management** – prosty setup nadal konfigurujemy ręcznie i pilnujemy każdego agenta osobno, więc oddajemy to agentowi.
- **5. Self-management → 6. Workery** – agent, który zarządza sobą, może też uruchamiać kolejne instancje, czyli workery.
- **6. Workery → 7. Koordynator i workery** – samo uruchomienie workera to za mało: agenci muszą wymieniać informacje, znać zasady i zgłaszać koniec pracy.
- **7. Koordynator i workery → 8. Dobór modelu** – workery dostają zadania o różnej trudności, a koordynator może każdemu dobrać model i poziom reasoning.
- **8. Dobór modelu → 9–13. Praca w zespole** – znamy setup jednej osoby, więc pytamy, jak dzielić go w zespole: zasoby, baza wiedzy, narzędzia, a na końcu agenty działające w tle bez nikogo przy klawiaturze.

---

## 1. Harness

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

## 2. Wybór harnessu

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

### Wybór harnessu według rodzaju

**Wybór harnessu według rodzaju to podział według tego, ile chcemy skonfigurować sami, a ile dostać gotowe.**

**Rodzaje harnessów:**

| Rodzaj | Przykłady | Dla kogo |
|---|---|---|
| **Harness do głębokiej konfiguracji** | OpenCode, Pi, DeepSeek Agent | Chcemy dopasować setup na najniższym poziomie |
| **Harness „z pudełka”** | Cursor, Devin, Dots | Chcemy jak najwięcej gotowe, w tym cloud agents i orkiestrację |

### Warstwa zarządzania agentami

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

## 3. Setup niezależny od harnessu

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

### Asystent a control plane i harness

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

## 4. Prostota setupu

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

## 5. Self-management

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

## 6. Workery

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

## 7. Koordynator i workery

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

## 8. Dobór modelu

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

## 9. Praca w zespole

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

## 10. Praca w zespole - Wspólne zasoby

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

## 11. Praca w zespole - Wewnętrzna baza wiedzy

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

## 12. Praca w zespole - Stack narzędzi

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

## 13. Praca w zespole - Automatyczne workflow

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

## 14. Wnioski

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

## 15. Pytania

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
