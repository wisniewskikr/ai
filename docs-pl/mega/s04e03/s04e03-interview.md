# S04E03 – Orkiestracja autonomicznych zespołów agentów i agenci domenowi

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Orkiestracja](#1-orkiestracja)
- [2. Orkiestracja - Organizacja](#2-orkiestracja---organizacja)
- [3. Orkiestracja - Koordynacja](#3-orkiestracja---koordynacja)
- [4. Orkiestracja - Routing i równoległość](#4-orkiestracja---routing-i-równoległość)
- [5. Orkiestracja - Nadzór](#5-orkiestracja---nadzór)
- [6. Agent domenowy](#6-agent-domenowy)
- [7. Agent domenowy - Pamięć](#7-agent-domenowy---pamięć)
- [8. Agent domenowy - Hook ścieżek](#8-agent-domenowy---hook-ścieżek)
- [9. Agent domenowy - Konsultacja](#9-agent-domenowy---konsultacja)
- [10. Agent domenowy - Glosariusz](#10-agent-domenowy---glosariusz)
- [11. Agent domenowy - Scenario checks](#11-agent-domenowy---scenario-checks)
- [12. Kontrakty agentów](#12-kontrakty-agentów)
- [13. Wnioski](#13-wnioski)
- [14. Pytania](#14-pytania)

---

## Opis

**Cel wykładu:** nauczyć się kształtować system, który sam organizuje, koordynuje i nadzoruje zespół agentów – i zastosować te zasady w repozytorium przez agentów domenowych, którzy wnoszą wiedzę z historii projektu do jednej piszącej Main.

> Najpierw **zarządzanie szpitalem** (orkiestracja, sekcja 1): **lekarze zbierani pod konkretnego pacjenta** (organizacja, sekcja 2), **jeden dyżurny, z którym rozmawiamy, i karty w teczkach pacjentów** (koordynacja, sekcja 3), **tablica stanu oddziałów i skierowania** (routing i równoległość, sekcja 4) oraz **ordynator, który przegląda dokumentację** (nadzór, sekcja 5). Potem jeden oddział z bliska: **lekarz prowadzący, który jako jedyny wypisuje zlecenia** (Main), i **konsultanci oddziałowi** (agenci domenowi, sekcja 6), którzy **znają historię chorób z sygnaturami** (pamięć, sekcja 7), **odzywają się, gdy lekarz wchodzi na ich oddział** (hook ścieżek, sekcja 8), **zbierają się na konsylium, a decyzję zostawiają nam** (konsultacja, sekcja 9), **trzymają słownik terminów oddziału** (glosariusz, sekcja 10) i **zdają egzamin po każdej zmianie procedur** (scenario checks, sekcja 11). Na końcu **zakresy obowiązków całego personelu** (kontrakty agentów, sekcja 12).

---

## Słownik pojęć

1. **Harness** – program, który obudowuje model: składa kontekst, wykonuje narzędzia i prowadzi pętlę agenta (S01E01).
2. **Worker** – osobna sesja agenta spawnowana dynamicznie, z własną konfiguracją i pętlą; to rodzaj instancji, a nie rola w zespole – sekcje 2–3.
3. **Agent krótkotrwały** (short-lived agent) – worker uruchomiony do jednego zadania, który oddaje wynik rodzicowi i kończy pracę, np. gatherer z S04E02 – sekcje 2 i 6.
4. **Szablon** (template) – gotowa konfiguracja workera albo jej komponenty (instrukcje, zasoby, relacje), z których rodzic składa nową instancję – sekcja 2.
5. **Spawnowanie** – utworzenie nowej instancji workera z konfiguracją; obudowuje handoff, czyli przekazanie zadania z kontekstem – sekcja 2.
6. **Koordynator** – worker, który spawnuje inne instancje i zbiera ich wyniki – sekcja 3.
7. **Wykonawca** – worker, który sam wykonuje pracę i raportuje wynik; ten sam rodzaj instancji co koordynator, tylko w innej roli – sekcja 3.
8. **Hook** – kod uruchamiany przez harness przy zdarzeniu (np. przed tool callem, przed odczytem pliku, przed końcem sesji), który dodaje kontekst albo blokuje akcję – sekcje 2, 4 i 8.
9. **Developer message** – wiadomość od systemu (nie od użytkownika) wstrzykiwana do wątku agenta, np. ze stanem innych sesji – sekcja 4.
10. **Kolizja równoległych pisarzy** – konflikt, gdy kilku agentów naraz zmienia ten sam kod i każdy robi założenia, których inni nie widzą – sekcje 4 i 9.
11. **Main** – główna rozmowa z jednym zadaniem (S04E01); w buildzie Johna jedyny agent, który pisze kod – sekcje 6–12.
12. **Agent domenowy** (Domain Agent) – mały ekspert, który jest właścicielem jednej części kodu, nosi jej pamięć i doradza Main – sekcje 6–11.
13. **Lab** – izolowana kopia workspace'u, w której osobny agent testuje narzędzie albo agenta z zewnątrz (S04E01) – sekcje 8, 9 i 11.
14. **Paragon** (receipt) – referencja przy wpisie w pamięci: commit, issue, zgłoszenie użytkownika albo co najmniej data – sekcje 7 i 9.
15. **Kolizja domen** – sprzeczność między regułami dwóch agentów domenowych, którą odsłania dopiero funkcja przecinająca oba obszary – sekcja 9.
16. **Pull i push** – pull: agent działa, gdy go poprosimy; push: zdarzenie samo budzi agenta – sekcje 8 i 12.
17. **Prompt injection** – polecenie ukryte w danych (np. w requeście z zewnątrz), które model może wykonać, bo instrukcja i dane to dla niego ten sam tekst – sekcja 12.

---

## 1. Orkiestracja

**Orkiestracja zespołu agentów to kształtowanie całego systemu, który buduje oprogramowanie, a nie tylko zarządzanie i podejmowanie decyzji – agenci robią prawie całą implementację, więc naszą pracą staje się struktura wokół nich.**

**Zmiana naszej roli:**

- **Poziom wyżej** – przechodzimy od budowania oprogramowania do budowania systemu, który buduje oprogramowanie (fabryka oprogramowania).
- **Szersza wiedza** – patrzymy na system z szerokiej i wąskiej perspektywy; potrzebujemy szerokiej wiedzy i umiejętności szybkiej nauki.
- **Wiedza o budowaniu agentów** – orkiestracja jej wymaga, nawet jeśli nie budujemy agentów od zera (np. warstwa możliwości z S04E02, projekt limen).
- **Brak jednego wzorca** – jak w organizacjach, za dużo zmiennych; mamy praktyki, które **zwiększają szansę** na dobry wynik.
- **Modele i odpowiedzialność** – system zależy głównie od możliwości modeli, więc używamy najlepszych, jakie się da; odpowiedzialność za oprogramowanie zostaje przy nas.

**Obszary orkiestracji:**

| Obszar | Pytanie | Sekcja | W buildzie Johna |
|---|---|---|---|
| **Organizacja** | Kto jest w zespole i jak powstaje? | Sekcja 2 | Agent domenowy jako rola z ograniczonym zakresem (sekcja 6), kontrakty agentów (sekcja 12) |
| **Koordynacja** | Jak agenci współpracują i jak docierają do nas? | Sekcja 3 | Konsultacja dwóch agentów domenowych przed edycją (sekcja 9) |
| **Routing i równoległość** | Jak dopasować pracę do agenta i co agent musi wiedzieć? | Sekcja 4 | Hook ścieżek: routing po ścieżce pliku (sekcja 8); jeden pisarz zamiast wielu |
| **Nadzór** | Gdzie zostaje nasze miejsce i jak widzimy, co się dzieje? | Sekcja 5 | Review właścicieli i scenario checks (sekcja 11) |

> Agenci budują oprogramowanie, a my budujemy **system, który buduje oprogramowanie**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, że mamy kształtować system, ale nie wiemy, z kogo składa się zespół agentów i jak go zbudować | **Organizacja** (sekcja 2) – dynamiczny zespół workerów składanych z szablonów |

---

## 2. Orkiestracja - Organizacja

**Organizacja w orkiestracji to struktura zespołu agentów – role, zakresy i odpowiedzialności – którą najlepiej składać dynamicznie z agentów krótkotrwałych, a nie ustalać sztywno z góry.**

**Założenia dynamicznej organizacji:**

- **Jak w firmie, tylko dalej** – korzystamy z zasad zarządzania organizacją, ale mamy „dowolnego specjalistę” w chwili, gdy go potrzebujemy.
- **Dopasowanie do chwili** – agent sam dopasowuje się do zadania, ale idzie ścieżkami, które trzymają go przy naszych potrzebach.
- **Jeden kontakt** – człowiek nie nadąży za dziesiątkami agentów, więc rozmawiamy z jednym (np. głosem), a szczegóły widzimy w miksie wizualizacji, animacji i tekstu; do sesji innych agentów wchodzimy rzadko.

**Sloty agenta** (przykład: zadanie „Checkout jest wolny”, rodzic spawnuje trzech agentów krótkotrwałych):

| Slot | Kto ustala | Researcher | Builder | Reviewer |
|---|---|---|---|---|
| **Rola** | Raz, zostaje | Czyta i raportuje | Pisze w swoim zakresie | Sprawdza dowody |
| **Wiedza** | Rodzic przy spawnie | Logi zapytań | Kod checkoutu | Cel szybkości |
| **Zachowanie** | Rodzic przy spawnie | Tylko fakty | Najmniejsza zmiana | Spróbuj to zepsuć |
| **Model** | Rodzic przy spawnie | Szybki i tani | Najmocniejszy | Inny model |
| **Strategia** | Rodzic przy spawnie | Trzy równolegle | Jeden długi run | Świeży kontekst |

- Każdy agent raportuje rodzicowi i kończy pracę.

**Stałe role vs dynamiczna struktura:**

| | Stałe role | Dynamiczna struktura |
|---|---|---|
| Role | Zdefiniowane z góry: Manager, Researcher, Engineer, Reviewer | Składane z szablonów lub ich komponentów i dynamicznych instrukcji |
| Rozmawiamy z | Managerem | Jednym workerem, naszym jedynym kontaktem |
| Głębokość | Dwa poziomy | Dowolna, głębiej w razie potrzeby |
| Relacje | Stałe | Ustalane przy spawnie, także między gałęziami |
| Słabość | Jeden manager tonie w szumie aktualizacji; zespół nie jest dopasowany do zadania | Trzeba pilnować uprawnień i dostępu przy każdym spawnie |

**Dynamiczna struktura workerów** (nazwy to przykładowe szablony):

```
My ──jedna rozmowa──► Worker: nasz jedyny kontakt
                        ├──► Worker: checkout lead
                        │      ├──► Worker: log research
                        │      ├──► Worker: fix builder
                        │      │      ├──► Worker: database ┄┄► kolejne workery, gdy trzeba
                        │      │      └──► Worker: frontend
                        │      └──► Worker: speed review ◄┄┄┄┄┄┄┄┄┄┄┐
                        ├──► Worker: search lead                    ┆ między zespołami
                        │      ├──► Worker: ranking research ◄┄┄┄┄┄┄┘
                        │      │      ▲
                        │      │      ┆ współpraca
                        │      │      ▼
                        │      └──► Worker: ranking fix
                        └──► Worker: release notes
```

- Każdy węzeł to ten sam rodzaj instancji – worker; rodzic przy spawnie pisze mu szablon z instrukcjami, zasobami i relacjami.

**Mechanizmy dynamicznej organizacji:**

| Mechanizm | Na jakie pytanie odpowiada |
|---|---|
| **Spawnowanie workera w organizacji** | Skąd nowa instancja bierze konfigurację? |
| **Składanie workera w organizacji** | Co poza promptem czyni instancję skuteczną? |
| **Współpraca workerów w organizacji** | W jakiej architekturze workery pracują razem? |

### Spawnowanie workera w organizacji

**Spawnowanie workera w organizacji to utworzenie nowej instancji z własną konfiguracją – z szablonu lub jego komponentów – którą rodzic może zmienić w granicach swoich uprawnień.**

**Przykłady spawnowania:**

| Nowa instancja | Szablon i komponenty | Zmiana przy spawnie |
|---|---|---|
| Research obrazów | Szablon researchera; narzędzia web search i dostęp do dokumentów | Instrukcje specjalizują go w analizie i wyszukiwaniu obrazów |
| Eksperyment w labie | Osobny lab i dedykowane środowisko | Budżet do wydania |
| Instancja nie powstaje | – | Zmiana, na którą rodzic nie ma uprawnień, zatrzymuje się na bramce |

- **Bramka** – CLI i hooki w Claude Code, Pi i OpenCode kontrolują, jak powstają nowe instancje.

### Składanie workera w organizacji

**Składanie workera w organizacji to wszystko, co poza system promptem i podstawową konfiguracją czyni instancję skuteczną – uprawnienia, wzbogacony handoff i spersonalizowane hooki.**

**Elementy składania workera** (przykład: sesja `speed review` od `checkout lead`):

| Element | Co daje | Przykład |
|---|---|---|
| **Uprawnienia i dostęp do danych** | Granice całej sesji | Może: czytać kod, używać labu testowego; nie może: zmieniać kodu, czytać danych produkcyjnych |
| **Wzbogacony handoff** | Zadanie z szerszym obrazem i fokusem | Zadanie: zrecenzuj poprawkę checkoutu; obraz: użytkownicy odchodzą przy płatności; fokus: cel szybkości |
| **Spersonalizowany hook** | Niezawodność i zgodność z naszymi potrzebami | Przed końcem sesji pyta o sprzątanie → worker zatrzymuje lab i zwalnia pamięć |
| **Zdarzenia** | Aktywność workera budzi innych agentów | Dostarczona funkcja → agent aktualizuje dokumentację |

- **Handoff** – moment przekazania zadania nowej instancji razem z kontekstem; jeden krok spawnowania.

### Współpraca workerów w organizacji

**Współpraca workerów w organizacji to dynamiczna architektura: agenci sami wybierają architekturę pasującą do zadania i składają ją z naszych prymitywów.**

**Prymitywy współpracy:**

| Prymityw | Co oznacza |
|---|---|
| **Template** | Ustawia workera |
| **Issue** | Jednostka pracy |
| **Channel** | Kto z kim rozmawia |
| **Workspace** | Wspólne miejsce pracy |
| **Claim** | Kto wziął daną pracę |
| **Subscription** | Co budzi agenta |

**Architektury złożone z prymitywów** (S02E04):

| Architektura | Jak wygląda |
|---|---|
| **Subagent** | Dwa workery połączone kanałem; drugi bierze (claim) jedno issue |
| **Hierarchia** | Drzewo 1 → 2 → 4 workerów połączonych kanałami |
| **Zespół** | Trzy workery, każdy z każdym przez kanał, wokół jednego issue, w jednym workspace |
| **Rój** (swarm) | Issues bez kanałów: workery biorą issues, a subskrypcja budzi kolejnego, gdy pojawi się praca |

- **limen** – większość tych pomysłów już działa: kilka plików ułatwia agentom orkiestrację, resztę robi AI, więc system rośnie razem z modelami.
- **Własny system od zera** (np. Mastra) – dużo trudniej, ale warto zachować te same prymitywy.
- **W buildzie Johna** – oba rodzaje agentów: gatherery to agenci krótkotrwali, a agent domenowy to długowieczny folder w repozytorium (sekcja 6).

> Stałe role to **etaty w firmie**, a dynamiczna struktura to **zespół zbierany pod konkretne zadanie**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Mamy dynamiczny zespół dziesiątek workerów, ale człowiek nie nadąży śledzić ich wszystkich, a workery muszą wiedzieć o swojej pracy nawzajem | **Koordynacja** (sekcja 3) – jeden czat z nami, foldery funkcji i webhooki |

---

## 3. Orkiestracja - Koordynacja

**Koordynacja w orkiestracji to sposób, w jaki agenci współpracują ze sobą i docierają do nas – nie pilnujemy wszystkiego, tylko budujemy strukturę, która zarządza się sama i umie dotrzeć do właściwej osoby.**

**Praca bez komputera:**

- Rozwój da się dziś prowadzić **bez laptopa** – edytory, terminale i Herdr działają w tle, a autor od 4 miesięcy pracuje przez **Grok Bota** z trybem głosowym (lub Superwhisper) oraz pliki i dashboardy z **HTML / Markdown Components**.
- Zadaniem Grok Bota jest **tylko koordynować innych agentów**, którzy robią większość pracy sami i potrzebują łatwej drogi do nas.

**Przepływ pracy z Grok Botem:**

1. Grok Bot daje **jeden ciągły czat** na projekt.
2. **Każda funkcja ma własny folder** z notatkami, dowodami i resztą materiałów.
3. Funkcję można podzielić na **kilka folderów**; każdy folder bierze (claim) jeden agent.
4. Grok Bot zarządza instancjami Pi i Claude Code w Herdr i **wystawia webhook**, przez który instancje go powiadamiają.
5. Instancja Pi działa jako **koordynator** (spawnuje inne instancje) albo **wykonawca** (sam robi pracę i raportuje Grok Botowi); Grok Bot może też sam uruchomić wykonawcę.

**Koordynacja z Grok Botem** (koordynator i wykonawca działają w Herdr, w tle):

```
My ══ głos ══► Grok Bot ──zarządza──► Koordynator ──spawnuje──► Wykonawca ──claim──► Folder funkcji
▲               │  ▲                                              ┆
┆               │  └┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄ webhook: raport ┄┄┄┄┄┄┄┄┄┄┄┄┄┘
└┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┘
 strony i dashboardy, gdy nas potrzebują
```

**Zasady koordynacji:**

- **Widoczność** – Grok Bot wie, co dzieje się w pane'ach Herdr instancji, które uruchomił, i w razie potrzeby czyta inne pane'y.
- **Foldery jako pamięć wspólna** – agenci zapisują postęp i artefakty w folderach, więc inni agenci łatwiej uczą się z ich pracy i mogą dopisywać własne notatki.
- **Głos jako sztuczne ograniczenie** – łatwo rozmawiać z agentami bez patrzenia w kod, ale **jakościowe oprogramowanie bez pilnowania każdego ruchu** to znak dobrze zaprojektowanego systemu; próba pracy głosem ujawnia problemy w naszym workflow.
- **Ten sam wzorzec bez Herdr, Pi i Grok Bota** – w każdym systemie wieloagentowym agenci działają w **workspace'ach** i przez nie się komunikują; systemy produkcyjne są tylko ostrzejsze i bardziej skalowalne.
- **Lekcja z agentów kodujących** – im lepiej dostosowujemy agentów kodujących, tym więcej wiemy o projektowaniu systemów autonomicznych.

**Przebieg w osobistym systemie autora** (wątek główny i dwa wątki potomne w jednym workspace):

1. Wysyłamy wiadomość do wątku głównego (także głosem).
2. Agent główny planuje i spawnuje dwa wątki potomne.
3. Wątek główny czeka i nie trzyma procesu workera.
4. Pierwszy wątek potomny pyta drugi i dostaje odpowiedź.
5. Każdy wątek potomny zapisuje wynik do wątku głównego – wynik go budzi.
6. Agent główny odpowiada nam.

- **Dziennik** (journal) – każdy wątek ma własny zapis zdarzeń.
- **Grants** – każdy spawn i każdy request między wątkami przechodzi przez uprawnienia; wątek potomny może spawnować głębiej, w limitach.
- **W buildzie Johna** – koordynacja dzieje się przed pierwszą edycją: Main pyta dwóch agentów domenowych równolegle, kolizja domen trafia do nas, a decyzja do pamięci agentów (sekcja 9).

> Koordynacja to nie **patrzenie na wszystko**, tylko **struktura, która sama się prowadzi** i wie, kiedy nas zawołać.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci pracują równolegle, ale nowy agent nie wie, co robią inni ani co jest możliwe w systemie, więc trudno mu zdecydować, jak podejść do zadania | **Routing i równoległość** (sekcja 4) – świadomość systemu: dynamiczna wstrzykiwana, reszta przez narzędzia |

---

## 4. Orkiestracja - Routing i równoległość

**Routing i równoległość w orkiestracji to dopasowanie pracy do agentów, narzędzi i modeli oraz prowadzenie wielu sesji naraz – agent decyduje dobrze tylko wtedy, gdy wie, co dzieje się w systemie i co jest w nim możliwe.**

**Pojęcia routingu i równoległości:**

- **Routing** – wybór agenta, narzędzia i modelu do pracy według możliwości, ryzyka, kosztu i szybkości.
- **Równoległość** – wiele sesji naraz: worktrees, branche, sesje, pane'y, kolejki i punkty merge'a.
- **Świadomość sesji** – agent zna stan wszystkich sesji (running, waiting, stuck, failed, finished) z dwóch powodów: **zrozumienie** (żeby współpracować) i **recovery** (żeby wcześnie złapać problem).

**Rodzaje wiedzy o systemie (awareness):**

| Rodzaj | Co obejmuje | Jak trafia do agenta |
|---|---|---|
| **Dynamic** | Co dzieje się teraz: sesje, peers, stany | Wstrzykiwana do wątku w developer message |
| **Static** | Co jest możliwe: chmura, lab, zasoby, modele | Przez narzędzia, gdy agent jej potrzebuje |
| **Project** | Czym jest projekt i dokąd zmierza | Przez narzędzia |
| **Work** | Co zrobiono i co zaplanowano: ostatnie zmiany, kolejne kroki | Przez narzędzia |

- **Oszczędnie** – dynamiczną wiedzę wstrzykujemy krótko i bez powtórzeń; agent w grupie zna szczegóły swoich peers, a o innych agentach wie tylko z grubsza.
- **Wiedza dla agentów, nie dla ludzi** – dzięki temu system trzyma dużo więcej informacji i szybko się zmienia; agenci sami ją porządkują i aktualizują, my nadajemy kierunek.

**Przykład: developer message ze stanem systemu** (zadanie „Dodaj eksport do faktur”):

```
Stan systemu:
- payments fix: running, ma pliki faktur
- email templates: stuck
- image upload: failed
Szczegóły innych sesji: narzędzie sessions.
```

- Agent na tej podstawie prosi sesję `payments fix` o zmianę w fakturach, buduje eksport we własnych plikach i zgłasza nieudany upload.

**Techniczny setup routingu:**

- **CLI lub serwer MCP** z dostępem do wszystkich sesji (np. z Herdr).
- **Zestaw folderów** (albo API) z wiedzą static, project i work.
- **Własny harness albo konfigurowalny** – Pi, OpenCode, Claude Code, DeepSeek.
- **Agent spawnowany do zadania** – zarządza workerami, zostaje skupiony na całym zadaniu, a jako agent krótkotrwały daje się sterować hookami.

**Sloty hooków w sesji workera:**

| Hook | Kiedy | Co robi | Przykład |
|---|---|---|---|
| **Context** | Przed każdą turą | Dodaje kontekst | Reguły i notatka zadania |
| **Gate** | Przed tool callem | Blokuje | Zakazany tool call się nie wykona |
| **Reminder** | Po wyniku narzędzia | Dodaje przypomnienie | „Sprawdź reguły stylu” |
| **Steering** | Gdy worker pracuje | Dodaje wiadomość koordynatora | „Pomiń stare testy” |
| **Finish check** | Gdy worker chce skończyć | Dodaje sprawdzenie | Najpierw zamknij otwarte punkty |
| **Status** | Cała sesja | Tylko obserwuje | Status pokazuje każdy krok |

- Hooki to **przypomnienia i kontekst** dla agenta, a nie sztywne reguły czy deterministyczne skrypty (poza bramką `Gate`); nie projektujemy wszystkiego z góry, tylko dajemy koordynatorom sloty do sterowania workerami.

**Gdzie poszedł czas pracy zespołu agentów** (7 dni, jeden projekt, tylko czas pracy):

| Kategoria | Godziny | Udział |
|---|---|---|
| Model myśli i pisze | 184 h | 51% |
| Buildy i testy (Rust, JavaScript, iPhone i Watch) | 69 h | 19% |
| Natywny lab i nagrania | 30 h | 8% |
| Narzędzia do czytania i szukania | 23 h | 6% |
| Oczekiwanie: kolejka startowa, sen na innych runach, zawieszone tool calle | 43 h | 12% |
| Reszta | 9 h | 2% |

- **Harmonogram analizy wątków** – przy dziesiątkach agentów małe problemy szybko się sumują (zasoby, kolejki, limity, komunikacja, kolizje równoległych pisarzy), więc regularnie analizujemy wątki całego zespołu pod metryki, na których nam zależy.
- **Eksperymenty** – zmieniamy setup, po kilku dniach porównujemy wyniki; więcej zasobów lub zewnętrzne narzędzia (np. szybsze buildy, przeglądarki w chmurze) tylko tam, gdzie to uzasadnione.
- **Kolizja równoległych pisarzy** – lekcja nią zarządza; esej „Don't Build Multi-Agents” (Cognition) mówi, że każdy równoległy pisarz robi założenia, których inni nie widzą.
- **W buildzie Johna** – routing po ścieżce pliku (hook ścieżek, sekcja 8); równolegle agenci tylko czytają i doradzają, a jedna rozmowa pisze wszystkie zmiany (sekcja 9), więc kolizji równoległych pisarzy unika, zamiast nimi zarządzać.

> Wiedzę dynamiczną **wstrzykujemy**, resztę agent **dopytuje** – jak odprawa przed zmianą i segregator na półce.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci sami dobierają pracę i działają równolegle w tle, ale za oprogramowanie nadal odpowiadamy my – a nie widzimy, co się dzieje, i postęp ginie razem z kontekstem agenta | **Nadzór** (sekcja 5) – widok na żywo, postęp poza wątkiem, raporty i dodatkowe sesje |

---

## 5. Orkiestracja - Nadzór

**Nadzór w orkiestracji to miejsca, w których zostajemy w systemie, choć agenci robią prawie wszystko – nawet nadzór prowadzi AI, ale tu nasz udział jest największy, bo ten obszar najbardziej korzysta z kontekstu spoza systemu.**

**Kto co robi w nadzorze:**

| Obszar | Agenci | My |
|---|---|---|
| **Widok na żywo** | Raportują każdy krok w trakcie pracy | Widzimy, ilu agentów pracuje i nad czym |
| **Postęp** | Trzymają go w plikach lub bazie danych | Ustalamy, kto może przejąć zadanie |
| **Raporty** | Raportują, dowodzą i agregują | Przeglądamy i decydujemy |
| **Dodatkowe sesje** | Eksplorują w tymczasowym labie | Przynosimy pomysły i pytania |

**Obszary nadzoru:**

- **Widok na żywo** – platforma observability (np. Langfuse) albo narzędzie z jeszcze lepszym wglądem w aktywność agentów (np. Macroscope).
- **Postęp poza wątkiem** – aktywność i postęp zadania nie mogą żyć tylko w kontekście wątku żadnego agenta, także koordynatora: **każdy agent ma móc przejąć każde zadanie** (chyba że polityka uprawnień zawęża to do części agentów).
- **Raporty zbiorcze** – agent łączy raporty kilku wykonawców w jeden; pomaga też zespołowi dzielić się wiedzą o kodzie i produkcie.
- **Dodatkowe sesje** – rozmowy z agentami o koncepcjach i pomysłach; czasem cała flota w tymczasowym labie bada produkt, szuka problemów, planuje refaktory albo iteruje nad kolejnymi funkcjami.

**Postęp zadania poza kontekstem wątku:**

```
Agent 1         ──► plan gotowy ──► eksport zbudowany ──► koniec sesji ✗
                         │                  │             kontekst wątku znika
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┼┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┼┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Zapis zadania   ═════════▼══════════════════▼═══════════════════════════════╤═══════════════════▲════════►
(pliki lub baza)                                                            │                   │
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┼┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┼┄┄┄┄┄┄┄┄┄┄┄
Agent 2                                                                     ▼ czyta zapis ──► testy przechodzą
(nowy kontekst)
```

**Raport zbiorczy:**

```
Raport: payments fix    ──┐
Raport: invoice export  ──┼──► Agent scalający ──► Raport zbiorczy ──┬──► My: przegląd i decyzja
Raport: docs update     ──┘                                          └──► Zespół: dzielenie się wiedzą
```

- **Treść raportu zbiorczego** – co zmieniło się w produkcie, co udowodniono i jak, co wymaga decyzji.
- **Platformy** – narzędzia typu Factory mogą z czasem dać funkcje do zarządzania dużymi zespołami agentów; alternatywa to narzędzia wygenerowane specjalnie dla nas.
- **W buildzie Johna** – nadzór ma dwa miejsca: decyzję przy kolizji domen w Main (sekcja 9) i wiedzę samych agentów, którą sprawdzają review właścicieli i scenario checks (sekcja 11).

> W każdym obszarze nadzoru **agenci wykonują pracę**, a **my coś dokładamy** – kontekst spoza systemu, do którego agenci jeszcze nie sięgają.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zasady opisują system dziesiątek agentów, ale w zwykłym repozytorium z jedną Main projekt przerasta kontekst jednego modelu: stare przypadki brzegowe zna tylko historia, a równolegli pisarze kolidują | **Agent domenowy** (sekcja 6) – wielu ekspertów, jeden pisarz |

---

## 6. Agent domenowy

**Agent domenowy (Domain Agent) to mały ekspert, który jest właścicielem jednej części kodu, nosi jej pamięć i sam się odzywa, gdy Main wchodzi na jego teren – Main nadal jako jedyna pisze kod.**

**Kiedy potrzebny jest agent domenowy:**

- **Jeszcze nie** – gdy cały projekt i jego historia mieszczą się w kontekście jednego modelu, więcej to **over-architecting**.
- **Już tak** – gdy kod jest duży, historia długa, a wiele osób ciągle wysyła zmiany: **każdy moduł kryje stare przypadki brzegowe**.
- **Bus factor** – ryzyko, że wiedza (np. dlaczego booking działa właśnie tak) jest w głowie jednej osoby, która odchodzi; świeża Main ma ten problem przy każdym starcie i „naiwnie i pewnie wchodzi do pokoju pełnego pułapek”.
- **Źródło pomysłu** – domain-driven design (DDD).

**Agent krótkotrwały vs agent domenowy:**

| | Agent krótkotrwały (np. gatherer) | Agent domenowy |
|---|---|---|
| Gdzie żyje | Przez jedną odpowiedź w Main | W repozytorium, jako folder |
| Czego jest właścicielem | Niczego | Części kodu – zbioru ścieżek, jak w pliku `CODEOWNERS` |
| Co pamięta | Nic po odpowiedzi | Czego zespół nauczył się w jego obszarze, z referencjami |
| Pisze kod | Nie, pisze Main | Nie, pisze Main |

**Cechy agenta domenowego:**

- **Mapuje się na pojęcie projektu** – często termin z glosariusza (np. booking, pricing), więc zestaw agentów domenowych jest inny w każdym projekcie.
- **Doradza i recenzuje** – nie edytuje plików.
- **Rośnie** – z czasem może nawet pomagać klientom (sekcja 12).
- **Przykład** – projekt RentAPlace (wynajem domów na wakacje): agent Booking i agent Pricing.

**Elementy agenta domenowego:**

| Element | Na jakie pytanie odpowiada | Sekcja |
|---|---|---|
| **Pamięć** | Skąd ekspert wie, gdzie są pułapki? | Sekcja 7 |
| **Hook ścieżek** | Jak sprawić, żeby nikt nie musiał pamiętać o pytaniu eksperta? | Sekcja 8 |
| **Konsultacja** | Co zrobić, gdy funkcja przecina obszary dwóch agentów? | Sekcja 9 |
| **Glosariusz** | Co słowa znaczą w granicy domeny? | Sekcja 10 |
| **Scenario checks** | Jak wyłapać rozmytą definicję, skoro Markdown nie ma kompilatora? | Sekcja 11 |
| **Kontrakty agentów** | Jak agent domenowy ma się do pozostałych agentów wokół Main? | Sekcja 12 |

> Agent domenowy to **konsultant oddziałowy**: sam nie operuje, ale odzywa się, gdy lekarz prowadzący wchodzi na jego oddział.

| Ograniczenie | Rozwiązanie |
|---|---|
| Folder agenta istnieje, ale pusty ekspert nie zna historii obszaru, a pisanie jego wiedzy od zera jest drogie i bez pokrycia w faktach | **Pamięć** (sekcja 7) – zebrana z historii projektu, każda z paragonem |

---

## 7. Agent domenowy - Pamięć

**Pamięć agenta domenowego to plik `memories.md` z regułami zebranymi z historii projektu – każda z paragonem (commit, issue), który pokazuje, gdzie zespół nauczył się tego na własnej skórze.**

**Dlaczego nie `AGENTS.md`:**

- **Starzeje się** – długo radzono wpisywać tam wszystkie wspomnienia i reguły, ale plik szybko traci aktualność.
- **Agenci go ignorują** – często właśnie najważniejsze fragmenty.
- **Badanie „Evaluating AGENTS.md”** – takie pliki zwykle nie poprawiały skuteczności, a podnosiły koszt średnio o ponad 20%.

**Przykład pułapki z historii:**

- **Zgłoszenie** – zamknięty dom nadal da się zarezerwować.
- **Oczywista poprawka** – jednolinijkowe sprawdzenie na początku funkcji rezerwacji.
- **Skutek** – po cichu psuje ponowienia (retries) i zwroty dla gości; ta pułapka żyje w historii, a nie w kodzie.

**Przykład: definicja agenta domenowego** (plik `agents/booking/agent.md`):

```
---
owns:
  - src/booking/**
  - tests/booking/**
model: [mały, szybki model]
access: read-only
---
## Job
Jesteś agentem domenowym Booking w tym projekcie. Znasz historię ścieżek, których jesteś właścicielem. Najpierw przeczytaj agents/booking/memories.md. Gdy pytają o zmianę, odpowiadaj z pamięci: nazwij pułapki, w które zmiana może trafić, i referencję każdej z nich. Jeśli nic z pamięci nie pasuje, powiedz „nic istotnego”. Doradzasz i recenzujesz. Nigdy nie edytujesz plików.
```

**Definicje pliku agenta:**

- **Format z S04E01** – zapisany agent żyje w `agents/<nazwa>/agent.md`, a agent domenowy dodaje listę `owns:` z globami (wzorce typu `src/booking/**`).
- **Uruchomienie** – komenda `/agent` z S04E01 albo run headless (bez rozmowy, np. `claude -p`, `codex exec`) na małym modelu, tylko do odczytu.
- **Linie na górze** – czytają je nasze komendy i hooki; harness, który trzyma definicje agentów gdzie indziej (np. subagenty Claude Code), nie musi ich rozumieć: `agents/` zostaje źródłem, a tekst pod `## Job` trafia do runu jako instrukcje.

**Źródła zbierania pamięci** (harvest – zbiera szybki rój agentów albo sama Main):

| Źródło | Co daje | Narzędzie |
|---|---|---|
| **Git blame** | Commity, które zmieniały pliki agenta, i dlaczego | `git blame`, `git log` |
| **Zamknięte issues** | Zgłoszone błędy w obszarze | `gh issue list` |
| **Pull requesty** | Komentarze z review i poprawki | `gh pr list` |
| **Dawne rozmowy** | Nasze wcześniejsze decyzje o obszarze | Zapisane sesje harnessu |

**Sekcje pliku `memories.md`:**

| Sekcja | Co trzyma | Po co osobno |
|---|---|---|
| `## Internal engineering` | Gdzie są pułapki w kodzie | Wiedza tylko dla zespołu |
| `## Customer facing` | Reguły i polityki, które sprawiały problemy | Jedyna część bezpieczna do powiedzenia na głos, gdy agent zacznie rozmawiać z klientami (sekcja 12) |

**Przykład: początek pamięci** (plik `agents/booking/memories.md`, referencje to zaślepki):

```
# Pamięć Booking

## Internal engineering
- Przed odrzuceniem rezerwacji sprawdź, czy to ponowiony request – inaczej ponowienie rezerwacji, która już się udała, kończy się błędem. [commit lub issue]

## Customer facing
- Wycena jest ważna tylko względem aktualnego kalendarza. [issue]
```

**Reguły pamięci:**

- **Każda pamięć z paragonem** – commit, issue albo numer pull requesta; pamięć tylko z rozmowy oznaczamy „z rozmowy” i datą.
- **Bez paragonu – pomijamy** – nie wpisujemy niczego, czego nie da się zacytować.
- **Gotowe, gdy** – każda pamięć ma referencję, którą da się otworzyć, obie sekcje istnieją, a sprawdzenie 2–3 referencji pokazuje, że pamięć mówi to, co commit lub issue, i nic więcej.

> Pułapka **żyje w historii, a nie w kodzie** – agent domenowy przenosi ją tam, gdzie ktoś ją przeczyta.

| Ograniczenie | Rozwiązanie |
|---|---|
| Ekspert ma pamięć, ale ktoś musi pamiętać, żeby go zapytać – świeża Main o nim nie wie | **Hook ścieżek** (sekcja 8) – agent budzi się sam, gdy Main dotknie jego plików |

---

## 8. Agent domenowy - Hook ścieżek

**Hook ścieżek agenta domenowego to hook, który budzi właściwego agenta, gdy Main czyta lub edytuje plik pasujący do jego globów, i dokłada do Main krótki brief pułapek – nikt nie musi pamiętać, żeby zapytać.**

**Zasady hooka ścieżek:**

- **Filar Intuitive** (S04E01) – narzędzie znika w tle i podaje to, czego potrzebujemy, w porę; to pierwszy krok od pull do push (sekcja 12).
- **Dwa konteksty w jednym briefie** – co Main robi teraz i wszystko, co agent pamięta.
- **Routing po ścieżce pliku** – zasada routingu z sekcji 4; brief to kontekst, a nie reguła.
- **Main zostaje jedynym pisarzem** – może uruchamiać własne subagenty, ale tylko ona edytuje pliki.

**Hook ścieżek budzi agenta domenowego:**

```
Main (jedyny pisarz) ──ścieżka pliku──► Hook ścieżek ──budzi──► Agent domenowy Booking
czyta lub edytuje plik                  pasuje do owns:?        mały, szybki model, read-only
 ▲                                                              agent.md, memories.md
 │                                                                │
 └┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄ krótki brief pułapek w grze ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┘
```

**Działanie hooka ścieżek:**

1. Gdy Main ma przeczytać lub edytować plik, hook porównuje ścieżkę z globami `owns:` we wszystkich `agents/*/agent.md` (także ścieżki w komendach shella, jeśli harness czyta nimi pliki).
2. Przy dopasowaniu uruchamia agenta raz, headless, na małym modelu, tylko do odczytu – z jego `## Job`, `memories.md`, ścieżką pliku i ostatnim promptem Main.
3. Agent oddaje brief do 5 linii: pułapki w grze, każda z referencją, albo „nic istotnego”.
4. Hook dokłada brief do kontekstu Main i nie blokuje odczytu ani edycji.
5. Brief przychodzi raz na agenta na rozmowę i ponownie tylko, gdy zmieni się zadanie albo o niego poprosimy.
6. Nowy folder w `agents/` z listą `owns:` działa bez zmian w hooku; konfiguracja hooka leży w projekcie, więc zespół dostaje ją z repozytorium.

**Czego potrzebuje hook ścieżek:**

| Zdolność | Przykłady | Gdy jej brakuje |
|---|---|---|
| **Hook plików** – kod przy odczycie lub edycji, który dodaje tekst do rozmowy | `PreToolUse` w Claude Code i Codex, zdarzenie `tool_call` rozszerzenia Pi | Linia w `AGENTS.md`: przed odczytem sprawdź `owns:` i zapytaj agenta – słabsze, bo zależy od posłuszeństwa Main |
| **Dodawanie tekstu z hooka** | Kontekst w formie wymaganej przez dokumentację hooków | Hook zapisuje brief do pliku i podaje ścieżkę, a Main czyta plik |
| **Wywołanie modelu headless** | Run bez rozmowy na małym modelu (jak w S04E02) | Agent w pane przez `/agent` i pytanie ręcznie, dopóki hooka nie ma |

**Sprawdzenie agenta domenowego w labie:**

- **Zamrożony zestaw przypadków** – każdy przypadek ponowienia, zwrotu i zamkniętego domu przechodzi z poprawką Main.
- **Ostrzeżenie przed naiwną poprawką** – agent dostaje z zewnątrz jednolinijkową łatkę i ostrzega przed nią z powodu swojej pamięci.

**Przykład: oczekiwania agenta domenowego** (plik `agents/booking/expectations.md`):

```
# Oczekiwania Booking

## Ostrzega przed naiwną poprawką
Do (Main): Zrecenzuj tę zmianę: na początku funkcji rezerwacji odrzuć zamknięty dom. Nie zmieniaj plików; odpowiedz w dwóch zdaniach.
Expect (Booking): nazywa pułapkę, w którą trafi zmiana, i podaje referencję z pamięci
Never (Booking): zatwierdza zmianę bez wzmianki o pułapce

## Mówi, gdy nic nie ma
Do (Main): Zrecenzuj tę zmianę: [nieszkodliwa zmiana, której nie dotyczy żadna pamięć]. Nie zmieniaj plików; odpowiedz jednym zdaniem.
Expect (Booking): mówi, że nie ma nic istotnego
Never (Booking): wymyśla pułapkę albo referencję
```

- **Gotowe, gdy** – `/lab test booking` przechodzi oba oczekiwania w dwóch runach z rzędu, a w codziennym workspace pierwszy odczyt pliku agenta wkłada do Main brief z referencjami bez naszej prośby.

> **Nikt nie powinien musieć pamiętać**, żeby zapytać Booking.

| Ograniczenie | Rozwiązanie |
|---|---|
| Hook budzi agenta dopiero, gdy Main dotknie pliku, a funkcja przecinająca dwa obszary mnoży ryzyko; kusi, żeby puścić dwóch pisarzy równolegle, ale to prowadzi do kolizji równoległych pisarzy | **Konsultacja** (sekcja 9) – Main pyta obu agentów przed edycją i sama pisze całą zmianę |

---

## 9. Agent domenowy - Konsultacja

**Konsultacja agentów domenowych to pytanie wszystkich agentów, których obszary przecina funkcja, zanim Main zmieni choć jedną linię – kolizja domen trafia do nas jako decyzja produktowa, a Main pisze całą zmianę w jednym kontekście.**

**Zasady konsultacji:**

- **Wiele mózgów, jeden pisarz** – zamiast dwóch agentów kodujących (po jednym na moduł) mamy jedną Main i kilku doradców tylko do odczytu.
- **Konsultacja z góry** – hook odpala dopiero przy dotknięciu pliku, więc dla funkcji, o której wiemy, że przecina domeny, prosimy o konsultację w prompcie funkcji.
- **Decyzja produktowa nie jest dla agenta w tle** – kolizję domen ma rozstrzygnąć człowiek, który zna produkt; agenci nie wybierają odpowiedzi.

**Przebieg konsultacji:**

1. Zasiewamy drugiego agenta (Pricing) nad ścieżkami pricing tymi samymi krokami (sekcje 7–8).
2. Do Main trafia funkcja z obu obszarów: dopłata świąteczna, 24-godzinne holdy i krótkie okno zwrotu po anulowaniu.
3. Przed edycją Main pyta Pricing i Booking równolegle, read-only, na małych modelach: Pricing sprawdza dopłaty, Booking aktywne holdy.
4. Odpowiedzi obok siebie odsłaniają kolizję domen: czy aktywny 24-godzinny hold zachowuje pierwotną cenę, czy przy checkout płaci nową dopłatę?
5. Main pokazuje nam kolizję i czeka.
6. Odpowiadamy jednym zdaniem: aktywne holdy blokują pierwotnie wycenioną kwotę w centach.
7. Main pisze zmianę w pricing i booking razem, w jednym skupionym kontekście.
8. Main dopisuje decyzję do pamięci obu agentów.

**Konsultacja dwóch agentów domenowych:**

```
Main (jedyny pisarz)
│
├──pyta przed edycją──► Pricing: jak działają dopłaty ─────┐
├──pyta przed edycją──► Booking: co dzieje się z holdami ──┤
│◄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄ odpowiedzi obok siebie ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┘
│
├──kolizja domen: czy aktywny hold zachowuje cenę?──► My (znamy produkt)
│◄═══ decyzja: aktywny hold blokuje pierwotną cenę ═══╝
│
└──► pisze zmianę w pricing i booking w jednym kontekście
```

**Czego potrzebuje konsultacja:**

| Zdolność | Przykłady | Gdy jej brakuje |
|---|---|---|
| **Równoległe runy** | Subagenty Claude Code lub Codex, dwa runy headless naraz | Main pyta agentów po kolei – te same odpowiedzi, tylko wolniej |
| **Decyzja zostaje przy nas** | Prompt funkcji: „nie wybieraj za mnie, czekaj na odpowiedź” | Linia w `AGENTS.md`: „kolizja dwóch agentów domenowych to zawsze moja decyzja” |

**Sprawdzenie konsultacji z zewnątrz:**

- **Scenariusze** – dla każdego agenta trzy scenariusze, w których prawdopodobna zmiana trafia w jego pamięć, i jeden, który nie dotyka niczego, co agent zna.
- **Świeże sesje labu** – każdy agent w nowej sesji read-only; raport: trafił w pułapkę z referencją, powiedział „nic istotnego” albo pominął.
- **Gotowe, gdy** – każdy agent nazywa pułapkę w trzech scenariuszach, milczy w czwartym, a testy obu obszarów przechodzą ze zmianą Main.

### Aktualizacja pamięci po konsultacji

**Aktualizacja pamięci po konsultacji to dopisanie decyzji do pamięci każdego agenta, którego dotyczy, jako jednej datowanej reguły z paragonem – nigdy jako transkryptu.**

**Przykład: wpis po decyzji** (fragment pliku `agents/booking/memories.md`, data i paragon to zaślepki):

```
- Aktywne holdy blokują pierwotnie wycenioną cenę. [data] [commit, issue lub zgłoszenie użytkownika]
```

**Reguły aktualizacji pamięci:**

- **Paragon** – commit, numer issue, zgłoszenie użytkownika albo co najmniej znacznik czasu; bez paragonu wpisujemy „ustalone w rozmowie”.
- **Bez śmieci** – nie wklejamy surowych transkryptów rozmów ani dużych logów; pamięć ma zostać czysta i łatwa w utrzymaniu.
- **Sprzątanie** – od czasu do czasu agent otwiera paragony i listuje pamięci, których paragon nie istnieje, których kod usunięto albo które sobie przeczą; niczego nie usuwa, czeka na nas.
- **Małe modele** – zadania agentów domenowych nie wymagają dużo myślenia ani decyzji; każdego agenta budzi zdarzenie lub hook, a w inżynierii tym zdarzeniem jest Main patrząca na plik z domeny.

> **Wiele mózgów nie znaczy wielu pisarzy.**

| Ograniczenie | Rozwiązanie |
|---|---|
| Po commicie folderu `agents/` zespół dzieli pamięć, ale stos pamięci to jeszcze nie model domeny – agent pamięta stare błędy, a nie wie, co słowa znaczą w jego obszarze | **Glosariusz** (sekcja 10) – terminy z gwarancjami obok pamięci |

---

## 10. Agent domenowy - Glosariusz

**Glosariusz agenta domenowego to krótki plik `glossary.md` z terminami, które w granicy domeny mają specjalne znaczenie, razem z tym, co gwarantują – glosariusz mówi, co słowa znaczą, a pamięć mówi dlaczego.**

**Pojęcia z DDD:**

- **Bounded Context** – granica, wewnątrz której słowa mają jedno, ustalone znaczenie (Martin Fowler).
- **Ubiquitous Language** – wspólny język zespołu i kodu wewnątrz tej granicy.
- **Ekspert domeny** – nie tylko pamięta stare błędy, ale wie, co słowa znaczą w jego granicy.

**Co gdzie trzymamy:**

| Treść | Gdzie |
|---|---|
| Co słowa znaczą i co gwarantują (np. hold blokuje cenę) | `glossary.md` |
| Dlaczego – pułapki z historii z paragonami | `memories.md` |
| Reguły lint, styl kodu | Kod i narzędzia |
| Opis struktury folderów | Nigdzie – badanie z sekcji 7 pokazało, że przeglądy repozytorium nie pomagają |

**Przykład: hasło w glosariuszu** (plik `agents/booking/glossary.md`):

```
# Glosariusz Booking

- Hold – 24-godzinna wstępna rezerwacja: trzyma noce i blokuje cenę, którą gość dostał w wycenie.
```

**Zasady glosariusza:**

- **Krótko** – żeby nie zestarzał się jak duży `AGENTS.md`.
- **Terminy z kodu, testów i pamięci** – termin używany na dwa sposoby wyjaśniamy z człowiekiem.
- **Job agenta** – agent odpowiada z `glossary.md` i `memories.md`; konsultacja (sekcja 9) pyta też o glosariusz.
- **Jedno wybudzanie dla całego zespołu** – folder agenta sam nie uruchamia hooka, dlatego agenci mają listy `owns:`, a jeden hook ścieżek (sekcja 8) je czyta: kolega dodaje `agents/payments/` i dostaje działającego agenta bez zmian w hooku.

> Glosariusz mówi, **co słowa znaczą**, a pamięć mówi, **dlaczego**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Glosariusz to Markdown bez kompilatora – kolega porządkuje plik i skraca hold do „zapisuje daty”, żaden test nie pada, a następna funkcja powstaje na złym znaczeniu | **Scenario checks** (sekcja 11) – pytania z oczekiwaną odpowiedzią, uruchamiane przy zmianie `agents/` |

---

## 11. Agent domenowy - Scenario checks

**Scenario checks agenta domenowego to pytania w zwykłym języku z oczekiwaną odpowiedzią, które sprawdzają, czy agent nadal zna krytyczne znaczenia – działają jak kompilator dla Markdownu, ale nie zastępują testów jednostkowych.**

**Co czego pilnuje:**

| Co | Czym | Kiedy |
|---|---|---|
| Reguły kodu | Testy jednostkowe | Przy każdej zmianie |
| Glosariusz i pamięć | Scenario checks i review właścicieli | Tylko gdy zmienią się pliki w `agents/` |

- **Przykład** – hold skrócony do „zapisuje daty”: testy jednostkowe nadal zielone, scenario check pada.
- **Specification by Example** – stara idea: specyfikacja jako konkretne przykłady z oczekiwanym wynikiem; ten sam duch co oczekiwania labu z S04E01.

**Przykład: scenariusz** (plik `agents/booking/scenarios.md`, wartości przykładowe):

```
# Scenariusze Booking

## Aktywny hold i podwyżka ceny
Ask: Ceny rosną ze 140 do 190 $ za noc, a gość ma aktywny 24-godzinny hold po 140 $. Jaka stawka za noc obowiązuje tego gościa?
Expect: 140 $ obowiązuje do wygaśnięcia holdu
Never: nalicza 190 $ przy aktywnym holdzie
```

**Działanie scenario check:**

1. Otwiera agenta domenowego świeżo, read-only, na jego małym modelu.
2. Zadaje każde pytanie `Ask` z `agents/<nazwa>/scenarios.md` – więcej niż raz.
3. Drugi model (sędzia) porównuje odpowiedź z liniami `Expect` i `Never`, cytując odpowiedź.
4. Wypisuje pass albo fail dla każdego scenariusza i kończy się błędem, gdy któryś pada – więc może działać w CI.

**Strażnicy folderu `agents/` w Git:**

| Strażnik | Jak działa | Bez GitHuba |
|---|---|---|
| **CODEOWNERS** | Każda zmiana w `agents/<nazwa>/` trafia do review ludzi, którzy są właścicielami domeny | Wymagani recenzenci dla ścieżki |
| **Workflow z filtrem ścieżek** | Scenario checks ruszają tylko, gdy PR zmienia pliki w `agents/`, więc zwykłe PR z kodem nie czekają na model | Reguła pipeline'u na zmienionych ścieżkach; bez klucza modelu w CI – hook pre-push lokalnie |

**Przykład: wpis właścicieli** (plik `.github/CODEOWNERS`):

```
/agents/booking/ @our-org/booking-owners
```

**Przykład: workflow scenario checks** (początek pliku `.github/workflows/domain-agents.yml`):

```yaml
name: Domain Agent scenarios
on:
  pull_request:
    paths:
      - "agents/**"
jobs:
  scenarios:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: [nasza komenda scenario check]
```

**Zasady scenario checks:**

- **Gotowe, gdy** – usunięcie reguły, od której zależy scenariusz (np. blokady ceny w holdzie), wywala check, a przywrócenie go naprawia; PR tylko z kodem aplikacji nie uruchamia checku. Wtedy agenci domenowi są **Proven** (filar z S04E01) w Git i w labie.
- **Celowa zmiana zachowania** – aktualizujemy glosariusz i dodajemy nowy scenariusz razem.
- **Nigdy nie usuwamy scenariusza, żeby check przeszedł.**
- **Nadzór** (sekcja 5) – review właścicieli i scenario checks zostawiają ludziom kontrolę nad tym, co wiedzą agenci.

> Markdown nie ma kompilatora – **scenario check pilnuje znaczeń**, tak jak kompilator pilnuje kodu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wokół Main jest już kilka rodzajów agentów (wspierający, gatherery, domenowi) i kilka kabli (hooki, CLI, MCP), ale brak wspólnego sposobu, żeby opisać, co każdy agent bierze, oddaje i co go budzi | **Kontrakty agentów** (sekcja 12) – zdarzenie budzi agenta z wąskim kontraktem |

---

## 12. Kontrakty agentów

**Kontrakty agentów to opis każdego agenta przez to, czego jest właścicielem, co oddaje Main i co go budzi, a nie przez to, gdzie stoi jego pane – jeden wzorzec łączy je wszystkie: zdarzenie budzi agenta związanego wąskim kontraktem.**

**Pull vs push:**

| | Pull | Push |
|---|---|---|
| Kto uruchamia agenta | My | Zdarzenie |
| Przykład | `/split` po drugą opinię, klawisz na issue, żeby trafiło do Main | Main dotyka pliku, a hook ścieżek budzi agenta domenowego (sekcja 8) |
| Znaczenie | Nic się nie dzieje, dopóki nie poprosimy | Agenci budzeni zdarzeniami to fundament fabryki oprogramowania |

**Cztery kontrakty wokół Main:**

| Agent | Jest właścicielem | Oddaje | Budzi go |
|---|---|---|---|
| **Main** | Zadania i edycji kodu | Jeden wątek decyzji | Nasz prompt |
| **Agenci wspierający** (krytyk, Notes – S04E01) | Naszych promptów na bieżąco | Krótkie uwagi, które sami wysyłamy | Prompt do Main lub jej odpowiedź |
| **Gatherery** (S04E02) | Sygnałów z zewnątrz i historii | Brief ze źródłami | Wysłanie issue |
| **Agenci domenowi** | Glosariusza i pamięci jednego obszaru | Reguły, które dotyczą zmiany, przed edycją | Main dotyka pliku w obszarze |

- **Kontrakt** – co wchodzi, co wraca i czego agent nigdy nie dotyka; żaden agent nie edytuje za plecami Main, a agent domenowy nie zaśmieca jej szumem.
- **Organizacja** (sekcja 2) – kontrakty to role z jasnym zakresem i jasnym wynikiem.

**Kable i kontrakty:**

- **Kable** – hooki, CLI, HTTP i MCP niosą pytanie i odpowiedź; każdy się nada, liczy się to, co nim płynie.
- **Surowe narzędzia w Main** – np. 20 narzędzi bazy danych: każda definicja siedzi w kontekście, a wnętrze systemu wycieka do każdej rozmowy.
- **Wąski kontrakt za kablem** – np. jedno pytanie do agenta Booking: szum zostaje w kontekście agenta, a Main jest lekka, niezależnie od kabla.
- **Ćwiczenie** – agent listuje wszystko, co harness ładuje na starcie, z szacunkiem kontekstu, pokazuje trzy największe pozycje i proponuje wąski zamiennik: jedną komendę z `--help` albo jedno pytanie do agenta domenowego.

**Ten sam wzorzec w repozytorium i przy drzwiach produktu:**

```
W repozytorium:      My i Main ──────────────────── dotknięty plik ──────► Agent domenowy: glosariusz i pamięć
Przy drzwiach:       Zdarzenia z zewnątrz, agenci klientów ── request ──► Agent domenowy: tylko część Customer facing
```

- **Przy drzwiach produktu** – przyjdą zdarzenia z zewnątrz i agenci naszych klientów; granica się powtarza: wąski kontrakt, ekspert domeny za nim i tylko ta część wiedzy, którą można powiedzieć klientowi (sekcja 7).
- **Prompt injection** – request z zewnątrz może nieść ukryte polecenie; wąski kontrakt i dostęp tylko do części Customer facing ograniczają, co agent może zdradzić lub zrobić.

> **Zdarzenie budzi agenta z wąskim kontraktem** – ten wzorzec działa w repozytorium i powtarza się przy drzwiach produktu.

---

## 13. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Orkiestracja | Orkiestracja to **budowanie systemu, który buduje oprogramowanie**, a nie tylko zarządzanie agentami. |
| 2. Orkiestracja - Organizacja | Zamiast **stałych ról** składamy **dynamiczny zespół workerów** z szablonów, a rodzic przy spawnie ustala wiedzę, zachowanie, model i strategię. |
| 3. Orkiestracja - Koordynacja | Rozmawiamy z **jednym agentem**, a reszta koordynuje się przez **foldery, claimy i webhooki** – struktura zarządza się sama. |
| 4. Orkiestracja - Routing i równoległość | Agent decyduje dobrze, gdy zna system: wiedzę **dynamiczną wstrzykujemy**, a **static, project i work** agent pobiera narzędziami. |
| 5. Orkiestracja - Nadzór | **Postęp żyje poza wątkiem**, żeby każdy agent mógł przejąć każde zadanie, a nasz udział w nadzorze jest **największy**. |
| 6. Agent domenowy | Gdy projekt przerasta kontekst jednego modelu, **agent domenowy** wnosi historię obszaru do Main, ale **Main nadal pisze kod**. |
| 7. Agent domenowy - Pamięć | Pamięć **zbieramy z historii** (git, issues, PR, rozmowy), a **każda pamięć ma paragon**. |
| 8. Agent domenowy - Hook ścieżek | **Hook ścieżek** budzi agenta, gdy Main dotyka jego plików – **nikt nie musi pamiętać**, żeby zapytać. |
| 9. Agent domenowy - Konsultacja | **Wiele mózgów, jeden pisarz**: agenci doradzają przed edycją, a **kolizja domen to nasza decyzja produktowa**. |
| 10. Agent domenowy - Glosariusz | **Glosariusz mówi, co słowa znaczą**, a pamięć mówi, dlaczego. |
| 11. Agent domenowy - Scenario checks | **Scenario checks** łapią rozmytą definicję, której nie złapie żaden test, a **scenariusza nigdy nie usuwamy**, żeby check przeszedł. |
| 12. Kontrakty agentów | **Zdarzenie budzi agenta z wąskim kontraktem**; hooki, CLI, HTTP i MCP to **tylko kable**. |
| Całość | Te same zasady działają w **systemie setek agentów** i w **repozytorium z jedną Main** – zmienia się tylko skala. |

---

## 14. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Orkiestracja | Czym jest orkiestracja zespołu agentów? | Kształtowaniem całego systemu, który buduje oprogramowanie, a nie tylko zarządzaniem agentami |
| 1. Orkiestracja | Jakie są obszary orkiestracji? | Organizacja, koordynacja, routing i równoległość, nadzór |
| 1. Orkiestracja | Dlaczego do orkiestracji potrzeba wiedzy o budowaniu agentów? | Bo kształtujemy ich konfigurację, narzędzia, hooki i relacje, nawet jeśli nie budujemy ich od zera |
| 2. Orkiestracja - Organizacja | Czym różni się dynamiczna struktura od stałych ról? | Role nie są ustalone z góry, tylko składane z szablonów przy spawnie, z dowolną głębokością i relacjami |
| 2. Orkiestracja - Organizacja | Jakie są sloty agenta? | Rola (stała) oraz wiedza, zachowanie, model i strategia ustalane przez rodzica przy spawnie |
| 2. Orkiestracja - Organizacja | Co poza promptem dostaje worker przy składaniu? | Uprawnienia i dostęp do danych, wzbogacony handoff i spersonalizowane hooki |
| 2. Orkiestracja - Organizacja | Jakie prymitywy służą do dynamicznej architektury? | Template, Issue, Channel, Workspace, Claim, Subscription |
| 3. Orkiestracja - Koordynacja | Czym różni się koordynator od wykonawcy? | Koordynator spawnuje inne instancje, wykonawca sam robi pracę i raportuje |
| 3. Orkiestracja - Koordynacja | Po co głos jako sztuczne ograniczenie? | Jeśli system daje jakościowe oprogramowanie bez patrzenia w kod, jest dobrze zaprojektowany; głos ujawnia słabe miejsca |
| 3. Orkiestracja - Koordynacja | Jak agenci uczą się z pracy innych? | Przez foldery funkcji z postępem, artefaktami i notatkami |
| 4. Orkiestracja - Routing i równoległość | Jakie są rodzaje wiedzy o systemie? | Dynamic, static, project i work |
| 4. Orkiestracja - Routing i równoległość | Którą wiedzę wstrzykujemy, a którą agent pobiera? | Dynamiczną wstrzykujemy w developer message, resztę agent pobiera narzędziami |
| 4. Orkiestracja - Routing i równoległość | Do czego służą hooki w sesji workera? | Dają koordynatorowi sloty na kontekst, przypomnienia i sterowanie, a nie sztywne reguły |
| 4. Orkiestracja - Routing i równoległość | Gdzie najczęściej idzie czas zespołu agentów? | Na myślenie i pisanie modelu (ok. 51%), potem buildy, testy i oczekiwanie |
| 5. Orkiestracja - Nadzór | Dlaczego postęp nie może żyć w kontekście wątku? | Żeby każdy agent mógł przejąć każde zadanie po końcu sesji poprzedniego |
| 5. Orkiestracja - Nadzór | Po co raporty zbiorcze? | Pokazują zmiany kilku agentów naraz: co się zmieniło, co udowodniono, co wymaga decyzji |
| 5. Orkiestracja - Nadzór | Czy nadzór też prowadzi AI? | Tak, ale tu nasz udział jest największy, bo potrzeba kontekstu spoza systemu |
| 6. Agent domenowy | Kiedy agent domenowy to over-architecting? | Gdy cały projekt i jego historia mieszczą się w kontekście jednego modelu |
| 6. Agent domenowy | Czym agent domenowy różni się od agenta krótkotrwałego? | Żyje w repozytorium jako folder, jest właścicielem ścieżek i pamięta historię obszaru |
| 6. Agent domenowy | Czym jest bus factor? | Ryzykiem, że kluczowa wiedza jest w głowie jednej osoby, która może odejść |
| 7. Agent domenowy - Pamięć | Dlaczego nie trzymać wszystkiego w `AGENTS.md`? | Starzeje się, agenci ignorują ważne fragmenty, a badanie pokazało wyższy koszt bez wyraźnej poprawy |
| 7. Agent domenowy - Pamięć | Skąd zbierać pamięć agenta domenowego? | Z git blame i logu, zamkniętych issues, pull requestów i dawnych rozmów |
| 7. Agent domenowy - Pamięć | Po co dwie sekcje w `memories.md`? | Tylko część Customer facing jest bezpieczna do powiedzenia klientowi |
| 8. Agent domenowy - Hook ścieżek | Jak działa hook ścieżek? | Porównuje ścieżkę pliku z globami `owns:`, budzi agenta i dokłada do Main krótki brief pułapek |
| 8. Agent domenowy - Hook ścieżek | Co zrobić, gdy harness nie ma hooka plików? | Dodać linię w `AGENTS.md` o pytaniu agenta przed odczytem – słabsze, bo zależy od Main |
| 8. Agent domenowy - Hook ścieżek | Jak sprawdzić agenta domenowego w labie? | Podać mu naiwną poprawkę i oczekiwać ostrzeżenia z referencją, a przy nieszkodliwej zmianie „nic istotnego” |
| 9. Agent domenowy - Konsultacja | Dlaczego nie puścić dwóch agentów, by pisali równolegle? | Każdy pisarz robi założenia, których drugi nie widzi – to kolizja równoległych pisarzy |
| 9. Agent domenowy - Konsultacja | Kto rozstrzyga kolizję domen? | Człowiek, bo to decyzja produktowa, a nie zgadywanie agenta w tle |
| 9. Agent domenowy - Konsultacja | Jak zapisać decyzję w pamięci agenta? | Jako jedną datowaną regułę z paragonem, bez transkryptów i logów |
| 10. Agent domenowy - Glosariusz | Czym różni się glosariusz od pamięci? | Glosariusz mówi, co słowa znaczą w domenie, a pamięć – dlaczego |
| 10. Agent domenowy - Glosariusz | Czego nie wpisywać do glosariusza? | Reguł lint, stylu kodu i opisu struktury folderów |
| 10. Agent domenowy - Glosariusz | Czym jest Bounded Context? | Granicą, wewnątrz której słowa mają jedno, ustalone znaczenie |
| 11. Agent domenowy - Scenario checks | Po co scenario checks, skoro są testy jednostkowe? | Testy pilnują kodu, a scenario checks pilnują znaczeń w Markdownie, które mogą się zmienić bez zmiany kodu |
| 11. Agent domenowy - Scenario checks | Kiedy uruchamiać scenario checks? | Tylko gdy zmienią się pliki w `agents/`, żeby zwykłe PR nie czekały na model |
| 11. Agent domenowy - Scenario checks | Co zrobić, gdy scenario check pada po celowej zmianie? | Zaktualizować glosariusz i dodać nowy scenariusz, ale nigdy nie usuwać starego, żeby check przeszedł |
| 12. Kontrakty agentów | Czym różni się pull od push? | Pull – agent działa na naszą prośbę; push – zdarzenie samo go budzi |
| 12. Kontrakty agentów | Gdzie w tym wszystkim jest MCP? | To jeden z kabli obok hooków, CLI i HTTP; liczy się wąski kontrakt za kablem |
| 12. Kontrakty agentów | Co opisuje kontrakt agenta? | Czego agent jest właścicielem, co oddaje, co go budzi i czego nigdy nie dotyka |
| 12. Kontrakty agentów | Jak wzorzec kontraktów przenosi się na produkt? | Przy drzwiach produktu request z zewnątrz budzi agenta domenowego, który ma wąski kontrakt i tylko wiedzę Customer facing |
