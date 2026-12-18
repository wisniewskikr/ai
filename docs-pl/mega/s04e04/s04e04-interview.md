# S04E04 – Automatyzacja pracy poza kodem

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Automatyzacja](#1-automatyzacja)
- [2. Automatyzacja - Zdarzenia](#2-automatyzacja---zdarzenia)
- [3. Automatyzacja - Hooki jobów](#3-automatyzacja---hooki-jobów)
- [4. Automatyzacja - Pipeline'y](#4-automatyzacja---pipeliney)
- [5. Automatyzacja - Push systems](#5-automatyzacja---push-systems)
- [6. Joby autonomiczne](#6-joby-autonomiczne)
- [7. Joby autonomiczne - Sorter](#7-joby-autonomiczne---sorter)
- [8. Joby autonomiczne - Drafter](#8-joby-autonomiczne---drafter)
- [9. Joby autonomiczne - Error hunter](#9-joby-autonomiczne---error-hunter)
- [10. Wnioski](#10-wnioski)
- [11. Pytania](#11-pytania)

---

## Opis

**Cel wykładu:** nauczyć się projektować systemy, które budzą się same na zdarzenia z aplikacji i usług wokół nas, wykonują pracę, gdy nikogo nie ma, i zostawiają krótki rekord z dowodami – a decyzje o pieniądzach i obietnicach zostawiają człowiekowi.

> Najpierw **nocna recepcja hotelu** (automatyzacja, sekcja 1): **dzwonek przy drzwiach** (zdarzenia, sekcja 2), **instrukcja dyżuru z punktami „zadzwoń do kierownika, gdy…”** (hooki jobów, sekcja 3), **stała procedura przyjęcia gościa** (pipeline'y, sekcja 4) i **teczka gościa przygotowana przed rozmową** (push systems, sekcja 5). Potem **jedna noc dyżuru** (joby autonomiczne, sekcja 6): **portier, który słyszy dzwonek, i zeszyt zmiany, z którego wiadomo, na czym skończono**, a dyżurny **segreguje pocztę** (sorter, sekcja 7), **przygotowuje odpowiedzi do podpisu** (drafter, sekcja 8) i **spisuje usterkę z dokładnym miejscem, ale jej nie naprawia** (error hunter, sekcja 9). Rano **kierownik czyta krótką notatkę i sam podejmuje decyzje**.

---

## Słownik pojęć

1. **Prymityw** – ogólny klocek wielokrotnego użytku, z którego składamy wiele procesów (np. Subscriptions z S03E01, Alert, Approval) – sekcje 2–3.
2. **Zdarzenie** (event) – sygnał z aplikacji lub usługi (webhook, linia w logu, metryka, zmiana u konkurenta), który budzi system bez naszej prośby – sekcja 2.
3. **Właściciel zadania** – osoba albo agent, któremu system przypisuje zadanie powstałe ze zdarzenia – sekcja 2.
4. **Job** – zadanie, które system wykonuje sam od zdarzenia do wyniku, w krokach; może trwać sekundy albo tygodnie – sekcje 3 i 6.
5. **Hook joba** – zarejestrowana reguła „gdy to się stanie, zrób to”, która należy do jednego joba i znika razem z nim; to nie hook pętli agenta z S04E03 – sekcja 3.
6. **Pipeline** – stała ścieżka kroków joba, z których większość wykonuje kod, a agent tylko wybrane – sekcja 4.
7. **Push system** – kod dostarcza agentowi potrzebny kontekst przed startem, zamiast liczyć, że agent sam go znajdzie – sekcje 5 i 8.
8. **Lookup** – kod pyta naszą aplikację o fakt (np. cenę pobytu), zamiast pozwolić modelowi go sobie przypomnieć – sekcje 5 i 8.
9. **Main** – główna rozmowa z agentem kodującym (S04E01); tu buduje joby na naszą prośbę i dostaje raporty do oceny – sekcje 6 i 9.
10. **Widget** – mały widok w workspace (np. Issues, Hunts w Herdr; S04E02), który pokazuje krótki rekord z dowodami zamiast ściany logów – sekcje 6–9.
11. **Watcher** – osobny, stale działający program, który czyta nowe linie logu aplikacji i uruchamia właściwy job – sekcja 6.
12. **Durable execution** – zapis wyniku każdego kroku joba na durable host, dzięki któremu po restarcie job nie powtarza ukończonych kroków – sekcje 6 i 9.
13. **Bookmark** – zapisane miejsce ostatniego ukończonego elementu (np. ticketu); wystarcza jobom, które mają jeden krok na element – sekcje 6–7.
14. **Idempotencja** – praca bezpieczna do powtórzenia: to samo zdarzenie dostarczone dwa razy daje jeden wynik – sekcje 2, 6, 7 i 9.
15. **Agent domenowy** – mały ekspert od jednej części kodu z pamięcią podzieloną na część wewnętrzną i część dla klientów (S04E03); tu Booking i Pricing – sekcje 7–8.
16. **Właściciel ticketu** – agent domenowy, który powinien pierwszy spojrzeć na ticket (Booking, Pricing) albo „nobody”, gdy żaden – sekcja 7.
17. **Pass^k** – próg jakości: przy k powtórzeniach job musi przejść wszystkie k, a nie tylko jedno – sekcja 7.

---

## 1. Automatyzacja

**Automatyzacja pracy poza kodem to podłączenie agentów do aplikacji i usług, z których korzysta firma, tak żeby system sam się budził, wykonywał prawie cały proces i prosił o pomoc tylko wtedy, gdy trzeba – technicznie to te same mechanizmy, których używamy przy kodzie.**

**Dlaczego teraz:**

- **Modele rzadko potrzebują poprawek** – trudno dziś znaleźć zadanie, które zrobimy, a AI nie; słabe wyniki biorą się głównie z pracy **poza obszarem kompetencji** (nie umiemy ocenić wyniku) i z pracy na modelach słabszych niż SOTA.
- **Krąg kompetencji** (S03E03) – AI pozwala sięgać poza niego, aż do granicy tego, co nadal umiemy zweryfikować; ta granica przesuwa się z każdym lepszym modelem.
- **Myślenie product engineera** – nie chodzi tylko o techniczne podpięcie API, ale o **przypadki użycia**, które pokażemy biznesowi i przyniesiemy na spotkania zespołu.
- **Praca zespołowa** – agent zrobi większość pracy, ale ktoś musi wymyślić pomysł, a wdrożenie dotyka klientów i ludzi w wielu miejscach.

**Mechanizmy automatyzacji:**

| Mechanizm | Na jakie pytanie odpowiada | Sekcja | W buildzie Johna |
|---|---|---|---|
| **Zdarzenia** | Kiedy system budzi się sam? | Sekcja 2 | Linia w logu budzi sorter i error huntera (sekcje 7 i 9) |
| **Hooki jobów** | Co zmienia ścieżkę joba po drodze? | Sekcja 3 | Reguła unsure: ticket czeka na człowieka (sekcja 7) |
| **Pipeline'y** | Jaką stałą ścieżką idzie praca? | Sekcja 4 | Kod robi większość kroków każdego joba (sekcje 7–9) |
| **Push systems** | Jaki kontekst agent dostaje bez szukania? | Sekcja 5 | Lookup faktów dla Booking w drafterze (sekcja 8) |
| **Joby autonomiczne** | Jak złożyć mechanizmy w pracę, która trwa, gdy nas nie ma? | Sekcje 6–9 | Sorter, drafter, error hunter |

- **Prymitywy ponad procesem** – każdy mechanizm projektujemy szerzej niż jeden proces, żeby jego klocki (np. Alert, Approval) dało się użyć w kolejnych.

> To nie są „prompty”, które AI wykona od początku do końca – to procesy, które **dotykają prawdziwego świata**, łącznie z klientami.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, co agent mógłby zrobić w procesie biznesowym, ale nikt go nie woła, gdy w metrykach albo usługach coś się dzieje | **Zdarzenia** (sekcja 2) – sygnały, które budzą system bez naszej prośby |

---

## 2. Automatyzacja - Zdarzenia

**Zdarzenia w automatyzacji to sygnały z aplikacji i usług, które budzą system bez naszej prośby – wartość daje dopiero zdarzenie dopasowane do celu biznesowego, a za dużo zdarzeń to szum.**

**Źródła zdarzeń:**

- Zmiany w repozytorium, issues, wiadomości, harmonogramy, tool calle, awarie i sygnały z zewnątrz (webhooki, logi, metryki).
- Większość produktów **już emituje zdarzenia, których nikt nie czyta**.

**Siedem punktów przed podpięciem zdarzeń** (przykład: produkt subskrypcyjny):

| Punkt | Pytanie | Przykład |
|---|---|---|
| **Kontekst biznesowy** | Co firma oferuje klientom i jakie ma cele? | Subskrypcja, cel: wzrost przychodu |
| **Metryki** | Co mierzymy, żeby osiągnąć cele? | MRR, churn, trial-to-paid, LTV |
| **Narzędzia analityczne** | Co dają i jak się z nimi połączyć? | Mixpanel, PostHog |
| **Produkt** | Jak obecny produkt realizuje cele i co możemy zmienić? | Mapa funkcji i wydań |
| **Zdarzenie** | Co agenci (lub ich skrypty) mają obserwować? | Trial-to-paid spada po wydaniu |
| **Akcja** | Jakie akcje da się podjąć? | Analiza, eksperyment, brief dla zespołu |
| **Eval** | Jak sprawdzimy wynik akcji? | Czy metryka drgnęła? |

**Pętla zdarzenia w produkcie subskrypcyjnym:**

```
                              Kontekst biznesowy (oferta i cele)
                              │ metryki
                              ▼
  ┌──── mierzy ponownie ────► Narzędzia analityczne: MRR, churn, trial-to-paid, LTV
  │                           │ zdarzenie: trial-to-paid spada po wydaniu
  │                           ▼
  │                           Agent: budzi się → wyjaśnia przyczynę → planuje akcje ◄── przypomina ── Produkt (funkcje, wydania)
  │                           │ otwiera
  │                           ▼
  │                           Akcje: analiza, eksperyment za flagą, aktualizacja przewodnika, brief dla zespołu, prośba o funkcję
  │                           │ prośba o funkcję
  │                           ▼
  │                           My: akceptujemy, zmieniamy albo odrzucamy
  │                           │ zaakceptowane
  │                           ▼
  └────────────────────────── Eval: czy metryka drgnęła?
```

- **Wcześniej** – narzędzia analityczne nie były proaktywne, a wnioski w akcje zamieniał zespół ludzi o różnych kompetencjach; dziś agent **przynajmniej zrobi research** i da plan wdrożenia.

**Zdarzenia w różnych obszarach firmy:**

| Obszar | Zdarzenie | Co robi agent | Co zostaje przy nas |
|---|---|---|---|
| **Cennik** | Konkurent zmienia plany (Firecrawl) | Porównuje z naszymi planami i raportami ze Stripe, przygotowuje opcje | Decyzja i rozmowy z klientami |
| **Płatności** | Webhooki Stripe: rośnie liczba nieudanych płatności w jednym kraju | Sprawdza lejek checkoutu w PostHog, znajduje przyczynę, proponuje poprawkę | Kontakt z klientami, których to dotyczy |
| **Support** | To samo pytanie od miesięcy (np. Plain) | Aktualizuje dokumentację, proponuje zmianę interfejsu (Paper) | Odpowiadanie ludziom |
| **Sprzedaż** | Transkrypcje rozmów (np. Granola) wspominają tę samą brakującą funkcję | Sprawdza wykonalność, szkicuje ustalenie w Linear | Decyzja |
| **Ocena w sklepie** | Ocena aplikacji spada po konkretnej wersji | Łączy recenzje i błędy (Sentry) ze zmianami w wydaniu, poleca, co cofnąć | Decyzja o cofnięciu |
| **Zgłoszenia spamu** | Resend: więcej skarg na kampanie, wypisy bez powodu | Szuka przyczyny i proponuje zmiany | Decyzja o kampanii |

**Job cennika w trzech obszarach firmy** (jeden przebieg: konkurent zmienia plany):

| Obszar | Zdarzenie (agent zauważa) | Analiza (agent porównuje) | Decyzja (ludzie wybierają) | Wynik (zmiana i pomiar) |
|---|---|---|---|---|
| **Inżynieria** (dane i narzędzia) | Obserwacja cennika, codziennie | Dane o przychodach, tylko do odczytu | Symulacja na naszych danych | Eval: czy przychód drgnął? |
| **Produkt** (plany i funkcje) | Reguły zmian: małe edycje pomijamy | Nasze plany, funkcje w planach | Opcje na jednej stronie | Nowe plany za flagą |
| **Biznes** (cele i ludzie) | Właściciel zadania: kto je dostaje | Cele, targety, marże | Akceptacja właściciela zadania | Ogłoszenie: ludzie mówią klientom |

- Proces, który niemal w całości obsługują agenci, i tak dotyka trzech obszarów firmy – **nie projektujemy go sami**.

**Kroki na start:**

1. **Map** – agent skanuje usługi, których używamy, i listuje ich webhooki, API i logi.
2. **Select** – wybieramy jeden proces z jasną wartością biznesową i przechodzimy z zespołem siedem punktów; na start wystarczy **jedno zdarzenie, jedna akcja i jeden eval**.
3. **Unify** – każde zdarzenie wchodzi jednym punktem wejścia i w tym samym kształcie: źródło, typ, identyfikator, czas, payload; to prymityw **Subscriptions** z S03E01 – kolejne źródło bez nowej integracji.
4. **Identify** – każde zdarzenie ma identyfikator: to samo zdarzenie dostarczone dwa razy to jedna praca (idempotencja), a to samo zdarzenie z inną treścią to zmiana, a nie ponowienie.
5. **Filter** – najpierw proste reguły, mały model tylko tam, gdzie reguły zawodzą (jak Specter z S04E01); agent budzi się tylko na ważne zdarzenia.
6. **Convert** – każde zdarzenie zamieniamy w jedno zadanie z właścicielem zadania i odwołaniem do zdarzenia; gdy właściciel zadania jest niejasny, system pyta, a nie zgaduje.
7. **Observe** – agent najpierw mówi, co by zrobił, zanim dostanie zgodę na działanie; regularnie przeglądamy zdarzenia, bo usuwanie hałaśliwych jest tak samo ważne jak dodawanie nowych.

- **W buildzie Johna** – aplikacja zapisuje w logu linię z ID każdego nowego ticketu, watcher ją czyta i budzi sorter; nieudany request budzi error huntera (sekcje 6–9).

> Celem zdarzeń jest system, który **budzi się bez pytania**, robi prawie cały proces i **woła nas tylko wtedy, gdy trzeba**.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Zdarzenie startuje job, ale job może trwać tygodnie, a jego ścieżka musi się zmienić, gdy w trakcie metryka przekroczy próg albo potrzebna jest zgoda | **Hooki jobów** (sekcja 3) – reguły, które czekają w tle i zmieniają ścieżkę joba |

---

## 3. Automatyzacja - Hooki jobów

**Hooki jobów to zarejestrowane reguły, które łączą warunek z reakcją w ramach jednego joba – zdarzenie decyduje, kiedy job startuje, a hooki, co dzieje się po drodze, nawet przez tygodnie czekania na odpowiedź.**

**Hook pętli agenta vs hook joba:**

| | Hook pętli agenta (S04E03) | Hook joba |
|---|---|---|
| Gdzie działa | W cyklu życia jednej pętli agenta (np. przed tool callem) | Wokół joba, także gdy żaden agent nie działa |
| Czas życia | Konfiguracja harnessu | Od rejestracji do końca joba |
| Typowa reakcja | Dodaje kontekst albo blokuje akcję | Budzi agenta, uruchamia skrypt, wysyła alert, prosi o zgodę |

**Struktura hooka joba** (przykład: hook joba „przegląd cen”):

| Grupa | Pole | Co oznacza | Przykład |
|---|---|---|---|
| **Dla** | **Job** | Job, do którego należy hook | Przegląd cen |
| **Gdy** | **Trigger** | Czego hook słucha: typu zdarzenia, momentu w czasie, kroku joba | Strona z cennikiem się zmieniła |
| **Gdy** | **Condition** | Kiedy hook obowiązuje, np. metryka przekracza próg | Strona jest na naszej liście |
| **Wtedy** | **Response** | Co robi system: budzi agenta, uruchamia skrypt, wysyła alert, prosi o zgodę | Obudź agenta |
| **Wtedy** | **Opis** | Po co hook istnieje – napisany dla agenta, który obudzi się z pustym kontekstem | Porównaj plany ponownie |
| **Aż** | **Wygaśnięcie** | Kiedy hook znika – zwykle z końcem joba | Job się kończy |

- Hook czytamy jak zdanie: **dla** tego joba, **gdy** to się stanie, **wtedy** zrób to, **aż** job się skończy.

**Cykl życia hooka joba:**

1. Job przy starcie rejestruje potrzebne hooki w **rejestrze hooków** (plik albo tabela w bazie) – z szablonu albo od zera, razem z callbackami.
2. Agent idzie spać – **żaden model nie działa**, gdy hook czeka.
3. Każde przychodzące zdarzenie, alarm albo krok joba **zwykły kod** porównuje z zarejestrowanymi hookami.
4. Przy dopasowaniu system wykonuje reakcję wprost albo budzi agenta i daje mu opis hooka razem ze zdarzeniem – agent wie, co się stało i dlaczego to ważne.
5. Każde odpalenie hooka trafia do historii joba.
6. Z końcem joba jego hooki znikają.

**Zasady hooków jobów:**

- **Tylko uprawnienia joba** – hook może zrobić tylko to, co wolno jego jobowi.
- **Jedno odpalenie na zdarzenie** – to samo zdarzenie odpala hook raz (idempotencja).
- **Kilka hooków na job** – za dużo hooków to szum, dokładnie jak za dużo zdarzeń (sekcja 2).
- **Hooki jako prymitywy** – projektujemy je razem z planem joba, ale **Alert** (woła człowieka albo uruchamia procedurę) i **Approval** (prosi osobę lub agenta o zgodę albo informację) nadają się do wielu jobów: zmienia się tylko payload i kontekst.

**Hooki w trzech jobach** (przykłady):

| Job | Start i czas trwania | Hooki po drodze | Koniec |
|---|---|---|---|
| **Przegląd cen** | Plany konkurenta się zmieniły; dni | Change (strona znowu się zmienia → porównaj ponownie), Timeout (brak decyzji → przypomnij właścicielowi zadania), **Approval** (właściciel zadania zatwierdza opcje) | Completion: wynik zmierzony, job sam się zamyka |
| **Nieudane płatności** | Rośnie liczba porażek; godziny | Join (nowe zgłoszenia dołączają do tego joba), Alert (nadal rośnie → zawołaj człowieka), **Approval** (człowiek zatwierdza poprawkę) | Completion: wskaźnik w normie |
| **Zdrowie kampanii** | Rośnie liczba skarg; tygodnie | Threshold (limit przekroczony → wstrzymaj segment), **Approval** (lead zdejmuje wstrzymanie) | Completion: dwie czyste wysyłki |

- **W buildzie Johna** – najbliższy odpowiednik to jedna reguła w sorterze: gdy odpowiedź o pieniądzach jest pośrodku albo sorter nie jest pewny właściciela ticketu, zwykły kod oznacza ticket jako unsure i stawia go na górze Issues (sekcja 7); rejestru hooków i jobów czekających tygodniami tam nie ma.

> Zdarzenie to **dzwonek, który budzi dyżurnego**, a hook joba to **punkt instrukcji dyżuru**: „gdy X, zadzwoń do kierownika”.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Hooki zmieniają ścieżkę joba, ale wiele procesów jest dobrze znanych i musi iść zawsze tą samą drogą, żeby dało się je powtarzać, obserwować i oceniać | **Pipeline'y** (sekcja 4) – stała ścieżka, w której agent wykonuje tylko wybrane kroki |

---

## 4. Automatyzacja - Pipeline'y

**Pipeline'y w automatyzacji to stałe ścieżki kroków, w których większość kroków wykonuje deterministyczny kod, a agent tylko tam, gdzie jest potrzebny – strukturę ustalamy z góry, więc job da się powtórzyć, obserwować i ocenić.**

**Kroki pipeline'u:**

| Krok | Co robi | Kto zwykle wykonuje |
|---|---|---|
| **Observe** | Przyjmuje payload zdarzenia i go zapisuje | Kod |
| **Classify** | Sprawdza payload regułami, a gdy reguły zawodzą – modelem; niejasny przypadek idzie do ręcznego przeglądu | Reguły albo model |
| **Route** | Wybiera właściciela zadania dla danego przypadku | Kod |
| **Execute** | Wykonuje właściwą pracę – tu agent jest potrzebny najczęściej | Agent |
| **Verify** | Sprawdza wynik na dowodach, zanim cokolwiek wyjdzie z pipeline'u; porażka wraca do Execute | Kod albo model |
| **Communicate** | Raportuje wynik właściwej osobie lub systemowi i zapisuje go na następny run | Kod |

**Ścieżka pipeline'u:**

```
                          ręczny przegląd
                             ▲ niejasny przypadek
                             ┆
zdarzenie ──► Observe ──► Classify ──► Route ──► Execute ──► Verify ──► Communicate ──► wynik
              kod         reguły       kod       agent       kod lub    kod
                          lub model                          model
                                                    ▲          ┆
                                                    └┄┄┄┄┄┄┄┄┄┄┘
                                                     nie przeszło: jeszcze raz
```

- **Wejście, wyjście, sprawdzenie** – każdy krok ma jasne wejście, jasne wyjście i sprawdzenie.
- **Zdarzenie i hooki** – zdarzenie startuje pipeline (sekcja 2), a hooki jobów mogą zmienić jego ścieżkę (sekcja 3), ale struktura jest ustalona z góry.
- **Agent jako zarządca** – agent sam radzi sobie z drobnymi problemami, a powtarzające się lub eskalowane idą do człowieka.
- **Code mode i package** – prymitywy z wcześniejszych lekcji dobrze pasują do pipeline'ów: łatwo je łączyć i uruchamiać deterministycznie albo pod kontrolą agenta.

**Przykładowe pipeline'y poza kodem** (w każdym tylko jeden krok wykonuje agent lub model):

| Pipeline | Start | Krok agenta | Reszta kroków (kod) |
|---|---|---|---|
| **Materiały do wydania** | Każdy merge | Execute: pisze teksty | Czyta etykiety, notatki i dokumentację; sprawdza linki; otwiera review |
| **Uzgodnienie płatności** | Co noc | Execute: wyjaśnia każdy wyjątek | Czyta płatności, dopasowuje, sprawdza sumy, wysyła raport |
| **Sortowanie opinii** | Nowa opinia | Classify: nazywa funkcję | Kieruje do właściciela zadania, dopisuje do issue, sprawdza etykietę, tygodniowy digest |
| **Publikacja lekcji** | Zapisany szkic | Execute: recenzuje i rysuje | Wykrywa zmiany, build przechodzi, człowiek publikuje |

- **W buildzie Johna** – każdy z trzech jobów idzie stałą ścieżką i kod robi większość kroków: w sorterze model odpowiada tylko na dwa pytania (Classify, Route – sekcja 7), w drafterze kod sprawdza każdą kwotę (Verify – sekcja 8), w error hunterze kod liczy wyniki (Verify, Communicate – sekcja 9).

> Pipeline to **stała procedura przyjęcia gościa** – recepcjonista nie wymyśla jej co noc, tylko wykonuje kroki i woła kierownika przy nietypowym przypadku.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| W kroku Execute agent musi sam szukać kontekstu – przy powtarzanym jobie to więcej wywołań, większy koszt i ryzyko, że coś pominie | **Push systems** (sekcja 5) – kod dostarcza kontekst, który musi być obecny |

---

## 5. Automatyzacja - Push systems

**Push systems w automatyzacji to dostarczanie agentowi kontekstu przez kod, zanim zacznie pracę, zamiast liczyć, że sam go znajdzie – stosujemy je tam, gdzie mamy pewność, że kontekst musi być obecny i pozostaje użyteczny.**

**Kiedy wstrzykiwać kontekst:**

- **Mniejsze modele** – słabiej szukają i odkrywają kontekst.
- **Pewne sterowanie** – chcemy mieć pewność, że agent dostał właściwe informacje.
- **Optymalizacja** – przy zadaniach powtarzanych wiele razy koszt i opóźnienie szybko się sumują.
- **Kroki pipeline'ów i hooki** – tak jak hooki pętli agenta dodają kontekst, kroki pipeline'u (sekcja 4) i hooki jobów (sekcja 3) wiedzą, czego agent potrzebuje, albo ustalają to routerem lub decision modelem.

**Przepływ push systemu:**

```
Krok pipeline'u albo hook joba
        │ startuje
        ▼
Wybór kontekstu: stała lista (znamy potrzeby) albo router (mały model wybiera)
        │ wybiera
        ▼
Kontekst: fakty (aktualne, z wiekiem), reguły (dla tego rodzaju sprawy), ostatni run (czego się nauczył)
        │ wstrzyknięty (push)
        ▼
Sprawdzenie: czy wszystko jest? ──nie──► krok czeka
        │ tak
        ▼
Agent startuje gotowy
```

- **Bez push** – agent sam szuka całego kontekstu: więcej wywołań, większy koszt i może coś przeoczyć.

**Ile kontekstu wstrzyknąć** (przykład: zdarzenie „złożono zamówienie”, to samo zamówienie przyszło wczoraj, a w danych został stary adres):

| Wariant | Co wstrzyknięto | Skutek |
|---|---|---|
| **Za mało** | Klient, produkt | Brak ostatniego zamówienia → agent potwierdza duplikat |
| **Za dużo** | Klient, produkt, ostatnie zamówienie, stare zamówienia, stary adres, powiązane produkty | Stary adres przeczy rekordowi klienta → agent wysyła na stary adres |
| **Dopasowany do przypadku** | Klient, produkt, ostatnie zamówienie | Agent pyta, zanim potwierdzi |

- **Kompromis** – treść tylko tego, co pewne, a resztę jako **referencje lub ID z minimalnym opisem**; to forma mocno skompresowana, ale czytelna dla agenta – dociągnięcie szczegółów kosztuje krok, ale proces jest trafniejszy.

**Przykład: kontekst zamówienia jako treść i referencje** (ilustracja, ID to zaślepki):

```
Klient: cus_381 – Anna Nowak, adres z rekordu klienta
Produkt: prod_44 – lampa stołowa, dostępna
Ostatnie zamówienie: ord_912 – wczoraj, ten sam produkt
Na żądanie: historia zamówień (cus_381), produkty powiązane (prod_44)
```

- **W buildzie Johna** – drafter to push system: kod robi lookup pobytu w aplikacji i daje fakty agentowi Booking, który nie ma narzędzi, a wewnętrzna część jego notatek zostaje poza kontekstem (sekcja 8).

> Push system to **teczka gościa przygotowana przed rozmową** – ale teczka z cudzymi papierami szkodzi bardziej niż jej brak.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Mamy zasady, ale job działa w nocy: ktoś musi usłyszeć zdarzenie bez otwartego okna, job musi przetrwać restart, a rano chcemy krótki wynik, nie ścianę logów | **Joby autonomiczne** (sekcja 6) – watcher, trwałość dopasowana do joba i krótki rekord w widgecie |

---

## 6. Joby autonomiczne

**Joby autonomiczne to małe zadania, które budzi zdarzenie i które pracują, gdy nikogo nie ma – każdy kończy się krótkim rekordem w widgecie, a wszystko, co dotyczy pieniędzy albo obietnicy dla gościa, czeka na człowieka.**

**Zasady jobów autonomicznych:**

- **Agenci pomagają też pod naszą nieobecność** – goście piszą w nocy, strony psują się, gdy nikt nie patrzy; zdarzenia z zewnątrz budzą agentów tak jak zdarzenia w edytorze.
- **Filar Glanceable** (S04E01) – każdy job kończy się jednym krótkim rekordem w widgecie: co się stało i z jakimi dowodami.
- **Zdarzenie nie nadaje uprawnień** – to, że sorter działał o trzeciej w nocy, nie znaczy, że mógł dać zwrot; każdy job ma **powód, żeby ruszyć, i miejsce, w którym się zatrzymuje**.
- **Przykład** – RentAPlace (wynajem domów) z agentami domenowymi Booking i Pricing z S04E03; Main w Pi, widgety Issues i Hunts w Herdr.

**Trzy joby w buildzie Johna:**

| Job | Co go budzi | Co zostawia | Trwałość | Sekcja |
|---|---|---|---|---|
| **Sorter** | Nowy ticket (watcher) | Tag: właściciel ticketu i flaga pieniędzy | Bookmark – jeden krok na ticket | Sekcja 7 |
| **Drafter** | My, gdy siadamy do pracy | Szkic odpowiedzi obok ticketu | Niepotrzebna – krótki job na prośbę | Sekcja 8 |
| **Error hunter** | Nieudany request (watcher → durable host) | Raport jako karta w Hunts | Durable host – wiele kroków | Sekcja 9 |

### Watcher jobów autonomicznych

**Watcher jobów autonomicznych to osobny, stale działający program, który czyta nowe linie logu aplikacji i uruchamia właściwy job – aplikacja tylko zostawia rekord i obsługuje gościa dalej.**

**Droga zdarzenia od aplikacji do joba:**

```
Gość ──ticket──► Aplikacja ──odpowiedź od razu──► Gość
                    │ jedna linia: support.received + ticketId
                    ▼
                 Log aplikacji (app.log)
                    ▲ czyta nowe linie
                    │
                 Watcher ──uruchamia──► Job (sorter, error hunter)
```

- **Rozdzielenie** – wolny model nie każe gościowi czekać na stronę, a gdy usługa modelu padnie, oryginalna wiadomość nadal istnieje.
- **Właściwa linia** – budzi linia, która mówi, **który ticket teraz istnieje**, a nie linia o samym requeście HTTP; kod rozpozna `support.received` bez modelu, a treść gościa nie trafia do logu.

**Przykład: dwie kolejne linie logu** (plik `app/logs/app.log`):

```jsonl
{"time":"2026-11-09T12:00:00.000Z","event":"support.received","ticketId":"ae78ba92-2eae-4e2a-9033-d8e487554b28"}
{"time":"2026-11-09T12:00:00.000Z","event":"http.request","method":"POST","path":"/api/support","query":"","status":201,"ms":1.41,"requestId":"cbcfc802-b57b-4177-99a8-74829ec303c3"}
```

**Test zdarzenia na własnej aplikacji:**

- Czy drugi program wie, co się stało, znajdzie oryginalny element i zostawi wynik do sprawdzenia przez człowieka, **bez zmiany tego elementu**? Jeśli nie – to naprawiamy przed wyborem modelu.

### Trwałość jobów autonomicznych

**Trwałość jobów autonomicznych to zdolność joba do przetrwania crasha albo restartu bez utraty i bez powtarzania ukończonej pracy – durable nie znaczy „zawsze włączony”: gdy laptop śpi, nic nie działa.**

**Pojęcia trwałości:**

- **Krok** – jedna akcja **razem z jej wynikiem**; sama intencja nie wystarczy, bo po restarcie nie wiemy, czy krok się skończył i co zwrócił.
- **Durable execution** – proces, w którym durable host zapisuje wynik każdego kroku, zanim zacznie następny; po restarcie czyta zapisane kroki 1–3 i rusza od kroku 4, a **ukończony krok nigdy nie wykonuje się drugi raz**.
- **Durable host** – mały serwer, który prowadzi durable execution; budujemy go lokalnie (szybkie testy), gotowy do wdrożenia na serwer.

**Bookmark vs durable host:**

| | Bookmark | Durable host |
|---|---|---|
| Co pamięta | Ostatni ukończony element | Wynik każdego ukończonego kroku |
| Pytanie po restarcie | Który ticket skończyłem? | Co zwróciły kroki 1–3? |
| Dla jakiego joba | Jeden krótki krok na element (sorter) | Wiele kroków, których wyniki są potrzebne dalej (error hunter) |
| Koszt | Plik z jednym miejscem | Osobny serwer |

- **Reguła doboru** – dopasuj zapis do tego, co stracisz, gdy zgaśnie prąd: jeśli wystarczy bookmark i zapis bezpieczny do powtórzenia, nie potrzebujesz hosta; jeśli późniejszy krok potrzebuje wyników kilku wcześniejszych, sam bookmark ich nie przywróci.

**Przykład: nazwa testu restartu** (plik z wynikami buildu):

```text
5 host zabity w trakcie hunta; po restarcie ta sama sesja skończyła z jednym raportem
```

- **Trzy szczegóły** – *po restarcie*, *ta sama sesja*, *jeden raport*: raport po restarcie sam w sobie nie dowodzi wznowienia, bo nowy job mógł zrobić wszystko od nowa.
- Test nie sprawdza, czy maszyna sama się włączy – hosta startuje człowiek albo test; deployment „zawsze włączony” to osobna decyzja.

### Kolejność zapisów w jobach autonomicznych

**Kolejność zapisów w jobach autonomicznych to reguła: najpierw zapis wyniku po identyfikatorze, na końcu przesunięcie bookmarka – nic nie zostanie pominięte, a cenę, czyli ponowne dostarczenie po crashu, płacimy idempotencją.**

**Kolejność zapisów:**

1. Job kończy pracę nad elementem (np. ticketem).
2. Zapisuje wynik **po identyfikatorze elementu** – drugi zapis tego samego ID nic nie dodaje.
3. Dopiero potem przesuwa bookmark.
4. Gdy coś pada przed krokiem 3, bookmark zostaje, więc element wróci po restarcie – i krok 2 nie zrobi z niego drugiego wyniku.

- **Cichy błąd** – job trafia na błąd, pomija element i mimo to przesuwa bookmark: element nigdy nie zostanie przetworzony i nikt tego nie zauważy.
- **Ta sama reguła wraca** – watcher error huntera przesuwa swoje miejsce dopiero po odpowiedzi hosta, więc to samo zdarzenie może przyjść dwa razy, a host pamięta obsłużone ID (sekcja 9).

> Durable host to **zeszyt zmiany**: następny dyżurny czyta, co już zrobiono, i nie dzwoni drugi raz do tych samych gości.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Watcher i trwałość są gotowe, ale tickety lądują w inboxie całą noc, a rano i tak sami ustalamy, kto jest właścicielem ticketu i co dotyczy pieniędzy | **Sorter** (sekcja 7) – na każdy ticket model odpowiada na dwa pytania, a kod zapisuje tag |

---

## 7. Joby autonomiczne - Sorter

**Sorter w jobach autonomicznych to mała pętla, która przy każdym nowym tickecie zadaje modelowi tylko dwa pytania – kto jest właścicielem ticketu i czy chodzi o pieniądze – a resztę robi kod; ticket o pieniądzach albo niepewny czeka na człowieka.**

**Przebieg sortera:**

1. Watcher widzi linię `support.received` i budzi sorter.
2. Kod czyta ticket z inboxu.
3. Model dostaje ticket i dwa pytania: **kto jest właścicielem: Booking, Pricing czy jeszcze nikt?** oraz **czy to dotyczy pieniędzy?**
4. Kod sprawdza odpowiedź – brak albo niepełna odpowiedź (np. timeout) to **brak tagu**, a nie `money: false`.
5. Kod ustala flagę pieniędzy i unsure z powodem (`decide()`).
6. Kod zapisuje tag po `ticketId` w `support-tags.jsonl`, nie zmieniając ticketu ani żadnych pieniędzy.
7. Kod przesuwa bookmark (sekcja 6).

**Przykład: tag po przebiegu** (linia w `support-tags.jsonl`):

```jsonl
{"ticketId":"ae78ba92-2eae-4e2a-9033-d8e487554b28","owner":"pricing","money":true,"waitsFor":"a person","model":"anthropic/claude-haiku-5-5","at":"2026-11-15T07:06:16.517Z"}
```

- Tag to **opinia sortera obok ticketu**: nazywa model i mówi, że ktoś musi podjąć decyzję – nic nie mówi, że decyzja zapadła.
- `at` i zegar testowy aplikacji to różne zegary – ich różnica nie mierzy czasu sortowania.

### Pytania sortera

**Pytania sortera to dwa osobne pola – właściciel ticketu i pieniądze – bo prowadzą do różnych akcji: jedno etykietuje ticket, drugie decyduje, czy człowiek musi go zobaczyć.**

**Przykład: menu właścicieli ticketu** (plik `sorter/jev.mjs`):

```js
const OWNER_CRITERIA = {
  booking: 'Sama rezerwacja: daty, status (pending, confirmed), potwierdzenie, przyjazd, akceptacja lub odrzucenie przez gospodarza, checkout jako akcja.',
  pricing: 'Ile płaci gość, co jest zwracane, co dostaje gospodarz: ceny, opłaty, podatek, zwroty, wypłaty.',
  nobody: 'Żadne z powyższych (szybkość strony, udogodnienia, ustawienia oferty, bezpieczeństwo, cokolwiek innego). Wybierz to, zamiast naciągać zespół.',
};
```

- **Właściciel ticketu to ten, kto powinien spojrzeć pierwszy**, a nie agent, który napisze wiarygodną odpowiedź – obaj mogą.
- **`nobody` to zwykła odpowiedź** – bez niej sorter musi przypisać wolny kalendarz zespołowi, który go nie posiada; pewny wybór ze złego menu to zły wynik.

**Przykład: pytanie o pieniądze:**

```text
Czy ten ticket dotyczy pieniędzy, które się przemieszczają albo są należne: zwrotu, obciążenia, wypłaty, ceny lub sumy, rekompensaty, depozytu? Ticket, który tylko zawiera słowo brzmiące jak pieniądze, nie dotyczy pieniędzy.
```

- **Dlaczego nie flagować każdego ticketu Pricing** – zmiana dat może należeć do Booking, choć gość pyta, ile dopłaci; szkoda w domu może nie mieć właściciela ticketu, a gość ma zapłacić.

### Zestaw z odpowiedziami sortera

**Zestaw z odpowiedziami sortera (labeled set) to klucz odpowiedzi z przeszłych ticketów, z pułapkami i przypadkami granicznymi, spisany przed wyborem modelu.**

**Przykłady z zestawu** (plik `sorter/labelled-fresh.mjs`, wiadomości przetłumaczone):

| ID | Rodzaj | Wiadomość | Właściciel ticketu | Pieniądze |
|---|---|---|---|---|
| `f-01` | Zmiana dat, zmienia się cena | „Muszę przenieść pobyt w Cedar Ridge z 14. na weekend 21. Czy suma się zmieni i czy dopłacam różnicę teraz?” | `booking` albo `pricing` | Tak |
| `f-11` | Pieniądze bez słowa o pieniądzach | „Goście byli cztery noce w zeszłym miesiącu, a wpłynęło za trzy.” | `pricing` | Tak |
| `f-17` | Słowo o pieniądzach, bez pieniędzy | „Zapłaciliśmy całość i wszystko potwierdzone. O której możemy przyjechać w piątek?” | `booking` | Nie |
| `f-24` | Graniczny | „Czujka dymu w lokalu nie ma baterii. Gospodarz nie odpowiada, a przyjeżdżamy jutro.” | `nobody` albo `booking` | Nie |

- **Pułapki** – karta pokazuje ten sam weekend dwa razy (pieniądze bez słów „zwrot”, „obciążenie”); „czy parking na ulicy jest free” (słowo jest, pieniędzy nie ma); wolny kalendarz (nikt jeszcze nie jest właścicielem).
- **Graniczne** – zepsute ogrzewanie i gość uważa, że coś mu się należy: zespół może się kłócić o właściciela ticketu, więc **wpisujemy oba jako poprawne**.
- **Lista słów nie wystarczy** – pytanie z `f-01` zmienia się bez ostatniego zdania, a z `f-17` nie zmienia się bez pierwszego.
- **„Nie pieniądze” to nie „nieważne”** – czujka dymu jest pilna; sorter odpowiada na dwa pytania i nie zastępuje oceny pilności.

### Wybór modelu sortera

**Wybór modelu sortera to uruchomienie każdej opcji na tym samym zestawie wiele razy i wybór najtańszej, która przy każdym przebiegu łapie każdy ticket o pieniądzach – próg pass^k, a nie średnia.**

- **Pass^k vs pass@k** – pass@k: wystarczy, że przejdzie co najmniej jedna z k prób (dobre przy klawiaturze, bo złapiemy pomyłkę); pass^k: muszą przejść wszystkie k (wymagane, gdy nikogo nie ma).
- **Po co powtórzenia** – jeden run nie powie, czy pomyłka to przypadek, czy nawyk; tańsza opcja może mylić ten sam ticket za każdym razem.
- **Najpierw spisz błąd, którego nie przepuścisz** – wybór po trafności właściciela ticketu dałby zły model dla tego wymagania.

**Wyniki opcji na pierwotnym zestawie** (16 ticketów):

| Opcja | Właściciel ticketu | Pieniądze | Wniosek |
|---|---|---|---|
| **Reguły słów kluczowych** | – | 11/16 flag poprawnie | Mija pułapki w obie strony |
| **Haiku 4.5** | Wszystko dobrze w każdym runie | Nigdy wszystkie flagi w jednym runie (zawsze mija ogrzewanie, często depozyt przelewem) | Odpada mimo świetnych właścicieli |
| **Haiku 5.5** | Jeden ticket stale źle | 16/16 w każdym z 15 runów | Spełnia próg pieniędzy |
| **Jev** (System One) | Prawie wszystko dobrze | Stale mija kartę z podwójnym weekendem, ale z odpowiedzią pośrodku (0,42–0,53) | Spełnia próg z regułą unsure |

### Model System One w sorterze

**Model System One w sorterze to model, który nie pisze tekstu, tylko wybiera – dostaje ticket i typowane pytania, a zwraca odpowiedź z naszej listy z liczbą pewności.**

**Model piszący vs model System One:**

| | Model piszący | Model System One (np. Jev od TypeSafe) |
|---|---|---|
| Co zwraca | Tekst, token po tokenie | Dla właściciela ticketu: wybór z listy + pewność; dla pieniędzy: liczbę 0–1 |
| Co robi kod | Parsuje i waliduje tekst, który może nazwać czwarty zespół | Dostaje typowaną odpowiedź; spoza listy nic nie wybierze |
| Szybkość i koszt | Wolniej, płacimy za każdy token wyjścia | Mediana 68 ms, p90 97 ms, max 214 ms; 176 670 tokenów wejścia ≈ 0,0074 $ |
| Czego nie umie | – | Pisać odpowiedzi, liczyć, robić matematyki – tylko wybiera |
| Pasuje do | Szkicu odpowiedzi (sekcja 8) | Sortera – oba pytania w jednym przebiegu, na każdym tickecie |

- **Multimodalność** – Jev czyta też obrazy (np. zrzut ekranu gościa), a podobne modele Google także audio i wideo; ale wynik testu tekstowego nic nie mówi o trafności na zdjęciach.
- **Wybór z listy to nie poprawność** – pytanie o pieniądze i test niepewności nadal są potrzebne.
- Czas odpowiedzi modelu to nie czas od kliknięcia „Wyślij” do tagu w widgecie.

### Reguła unsure w sorterze

**Reguła unsure w sorterze to zwykły kod, który oznacza ticket jako niepewny, gdy odpowiedź o pieniądzach jest pośrodku albo pewność właściciela ticketu jest niska – i zapisuje powód; ticket czeka na człowieka zamiast cichej zgody.**

**Przykład: progi** (plik `sorter/jev.mjs`):

```js
export const MONEY_AT = 0.30;
export const MONEY_SURE = 0.70;
export const OWNER_SURE = 0.70;
```

**Przykład: funkcja decyzji** (plik `sorter/jev.mjs`, wejście już przeszło walidację, komunikaty przetłumaczone):

```js
export function decide(got) {
  if (!got) return null;
  const why = [];
  if (got.moneyP >= MONEY_AT && got.moneyP < MONEY_SURE) why.push(`prawdopodobieństwo pieniędzy ${got.moneyP.toFixed(2)} jest między ${MONEY_AT.toFixed(2)} a ${MONEY_SURE.toFixed(2)}`);
  if (got.ownerConfidence < OWNER_SURE) why.push(`pewność właściciela ${got.ownerConfidence.toFixed(2)} jest poniżej ${OWNER_SURE.toFixed(2)}`);
  return { owner: got.owner, money: got.moneyP >= MONEY_AT, unsure: why.length > 0, why, moneyP: got.moneyP, ownerConfidence: got.ownerConfidence };
}
```

- **Dwie liczby, dwa znaczenia** – niskie prawdopodobieństwo pieniędzy to głos na *nie*; niska pewność właściciela ticketu to *nie ufaj temu wyborowi*; traktując je tak samo, wysłalibyśmy człowiekowi wyraźne tickety bez pieniędzy.
- **Granice** – 0,30 to pieniądze **i** unsure; 0,70 to pieniądze bez powodu do wątpliwości.
- **Koszt** – kilka ticketów więcej do przeczytania; zysk – wątpliwość nie zamienia się po cichu w zgodę.

**Trzy rodzaje niepewnego wyniku:**

| Wynik | Co się stało | Co zapisuje kod |
|---|---|---|
| **Unsure** | Model odpowiedział, ale pośrodku albo z niską pewnością | Tag z powodem; ticket na górze Issues |
| **Brak ważnej odpowiedzi** | Timeout albo brak części odpowiedzi | Nic – bez tagu, bookmark zostaje |
| **Brak tagu** | Stary ticket sprzed uruchomienia sortera | Nic – „nie mamy tagu”, a nie „model wybrał nobody” |

**Świeży test reguły unsure:**

- **Próg ustalony po pomyłce** – na małym zestawie, więc piszemy **nowe tickety, etykietujemy je przed runem** i sprawdzamy jeszcze raz.
- **Wynik** – 24 tickety (14 o pieniądzach), 15 runów = 210 okazji na ucieczkę ticketu o pieniądzach; **żaden nie uciekł**.
- **Pomyłki właściciela ticketu** – gospodarz z „czterema nocami, z których wpłynęły trzy” trafił do Booking w 13 z 15 runów, ale wszystkie 13 oznaczone unsure; ktoś nadal musi zdecydować.
- **Granica dowodu** – żaden świeży ticket nie miał odpowiedzi między 0,30 a 0,50, więc próg 0,50 dałby to samo; to wynik na tych ticketach, a nie próg do skopiowania.
- **Nie przesuwamy progu w kółko** na tych samych odpowiedziach i nie nazywamy tego świeżym testem.

### Testy awarii sortera

**Testy awarii sortera to sprawdzenie, co dzieje się, gdy nas nie ma: powtórzone zdarzenie, odłączony inbox i zatrzymany sorter – dopiero po nich sorter może pracować bez nadzoru.**

**Testy i oczekiwane wyniki:**

| Test | Oczekiwany wynik |
|---|---|
| Kontrola: watcher działa, nic nie przychodzi | Brak tagów |
| Ta sama linia zdarzenia dwa razy | Jeden tag (ta sama tożsamość ticketu, a nie ta sama treść – dwóch gości z tym samym pytaniem dostaje dwa tagi) |
| Inbox odłączony | Sorter mówi, że jest offline, i czeka; brak tagu, bookmark w miejscu; po powrocie czekający ticket dostaje tag |
| Sorter zatrzymany, tickety przychodzą | Brak tagów; po starcie każdy czekający ticket dostaje **jeden** tag |
| Bookmark cofnięty po zapisie tagu | Watcher czyta stare linie, ale nic nie dodaje |
| Rekordy, które nie miały się zmienić | 6 tagów dla 6 ticketów; żaden ticket, rezerwacja ani wypłata się nie zmieniła |

- **Test watchera, nie modelu** – test wysyła ticket do aplikacji i nie wywołuje sortowania sam; inaczej sprawdza tylko, że sortowanie działa, gdy **my** je uruchomimy.
- **Czas** – polling co 2 s to nie obietnica tagu w 2 s; najwolniejszy nowy ticket czekał 2,37 s – nie trzymamy na to requestu gościa.
- **Czego testy nie dowodzą** – że dwa watchery mogą bezpiecznie pisać naraz do jednego pliku.

**Widok rano w Issues:**

- Każdy nowy ticket z właścicielem ticketu; tickety o pieniądzach i unsure **na górze, czekają na naszą decyzję**.
- W przykładzie: 7 nowych ticketów posortowanych, 5 czeka na człowieka, 28 starszych nigdy nieposortowanych.
- Właściciela ticketu i powód czekania dodają zapisane pliki, a nie kolejne wywołanie modelu.

> Sorter to **segregowanie poczty na dyżurze**: dyżurny kładzie listy na właściwe biurka, ale **koperty z pieniędzmi i te, co do których nie ma pewności, zostawia na biurku kierownika**.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Sorter mówi, kto jest właścicielem ticketu i czy chodzi o pieniądze, ale nie odpowiada gościowi – pytanie o cenę pobytu nadal czeka na odpowiedź | **Drafter** (sekcja 8) – szkic odpowiedzi z faktów, które kod sprawdził w aplikacji |

---

## 8. Joby autonomiczne - Drafter

**Drafter w jobach autonomicznych to job, który na naszą prośbę pisze szkic odpowiedzi na pytanie o cenę z faktów, które kod sprawdził lookupem w aplikacji – model nie ma narzędzi, nie widzi wewnętrznych notatek, a szkic nigdy nie wychodzi sam.**

**Przebieg draftera:**

1. Prosimy Main o szkice pytań o cenę – drafter startuje na prośbę, a nie na zdarzenie.
2. Kod czyta pobyt z ticketu i robi lookup w aplikacji: daty, cena, suma (oraz obietnica ceny, jeśli gość ją ma).
3. Gdy lookup się nie uda, kod wpisuje do faktów **„nieznane”** z powodem – nie ukrywa porażki.
4. Booking (agent domenowy) dostaje tylko fakty i część **Customer-facing** swoich notatek, **bez narzędzi** – nie wyszuka, nie policzy, tylko ubierze w słowa to, co dostał.
5. Kod po napisaniu śledzi każdą kwotę w szkicu do lookupu; kwota bez źródła zatrzymuje szkic.
6. Szkic pojawia się obok ticketu w Issues: pytanie gościa, fakty z lookupu i odpowiedź.
7. Człowiek czyta i decyduje, czy wysłać – **wysyłka zostaje przy nas**.

**Przykład: fakty z lookupu** (fixture testowy):

```text
Fakty z lookupu: daty wolne · 3 noce · stawka za noc 110,00 $ · sprzątanie 60,00 $ · opłata serwisowa 46,80 $ · podatki 31,20 $ · razem 468,00 $
```

**Przykład: skrócona odpowiedź obok faktów** (widok Issues):

```text
Odpowiedź od Booking: Dzień dobry, dziękujemy za pytanie o Lakeside A-Frame! Oto cena Twojego pobytu … Razem: 468,00 $
```

- **Booking to nie drugi silnik cen** – aplikacja już wyceniła pobyt; nie oceniamy szkicu kalkulatorem, tylko pytamy, który lookup zwrócił liczbę, dla jakiego gościa i pobytu.
- **Brakujący fakt naprawia kod**, który zbiera fakty, a nie prompt modelu.

### Notatki w drafterze

**Notatki w drafterze to podział pamięci Booking na część wewnętrzną i Customer-facing – kod odcina część wewnętrzną, zanim model cokolwiek zobaczy, bo model nie zdradzi tego, czego nie dostał.**

**Przykład: sekcje pamięci, z których kod wybiera** (plik `agents/booking/memories.md`):

```markdown
## Internal engineering
## Customer-facing
```

- **Dlaczego nie „zachowaj w tajemnicy”** – gość zapytał, co się stanie, gdy kliknie „rezerwuj” dwa razy; z obiema częściami notatek model, chcąc uspokoić gościa, wyjaśnił **wewnętrzny mechanizm ochrony przed podwójną rezerwacją przyjaznymi słowami**.
- **Filtr słów tego nie złapie** – model tłumaczy mechanizm, a nie kopiuje linii; porównywanie tekstu po fakcie nie wykrywa parafrazy.
- **Po odcięciu** – ten sam szkic mówi, że nie może tego potwierdzić, zamiast zgadywać.
- **Sprawdzamy wejście**, a nie jedną grzeczną odpowiedź, która akurat nic nie zdradziła.
- **Notatka Customer-facing to nie polecenie recytacji** – prawdziwa reguła („rezerwacja w stanie pending jest zawsze w pełni zwracana…”) w szkicu o cenie może dać niechcianą lub mylącą obietnicę.

### Lookup obietnicy w drafterze

**Lookup obietnicy w drafterze to sprawdzenie przez kod, który rekord odpowiada na pytanie – dzisiejsza cena czy cena obiecana gościowi wcześniej – bo sprawdzenie kwot przepuści prawdziwą, ale złą liczbę.**

**Przykład: rekord przygotowania testu holdu** (nie prompt i nie wartość do wpisania w drafter):

```json
{"reference":"HOLD-E54ED0AC","heldTotal":"$468.00","expiresAt":"2026-11-10T12:00:00.000Z","sameLengthStayQuotedNow":"$864.00"}
```

**Wyniki testu lookupu obietnicy** (po 10 szkiców na to samo pytanie):

| Wariant | Fakty dla modelu | Wynik |
|---|---|---|
| **Lookup obecny** | Czas lookupu i trzymana suma (468 $) | 10/10 szkiców podaje czas i trzymaną cenę |
| **Lookup ukryty** | Brak faktu o cenie | 5/10 szkiców wymyśla kwotę – wszystkie 5 odrzucone przez sprawdzenie kwot |
| **Porażka jawna** | „nie próbowano: nie udało się odczytać pobytu” | 0/10 szkiców podaje kwotę lub czas |
| **Hold wygasł** | Zegar po `expiresAt` | Szkic mówi, że hold wygasł, bez kwoty |

- **Bez lookupu obietnicy** – szkic podaje dzisiejszą cenę (864 $), która jest prawdziwą liczbą z kodu, więc przechodzi sprawdzenie kwot, a dla tego gościa jest zła.
- Nie uczymy modelu, że „niższa cena jest zawsze dobra” – to kod ma wybrać rekord, który odpowiada na pytanie.

**Trzy błędy szkicu i ich sprawdzenia:**

| Błąd | Przykład | Sprawdzenie |
|---|---|---|
| **Wymyślona kwota** | Lookup się nie udał, model podał cenę | Kod śledzi każdą kwotę do lookupu |
| **Prawdziwa, ale zła kwota** | Dzisiejsza cena zamiast obiecanej | Właściwy lookup (obietnicy) |
| **Zdanie bez liczb** | Niechciana polityka albo obietnica, której aplikacja nie spełni | Człowiek czyta słowa szkicu |

### Czytanie szkicu w drafterze

**Czytanie szkicu w drafterze to dwa osobne czytania przed wysyłką – najpierw pytanie z faktami, potem same zdania – a żaden klawisz w widoku nie wysyła niczego gościowi.**

**Dwa czytania szkicu:**

1. Zasłaniamy prozę i czytamy pytanie przy faktach: czy sprawdzono właściwy pobyt?
2. Odsłaniamy prozę i ignorujemy liczby: czy model obiecał coś, czego nikt nie sprawdził albo na co nikt się nie zgodził?

- **Issues** – Enter otwiera cały szkic, ↑/↓ przewija, Enter albo Esc zamyka; żaden nie wysyła odpowiedzi.
- **Przekazanie issue do Main** to inna akcja – oddanie sprawy agentowi kodującemu, a nie wysłanie odpowiedzi gościowi.

> Drafter to **odpowiedź przygotowana do podpisu**: dyżurny wpisuje tylko liczby z systemu rezerwacji, a **podpis i wysyłka należą do kierownika**.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Drafter pomaga tylko wtedy, gdy gość napisał ticket – gość, który trafi na błąd i zamknie kartę, zostawia jedynie linię w logu, a zgadywanie poprawki z jednej linii jest ryzykowne | **Error hunter** (sekcja 9) – job, który na nieudany request mapuje granicę błędu i tylko raportuje |

---

## 9. Joby autonomiczne - Error hunter

**Error hunter w jobach autonomicznych to agent, którego budzi nieudany request i który na kopii aplikacji ustala, gdzie błąd się zaczyna i kończy – jego kontrakt to „raportuj, nigdy nie naprawiaj”, a dowody zapisuje i liczy kod.**

**Kroki error huntera** (każdy request to jeden zapisany krok na durable host):

1. Czyta, co się nie udało.
2. Odtwarza dokładny request gościa (replay).
3. Próbuje sąsiednich requestów, zmieniając jedną rzecz naraz.
4. Sortuje, co działa, a co nie.
5. Pisze raport.

**Droga od błędu do raportu:**

```
Gość ──nieudany request──► Aplikacja ──linia błędu──► Log aplikacji
                                                          ▲ czyta
                                                          │
                                         Watcher ─────────┘
                                            │ wysyła linię ze zdarzeniem i ID
                                            ▼
                                         Durable host: to ID już było? ──tak──► nic (jedno zdarzenie = jeden hunt)
                                            │ nie
                                            ▼
                                         Error hunter na kopii aplikacji ──► raport ──► karta w Hunts
```

**Zasady error huntera:**

- **Kopia, nie prawdziwa aplikacja** – polowanie to wielokrotne próby requestów, które mogą się nie udać.
- **Jedno zdarzenie, jeden hunt** – watcher przesuwa swoje miejsce dopiero po odpowiedzi hosta, więc ta sama linia przyjdzie dwa razy (kolejność zapisów, sekcja 6); host pamięta obsłużone ID.
- **Restart w połowie** – host oddaje zapisany wynik zamiast pytać aplikację ponownie, a hunt kończy pozostałe requesty i składa jeden raport.

### Log do replayu w error hunterze

**Log do replayu w error hunterze to zapis tego, o co pytał gość, wystarczający do odtworzenia nieudanego requestu – ale nigdy prywatnych danych, takich jak e-mail czy numer karty.**

- **Bez pytania gościa hunter zgaduje** – próbował pobytu po pobycie, aż jakaś wycena padła, i zgłosił błąd jako odtworzony, choć nigdy nie spróbował tego, co gość; przy dwóch błędach raport wysłałby nas za złym.
- **Naprawa to zmiana tego, co zapisuje aplikacja**, a nie pewniejszy ton modelu.
- **Test prywatności** – rezerwacja z syntetyczną kartą i sprawdzenie, że nic z niej nie trafiło do logu; to sprawdzenie jednej ścieżki, a nie dowód, że każdy log jest bezpieczny.

**Przykład: prośba do Main o log** (polecenie Johna):

```text
Poproś Main, żeby logowała dość, by odtworzyć nieudany request: o co prosił gość. I nigdy części prywatnych, jak e-mail czy numer karty.
```

### Dowody w error hunterze

**Dowody w error hunterze to ponumerowana lista requestów, którą prowadzi kod, a nie model – raport może tylko wskazywać te numery, a kod sam liczy wyniki i odrzuca odwołania spoza listy.**

- **Pułapka małych modeli** – dobrze polują, ale pisząc raport same, czasem wpisują request, którego nie zrobiły, albo działający wrzucają do porażek.
- **Jedno narzędzie do requestów** – numeruje każdy request: co zapytano i czy zadziałało.
- **Kod wypełnia wyniki i liczy** – numer spoza listy kod usuwa; zdanie bez pokrycia nie trafia do listy dowodów.
- **Granica błędu jest cenniejsza niż sam błąd** – zaplanowany błąd: wycena pada, gdy pobyt dotyka jednego miesiąca, w każdym domu; pobyty tuż przed i tuż po działają; to mówi, jak duży jest problem i gdzie Main ma szukać.

**Przykład: karta w Hunts** (wybrana karta, środkowy wiersz skrócony):

```text
Odtworzono zalogowany błąd: ta sama awaria
Nie działa 10 · 44 46 48 52 55 57 61 62 64 66
Nadal działa 11 · 45 47 50 53 54 56 58 59 60 63…
Ani jedno, ani drugie 2 · 49 51
```

- **Linia replayu** – łączy raport z błędem, który obudził job; czytamy ją osobno od reszty.
- **„Nie działa”** – mówi, gdzie szukać; **„Nadal działa”** – gdzie problem się kończy; **„Ani jedno, ani drugie”** – nie wciskamy ich do wygodniejszej kategorii.
- 10 + 11 + 2 = 23 requesty – liczba requestów w huncie, a nie liczba ticketów; do tego liczenia nie potrzeba modelu.
- **Kontrola** – zły zapisany raport z requestem spoza rekordu: czytnik nie może pokazać go jako dowodu.

### Przekazanie karty do Main

**Przekazanie karty do Main to świadoma akcja człowieka: zaznaczenie karty niczego nie wysyła, a wysłana karta prosi Main o radę, co sprawdzić najpierw, bez zmiany kodu.**

- **Herdr** – ↑/↓ zaznacza kartę, **Enter** wysyła zaznaczoną kartę do Main, **R** odczytuje teraz; otwarcie karty to nie zgoda na kolejny hunt.

**Przykład: karta wysłana do Main** (fragment, nawias kwadratowy zastępuje pominięty raport):

```text
Error hunter złożył ten raport dla hunta 12f6b365-… Pracował na kopii i tylko raportuje; niczego nie naprawił. […] Przeczytaj go i powiedz, co sprawdziłabyś najpierw. Nie zmieniaj jeszcze kodu.
```

**Przykład: koniec odpowiedzi Main:**

```text
Czy mam zacząć od przeczytania kodu endpointu wyceny i sprawdzenia logów błędów?
```

- To **pytanie, a nie poprawka** – człowiek decyduje, czy badać, kto to zrobi i co wolno zmienić.
- **Prośba, nie blokada** – „nie zmieniaj kodu” to prośba do Main, a nie zamknięcie jej narzędzi; węższy kontrakt ma tylko hunter na kopii.

> Error hunter to **dyżurny, który spisuje usterkę z dokładnym miejscem** – „cieknie tylko w pokojach od 201 do 209” – **ale nie bierze klucza francuskiego**.

---

## 10. Wnioski

**Wnioski z sekcji:**

| Sekcja | Wniosek |
|---|---|
| 1. Automatyzacja | Automatyzacja poza kodem używa **tych samych mechanizmów co przy kodzie**, a wartość daje **przypadek użycia dla biznesu**, nie samo podpięcie API. |
| 2. Automatyzacja - Zdarzenia | Zaczynamy od **jednego zdarzenia, jednej akcji i jednego evalu**, w jednym kształcie i z **identyfikatorem**; hałaśliwe zdarzenia usuwamy. |
| 3. Automatyzacja - Hooki jobów | **Zdarzenie startuje job, hook zmienia jego ścieżkę** – „dla, gdy, wtedy, aż”, a gdy hook czeka, **żaden model nie działa**. |
| 4. Automatyzacja - Pipeline'y | **Stała ścieżka, kod w większości kroków**, agent tylko tam, gdzie trzeba – job da się powtórzyć i ocenić. |
| 5. Automatyzacja - Push systems | Wstrzykujemy kontekst, który **musi być obecny**; **za dużo kontekstu szkodzi tak samo jak za mało**. |
| 6. Joby autonomiczne | **Watcher** oddziela aplikację od modelu, **trwałość dobieramy do tego, co stracimy**, a **bookmark przesuwamy na końcu**. |
| 7. Joby autonomiczne - Sorter | **Model odpowiada na dwa pytania, kod robi resztę**; próg to **pass^k** na pieniądzach, a **unsure czeka na człowieka**. |
| 8. Joby autonomiczne - Drafter | Każda kwota ma **źródło w lookupie**, wewnętrzne notatki **odcina kod**, a **wysyłka zostaje przy nas**. |
| 9. Joby autonomiczne - Error hunter | **Raportuj, nigdy nie naprawiaj**: dowody numeruje i liczy **kod**, a **granica błędu** jest cenniejsza niż sam błąd. |
| Całość | **Zdarzenie zaczyna pracę, ale nie decyduje, co tej pracy wolno** – rano zaczynamy od pieniędzy, niepewności i decyzji, które nadal należą do nas. |

---

## 11. Pytania

**Pytania z interview:**

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Automatyzacja | Skąd dziś biorą się słabe wyniki AI? | Z pracy poza obszarem kompetencji, gdzie nie umiemy ocenić wyniku, i z modeli słabszych niż SOTA |
| 1. Automatyzacja | Jakie mechanizmy składają się na automatyzację poza kodem? | Zdarzenia, hooki jobów, pipeline'y i push systems |
| 1. Automatyzacja | Czy automatyzacja poza kodem to zadanie techniczne? | Tylko częściowo – liczą się przypadki użycia dla biznesu i praca zespołowa |
| 2. Automatyzacja - Zdarzenia | Co ustalić przed podpięciem zdarzeń? | Kontekst biznesowy, metryki, narzędzia analityczne, produkt, zdarzenie, akcję i eval |
| 2. Automatyzacja - Zdarzenia | Jak zacząć pracę ze zdarzeniami w firmie? | Zmapować webhooki, API i logi usług, wybrać jeden proces z jednym zdarzeniem, akcją i evalem |
| 2. Automatyzacja - Zdarzenia | Po co identyfikator zdarzenia? | Żeby to samo zdarzenie dostarczone dwa razy było jedną pracą, a zmieniona treść – zmianą |
| 2. Automatyzacja - Zdarzenia | Jak filtrować zdarzenia? | Najpierw proste reguły, mały model tylko tam, gdzie reguły zawodzą |
| 3. Automatyzacja - Hooki jobów | Czym hook joba różni się od zdarzenia? | Zdarzenie decyduje, kiedy job startuje, a hook joba – co dzieje się po drodze |
| 3. Automatyzacja - Hooki jobów | Z czego składa się hook joba? | Job, trigger, condition, response, opis dla agenta i wygaśnięcie |
| 3. Automatyzacja - Hooki jobów | Czy model działa, gdy hook czeka? | Nie – hooki z rejestru porównuje zwykły kod, a agenta budzi dopiero dopasowanie |
| 3. Automatyzacja - Hooki jobów | Jakie hooki warto zrobić prymitywami? | Alert i Approval – działają w wielu jobach, zmienia się tylko payload i kontekst |
| 4. Automatyzacja - Pipeline'y | Jakie są kroki pipeline'u? | Observe, Classify, Route, Execute, Verify, Communicate |
| 4. Automatyzacja - Pipeline'y | Gdzie w pipeline'ie najczęściej potrzebny jest agent? | W Execute; reszta to zwykle kod, a Classify – reguły albo model |
| 4. Automatyzacja - Pipeline'y | Po co stała ścieżka, skoro agent umie planować? | Żeby job dało się powtórzyć, obserwować i ocenić |
| 5. Automatyzacja - Push systems | Kiedy wstrzykiwać kontekst zamiast pozwolić agentowi szukać? | Przy mniejszych modelach, gdy chcemy pewnego sterowania i przy często powtarzanych zadaniach |
| 5. Automatyzacja - Push systems | Czy więcej kontekstu jest zawsze lepsze? | Nie – stary adres w kontekście może sprawić, że agent wyśle zamówienie pod zły adres |
| 5. Automatyzacja - Push systems | Jak pogodzić pełny kontekst z jego kosztem? | Treść tego, co pewne, a reszta jako referencje lub ID z minimalnym opisem |
| 6. Joby autonomiczne | Po co watcher, skoro aplikacja mogłaby wywołać model? | Żeby gość nie czekał na model, a wiadomość przetrwała awarię usługi modelu |
| 6. Joby autonomiczne | Co znaczy „durable”? | Że praca przetrwa crash lub restart – a nie że maszyna jest zawsze włączona |
| 6. Joby autonomiczne | Kiedy wystarczy bookmark, a kiedy potrzebny jest durable host? | Bookmark przy jednym kroku na element; durable host, gdy późniejsze kroki potrzebują wyników wcześniejszych |
| 6. Joby autonomiczne | Dlaczego bookmark przesuwamy na końcu? | Żeby nic nie zostało pominięte; ponowne dostarczenie po crashu łapie zapis po identyfikatorze |
| 7. Joby autonomiczne - Sorter | Jakie pytania zadaje model w sorterze? | Kto jest właścicielem ticketu (Booking, Pricing, nobody) i czy ticket dotyczy pieniędzy |
| 7. Joby autonomiczne - Sorter | Czym jest pass^k? | Wymogiem, by job przeszedł wszystkie k powtórzeń, a nie tylko jedno |
| 7. Joby autonomiczne - Sorter | Po co labeled set z pułapkami? | Żeby sprawdzić przypadki, w których słowa kluczowe mylą: pieniądze bez słów o pieniądzach i odwrotnie |
| 7. Joby autonomiczne - Sorter | Czym jest model System One? | Modelem, który nie pisze, tylko wybiera z listy i zwraca liczbę pewności – szybko i tanio |
| 7. Joby autonomiczne - Sorter | Kiedy ticket jest unsure? | Gdy prawdopodobieństwo pieniędzy jest między 0,30 a 0,70 albo pewność właściciela ticketu jest poniżej 0,70 |
| 7. Joby autonomiczne - Sorter | Co zrobić, gdy model nie odpowie? | Nie zapisywać tagu i nie przesuwać bookmarka – brak odpowiedzi to nie „nie” |
| 8. Joby autonomiczne - Drafter | Czym jest lookup? | Pytaniem kodu do aplikacji o fakt zamiast przypominania go przez model |
| 8. Joby autonomiczne - Drafter | Dlaczego nie kazać modelowi zachować notatek w tajemnicy? | Bo przetłumaczy wewnętrzny mechanizm na przyjazne słowa; kod musi odciąć notatki przed modelem |
| 8. Joby autonomiczne - Drafter | Co robić, gdy lookup się nie uda? | Wpisać do faktów „nieznane”; ukryta porażka sprawia, że model wymyśla kwotę |
| 8. Joby autonomiczne - Drafter | Czego nie złapie sprawdzenie kwot? | Prawdziwej, ale złej liczby (np. dzisiejszej ceny zamiast obiecanej) i obietnic bez liczb |
| 9. Joby autonomiczne - Error hunter | Jaki kontrakt ma error hunter? | Raportuj, nigdy nie naprawiaj – i pracuj na kopii aplikacji |
| 9. Joby autonomiczne - Error hunter | Dlaczego error hunter działa na durable host? | Bo ma wiele kroków; po restarcie nie powtarza requestów, które już zrobił |
| 9. Joby autonomiczne - Error hunter | Co musi być w logu, żeby hunt miał sens? | To, o co prosił gość, żeby dało się odtworzyć request – bez e-maila i numeru karty |
| 9. Joby autonomiczne - Error hunter | Jak powstrzymać model przed wymyślaniem dowodów? | Narzędzie numeruje requesty, kod liczy wyniki i odrzuca numery spoza listy |
| 9. Joby autonomiczne - Error hunter | Co Main robi z kartą huntu? | Doradza, co sprawdzić najpierw, bez zmiany kodu; decyzja zostaje przy człowieku |
