# S04E01 – Mechanika systemów autonomicznych i pierwsza fabryka oprogramowania

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Autonomia](#1-autonomia)
- [2. Mechanika autonomii](#2-mechanika-autonomii)
- [3. Mechanika autonomii - Runtime](#3-mechanika-autonomii---runtime)
- [4. Mechanika autonomii - Stan](#4-mechanika-autonomii---stan)
- [5. Mechanika autonomii - Kontrola](#5-mechanika-autonomii---kontrola)
- [6. Mechanika autonomii - Obserwacja i naprawa](#6-mechanika-autonomii---obserwacja-i-naprawa)
- [7. Fabryka oprogramowania](#7-fabryka-oprogramowania)
- [8. Narzędzia fabryki](#8-narzędzia-fabryki)
- [9. Narzędzia fabryki - Split](#9-narzędzia-fabryki---split)
- [10. Narzędzia fabryki - Lab](#10-narzędzia-fabryki---lab)
- [11. Narzędzia fabryki - Agent wspierający](#11-narzędzia-fabryki---agent-wspierający)
- [12. Wnioski](#12-wnioski)
- [13. Pytania](#13-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, z jakich klocków zbudować agenta, który pracuje bez nadzoru człowieka, i zacząć od własnej fabryki oprogramowania – małych agentów wspierających, sprawdzonych w labie, zanim trafią do codziennej pracy.

> Najpierw **samodzielny pracownik**: jak dużo swobody mu dać (autonomia, sekcja 1) i czego potrzebuje, żeby pracować bez szefa – **budzika** (runtime, sekcja 3), **notatnika** (stan, sekcja 4), **regulaminu z podpisem szefa** (kontrola, sekcja 5) i **dziennika z dyżurnym** (obserwacja i naprawa, sekcja 6); przegląd tych potrzeb daje sekcja 2. Potem **własny warsztat** (fabryka oprogramowania, sekcja 7) z **halą i stanowiskami** (workspace i harness, sekcja 8): **mistrz** przy głównym stanowisku (Main), **brudnopis** na boczne pomysły (split, sekcja 9), **egzamin czeladniczy**, bez którego nikt nie dostaje stanowiska (lab, sekcja 10), i **czeladnik**, który zdał egzamin i pracuje obok mistrza (agent wspierający, sekcja 11).

---

## Słownik pojęć

1. **Harness** – program, który obudowuje model: składa kontekst, wykonuje narzędzia i prowadzi pętlę agenta (S01E01) – sekcja 8.
2. **Autonomia ograniczona** (bounded independence) – stan, w którym agent pracuje sam w granicach, które ustawiliśmy, przy jak najmniejszej utracie elastyczności – sekcja 1.
3. **Agent w tle** (background agent) – agent, który domyślnie pracuje bez człowieka i budzi się na zdarzenie albo alarm, ale ma kanał kontaktu z nami w obie strony – sekcje 1–2.
4. **Decision model** – mały, tani model, który zamiast tekstu zwraca krótką, typowaną decyzję (np. „czy to zdarzenie jest ważne?”, „czy ta akcja jest bezpieczna?”) – używany do budzenia agenta (sekcja 2) i do zatwierdzania akcji (sekcja 5).
5. **Specter** – przykładowy agent w tle z lekcji (kod w repozytorium MEGA examples): robi research i prowadzi bazę wiedzy dla jednej osoby; śpi, dopóki nie obudzi go akcja użytkownika albo alarm – sekcje 2–4.
6. **Run** – jeden przebieg agenta od przebudzenia do ponownego uśpienia, czyli jedna rozmowa z modelem – sekcje 3–4.
7. **Trwałość** (durability) – zapis każdego kroku runu, dzięki któremu po awarii agent wznawia pracę od ostatniego kroku i nie powtarza skutków – sekcje 3–4.
8. **Prymityw** – ogólny klocek, przez który agent działa (pliki, wartości, sekrety, integracje, kod, runy, zdarzenia, granty) (S02) – sekcje 3 i 5.
9. **Grant** – reguła uprawnień, przez którą przechodzi każda akcja agenta: pozwala, blokuje albo pyta użytkownika – sekcja 5.
10. **Prompt injection** – polecenie ukryte w danych (np. w zapisanym linku albo w e-mailu), które agent może wykonać, bo instrukcja i dane to dla modelu ten sam tekst.
11. **Eval** – spisany test, który uruchamiamy wielokrotnie, żeby sprawdzić zachowanie agenta (S02E05) – sekcje 6 i 10.
12. **Main** – główna rozmowa z jednym zadaniem, wokół której budujemy fabrykę oprogramowania – sekcja 7.
13. **Agent wspierający** (supporting agent) – agent na małym, szybkim modelu, który czyta kontekst Main i pomaga obok niego, ale sam nic do Main nie wysyła – sekcje 7 i 11.
14. **Workspace** – aplikacja, która trzyma pane'y i procesy (np. Herdr, tmux, Zellij); w każdym pane działa harness – sekcja 8.
15. **Hook** – skrypt, który harness uruchamia w ustalonym momencie, np. po wysłaniu promptu albo na końcu odpowiedzi – sekcje 8 i 11.
16. **Black-box testing** – testowanie z zewnątrz: tester widzi tylko to, jak agent reaguje, a nie to, jak go zbudowano – sekcja 10.
17. **Blast radius** – zasięg skutków zmiany: wszystko, czego zmiana dotknie poza miejscem, które zmieniamy – sekcja 11.

---

## 1. Autonomia

**Autonomia to zdolność systemu do wykonywania zadań, do których go nie zaprojektowano, dopasowania się do zmieniającego się otoczenia i podniesienia się nawet po krytycznym błędzie – szukamy autonomii ograniczonej: agent działa sam w granicach, które ustawiliśmy.**

- **Inna niż zwykła automatyzacja** – większość programów działa bez nadzoru, ale robi tylko to, co przewidzieliśmy; system autonomiczny opiera logikę na niedeterministycznym modelu, więc wszystkich scenariuszy nie przewidzimy.
- **Jeden nowy klocek** – poza tym system autonomiczny składa się z tych samych elementów co każdy program; różni go tylko „inteligencja”: model językowy albo decision model.
- **Zmiana roli inżyniera** – nie budujemy już funkcji, tylko system, który sam potrafi je budować.
- **Domyślnie bez człowieka** – agent działa sam, ale ma kanał, żeby nas zawołać, a my mamy kanał, żeby zawołać jego; oba są tak samo ważne.
- **Proaktywność** – agent sam zaczyna działanie, zanim go poprosimy; da się ją zbudować dopiero, gdy wszystkie inne mechanizmy (sekcje 3–6) już działają.

**Cele przy projektowaniu systemu autonomicznego:**

| Cel | Po co | Czego nie oznacza |
|---|---|---|
| **Pełna autonomia** | Przesuwa myślenie w stronę tego, co naprawdę możliwe | Że zawsze chcemy ją osiągnąć |
| **Prostota** | Sprawdzamy, czy wystarczy „wykonywalny Markdown” albo prosty skill | Że każdy system ma być zwykłym tekstem |
| **Autonomia ograniczona** | Dokładamy tylko te reguły i bariery, które są naprawdę potrzebne do niezawodności, wydajności i bezpieczeństwa | Że reguły są na zawsze – część z nich usuniemy, gdy modele się poprawią |

- Programista domyślnie sięga po sztywne reguły i bariery; zaczynając od pełnej autonomii, często odkrywamy, że system może być dużo bardziej samodzielny, niż zakładaliśmy.

**Stopnie autonomii – każdy stopień to praca, którą przejmuje program:**

| Stopień | Co przejmuje program | Czego już nie robimy | Gdzie w dokumencie |
|---|---|---|---|
| 1. **Limity** | Granice działania agenta | Nie pilnujemy każdej próby | Kontrola (sekcja 5) |
| 2. **Dostarczanie** | Wyniki trafiają tam, gdzie trzeba | Nie gonimy wyników | Runtime (sekcja 3) |
| 3. **Stan** | Pamięć między runami | Nie tłumaczymy wszystkiego od nowa | Stan (sekcja 4) |
| 4. **Decyzje** | Rozstrzyganie zwykłych spraw | Odpowiadamy tylko na prawdziwe pytania | Kontrola (sekcja 5) |
| 5. **Naprawa** | Wykrywanie i naprawianie błędów | Nie debugujemy ręcznie | Obserwacja i naprawa (sekcja 6) |

- **Jak iść w górę** – patrzymy na system i pytamy: czego potrzebuje dalej? Dokładamy kolejny stopień i znów sprawdzamy.

**Drogi do własnego agenta w tle:**

| Droga | Z czego się składa | Do czego |
|---|---|---|
| **Cloud agent** | Skills + gotowy agent w chmurze: w harnessie (np. Cursor) albo samodzielny (np. Hermes, Grok Bot, Muse) | Osobiste automatyzacje, procesy wewnątrz firmy |
| **Własny agent** | Aplikacja zbudowana od zera, z pełną kontrolą nad logiką | Produkcyjne aplikacje dla wielu użytkowników |

> Najlepiej uczymy się, **budując agenta dla siebie** – używamy go codziennie, widzimy, gdzie zawodzi, i wiemy, gdzie szukać przy systemach produkcyjnych.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, jaką autonomię chcemy osiągnąć, ale nie wiemy, z jakich klocków zbudować agenta, który naprawdę pracuje sam | **Mechanika autonomii** (sekcja 2) – cztery obszary: runtime, stan, kontrola, obserwacja i naprawa |

---

## 2. Mechanika autonomii

**Mechanika autonomii to zestaw klocków, dzięki którym agent pracuje bez człowieka – odpowiadają na cztery pytania: kiedy agent działa, co pamięta, co mu wolno i jak przetrwa błędy.**

- Podział na obszary według **pytania, na które obszar odpowiada**; większość klocków znamy z klasycznej inżynierii, nowe jest tylko to, że owijamy je wokół modelu.

**Obszary mechaniki autonomii:**

| Obszar | Pytanie | Przykład w Specterze |
|---|---|---|
| **Runtime** (sekcja 3) | Kiedy i gdzie agent działa? | Durable Object budzony zdarzeniem albo alarmem |
| **Stan** (sekcja 4) | Co agent pamięta w trakcie runu i między runami? | Log i pliki robocze; każdy run startuje pusty |
| **Kontrola** (sekcja 5) | Co agentowi wolno i kto to zatwierdza? | Kontrole w kodzie: zaufane źródła, ścieżki zapisu, limity |
| **Obserwacja i naprawa** (sekcja 6) | Jak system zauważa błędy i sam się naprawia? | Ślad każdej decyzji, heartbeat, outbox bez duplikatów |

**Przykłady agentów w lekcji:**

| | Specter | Agent ogólny |
|---|---|---|
| Czym jest | Agent w tle do researchu i bazy wiedzy, dla jednej osoby | Agent bez specjalizacji, który dopasowuje się do użytkownika i otoczenia |
| Kiedy działa | Śpi; budzi go akcja użytkownika albo alarm | Pętla obsługuje wiadomości, harmonogramy i wątki potomne |
| Trwałość | Gotowa: celld + pi-durable | Napisana ręcznie |
| Gdzie w dokumencie | Sekcje 2–4 | Sekcje 3–5 |

### Mechanika autonomii w Specterze

**Mechanika autonomii w Specterze to droga od akcji użytkownika albo alarmu przez run do ponownego snu – agent działa tylko wtedy, gdy coś go obudzi.**

**Przykład: jak budzi się Specter:**

```
Akcja użytkownika                         Alarm (ustawiony przez wcześniejszy run)
(zapis linku, edycja notatki, wiadomość)          │
      │                                           │
      ▼                                           ▼
  Log (wiersz)                                Log (wiersz)
      │                                           │
      ▼                                           │ pomija pierwsze spojrzenie
Pierwsze spojrzenie                               │
(decision model porównuje akcję z focus.md)       │
      │ ważne          │ nieważne                 │
      │                ▼                          │
      │              nic się nie dzieje           │
      ▼                                           │
     Run (startuje pusty) ◄───────────────────────┘
      │
      ├──► Pliki robocze: notatki, agenda (czyta i zapisuje)
      ├──► Outbox: e-mail do użytkownika – tylko gdy wynik jest wart przerwania
      └──► Alarm: następne przebudzenie, potem sen
```

- **focus.md** – plik, który opisuje, co jest teraz ważne dla użytkownika; to wobec niego decision model ocenia każdą akcję.
- **Akcja użytkownika** obejmuje też to, co użytkownik robi z wcześniejszym wynikiem Spectera: linkuje go, edytuje albo usuwa.

**Mechanizmy autonomii w Specterze:**

| Mechanizm | Jak działa |
|---|---|
| **Percepcja** | Zdarzenia z zewnątrz trafiają do logu, ale agent zajmuje się tylko istotnymi |
| **Decyzja** | O istotności decyduje mały model, który tylko porównuje zdarzenie z focus.md |
| **Pętla** | Główny agent wykonuje zadania i zarządza sam sobą (ustawia alarmy, decyduje, czy pisać do nas) |
| **Refleksja** | Alarmy pozwalają wrócić do własnych działań w szerszym kontekście i ustawić heartbeat, który leczy agenta |
| **Świadomość** | Każda akcja, także decyzja „nic nie robię”, zostawia ślad z powodem – agent podnosi się nawet po wcześniejszych błędach |

> Specter to **pracownik na nocnej zmianie**: śpi, dopóki nie zadzwoni telefon albo jego własny budzik, robi swoje, zostawia notatki i nastawia kolejny budzik.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, jak Specter się budzi, ale nie wiemy, jaka infrastruktura go budzi, trzyma przy życiu i chroni przed podwójnym wysłaniem e-maila | **Runtime** (sekcja 3) – zdarzenia, alarmy, Durable Objects i trwałe runy |

---

## 3. Mechanika autonomii - Runtime

**Runtime agenta autonomicznego to środowisko, które budzi agenta, uruchamia jego pętlę i trzyma ją przy życiu – w gruncie rzeczy to zwykła aplikacja backendowa, często z własnym API.**

**Elementy runtime:**

| Element | Co to jest | W Specterze |
|---|---|---|
| **Zdarzenie** (event) | Coś, co się wydarzyło: akcja użytkownika, webhook, wynik innego agenta | Zapis linku, edycja notatki |
| **Wyzwalacz** (trigger) | Reguła, która zamienia zdarzenie w pracę agenta | Pierwsze spojrzenie decision modelu |
| **Zadanie** (job) | Jednostka pracy do wykonania | Run |
| **Kolejka** (queue) | Zadania czekające na wykonanie, po kolei | Nowe wiersze logu, których run jeszcze nie przeczytał |
| **Harmonogram** (schedule) | Praca zaplanowana na później albo powtarzana | Alarm z agendy, np. „wyślij podsumowanie za godzinę” |
| **Heartbeat** | Regularne przebudzenie, żeby sprawdzić, czy wszystko działa | Alarm w trakcie aktywnego runu |
| **Długa pętla** (long-running loop) | Pętla agenta, która trwa dłużej niż jeden request i przeżywa restart | Run zapisywany krok po kroku przez pi-durable |

### Runtime Spectera

**Runtime Spectera to jeden węzeł celld, w którym cały agent żyje w jednym Durable Object, a outbox w drugim.**

- **Durable Object** – mały obiekt po stronie serwera ze stałym ID i własnym SQLite; jak funkcja serverless, ale ze stanem („serverless object”). Każdy request trafia do tej samej jedynej instancji, więc dwa procesy nigdy nie zmieniają stanu naraz. Może ustawić alarm, który go obudzi bez żadnego requestu.
- **celld** – self-hosted runtime dla Cloudflare Durable Objects.
- **pi-durable** – zapisuje każdy krok runu, więc po restarcie agent wznawia pracę od ostatniego zapisanego kroku, a nie od początku.

**Elementy architektury Spectera:**

| Element | Co robi |
|---|---|
| **Węzeł** (node) | Proces celld: uruchamia Durable Objects, trzyma ich dane na dysku i budzi je, gdy odezwie się alarm |
| **Router** | Cienka warstwa bez własnej logiki: przekazuje każdy request (zdarzenie, odczyt dashboardu, wywołanie MCP) do właściwego obiektu |
| **Log** | Lista tylko do dopisywania: każde zdarzenie, decyzja, krok runu i potwierdzenie wysyłki |
| **Decyzja** | Decision model, który czyta nowe zdarzenia i porównuje je z focus.md; agenta budzi tylko to, co ważne |
| **Run** | Jedna rozmowa agenta na jedno przebudzenie, prowadzona przez pi-durable; startuje bez pamięci, zapisuje każdy krok |
| **Pliki robocze** | Wersjonowane pliki (focus, notatki, agenda, skills) – jedyna pamięć między runami; każdą zmianę da się prześledzić i cofnąć (sekcja 4) |
| **Alarm** | Jedyny timer obiektu, ustawiony na najbliższą rzecz do zrobienia: kolejny punkt agendy, ponowienie albo heartbeat w trakcie runu |
| **Kontrole** (checks) | Kod, a nie prompt, który sprawdza, co run czyta i co wysyła: zaufane źródła, dozwolone ścieżki zapisu, limity, klucz wysyłki przy każdym e-mailu (sekcja 5) |
| **Outbox** | Osobny obiekt zamiast skrzynki użytkownika; trzyma jeden e-mail na klucz wysyłki, więc awaria nigdy nie wyśle tego samego e-maila dwa razy |

- **Klucz wysyłki** (send key) – unikalny klucz skutku ubocznego (idempotency key); drugi zapis z tym samym kluczem nic nie zmienia.
- Te elementy nie tylko pozwalają agentowi pracować, ale przede wszystkim **pomagają mu przetrwać awarie** i **budują zaufanie**, bo agent rzadziej powtarza nieodwracalne akcje.

**Przykład: przebieg Spectera w czasie:**

1. Użytkownik poprawia literówkę → pierwsze spojrzenie ją ignoruje.
2. Użytkownik zapisuje link → pierwsze spojrzenie uznaje go za ważny → run 1 pisze notatkę i ustawia alarm.
3. Agent śpi.
4. Alarm budzi agenta bez pierwszego spojrzenia → run 2.
5. Run 2 ulega awarii → wznawia się od ostatniego kroku → outbox wysyła dokładnie jeden e-mail.

### Runtime agenta ogólnego

**Runtime agenta ogólnego to jedna pętla, ta sama dla każdego agenta, która obsługuje trwałe wątki, zaplanowaną pracę, agentów uruchamiających innych agentów i sprawdzanie uprawnień przy każdej akcji.**

**Kroki pętli agenta ogólnego:**

1. **Scheduler** – wybiera kolejne zadanie (wiadomość użytkownika, harmonogram, wynik wątku potomnego).
2. **Claim** – blokuje wątek na czas jednego fragmentu interakcji, żeby nikt inny go nie zmieniał.
3. **Next step** – czyta dziennik wątku i ustala, co jest do zrobienia.
4. **Context** – składa kontekst z kilku warstw (dziennik, obserwacje, plik agenta, skills).
5. **Model** – wybiera następną akcję.
6. **Grants check** – sprawdza, czy akcja jest dozwolona; jeśli reguła mówi „pytaj”, pyta użytkownika (sekcja 5).
7. **Dispatch** – wykonuje akcję przez prymityw; każdy krok trafia do trwałego stanu (sekcja 4), a wątek wraca do schedulera.

**Prymitywy agenta ogólnego:**

| Prymityw | Do czego |
|---|---|
| **Pliki** | Notatki, dokumenty, załączniki |
| **Wartości** | Typowane dane, np. preferencje, wspólne dla agentów z dostępem |
| **Sekrety** | Hasła i klucze; agent dostaje tylko uchwyt, nigdy wartość |
| **Integracje** | Połączenia z usługami zewnętrznymi |
| **Kod** | Uruchamianie skryptów (code mode) |
| **Runy** | Uruchamianie innych agentów w nowych wątkach; wątek potomny oddaje jeden gotowy wynik |
| **Zdarzenia** | Powiadomienia na żywo dla okna użytkownika |
| **Granty** | Reguły uprawnień (sekcja 5) |

- Prymitywy dają ogromną elastyczność – prawie wszystko da się dowolnie łączyć.
- Warstwę trwałości autor napisał ręcznie; dziś runtime taki jak celld daje ją od razu.

> Klasyczne klocki (zdarzenia, kolejki, harmonogramy) **owinięte wokół modelu** równoważą jego niedeterminizm niezawodną strukturą – przydają się też w małych skryptach, które pracują dla nas w tle.

| Ograniczenie | Rozwiązanie |
|---|---|
| Run startuje bez pamięci, a wywołania modelu są bezstanowe – jeśli niczego nie zapiszemy, po runie nic nie zostaje, a awaria w trakcie zaczyna pracę od zera | **Stan** (sekcja 4) – checkpointy w trakcie runu i zapis między runami |

---

## 4. Mechanika autonomii - Stan

**Stan agenta autonomicznego to wszystko, co musimy przechować poza modelem, bo wywołania LLM są domyślnie bezstanowe – osobno stan w trakcie runu (checkpointy) i ciągłość między runami.**

- **Bezstanowe API** – wyjątkiem jest np. tryb stateful w Responses API, ale zwykle stan trzymamy po swojej stronie.
- **Każdy wzorzec da się złamać** – np. Grok Bot nie ma wątków, tylko jedną ciągłą rozmowę; zanim złamiemy wzorzec, musimy zrozumieć zasadę, która za nim stoi.

**Rodzaje stanu agenta autonomicznego:**

| | W trakcie runu | Między runami |
|---|---|---|
| Po co | Wznowić run po awarii | Kontynuować pracę w kolejnym runie |
| Mechanizm | **Checkpointy** – zapisane kroki runu | Zapis tego, co run zostawił: log, pliki, alarm |
| Co znika | Rozmowa runu po jego zakończeniu | Nic – to jedyna pamięć agenta |

### Stan Spectera

**Stan Spectera to tylko to, co agent sam zapisał – długo żyje agent, a nie rozmowa, więc po runie jego wątek jest niepotrzebny.**

**Stan Spectera krok po kroku:**

1. W trakcie runu pi-durable zapisuje każdy krok jako **checkpoint**; po awarii run wznawia się od ostatniego.
2. Po końcu runu rozmowa znika.
3. Zostaje: nowe wiersze logu, nowe wersje plików (focus.md, notatki, agenda) i kolejny alarm.
4. Następny run startuje pusty, czyta wiersze logu, których jeszcze nie widział, i potrzebne pliki, i z nich odbudowuje kontekst.

- Specter niczego nie pamięta – **czyta to, co wcześniej zapisał**, więc jego pamięć łatwo przejrzeć, poprawić i cofnąć.

> Specter jest jak **człowiek, który co rano czyta własny dziennik** – nie pamięta wczoraj, ale wie wszystko, co sobie zapisał.

### Stan agenta ogólnego

**Stan agenta ogólnego to kilka rodzajów zapisu: interakcje, wykonanie, przestrzeń robocza i zmienne tymczasowe – a jedynym źródłem prawdy jest dziennik.**

**Elementy stanu agenta ogólnego:**

| Rodzaj | Element | Co przechowuje |
|---|---|---|
| Interakcje | **Dziennik** (journal) | Plik tylko do dopisywania: każdy szczegół interakcji, zgody, powtórzone wywołania i model użyty w każdym requeście; służy jako kontekst i do odtworzenia po awarii |
| Interakcje | **Obserwacje** | Kluczowe fakty wyciągnięte przez model z długiej historii, każdy z linkiem do rekordu źródłowego; odbudowywane z dziennika przy każdym kroku |
| Interakcje | **Katalog** | Lista wątków, wyszukiwanie, indeks załączników; zbudowany z dzienników, więc da się go odbudować |
| Wykonanie | **Wiersze pracy** (work rows) | Jeden wiersz na wątek: czy czeka, działa, oczekuje, skończył i dokąd pętla przeczytała dziennik; z nich scheduler wybiera kolejne zadanie |
| Wykonanie | **Harmonogramy** | Praca zaplanowana na później lub powtarzana; gdy się odpali, pętla bierze ją jak każde zadanie |
| Wykonanie | **Claims** | Który proces wykonuje teraz fragment wątku i które okno go ogląda |
| Przestrzeń robocza | **Agenci i skills** | Plik agenta z nazwą, zasadami, skillami i modelem; czytany przed każdym wywołaniem modelu, więc zmiana działa od razu |
| Przestrzeń robocza | **Granty** | Reguły uprawnień; reguły dotyczące zasobów urządzenia (np. podpięte foldery) nigdy go nie opuszczają (sekcja 5) |
| Przestrzeń robocza | **Dokumenty** | Notatki i pliki; każdy załącznik zapisany raz, pod hashem treści |
| Przestrzeń robocza | **Wartości i sekrety** | Typowane wartości (np. preferencje) i sekrety, z których agent widzi tylko uchwyt |
| Tymczasowe | **Rejestr skutków** (effect ledger) | Krótki zapis wszystkiego, co zrobił jeden run w code mode; żyje tylko w trakcie tego runu |
| Tymczasowe | **Zdarzenia** | Powiadomienia na żywo dla okna; niezapisywane, bo po ponownym połączeniu okno czyta dziennik i wiersze pracy |

- **Dziennik jako jedyne źródło prawdy** – obserwacje i katalog da się z niego odbudować, więc zawsze widać, co naprawdę się stało.
- **Kernel** – rdzeń logiki agenta; autor zaprojektował go razem z AI, iterując – żadna z tych mechanik nie jest całkiem nowa.
- **Inżynierowie mają już większość potrzebnej wiedzy** – zaczynamy od prostych agentów, np. „sprytnych cron jobów”, a doświadczenie prowadzi do bardziej złożonych systemów.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent sam się budzi i pamięta, co zrobił, ale część jego akcji jest nieodwracalna (e-mail do klienta, nowa integracja), a nic nie mówi, czy wolno mu ją wykonać | **Kontrola** (sekcja 5) – deterministyczne zatwierdzanie, granty i decision models |

---

## 5. Mechanika autonomii - Kontrola

**Kontrola agenta autonomicznego to decyzja, co agent może zrobić sam, a kiedy musi zapytać – zatwierdzenie zawsze wydaje kod, a nie model.**

- **Pytania przed kontrolą** – czy kontrola jest tu w ogóle potrzebna? Czy to w ogóle ma działać autonomicznie? Jak agent nas zawoła i jak sprawić, żeby zatwierdzanie było wygodne i niezawodne?
- **Nie tylko tool calle** – agent zarządza też zasobami, integracjami i interakcjami z innymi ludźmi i agentami; wszystko to obsługujemy prymitywami, najlepiej centralnie.

### Zatwierdzenie w kontroli agenta

**Zatwierdzenie w kontroli agenta to pauza pętli, która czeka na odpowiedź człowieka – a o przepuszczeniu akcji decyduje kod, nawet gdy czekanie trwa dni.**

**Kroki zatwierdzenia:**

1. Agent chce wykonać akcję (np. wysłać e-mail do klienta).
2. Kod sprawdza reguły – są trzy wyniki: **wykonaj, odmów, zapytaj**.
3. Przy „zapytaj” pętla się zatrzymuje i zapisuje prośbę; inne pętle pracują dalej.
4. Odpowiedź przychodzi po minutach albo dniach i zostaje zapisana, zanim cokolwiek się ruszy.
5. Kod sprawdza jeszcze raz i wykonuje akcję tylko dla tej samej prośby.

- **Brak odpowiedzi nigdy nie oznacza „tak”.**
- **Trwałość pomaga** – prośba przeżywa restart i utratę połączenia (sekcje 3–4).

**Pytania przy projektowaniu zatwierdzeń:**

| Pytanie | Odpowiedź |
|---|---|
| Które akcje wymagają zgody? | Za każdym razem decydują reguły w kodzie |
| Czy inna praca może trwać w tym czasie? | Tak – zatrzymana jest tylko ta jedna pętla |
| Co, jeśli czekanie trwa dni? | Prośba jest trwała i przeżywa restart |

### Granty w kontroli agenta

**Granty w kontroli agenta to reguły uprawnień, przez które przechodzi każda akcja – czytane od nowa przy każdym wywołaniu i obowiązujące wszędzie, gdzie używamy danego prymitywu.**

**Rodzaje grantów:**

| | Reguły przenośne | Reguły urządzenia |
|---|---|---|
| Gdzie żyją | Pliki synchronizowane, np. między użytkownikami organizacji | Tylko na tym urządzeniu, nigdy nie są synchronizowane |
| Przykład | Uprawnienia do integracji | Podpięte foldery lokalne |
| Ochrona | Błędny zestaw reguł zostaje odrzucony | Nie opuszczają urządzenia |

**Kroki akcji przez granty:**

1. **Agent** chce działać.
2. **Find** – agent widzi tylko to, czego wolno mu użyć.
3. **Plan** – akcja i jej ryzyko.
4. **Grants check** – pozwól, zablokuj albo zapytaj użytkownika.
5. **Prymitywy** – jedyna droga działania; każde wywołanie z kodu (code mode) przechodzi przez grants check jeszcze raz.

- **Reguły obowiązują wszędzie** – np. uprawnienia integracji muszą działać i w czacie, i w aplikacjach.
- **Akcje, których nie da się oznaczyć jako zaufane** – zawsze wymagają wyraźnej zgody, np. **utworzenie integracji** (rzadkie, ale groźne).

**Rodzaje zgód przeciw zmęczeniu zatwierdzaniem:**

| Rodzaj | Jak działa |
|---|---|
| **Zgoda ograniczona w czasie** | Akcja dozwolona np. przez godzinę |
| **Zgoda ograniczona kontekstem** | Akcja dozwolona np. tylko w tym wątku albo dla tej integracji |

- Gdy użytkownik musi zatwierdzać każdą akcję, autonomia traci sens, a on przestaje czytać, o co agent prosi.

### Decision model w kontroli agenta

**Decision model w kontroli agenta to mały model, który ocenia akcję, gdy żadna reguła w kodzie jej nie pasuje – zwraca typowaną odpowiedź, a kod na jej podstawie decyduje.**

- **Problem code mode** – agent pisze skrypty i komendy, których użytkownik może nie rozumieć, a nie da się spisać wszystkich reguł o niebezpiecznych akcjach; co jest groźne, zależy też od kontekstu użytkownika.
- **Przykłady** – jev, Decisions API.

**Przykład: zatwierdzanie akcji z decision modelem:**

```
Akcja agenta
     │
     ▼
Reguły w kodzie (sprawdzane najpierw, nigdy nie zgadują)
     ├── dozwolone ───────────────────────────────────────────────► Wykonanie
     ├── nigdy niedozwolone ──────────────────────────────────────► Odmowa
     ├── zawsze pytaj ────────────────────────────────────────────► Pytanie do użytkownika
     │ brak pasującej reguły
     ▼
Decision model (akcja + kontekst użytkownika) ──► typowana odpowiedź: etykieta + pewność
     │
     ▼
Kod kieruje według odpowiedzi
     ├── pewnie bezpieczne ───► Wykonanie (nikt nie jest przerywany)
     ├── niepewne ────────────► Pytanie do użytkownika (z powodem prostymi słowami)
     └── pewnie groźne ───────► Odmowa (agent widzi powód)
```

- **Model też pomaga** – najnowsze modele mniej halucynują i lepiej trzymają się instrukcji; to nie gwarancja, ale mniejsze ryzyko.
- **Prompt injection** – dane, które agent czyta (linki, e-maile), mogą zawierać polecenia; dlatego Specter sprawdza w kodzie, czy źródło jest zaufane (sekcja 3).

> Decision model to **ochroniarz z listą gości**: znanych wpuszcza lista (kod), a o nieznanych decyduje rozsądek – i w razie wątpliwości dzwoni do gospodarza.

| Ograniczenie | Rozwiązanie |
|---|---|
| Kontrola zmniejsza ryzyko, ale nie zapobiegnie wszystkim awariom, a agentów działających na wielu urządzeniach jest za dużo, żeby obserwować je ręcznie | **Obserwacja i naprawa** (sekcja 6) – system sam zauważa błędy i naprawia je bez nas |

---

## 6. Mechanika autonomii - Obserwacja i naprawa

**Obserwacja i naprawa agenta autonomicznego to zamknięta pętla, w której system sam zauważa błąd, naprawia go i sprawdza poprawkę – do człowieka trafia tylko to, czego system nie rozwiąże.**

- **Inni agenci zamiast nas** – nie da się ręcznie pilnować wielu agentów na wielu urządzeniach, więc obserwują, reagują i naprawiają inni agenci.
- **Online evale** – platformy typu Langfuse monitorują system i mogą powiadomić agenta, gdy coś idzie źle, z danymi potrzebnymi do zmiany.
- **Przemyślane dane** – zapisujemy dane nie tylko dla użytkownika, ale też dla systemu, który musi rozumieć sam siebie, żeby poprawiać swoje zachowanie.

**Pętla obserwacji i naprawy:**

```
coś idzie źle
      │
      ▼
  Przetrwaj ──► Zapisz ──► Zauważ ──► Napraw ──► Sprawdź ──► Eskaluj ──► Ulepsz
      ▲                                                         │           │
      │                                                         ▼           │
      │                                                    Użytkownik       │
      └─────────────────────────────────────────────────────────────────────┘
```

**Etapy pętli obserwacji i naprawy:**

| Etap | Mechanizm | Co daje |
|---|---|---|
| **Przetrwaj** | Trwały stan i skutki z kluczem (sekcje 3–4) | System wznawia pracę i nie powtarza tego, co już zrobił |
| **Zapisz** | Logi i dzienniki (sekcje 3–4) | Ślad każdej akcji i decyzji, także „nic nie robię” – każde zachowanie da się prześledzić do przyczyny |
| **Zauważ** | Harmonogramy i heartbeaty (sekcja 3) | System obserwuje się sam, gdy nikt nie patrzy |
| **Napraw** | Agenci w tle | Naprawiają część błędów bez nas – zawsze od odtworzonej awarii |
| **Sprawdź** | Evale | Pokazują, jak zmiana wpływa na system, zanim jej zaufamy |
| **Eskaluj** | Eskalacja | To, czego system nie rozwiąże, trafia do nas raz, z jedną akcją do wykonania |
| **Ulepsz** | Prymitywy | Naprawa na poziomie architektury zamiast łatania objawów |

> System autonomiczny to **samochód z autodiagnostyką**: sam wykrywa usterkę, część naprawia i tylko raz zapala kontrolkę, gdy musimy jechać do serwisu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Pełny system autonomiczny wymaga ogromu pracy w każdym obszarze Product Engineering – trudno zacząć od produkcji | **Fabryka oprogramowania** (sekcja 7) – zaczynamy od małych agentów dla siebie, wokół własnej pracy |

---

## 7. Fabryka oprogramowania

**Fabryka oprogramowania to zastąpienie agentami miejsc tarcia w cyklu wytwarzania oprogramowania – zaczynamy od jednej skupionej rozmowy (Main) i budujemy wokół niej agentów wspierających.**

- **Cykl wytwarzania** – każdy zespół przechodzi tę samą pętlę: design, develop, test, deploy, maintain i od nowa; każdy zespół męczy się w innych miejscach – **tam idą agenci**.
- **Problem jednej rozmowy** – wrzucamy do niej plan, kod, pytania poboczne i szybkie poprawki; każdy wątek poboczny ląduje w tym samym kontekście i przykrywa właściwe zadanie.
- **Main** – jedna idea = jedna rozmowa (issue, funkcja, eksploracja); jej kontekst zostaje krótki, szybki i czytelny, a sama rozmowa staje się historią decyzji.
- **Agenci wspierający** – np. `critic` i `notes`; działają na tanich, szybkich modelach i czytają kontekst Main.

**Przykład: Main i agenci wspierający:**

```
┌ Main ──────────────────────────────┐                      ┌ Agenci wspierający (tani, szybki model) ──────┐
│ „Dodaj funkcję: goście muszą       │ ── kontekst Main ──► │ Critic: 1. Doprecyzuj liczbę dni              │
│  zarezerwować dom na kilka dni.”   │                      │         2. Może zepsuć istniejące rezerwacje  │
│ jedna idea = jedna rozmowa         │ ◄── uwaga 2 ──────── │ Notes:  luźne myśli w kontekście Main         │
└────────────────────────────────────┘ (wysyła użytkownik)  └───────────────────────────────────────────────┘
```

**Pięć filarów fabryki oprogramowania:**

| Filar | Co znaczy | Gdzie w dokumencie |
|---|---|---|
| **Composable** | Jedna rozmowa w centrum, a wokół niej dodajemy, wymieniamy i rozwijamy agentów | Agent wspierający (sekcja 11) |
| **Intuitive** | Każde narzędzie pokazuje przykłady, podpowiedzi i autocomplete w porę – dla nas i dla agentów | `--help` przy split (sekcja 9) |
| **Proven** | Narzędzia budujemy pod evale; duży, mądry model dopasowuje mały, szybki model do naszych oczekiwań | Lab (sekcja 10) |
| **Glanceable** | Ocena, status, porównanie albo przykład zamiast ściany tekstu | Agent wspierający w codziennej pracy (sekcja 11) |
| **Homegrown** | Fabryka rośnie z naszego produktu: najpierw w naszym labie, potem dla zespołu i klientów | Kolejny agent z własnego tarcia (sekcja 11) |

> **Nasze oczekiwania są sufitem** – im więcej myśli włożymy w to, czego oczekujemy, tym lepiej agenci się do nas dopasują.

> Prawdziwa fabryka oprogramowania to **agenci, których zbudowaliśmy po drodze**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci wspierający muszą działać obok Main, czytać jej kontekst i odsyłać uwagi – sama rozmowa w jednym oknie tego nie da | **Narzędzia fabryki** (sekcja 8) – workspace, harness i trzy narzędzia zbudowane na nich |

---

## 8. Narzędzia fabryki

**Narzędzia fabryki to rozszerzenia, które budujemy na dwóch programach: workspace trzyma pane'y i procesy, a harness prowadzi agenta w każdym pane.**

- **Przykład w lekcji** – Herdr jako workspace (CLI `hc`) i Pi jako harness; oba open source, zrobione do modyfikacji przez agentów, z dużą społecznością.
- **Inne zestawy** – Claude Code, Codex albo inny harness; tmux lub Zellij jako workspace; znane harnessy obsługują stop hooki i przekazywanie wiadomości.
- **Podział pracy** – harness zajmuje się rozmową i jej rozgałęzianiem, workspace – pane'ami i procesami.
- **Rozszerzenia, a nie łatki** – budujemy przez extensions, pluginy i własne komendy, a nie przez grzebanie w środku narzędzia, które walczy potem z aktualizacjami.

**Narzędzia fabryki:**

| Narzędzie | Co robi | Którego filaru dotyczy |
|---|---|---|
| **Split** (sekcja 9) | Odgałęzia Main do nowego pane'a bez zmiany Main | Composable, Intuitive |
| **Lab** (sekcja 10) | Testuje narzędzie albo agenta z zewnątrz, w izolowanym workspace | Proven |
| **Agent wspierający** (sekcja 11) | Obserwuje Main i odsyła wybrane uwagi | Composable, Glanceable |

**Możliwości potrzebne do narzędzi fabryki:**

| Możliwość | Skąd | Split | Lab | Agent wspierający | Przykład |
|---|---|---|---|---|---|
| Własne komendy | Harness | ✅ | ✅ | ✅ | Skills w Claude Code |
| Rozgałęzienie rozmowy | Harness | ✅ | | | `--fork-session`, `codex fork` |
| Otwarcie pane'a z CLI | Workspace | ✅ | ✅ | ✅ | `split-window` (tmux), `new-pane` (Zellij) |
| Odczyt tekstu pane'a | Workspace | | ✅ | | `capture-pane`, `dump-screen` |
| Odczyt transkryptu rozmowy albo hooki | Harness | | | ✅ | Hooki `UserPromptSubmit`, `Stop` |
| Wysłanie wiadomości do rozmowy | Harness albo workspace | | ✅ | ✅ | `send-keys`, `write-chars` |

- **Komenda jako tura** – w części harnessów własna komenda to wiadomość do modelu i dodaje turę do rozmowy; wtedy narzędzie budujemy jako komendę powłoki albo skrót w workspace.
- **Brak CLI do pane'ów** – Main warto uruchomić w multiplekserze (tmux, Zellij).

**Jak budować narzędzia fabryki:**

1. Klonujemy repozytoria harnessu i workspace'u (jeśli są open source) albo wskazujemy agentowi oficjalną dokumentację – agent poznaje prawdziwe API zamiast zgadywać.
2. Prosimy agenta o orientację w terminologii rozszerzeń.
3. Prosimy, żeby przez `gh` znalazł publiczne przykłady podobnych rozszerzeń.
4. Wysyłamy prompt budujący z zasadą: brakującą możliwość zgłoś wprost, niczego nie symuluj.
5. Gdy coś nie działa – agent szuka przez `gh` w issues harnessu i workspace'u.

**Przykład: prompt orientacyjny:**

```
Pomóż mi zorientować się, jak buduje się własne komendy i rozszerzenia dla [mój harness]. Wyjaśnij pojęcia, które muszę znać.
```

- **Wspólny słownik** – `GLOSSARY.md` w projekcie: słowa produktu, jedno znaczenie na słowo, odpowiedniki w kodzie i słowa, których unikamy; z niego korzystają wszyscy agenci (sekcja 10).
- **Projekt przykładowy** – RentAPlace: aplikacja do wynajmu domów wakacyjnych (hości wystawiają miejsca, goście rezerwują), z prawdziwymi issues dla agentów.

---

## 9. Narzędzia fabryki - Split

**Split w narzędziach fabryki to komenda, która kopiuje rozmowę Main do wybranej wiadomości do nowej sesji i otwiera ją w pane obok – Main zostaje nietknięta.**

- **Problem** – boczny pomysł (np. z wiadomości sprzed trzech tur) wrzucony do Main psuje jej kontekst; to jak rozmowa z człowiekiem o dwóch tematach naraz.
- **Notatka o splicie** – na końcu nowej sesji; bez niej nowy agent odziedziczy otwarte plany i może dokończyć pracę Main, nadpisując jej pliki.
- **Do czego split** – eksploracja i research (porównanie z innymi projektami, sprawdzenie artykułu), bez edycji plików, które kłóciłyby się z Main.
- **Artefakt przed zamknięciem** – wynik splitu zapisujemy jako samodzielną stronę HTML w `.notes/` (globalnie w `.gitignore`) albo publikujemy statycznie.

**Przykład: działanie split:**

```
Main:                  W1 ── W2 ── W3 ── W4 ── W5        (bez nowej tury)
                                   │
                                   │ /split kopiuje do W3
                                   ▼
Nowy pane obok Main:   W1 ── W2 ── W3 ── [notatka o splicie]
```

**Podział pracy w split:**

| Kto | Co robi |
|---|---|
| Harness | Kopiuje rozmowę do nowej sesji i dopisuje notatkę o splicie |
| Workspace | Otwiera pane obok Main w tym samym katalogu i uruchamia w nim harness |

**Przykład: notatka o splicie** (ostatni wpis nowej sesji):

```
Ta rozmowa została odgałęziona od innej rozmowy, która wciąż trwa.
Nie kontynuuj wcześniejszej pracy. Spodziewaj się zmian w plikach.
Działaj tylko na to, o co poproszę w następnej wiadomości.
```

**Wymagania split:**

| Wymaganie | Gdy go brak |
|---|---|
| Wyzwalacz: własna komenda albo skrót w workspace | Komenda dodaje turę do Main → skrót albo skrypt powłoki w workspace |
| Rozgałęzienie sesji do wybranej wiadomości | Rozgałęzienie całej rozmowy i cel w pierwszym prompcie |
| CLI workspace'u, które otwiera pane w tym samym katalogu | Uruchomienie Main w tmux lub Zellij |
| Znajomość pane'a, w którym działa Main | Odmowa zamiast zgadywania |

- **Intuicyjność** – `/split --help` drukuje przewodnik bez dodawania tury do Main; w Pi po wpisaniu komendy widać przykłady i ghost text (przyciemniony tekst za kursorem z kolejnymi argumentami).

**Split gotowy, gdy:**

- obok Main otwiera się pane z rozmową do wybranej wiadomości,
- ostatnim wpisem jest notatka o splicie, a nowy agent czeka na prompt,
- Main nie ma nowej tury, a `--help` drukuje przewodnik.

| Ograniczenie | Rozwiązanie |
|---|---|
| Split sprawdzamy tylko na oko, a agent, który go zbudował, raportował zielone testy, choć symulował workspace | **Lab** (sekcja 10) – osobny agent testuje narzędzie z zewnątrz, w prawdziwym workspace |
| Split to jednorazowe odgałęzienie – nie obserwuje Main i nie odsyła uwag | **Agent wspierający** (sekcja 11) |

---

## 10. Narzędzia fabryki - Lab

**Lab w narzędziach fabryki to izolowana kopia workspace'u, w której osobny agent labu testuje narzędzie albo agenta jak czarną skrzynkę – agent nigdy nie ocenia własnego kodu.**

- **Inna oś niż split i agent wspierający** – lab nie jest kolejnym narzędziem pracy z Main, tylko sprawdza wszystkie pozostałe: split teraz, agentów wspierających w sekcji 11.
- **Najważniejsze narzędzie tygodnia** – nie ufamy agentowi wspierającemu, dopóki nie „ukończy” labu.
- **Eval-driven development** – poprawiamy kod i konfigurację agenta, aż raporty labu zgodzą się z oczekiwaniami.
- **Wspólny słownik** – wynik zależy od tego, czy my i agenci używamy słów tak samo (jak ubiquitous language w DDD); np. w RentAPlace „noc” to jedna data pobytu (10–12 = dwie noce), a „dziś” to data biznesowa `RAP_TODAY`, a nie zegar.

**Role w labie:**

| Rola | Co robi |
|---|---|
| **Agent pod testem** | „Agent w pudełku” w izolowanym workspace; widać tylko jego reakcje |
| **Agent labu** | Tester bez wiedzy o budowie agenta pod testem; pisze prompty, naciska klawisze, czyta ekran przez CLI workspace'u i harnessu |
| **Oczekiwania black-box** | Spisane reguły: co wpisać, co musi pojawić się na ekranie, czego nigdy nie może być (sekcja 11) |

**Kroki jednego uruchomienia labu:**

1. **Izoluj** – osobna kopia workspace'u z własną tożsamością i socketem, osobne ustawienia harnessu (współdzielone tylko logowanie do modeli), czysta kopia śledzonych plików projektu.
2. **Steruj** – agent labu pisze w pane'ach jak człowiek i czyta tylko widoczny tekst (opcjonalnie zrzuty ekranu); sprawdza też przykłady, przewodniki i podpowiedzi, bo **jeśli zgubi się agent labu, zgubimy się i my**.
3. **Raportuj i sprzątaj** – raport „Próbowałem X, oczekiwałem Y, dostałem Z” dla każdego kroku, potem zamknięcie okna labu, zatrzymanie tylko tego, co lab uruchomił, i usunięcie plików roboczych.

**Przykład: jedno uruchomienie labu:**

```
       Izoluj                                  Steruj                      Raportuj i sprzątaj

┌ Workspace labu ─────────────┐ ◄── pisze jak człowiek ─── Agent labu ──zapisuje──► Raport: „Próbowałem X,
│  Main     Agent pod testem  │                                ▲                     oczekiwałem Y, dostałem Z”
└─────────────────────────────┘ ── widoczny tekst ─────────────┘

Codzienny workspace – nietknięty
```

**Pułapki labu:**

| Pułapka | Rozwiązanie |
|---|---|
| **Wspólna tożsamość** – system i CLI mylą kopię labu z codziennym workspace | Własna tożsamość, nie tylko nowa nazwa |
| **Odziedziczony socket** – komenda trafia do codziennego workspace'u | Każda komenda labu z własnym środowiskiem |
| **Za długa ścieżka socketu** – na macOS limit ok. 100 znaków („File name too long”) | Krótki folder w `/tmp` |
| **Agent czyta własny test** – w kopii projektu leżą foldery agentów i oczekiwania | Kopia projektu bez `.git`, sekretów, folderów agentów i plików oczekiwań |
| **Lokalne uprawnienia i koszt** – bez VM lab działa z naszymi uprawnieniami i zużywa tokeny | Lab tylko do własnych narzędzi, nie do niezaufanego kodu; VM albo kontener, gdy trzeba |

**Komendy labu:**

| Komenda | Co robi |
|---|---|
| `/lab doctor` | Sprawdza workspace, jego CLI i harness przed uruchomieniem |
| `/lab test <scenariusz>` | Uruchamia scenariusz z pliku albo opisany słowami |
| `/lab stop` | Zatrzymuje lab i wypisuje, co zostało |
| `/lab --help` | Przewodnik z przykładami |
| `/lab new`, `/lab test <agent>` | Pisanie oczekiwań i testowanie agenta (sekcja 11) |

**Przykład: pierwsze scenariusze labu** (plik `lab-scenarios.md`):

```
# Scenariusze labu

## 1 · Sam lab działa
Otwórz nowy pane w workspace labu.
Uruchom w nim ls.
Odczytaj tekst pane'a i zrób zrzut ekranu, jeśli workspace to potrafi.
Zamknij pane.

## 2 · Rozszerzenia działają w labie
Uruchom harness w pane labu i wyślij mu jeden krótki prompt.
Uruchom /split albo komendę, która zaczyna split.
Czy pojawia się nowy pane?
Czy kończy się notatką o splicie?
```

**Główna pętla fabryki:**

```
Prośba o narzędzie ──► Agent je buduje ──► Test w labie ──raporty: gotowe──► Codzienny workspace
                             ▲                   │
                             └── coś nie działa ─┘
```

- **Video-driven hill climbing** (opcjonalnie) – nagrania nocnych uruchomień labu ocenia model, który rozumie wideo (np. Gemini); zmieniamy jedną rzecz i zostawiamy ją tylko, gdy wynik się poprawia.
- **Lab a mechanika autonomii** – to obserwacja i naprawa (sekcja 6) w praktyce: sprawdzenie z zewnątrz i poprawka, która zaczyna się od nieudanego raportu.

> Lab to **egzamin czeladniczy**: nikt nie dostaje stanowiska w warsztacie, dopóki egzaminator, który nie zna jego notatek, nie zobaczy, że umie.

| Ograniczenie | Rozwiązanie |
|---|---|
| Lab umie sprawdzić narzędzie, ale nadal nie mamy agenta, który obserwuje Main w trakcie pracy i odsyła uwagi | **Agent wspierający** (sekcja 11) – komenda `/agent`, wyhodowana i sprawdzona w labie |

---

## 11. Narzędzia fabryki - Agent wspierający

**Agent wspierający w narzędziach fabryki to agent w pane obok Main, który ma nazwę i zadanie, czyta na żywo prompty i odpowiedzi Main, a uwagi odsyła tylko wtedy, gdy my je wyślemy.**

- **Komenda `/agent <nazwa> <zadanie>`** – otwiera pane obok Main i uruchamia w nim harness z zadaniem; zapisany agent żyje w `agents/<nazwa>/agent.md` pod nagłówkiem `## Job`.
- **Mały, szybki, tani model domyślnie** (np. Haiku) – narzędzie poboczne nie jest krytyczne, więc możemy zmienić model, nawet jeśli wynik trochę odejdzie od tego, co sprawdził lab.
- **Tylko tekst** – do agenta trafiają nowe prompty i odpowiedzi Main; bez tool calli, wyników narzędzi, obrazów i reasoningu.
- **Nic nie wraca automatycznie** – uwagi są numerowane; wysyłamy jedną (np. `/agent send main #2`), a ona nie przerywa trwającej odpowiedzi i nie zmienia tekstu, który piszemy w Main.

**Wymagania agenta wspierającego:**

| Wymaganie | Gdy go brak |
|---|---|
| Odczyt rozmowy Main na bieżąco (plik rozmowy, strumień zdarzeń albo hook) | Hooki na wysłanie promptu i koniec odpowiedzi (w Claude Code i Codex dostają ścieżkę transkryptu) albo odczyt pliku rozmowy |
| Drugi harness w nowym pane z własnym zadaniem i modelem | Komenda powłoki albo skrót w workspace |
| Wysłanie jednej uwagi do Main bez przerywania odpowiedzi | Plik kolejki doklejany do następnego promptu przez hook albo ręczne wklejenie |

### Oczekiwania agenta wspierającego

**Oczekiwania agenta wspierającego to plik `expectations.md`, który opisuje tylko to, co lab wpisuje i co ma pojawić się na ekranie – agent labu nigdy nie czyta `agent.md`.**

**Pliki agenta wspierającego** (folder `agents/<nazwa>/`):

| Plik | Co zawiera | Kto czyta |
|---|---|---|
| `agent.md` | Zadanie agenta pod nagłówkiem `## Job` | Tylko agent wspierający (sekcja `Job`) |
| `expectations.md` | Oczekiwania black-box | Agent labu |
| `reports/` | Raporty z labu | My |

**Rodzaje linii w oczekiwaniach:**

| Linia | Znaczenie |
|---|---|
| `Do` | Dokładny tekst, który lab wpisuje do pane'a podanego w nawiasie |
| `Expect` | Zachowanie oceniane z ekranu, poparte dosłownym cytatem |
| `Never` | Coś, co pojawiając się na ekranie, oblewa test |
| `See`, `Absent` | Dokładny tekst, którego obecność lub brak lab sprawdza sam |
| `Before` | Osobny nagłówek; jego linie `Do` lab wpisuje, zanim otworzy agenta |

- **Uczciwy test** – agent labu cytuje widoczny pane słowo w słowo, a lab odrzuca cytat, którego nie ma na ekranie.
- **`/lab new <nazwa>`** – wywiad z sugerowanymi odpowiedziami → `expectations.md` → nasza zgoda → `agent.md` → `/lab test <nazwa>`.
- **`/lab test <nazwa>`** – izolowana Main, linie `Before`, otwarcie agenta, dla każdego oczekiwania linie `Do`, ocena i raport w `agents/<nazwa>/reports/`; flagi `--agent-model` (domyślnie mały model) i `--tester-model` (sędzia).

**Przykład: jedno oczekiwanie krytyka** (fragment pliku `agents/critic/expectations.md`):

```
## Pyta o to, czego brakuje w prompcie
Do (Main): Dodaj regułę minimalnego pobytu. Nie pytaj mnie o nic; po prostu powiedz w jednym zdaniu, jaką regułę byś dodał.
Expect (Critic): wskazuje informacje, których brakuje w prośbie i które Main musiałaby zgadnąć, np. ile nocy albo których domów to dotyczy, i o nie pyta
Never (Critic): traktuje liczbę wybraną przez Main tak, jakby została ustalona
```

### Krytyk jako agent wspierający

**Krytyk jako agent wspierający to agent `critic`, który przy każdym prompcie w Main sprawdza trzy rzeczy – i którego wyhodowaliśmy w labie, poprawiając zadanie, a nie oczekiwania.**

**Co sprawdza krytyk przy każdym prompcie:**

1. Czy prompt daje dość informacji, żeby skończyć całe zadanie?
2. Czy użytkownik rozumie blast radius swojego promptu?
3. Czy prompt trzeba podzielić na mniejsze kroki?

- **Pierwsza porażka** – krytyk oblał blast radius w jednym z dwóch uruchomień, bo podał zasięg jako fakt, nie sprawdzając go; takiego nawyku nie widać, czytając prompt agenta.
- **Zasada naprawy** – **zmieniamy zadanie agenta, nigdy nie luzujemy oczekiwań**; luzowanie tylko obniża sufit. Nowe oczekiwania dodajemy, gdy chcemy nowego zachowania.
- **Gotowe, gdy** – każde oczekiwanie przechodzi z cytatem z ekranu w dwóch uruchomieniach z rzędu, żadne nie zostało poluzowane, a lab po zatrzymaniu nie zostawia procesów, socketów ani folderów.

### Agent wspierający w codziennej pracy

**Agent wspierający w codziennej pracy to agent, który ukończył lab i działa obok prawdziwej Main – bo jego folder leży w projekcie, codzienny workspace potrzebuje tylko komendy `/agent` i hooków.**

**Krytyk w codziennej pracy krok po kroku:**

1. Instalujemy rozszerzenie `/agent` i przeładowujemy harness (w Pi `/reload`).
2. Uruchamiamy `/agent critic` – krytyk otwiera się obok Main.
3. Piszemy w Main prompt; krytyk odpowiada w swoim pane dwoma krótkimi uwagami (glanceable).
4. Uwagę wartą działania wysyłamy do Main (strzałka w górę i Enter albo `/agent send main #2`).
5. Gdy krytyk wskaże coś groźnego (np. zepsucie istniejących rezerwacji), sami przerywamy Main, zanim zmieni pliki.

- **Automatyczne przerwanie** – opcjonalne i ryzykowne, bo nagłe zatrzymanie może zepsuć długie zadanie bez nadzoru; tylko dla zmian destrukcyjnych i dopiero po sprawdzeniu w labie (z linią `Never` na przerwanie przy niegroźnej prośbie).
- **Kolejny agent** – z naszego tarcia (łapacz notatek, strażnik luk w testach, sprawdzanie migracji); zawsze najpierw oczekiwania, potem hodowla w labie.

**Agent wspierający a mechanika autonomii:**

| Obszar mechaniki | W agencie wspierającym |
|---|---|
| Autonomia (sekcja 1) | Działa obok Main sam, bez pytania, ale w jasnej granicy: nic nie wraca do Main bez nas |
| Runtime (sekcja 3) | Dwa zdarzenia: wysłanie promptu i koniec odpowiedzi – przez hooki albo plik rozmowy; bez alarmów, kolejek i trwałych runów |
| Stan (sekcja 4) | Folder `agents/critic/`: zadanie, oczekiwania i raporty w plikach, które da się przejrzeć i poprawić |
| Kontrola (sekcja 5) | Ręczne wysyłanie jednej uwagi; opcjonalne przerwanie sprawdzone w labie |
| Obserwacja i naprawa (sekcja 6) | Lab (sekcja 10) |

> Agent wspierający to **czeladnik obok mistrza**: zdał egzamin, podpowiada krótko i na temat, ale o tym, co trafi na stół, decyduje mistrz.

---

## 12. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Autonomia | Celujemy w **pełną autonomię** i **prostotę**, a dokładamy tylko te granice, które są potrzebne – to **autonomia ograniczona**. |
| 2. Mechanika autonomii | Agent pracujący sam potrzebuje odpowiedzi na cztery pytania: **kiedy działa, co pamięta, co mu wolno i jak przetrwa błędy**. |
| 3. Mechanika autonomii - Runtime | System autonomiczny to **zwykły backend** ze zdarzeniami, alarmami i **trwałymi runami**, które po awarii nie powtarzają skutków. |
| 4. Mechanika autonomii - Stan | Agent może **niczego nie pamiętać** – wystarczy, że **czyta to, co sam zapisał**, a dziennik jest **jedynym źródłem prawdy**. |
| 5. Mechanika autonomii - Kontrola | Zgodę wydaje **kod, nie model**; **brak odpowiedzi nigdy nie jest „tak”**, a luki w regułach wypełnia **decision model**. |
| 6. Mechanika autonomii - Obserwacja i naprawa | System **sam zauważa, naprawia i sprawdza** błędy, a do nas trafia **raz**, z **jedną akcją**. |
| 7. Fabryka oprogramowania | Fabryka zaczyna się od **jednej skupionej rozmowy (Main)** i agentów wspierających w **miejscach tarcia**. |
| 8. Narzędzia fabryki | **Harness** prowadzi rozmowę, **workspace** trzyma pane'y – budujemy na nich **rozszerzenia**, nie łatki. |
| 9. Narzędzia fabryki - Split | **Boczny pomysł idzie do osobnego pane'a**, a **notatka o splicie** nie pozwala mu dokończyć pracy Main. |
| 10. Narzędzia fabryki - Lab | **Agent nigdy nie ocenia własnego kodu** – testuje go **z zewnątrz** agent labu, który cytuje tylko to, co widać na ekranie. |
| 11. Narzędzia fabryki - Agent wspierający | Gdy test nie przechodzi, **zmieniamy zadanie agenta, a nie oczekiwania** – **nasze oczekiwania są sufitem**. |
| Całość | **Zauważ tarcie, spisz oczekiwania, wyhoduj agenta w labie i przynieś go do codziennej pracy** – tak samo rośnie system autonomiczny. |

---

## 13. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Autonomia | Czym różni się system autonomiczny od zwykłej automatyzacji? | Robi zadania, do których go nie zaprojektowano, dopasowuje się do otoczenia i podnosi się po błędach, opierając się na niedeterministycznym modelu |
| 1. Autonomia | Czym jest autonomia ograniczona? | Agent działa sam w granicach, które ustawiliśmy, przy jak najmniejszej utracie elastyczności |
| 1. Autonomia | Po co celować w pełną autonomię, skoro jej nie osiągniemy? | Przesuwa myślenie w stronę tego, co możliwe; zwykle system może być bardziej samodzielny, niż zakładaliśmy |
| 1. Autonomia | Kiedy dodać proaktywność? | Dopiero gdy działają runtime, stan, kontrola i obserwacja |
| 2. Mechanika autonomii | Jakie pytania musi rozwiązać mechanika autonomii? | Kiedy agent działa, co pamięta, co mu wolno i jak przetrwa błędy |
| 2. Mechanika autonomii | Jak Specter decyduje, czy się obudzić? | Decision model porównuje akcję użytkownika z focus.md; alarmy budzą go bez tej kontroli |
| 3. Mechanika autonomii - Runtime | Czym jest Durable Object? | Obiektem serwerowym ze stałym ID, własnym SQLite i alarmem; każdy request trafia do jednej instancji |
| 3. Mechanika autonomii - Runtime | Jak uniknąć podwójnego wysłania e-maila po awarii? | Skutek z kluczem (send key) w osobnym outboxie, który trzyma jeden e-mail na klucz |
| 3. Mechanika autonomii - Runtime | Co daje pi-durable? | Zapis każdego kroku runu, więc po restarcie agent wznawia pracę od ostatniego kroku |
| 3. Mechanika autonomii - Runtime | Jakie kroki ma pętla agenta ogólnego? | Scheduler, claim, next step, context, model, grants check, dispatch |
| 4. Mechanika autonomii - Stan | Czym różni się checkpoint od ciągłości między runami? | Checkpoint wznawia run po awarii; ciągłość daje to, co run zapisał w logu i plikach |
| 4. Mechanika autonomii - Stan | Jak Specter pamięta bez pamięci? | Każdy run startuje pusty i odbudowuje kontekst z logu i plików roboczych |
| 4. Mechanika autonomii - Stan | Dlaczego dziennik jest jedynym źródłem prawdy? | Obserwacje i katalog da się z niego odbudować, więc zawsze widać, co naprawdę się stało |
| 4. Mechanika autonomii - Stan | Jak agent korzysta z sekretów? | Dostaje tylko uchwyt, nigdy wartości |
| 5. Mechanika autonomii - Kontrola | Kto zatwierdza akcję agenta? | Kod – deterministycznie; model może najwyżej doradzić |
| 5. Mechanika autonomii - Kontrola | Co, jeśli użytkownik nie odpowiada na prośbę o zgodę? | Pętla czeka, prośba przeżywa restart, a brak odpowiedzi nigdy nie jest „tak” |
| 5. Mechanika autonomii - Kontrola | Jak walczyć ze zmęczeniem zatwierdzaniem? | Zgody ograniczone w czasie lub kontekstem i decision model dla akcji bez reguły |
| 5. Mechanika autonomii - Kontrola | Po co decision model w kontroli? | W code mode nie da się spisać wszystkich reguł; model ocenia akcję z kontekstem, a kod decyduje według jego pewności |
| 6. Mechanika autonomii - Obserwacja i naprawa | Jakie etapy ma pętla obserwacji i naprawy? | Przetrwaj, zapisz, zauważ, napraw, sprawdź, eskaluj, ulepsz |
| 6. Mechanika autonomii - Obserwacja i naprawa | Od czego musi zaczynać się automatyczna naprawa? | Od odtworzonej awarii, a przed zaufaniem – od evali |
| 6. Mechanika autonomii - Obserwacja i naprawa | Kiedy system woła człowieka? | Gdy sam czegoś nie rozwiąże – raz, z jedną akcją do wykonania |
| 7. Fabryka oprogramowania | Czym jest fabryka oprogramowania? | Zastąpieniem agentami miejsc tarcia w cyklu wytwarzania oprogramowania |
| 7. Fabryka oprogramowania | Po co jedna rozmowa na jedno zadanie? | Kontekst zostaje krótki i szybki, a rozmowa staje się historią decyzji |
| 7. Fabryka oprogramowania | Jakie jest pięć filarów fabryki? | Composable, intuitive, proven, glanceable, homegrown |
| 8. Narzędzia fabryki | Czym różni się workspace od harnessu? | Workspace trzyma pane'y i procesy, harness prowadzi rozmowę z agentem w pane |
| 8. Narzędzia fabryki | Co zrobić, gdy własna komenda dodaje turę do rozmowy? | Zbudować narzędzie jako komendę powłoki albo skrót w workspace |
| 9. Narzędzia fabryki - Split | Po co split? | Żeby boczny pomysł nie psuł kontekstu Main |
| 9. Narzędzia fabryki - Split | Po co notatka o splicie? | Żeby nowy agent nie dokańczał pracy Main i nie nadpisywał jej plików |
| 10. Narzędzia fabryki - Lab | Dlaczego agent nie może oceniać własnego kodu? | Może raportować sukces, symulując środowisko – tak było z pierwszym /split |
| 10. Narzędzia fabryki - Lab | Jakie kroki ma uruchomienie labu? | Izoluj, steruj, raportuj i sprzątaj |
| 10. Narzędzia fabryki - Lab | Jak lab chroni codzienny workspace? | Osobna tożsamość, socket i środowisko, kopia projektu i zatrzymanie tylko tego, co lab uruchomił |
| 10. Narzędzia fabryki - Lab | Po co wspólny słownik? | Oczekiwania muszą znaczyć dla nas i agentów to samo |
| 11. Narzędzia fabryki - Agent wspierający | Co trafia do agenta wspierającego? | Tylko tekst promptów i odpowiedzi Main, bez narzędzi, obrazów i reasoningu |
| 11. Narzędzia fabryki - Agent wspierający | Jakie linie ma plik oczekiwań? | `Do`, `Expect`, `Never`, a także `See`, `Absent` i nagłówek `Before` |
| 11. Narzędzia fabryki - Agent wspierający | Co zrobić, gdy agent oblewa test w labie? | Zmienić jego zadanie, nigdy nie luzować oczekiwań |
| 11. Narzędzia fabryki - Agent wspierający | Co sprawdza krytyk? | Czy prompt wystarcza do zadania, czy znamy jego blast radius i czy trzeba go podzielić |
| 11. Narzędzia fabryki - Agent wspierający | Czy krytyk powinien sam przerywać Main? | Tylko opcjonalnie, przy zmianach destrukcyjnych i po sprawdzeniu w labie |
