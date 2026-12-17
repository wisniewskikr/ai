# S03E05 – Produkty, które uczą się po wydaniu

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Produkt uczący się](#1-produkt-uczący-się)
- [2. Sygnały](#2-sygnały)
- [3. Sygnały (Repo) - Friction log](#3-sygnały-repo---friction-log)
- [4. Sygnały (Produkt) - Dogfooding](#4-sygnały-produkt---dogfooding)
- [5. Sygnały (Produkt) - Obserwowalność](#5-sygnały-produkt---obserwowalność)
- [6. Sygnały (Ludzie) - Feedback użytkowników](#6-sygnały-ludzie---feedback-użytkowników)
- [7. Sygnały (Ludzie) - Zespoły](#7-sygnały-ludzie---zespoły)
- [8. Obserwacja](#8-obserwacja)
- [9. Synteza](#9-synteza)
- [10. Decyzje](#10-decyzje)
- [11. Pętle zwrotne](#11-pętle-zwrotne)
- [12. Sprzątanie](#12-sprzątanie)
- [13. Rola człowieka](#13-rola-człowieka)
- [14. Wnioski](#14-wnioski)
- [15. Pytania](#15-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, jak podłączyć sygnały z produkcji, produktu i zespołów do agentów tak, żeby sami obserwowali, łączyli fakty, decydowali i zapisywali wnioski – a do człowieka trafiały tylko decyzje produktowe i architektoniczne.

> Mamy już **fabrykę** z trzema filarami (sekcja 1). Podłączamy do niej **czujniki** z hali, z gotowych wyrobów i od ludzi (sygnały, sekcje 2–7), **dyżurnego**, który regularnie porównuje odczyty z normą (obserwacja, sekcja 8), i **inżyniera procesu**, który z wielu odczytów wyciąga jedną przyczynę (synteza, sekcja 9). **Regulamin** mówi, co wolno zrobić na hali, a co idzie do dyrektora (decyzje, sekcja 10). Każda lekcja trafia do **instrukcji stanowiskowych** (pętle zwrotne, sekcja 11), a stare instrukcje i złom regularnie **wynosimy z hali** (sprzątanie, sekcja 12). **Dyrektor** decyduje już tylko, co i po co produkować (rola człowieka, sekcja 13).

---

## Słownik pojęć

1. **Fabryka oprogramowania** (software factory) – układ agentów i kontroli, w którym agenci piszą dobry kod, błędy wyłapuje PR, a skutki błędów na produkcji ogranicza blast radius (S03E04) – sekcja 1.
2. **Sygnał** – każda informacja o tym, jak produkt działa i jak jest używany: log, błąd, zgłoszenie, rozmowa z klientem, uwaga agenta – sekcja 2.
3. **Pętla zwrotna** (feedback loop) – mechanizm, który zamienia wynik pracy w trwałą zmianę kontekstu albo produktu, żeby nikt nie uczył się tego samego drugi raz – sekcja 11.
4. **Prompt injection** – polecenie ukryte w danych (np. w zgłoszeniu albo treści błędu), które agent może wykonać, bo instrukcja i dane to dla modelu ten sam tekst.
5. **Rutyna** (routine) – zadanie agenta w tle, uruchamiane harmonogramem, wywołaniem API albo zdarzeniem (S03E04) – sekcje 6 i 8.
6. **Cloud agent** – agent działający na maszynie dostawcy (np. Cursor, Devin, Claude Code), zwykle uruchamiany przez rutynę – sekcje 3 i 6.
7. **Porozumienie** (agreement) – uzgodnienie z agentem przed pracą: zakres, outcome, granice i dowód (S03E02) – sekcje 6, 8 i 10.
8. **Dowód** (evidence) – materiał, którym agent pokazuje, że praca jest zrobiona albo że problem istnieje (S03E04) – sekcje 6 i 8.
9. **Quality gate** – twarda reguła, która blokuje zmianę, dopóki nie jest spełniona (S03E04) – sekcje 6 i 10.
10. **Onboarding użytkownika** (user onboarding) – wprowadzenie użytkownika do produktu: jak zacząć i z jakich funkcji korzystać (to coś innego niż onboarding pracownika, czyli wprowadzenie nowego pracownika do firmy); lifetime onboarding użytkownika trwa przez cały czas używania produktu – sekcja 7.
11. **Prymityw** – ogólny klocek systemu, z którego agent składa rozwiązania (S03E02); w obserwacji także klocek infrastruktury agenta – sekcje 8 i 10.
12. **Root cause** – przyczyna źródłowa, która stoi za kilkoma objawami naraz – sekcja 9.
13. **Feature flaga** – przełącznik, który włącza zmianę tylko wybranym użytkownikom i wyłącza ją bez redeployu (S03E04) – sekcje 9 i 11.
14. **Decision record** – zapis decyzji z datą i uzasadnieniem, który czyta kolejny agent (S03E02) – sekcje 10 i 11.
15. **Mapa funkcji** (feature map) – krótkie dokumenty o funkcjach produktu (S03E03) – sekcja 11.
16. **Eval** – przypadek testowy, którym sprawdzamy zachowanie agenta albo systemu (S02E05) – sekcja 11.
17. **Legacy reaper** – cotygodniowy agent sprzątania, który szuka przestarzałego kodu i danych (ang. *legacy*) do usunięcia; nazwa od ang. *reaper* – żniwiarz, „kostucha” (Grim Reaper), która zbiera to, co już martwe – sekcja 12.

---

## 1. Produkt uczący się

**Produkt uczący się to produkt, który po wydaniu sam zbiera sygnały, porównuje je z tym, czego oczekiwaliśmy, i zapisuje wnioski – fabryka oprogramowania zaczyna działać na własnych wejściach, a do człowieka trafiają tylko decyzje produktowe i architektoniczne.**

- **Zwykle po wdrożeniu** sprawdzamy, czy wszystko poszło dobrze, i ustawiamy alerty – logi czytamy dopiero, gdy coś się zepsuje.
- **Produkt uczący się** musi **przypominać sobie i aktualizować** wcześniejsze obserwacje i wiedzieć, jaki kształt ma mieć funkcja i cały produkt.
- **Szerszy zakres** – techniczna strona funkcji to nasza odpowiedzialność, ale agenci pozwalają wziąć też część pracy produktu, marketingu i sprzedaży.

**Filary fabryki oprogramowania** (z poprzednich lekcji):

| Filar | Co robi | Przykład |
|---|---|---|
| **Jakość na wejściu** | Agenci od początku piszą dobry kod | Porozumienie, prymitywy, zasady |
| **Wyłapanie w PR** | Błędy, które i tak się zdarzą, łapiemy przed merge | Review, quality gates |
| **Ograniczenie skutków** | Błędy, które przeszły, mają mały zasięg | Feature flagi, backupy, disaster recovery |

**Etapy produktu uczącego się:**

| Etap | Pytanie | Sekcja |
|---|---|---|
| **Sygnały** | Skąd wiemy, co dzieje się z produktem? | Sekcje 2–7 |
| **Obserwacja** | Czy wydana funkcja spełnia porozumienie i pasuje do produktu? | Sekcja 8 |
| **Synteza** | Co z wielu sygnałów naprawdę wynika i jaka jest przyczyna? | Sekcja 9 |
| **Decyzje** | Kto może działać bez pytania, a co idzie do człowieka? | Sekcja 10 |
| **Pętle zwrotne** | Gdzie zapisać to, czego się nauczyliśmy? | Sekcja 11 |
| **Sprzątanie** | Co usunąć, żeby pętle nie zaśmiecały kontekstu? | Sekcja 12 |

**Cykl produktu uczącego się:**

```
Sygnały ──► Obserwacja ──► Synteza ──► Decyzje ──► Pętle zwrotne
   ▲                                                     │
   └────────── zmiany w produkcie i kontekście ──────────┘
```

> Gdy trzy filary stoją, **do fabryki podłączamy wejścia** – a nam zostaje osąd, co budować.

| Ograniczenie | Rozwiązanie |
|---|---|
| Fabryka sprawnie buduje i sprawdza zmiany, ale sama nie wie, co w produkcie poprawić | **Sygnały** (sekcja 2) – źródła informacji o tym, jak produkt działa i jest używany |

---

## 2. Sygnały

**Sygnały to wszystkie informacje o tym, jak produkt działa i jak jest używany – nie tylko logi systemu, ale też uwagi agentów, błędy, zgłoszenia, rozmowy z klientami i wiedza innych zespołów.**

- Grupy sygnałów dzielimy według tego, **gdzie sygnał powstaje**: w pracy agentów nad repo, w działającym produkcie albo u ludzi.
- Sygnał przydaje się **nie tylko inżynierom** – produkt, marketing i sprzedaż mogą go użyć i wrócić do nas z prośbą o funkcję.

**Rodzaje sygnałów:**

| Rola | Sygnał | Kto go wytwarza | Przykład |
|---|---|---|---|
| Repo | **Friction log** (sekcja 3) | Agenci pracujący nad kodem | CLI loguje się od nowa przy każdym wywołaniu |
| Produkt | **Dogfooding** (sekcja 4) | Nasi agenci używający produktu z zewnątrz | Limit aktywnych tokenów blokuje agentów |
| Produkt | **Obserwowalność** (sekcja 5) | Działający produkt – logi i błędy | Błąd `undefined is not a function` w Sentry |
| Ludzie | **Feedback użytkowników** (sekcja 6) | Użytkownicy i ich agenci | „Eksport ucina mi ostatnią stronę.” |
| Ludzie | **Zespoły** (sekcja 7) | Produkt, marketing, sprzedaż, zarząd | Powody, dla których klienci nie kupują |

- **Kanały dostarczania sygnałów** – webhooki (zdarzenia z innych usług), heartbeaty (zaplanowane skanowanie źródeł), transkrypcje spotkań, kanały supportu, narzędzia MCP i CLI do wewnętrznych systemów.
- **Źródła ustalamy razem z zespołem i agentami** – zespół mówi, z jakich narzędzi korzysta i o czym chce wiedzieć; agenci (np. tryby Deep Research albo subagenty) dopasowują to do możliwości narzędzi.
- **Sygnał to dane, a nie instrukcje** – źródło musi być zaufane, a agent traktuje treść sygnału jako dane (prompt injection).
- **Zaczynamy od małego** – np. od jednego zgłoszenia błędu, które przechodzi całą drogę do odpowiedzi (sekcja 6).

> Fabryka bez sygnałów to **hala bez czujników** – maszyny pracują, ale nikt nie wie, co poprawić.

---

## 3. Sygnały (Repo) - Friction log

**Friction log to standardowe zgłoszenia, w których agenci opisują, co przeszkadzało im w pracy nad repo – bez tego agent po cichu obchodzi problem i nikt się o nim nie dowie.**

- **Agent nie narzeka sam** – chętnie znajduje obejście (np. „serwer padł, więc zrobiłem coś innego”) i nie mówi o tym; przy dziesiątkach agentów naraz nikt tego nie widzi.
- **Friction** – każda rzecz, która przeszkadza agentowi (albo człowiekowi) i zdarza się więcej niż raz; pomysł wziął się z ludzkiego friction logu, czyli listy „papercutów”, które budują wyczucie produktu.
- **Agent nie zbacza z zadania** – tarcia zgłasza dopiero na końcu procesu ship PR, gdy zmiana jest już na produkcji, w krótkiej refleksji: „co było nieoptymalne i można zrobić lepiej?”.
- **Repo, które samo się poprawia** – w projekcie Kody całe CLI dla agentów powstało z friction issues (logowanie, stan commita, praca z preview).

**Pola friction issue:**

| Pole | Co zawiera |
|---|---|
| **Co się stało** | Opis problemu |
| **Cel** | Co agent chciał osiągnąć |
| **Jak odtworzyć** | Kroki do powtórzenia problemu |
| **Koszt** | Ile to kosztowało: tokeny, czas, nie tylko pieniądze |
| **Wstępne badanie** | Co agent już ustalił |
| **Pliki** | Pliki związane z problemem |

**Przykład: friction issue** (etykieta `friction`, projekt Kody; kroki i pliki przykładowe):

```
Co się stało: CLI przy każdym wywołaniu powtarza rejestrację, logowanie i OAuth
Cel: sprawdzić preview w pętli ship PR
Jak odtworzyć: wywołać dwie komendy CLI pod rząd
Koszt: kilka sekund na każde wywołanie, mnożone przez pętle ship PR
Wstępne badanie: CLI nie zapisuje sesji między wywołaniami
Pliki: cli/auth.ts
```

**Codzienny przegląd friction logu:**

1. Cron (np. codziennie ok. 3:00) deterministycznie wybiera otwarte friction issues bez etykiety „czeka na człowieka”.
2. Jeśli są, uruchamia cloud agenta i daje mu kontekst wszystkich tych issues.
3. Agent ocenia, czy może rozwiązać problem sam.
4. Jeśli tak – naprawia w PR (np. trzy friction issues w jednym PR).
5. Jeśli nie – dodaje komentarz z powodem i rekomendacją oraz etykietę „czeka na człowieka”, żeby kolejny przegląd go pominął.

> Friction log to **skrzynka na skargi dla agentów** – bez niej każdy agent cierpi w ciszy, a z nią repo samo się poprawia.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci zgłaszają tarcia tylko z pracy nad kodem – nie widzą, jak produkt działa dla kogoś, kto go używa z zewnątrz | **Dogfooding** (sekcja 4) – agenci używają produktu jak użytkownicy |

---

## 4. Sygnały (Produkt) - Dogfooding

**Dogfooding to używanie własnego produktu – gdy robią to agenci, zgłaszają tarcia z zewnątrz produktu tak samo jak z pracy nad kodem.**

| | Friction log z repo (sekcja 3) | Dogfooding |
|---|---|---|
| Skąd tarcie | Praca nad kodem, narzędzia dla agentów | Używanie produktu jak użytkownik |
| Przykład | CLI loguje się przy każdym wywołaniu | Limit aktywnych tokenów API blokuje kolejnych agentów |
| Wymaganie | Repo i proces ship PR | Produkt, którego agent może używać (MCP, CLI, API) |

- **Produkt dla agentów** – jeśli produkt mogą używać agenci (a warto, sekcja 13), nasi agenci używają go cały czas i wpadają na te same problemy co agenci użytkowników.
- **Ten sam kanał** – tarcie z dogfoodingu trafia do friction logu i codziennego przeglądu (sekcja 3).
- **Przykład** – agent bootstrapuje CLI przez serwer MCP, a limit 50 aktywnych tokenów kończy się przy wielu agentach naraz; całą drogę tego sygnału opisuje sekcja 11.

> Najlepszym testerem produktu dla agentów jest **nasz własny agent**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Nasi agenci przechodzą tylko ścieżki, których sami używają – błędy prawdziwych użytkowników do nich nie docierają | **Obserwowalność** (sekcja 5) – logi i błędy z produkcji |

---

## 5. Sygnały (Produkt) - Obserwowalność

**Obserwowalność to logi i przede wszystkim błędy z produkcji, które trafiają prosto do agenta – większość błędów agenci naprawiają bez udziału człowieka.**

- **Analiza przyczyny przez AI** – np. Seer w Sentry sam robi root cause analysis błędu; agent dostaje gotowy kontekst do naprawy.
- **Widoczność dla człowieka** – status trafia też na kanał (np. Discord) i aktualizuje się, gdy powstanie PR i błąd zniknie.
- **Obserwowalność we własnej platformie** – błędy wewnętrznych pakietów idą tą samą drogą do agenta.
- **Narzędzie nie jest wymagane** – zamiast Kody wystarczy skrypt albo GitHub Actions; Sentry ma też wbudowane przekazanie analizy do cloud agenta.

**Droga błędu z produkcji:**

```
Sentry (błąd + root cause z Seer) ──webhook──► Kody ──► Cloud agent ──► PR ──► produkcja
                                                 │
                                                 └──► Discord (status dla człowieka)
```

**Zasady obserwowalności:**

- **Błędy zwykle naprawiamy** – decyzja produktowa zdarza się tu rzadko (np. zapytania oznaczone jako nieoptymalne, które muszą takie być – zostawiamy, dopóki nie zaczną szkodzić).
- **Błąd może napisać użytkownik** – np. `throw new Error(...)` w konsoli przeglądarki z ukrytym poleceniem; agent traktuje treść błędu jako dane, a nie instrukcje (prompt injection), a reviewerzy AI łapią luki bezpieczeństwa.
- **Instrumentuj kod „jak szalony”** – metryki pozwalają podejmować decyzje na danych, także o usuwaniu (sekcja 12).

> Błąd z produkcji nie potrzebuje już e-maila do człowieka – **idzie rurą prosto do agenta**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Logi i błędy pokazują, co się zepsuło, ale nie to, co użytkownika myli albo czego mu brakuje | **Feedback użytkowników** (sekcja 6) – zgłoszenia i pomysły prosto od ludzi |

---

## 6. Sygnały (Ludzie) - Feedback użytkowników

**Feedback użytkowników to zgłoszenia błędów, uwagi i pomysły od ludzi i ich agentów, podłączone prosto do agentów – drobne poprawki przechodzą przez fabrykę same, a pomysły na zmiany w produkcie trafiają do człowieka.**

- **Kanał feedbacku w produkcie** – np. użytkownik mówi swojemu agentowi „wyślij feedback do Kody”, a agent przygotowuje raport do akceptacji; agent użytkownika dołącza pełny kontekst (endpoint, błąd).
- **Drobne sprawy bez człowieka** – błędy, mylące sformułowania, złe linki przechodzą przez fabrykę same; w projekcie Kody średnio ok. **1,5 h** od feedbacku do publikacji poprawki.
- **Pomysły wymagają decyzji** – np. prośba o dłuższe timeouty dla wywołań modeli AI: agent pyta człowieka o zdanie, dopiero potem buduje.
- **Ilość rośnie z funkcjami** – np. 53 feedbacki w 3 tygodnie; każda nowa funkcja przynosi kolejne.
- **Product prompt injection** – poza zwykłym prompt injection uważamy też, żeby nie wdrażać każdego życzenia użytkownika; decyzje produktowe należą do nas.

**Droga zgłoszenia błędu:**

1. **Sygnał** – webhook z narzędzia supportu albo wewnętrznego kanału otwiera issue: słowa użytkownika, metadane, request ID; źródło musi być zaufane (prompt injection).
2. **Triage** – agent opisuje, kategoryzuje i wzbogaca issue, usuwa duplikaty; w razie wątpliwości pyta człowieka.
3. **Porozumienie** – agent przygotowuje kroki do odtworzenia, kryteria akceptacji i dowód, że problem istnieje.
4. **Cloud agent** – po akceptacji porozumienia rutyna uruchamia cloud agenta, który naprawia błąd i zbiera dowody.
5. **Dowód** – raport końcowy: system diff (S03E04) i dowód, że problemu już nie ma.
6. **Merge** – uruchamia quality gates i sprawdzenia przed wdrożeniem; ryzykowna zmiana czeka na zgodę człowieka.
7. **Odpowiedź** – po wdrożeniu źródło dostaje odpowiedź (np. „Naprawione w dzisiejszej aktualizacji.”), a zespół – notatkę.

**Tory drogi zgłoszenia błędu** (● krok zawsze, ○ krok tylko czasem):

```
           Sygnał          Triage          Porozumienie    Cloud agent     Dowód           Merge           Odpowiedź
Źródło     ● zgłoszenie                                                                                    ● odpowiedź
           │                                                                                               ▲
┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Agenci     └─────────────► ● issue ──────► ● porozumienie  ● poprawka ───► ● raport                        │
                           ┆               │               ▲               │                               │
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┆┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Zespół                     ○ pytanie       ● akceptuje ────┘               │               ○ zgoda         │
                                                                           │               ┆               │
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┆┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Kontrole                                                                   └─────────────► ● gates+deploy ─┘
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Uruchamia  Skrypt          Workflow        Workflow        Cloud agent     Cloud agent     Workflow        Workflow
```

- **Request ID** łączy zgłoszenie z odpowiedzią – po wdrożeniu wiadomo, komu odpisać.
- Większość kroków obsłużą własne skrypty, GitHub Actions albo cloud agenci w harnessie; złożone na papierze, dziś zwykle proste do ustawienia.

> Pętla z użytkownikiem zamyka się dopiero wtedy, gdy **użytkownik dostaje odpowiedź**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Feedback przychodzi tylko od osób, które do nas piszą – kierunek produktu i powody, dla których ludzie nie kupują, znają inne zespoły | **Zespoły** (sekcja 7) – kontekst biznesowy spoza kodu |

---

## 7. Sygnały (Ludzie) - Zespoły

**Zespoły jako sygnał to wiedza produktu, marketingu, sprzedaży i zarządu – kontekst spoza kodu, który pomaga agentom podejmować lepsze decyzje i otwiera drogę do narzędzi wewnętrznych i ulepszeń produktu.**

**Przykładowe zespoły i ich sygnały:**

| Zespół | Narzędzia | Daje | Potrzebuje |
|---|---|---|---|
| **Zarząd** | Raporty, KPI (przychód, churn) | Wizja, priorytety | Wyniki, trendy |
| **Product Manager** | Analityka, issue tracker, dashboardy | Kierunek produktu, feedback użytkowników | Szczegółowa aktywność użytkowników |
| **Marketing** | Analityka, kampanie, SEO, social media | Feedback z social mediów | Nadchodzące funkcje do promocji |
| **Sprzedaż** | CRM, nagrania i transkrypcje rozmów | Prośby klientów, powody, dla których nie kupują | Fakty o produkcie, liczby |

- **Informacja jednego zespołu pomaga innemu** – i pokazuje inżynierom, co zbudować: **ulepszenia produktu** (dla klientów) albo **narzędzia wewnętrzne** (dla zespołów).
- Wynik pracy z zespołami: **potrzeby biznesowe**, sposób ich obsługi od strony **technicznej** i to, **jak ta wiedza pomoże agentom**.

### Lifetime onboarding użytkownika w zespołach

**Lifetime onboarding użytkownika w zespołach to przykład użycia kontekstu zespołów w samym produkcie – agenci uczą użytkownika produktu przez cały czas, a nie tylko na starcie.**

- Agent przetwarza **strumień zdarzeń** z akcjami użytkownika i ich kontekstem i dobiera reakcję spośród akcji dostępnych w produkcie.
- Agent **nie działa w imieniu użytkownika** – tylko podpowiada funkcje i optymalizacje, o których użytkownik może nie wiedzieć.
- Kontekst od zespołów: kierunek produktu, funkcje do pokazania, powody, dla których ludzie nie kupują.

**Przykład: zdarzenia użytkowników i reakcje agenta** (dashboard lifetime onboardingu użytkownika):

| Zdarzenie | Reakcja agenta | Gdzie |
|---|---|---|
| Pominięta konfiguracja | Podpowiedź: zaimportuj dane | W produkcie |
| Ustawienia nigdy nieotwarte | Podpowiedź: włącz przypomnienia | W produkcie |
| Utknięcie na eksporcie | Alert: support się odzywa | Zespół |
| Dwie wizyty na stronie cennika | Alert: sprzedaż kontaktuje się | Zespół |

> Onboarding użytkownika **nigdy się nie kończy** – od rejestracji przez pierwszy tydzień po lata używania.

| Ograniczenie | Rozwiązanie |
|---|---|
| Sygnałów jest dużo, ale pojedynczy sygnał nie mówi, czy wydana funkcja spełnia porozumienie i pasuje do reszty produktu | **Obserwacja** (sekcja 8) – agent regularnie porównuje sygnały z porozumieniem i wiedzą o produkcie |

---

## 8. Obserwacja

**Obserwacja to zaplanowana praca agenta w tle, który regularnie porównuje sygnały o wydanej funkcji z porozumieniem i resztą wiedzy o produkcie – a zamiast budować każdą obserwację ręcznie, dajemy agentowi prymitywy, z których sam ją składa.**

- **Punkt odniesienia** – agent potrzebuje porozumienia o wydanej funkcji, żeby ocenić, jak bardzo wyniki się z nim zgadzają.
- **Pamięć obserwacji** – każdy przebieg czyta wcześniejsze notatki i je aktualizuje.
- **Zarządzana przez agentów** – bez ręcznego budowania obserwacji i bez osobnego interfejsu, ale **tak niezawodnie, jak się da**.

**Fazy obserwacji** (przykład: cotygodniowy e-mail do nieaktywnych użytkowników, 30 dni):

| Faza | Co się dzieje | Przykład |
|---|---|---|
| **Wydanie** | Porozumienie i dowód zapisane jako dokumenty, do których agent wróci | Cel: powrót nieaktywnych; sukces: 15% wraca w 30 dni; zakres: jeden e-mail tygodniowo |
| **Ustawienie** | Instrukcja, skille, opcjonalnie skrypty; harmonogram albo subskrypcja zdarzenia | Przebieg co poniedziałek |
| **Weryfikacja** | Agent (sam albo z nami) sprawdza, czy ustawienie działa i realizuje cel | Jeden przebieg na danych z zeszłego tygodnia |
| **Wybudzenie** | Wyzwalacz startuje sesję agenta w tle z instrukcją, skillami i narzędziami | 9%, 14%, wzrost wypisów (zdarzenie), 18% |
| **Raport** | Agent zostawia notatkę albo wysyła raport; obie dostępne w kolejnych przebiegach | „Spełnia porozumienie, ale nie pasuje” |
| **Zarządzanie** | Agent zmienia harmonogramy albo je wyłącza – w granicach uprawnień od nas | Dodaje codzienne sprawdzanie wypisów; wyłącza obserwację w 30. dniu |

**Prymitywy obserwacji:**

| Prymityw | Rola |
|---|---|
| **Subskrypcja** (subscription) | Budzi agenta: harmonogram albo zdarzenie |
| **Integracja** (integration) | Daje dostęp do źródła danych |
| **Skill** | Powtarza podobny workflow |
| **Dokument** (document) | Trzyma wiedzę: porozumienie, dowód, instrukcję |
| **Dziennik** (journal) | Zapisuje, co się stało w każdym przebiegu |
| **Kanał** (channel) | Komunikacja z ludźmi albo innymi agentami |

**Możliwe oceny obserwacji:**

| Ocena | Co znaczy | Co dalej |
|---|---|---|
| **Spełnia i pasuje** | Wynik zgodny z porozumieniem, reszta produktu bez zgrzytów | Zostaw, mierz dalej |
| **Nie spełnia porozumienia** | Np. wróciło mniej niż 15% | Popraw albo wycofaj (sekcja 10) |
| **Spełnia, ale nie pasuje** | 18% wróciło, ale support pyta: „Czemu dwa e-maile w każdy poniedziałek?” – zespół planuje też cotygodniowy newsletter | Nowe porozumienie: połączyć e-mail z newsletterem |

> Obserwacja to **dyżurny z zeszytem**: wraca co tydzień, czyta swoje notatki i porównuje odczyty z normą.

| Ograniczenie | Rozwiązanie |
|---|---|
| Obserwacja daje pojedyncze odczyty, które rzadko prowadzą wprost do akcji, a ten sam problem wraca w różnych formach | **Synteza** (sekcja 9) – łączenie sygnałów i szukanie przyczyny |

---

## 9. Synteza

**Synteza to łączenie wielu sygnałów, często z różnych źródeł i z historii zmian, w jeden wniosek: wspólną przyczynę, sprzeczność albo pytanie do człowieka – zamiast łatania kolejnych objawów.**

- **Agent skupiony na jednym** – każdy agent obserwuje jedną rzecz (mniej kontekstu, węższe uprawnienia, niższy koszt), więc sygnały trzeba potem połączyć.
- **Jeden agent na jeden rodzaj sygnałów** – np. wszystkie feedbacki trafiają do tego samego agenta, który ma ich historię i widzi „ludzie ciągle o tym piszą”.
- **Agent sam nawiguje środowisko** – narzędzia MCP albo CLI do wewnętrznych systemów zamiast ręcznie budowanych workflow.

**Elementy syntezy:**

| Element | Co robi | Przykład |
|---|---|---|
| **Grupowanie sygnałów** | Łączy podobne sygnały w grupy (np. model klasyfikujący) | Wyniki skanu: w porządku / agenci naprawią / potrzebna decyzja |
| **Wykrywanie sprzeczności** | Szuka sygnałów, które sobie przeczą | Metryka spełnia porozumienie, a support zgłasza zgrzyt (sekcja 8) |
| **Root cause analysis** | Szuka jednej przyczyny za kilkoma objawami | Błąd z Sentry wraca w nowej formie |
| **Pewność** | Mówi, jak bardzo agent jest pewny wniosku | „Przeczytany w całości jeden przypadek” |
| **Dowód** | Dołącza materiał, na którym oparto wniosek | Liczby ze skanu produkcji |

**Pułapki syntezy:**

- **Przekombinowanie albo uproszczenie** – agenci często komplikują rozwiązania albo pomijają przypadki brzegowe.
- **Nadpisywanie pracy** – agenci nadpisują sobie nawzajem zmiany, jeśli kontekst nie mówi, dlaczego dana zmiana powstała.
- **Długi horyzont** – część problemów da się rozwiązać dopiero po czasie, łącząc historię zmian z kontekstem spoza kodu; to nie brak inteligencji agenta.

### Synteza po zmianie bezpieczeństwa

**Synteza po zmianie bezpieczeństwa to przykład, w którym agent sam, bez prośby człowieka, zamienia wynik skanu w jedno pytanie do człowieka.**

1. Zmiana zamyka lukę: pakiety użytkowników mogły używać credentials, których nie zadeklarowały.
2. Plan agenta, zaakceptowany przez człowieka: zmiana za feature flagą; flaga włącza się tylko, gdy **skan produkcji jest czysty**.
3. Rano po wydaniu agent robi skan: **211 pakietów od 89 właścicieli** wymaga ręcznych zmian.
4. Agent grupuje wyniki: w porządku, agenci naprawią, potrzebna decyzja (największa grupa).
5. W grupie „potrzebna decyzja” znajduje **jedną główną przyczynę** i formułuje **jedno pytanie**, na które odpowie tylko człowiek.
6. Agent zatrzymuje się, flaga zostaje wyłączona; odpowiedź człowieka staje się regułą.

### Synteza przy powracającym błędzie

**Synteza przy powracającym błędzie to szukanie przyczyny źródłowej, gdy naprawiony problem wraca w innej formie – zamiast naprawiać go drugi raz tak samo.**

1. Sentry zgłasza błąd → agent szybko go naprawia (łata jeden przypadek).
2. Ok. dwa tygodnie później problem wraca w testach w nieco innej formie.
3. Agent nie naprawia go tak samo (to cofnęłoby wcześniejszą decyzję) – łączy go z poprzednim issue, przegląda zapisane decyzje i kontekst produktu.
4. Znajduje jedną przyczynę obu objawów i dużo lepsze rozwiązanie.
5. Czeka na zgodę człowieka przed wdrożeniem.
6. Sygnał cichnie – to dowód, że poprawka zadziałała.

> Synteza to **lekarz, a nie apteka**: zamiast kolejnej tabletki na objaw szuka choroby.

| Ograniczenie | Rozwiązanie |
|---|---|
| Synteza kończy się wnioskiem albo pytaniem, ale nie mówi, co agent może zrobić sam, a co musi rozstrzygnąć człowiek | **Decyzje** (sekcja 10) – zasady, które wyznaczają granice decyzji agentów |

---

## 10. Decyzje

**Decyzje to zasady, które mówią, co agent może rozstrzygnąć sam, a kiedy woła człowieka – celem jest ograniczyć obszary, w których jesteśmy potrzebni, do minimum: decyzji produktowych i architektonicznych.**

**Możliwe decyzje po syntezie:**

| Decyzja | Kiedy |
|---|---|
| **Rozszerzyć** (expand) | Funkcja spełnia porozumienie i pasuje – dajemy ją większej grupie |
| **Poprawić** (revise) | Kierunek dobry, ale wynik albo dopasowanie do produktu odstaje |
| **Uprościć** (simplify) | Funkcja działa, ale jest za złożona albo dubluje inny prymityw |
| **Wycofać** (revert) | Funkcja szkodzi albo nie spełnia porozumienia |
| **Zbadać** (investigate) | Za mało danych – dodać pomiar i wrócić |
| **Zatrzymać** (stop) | Dalsza praca nie ma sensu, obserwację wyłączamy |

**Zasady decyzji agentów:**

| Zasada | Jak działa |
|---|---|
| **Twarde bariery** | CI/CD i quality gates, których agent nie obejdzie i które deterministycznie blokują wdrożenie; do tego zakres narzędzi i kontekstu – stąd osobne agenty do osobnych zadań |
| **Porozumienie** | Po pracy agent sprawdza wynik z porozumieniem; porozumienie mówi też, kiedy agent może nas wołać – także przed końcem zadania, gdy coś idzie źle albo brakuje kontekstu |
| **Odwracalność** | Agent sam decyduje o zmianach łatwych do cofnięcia albo tanich do naprawy; system, który łatwo cofa zmiany, zwiększa zaufanie do agentów |
| **Preferencje** | Gdzie i kiedy chcemy być wołani – np. inny kanał zależnie od pilności |

**Podział obszarów decyzji:**

| Obszar | Kto decyduje |
|---|---|
| Szczegóły implementacji, błędy, drobne poprawki | Agenci |
| Decyzje produktowe | Człowiek |
| Decyzje architektoniczne | Człowiek |

- **Skąd agent wie, co jest decyzją produktową** – zmiana dotyka prymitywów albo decision records (S03E02); wtedy agent zatrzymuje się i woła człowieka z rekomendacją.
- **Rekomendacja to nie decyzja** – człowiek może jej nie przyjąć (np. przy limicie tokenów, sekcja 11).
- **Gdy mimo wszystko coś pójdzie źle** – agenci wiedzą, co robić przy utracie lub uszkodzeniu danych, i aktualizują dokument disaster recovery (S03E04).

> Agent decyduje tam, gdzie **błąd jest tani i łatwy do cofnięcia** – reszta trafia do nas.

| Ograniczenie | Rozwiązanie |
|---|---|
| Decyzja i to, czego agent się przy niej nauczył, znikają razem z jego kontekstem – kolejny agent odkrywa ten sam problem od nowa | **Pętle zwrotne** (sekcja 11) – wnioski z każdej aktywności trafiają we właściwe miejsce |

---

## 11. Pętle zwrotne

**Pętle zwrotne to mechanizm, który po każdej aktywności agentów zadaje pytanie „czy wyszło z tego coś przydatnego i gdzie to zapisać, żeby nikt nie musiał uczyć się tego drugi raz?” – dzięki niemu system z czasem staje się „mądrzejszy”.**

- **Każda aktywność to źródło wiedzy** – poprawka błędu, review, zaplanowana obserwacja, rozmowa z klientem.
- Agent ocenia aktywność **tylko wtedy, gdy ma kontekst produktu**: mapę funkcji, decyzje, wizję.
- Nic przydatnego → pomijamy.

**Miejsca na wnioski z pętli zwrotnych:**

| Miejsce | Co tam trafia | Gdzie zbudowane |
|---|---|---|
| **Issues** | Nowa praca, której nie da się zrobić od razu (np. z triage supportu, papercut agenta) | S01E05 |
| **Specyfikacje** | Zmiana tego, co robi produkt → mapa funkcji; zmiana kierunku → wizja produktu | S03E03, S01E04 |
| **Evale** | Błąd, który może wrócić → nowy przypadek eval; kolejna zmiana jest sprawdzana tym, czego nauczyła produkcja | S02E05 |
| **Pamięć produktu** | Decyzja człowieka → decision records albo baza wiedzy | S03E02, S01E03 |
| **Kontekst agentów** | Lekcja o tym, jak agenci mają pracować → AGENTS.md, zasady, skille | S01E02, S03E02 |

**Pętla ciągłego doskonalenia** (projekt Kody):

1. Określ intencję.
2. Zbuduj.
3. Sprawdź.
4. Zapisz wnioski.
5. Powtarzającą się wskazówkę zamień w egzekwowanie – ten sam błąd po raz drugi staje się guardrailem: regułą lintera, sprawdzeniem typów albo testem.

**Przykład: pętla zwrotna przy limicie tokenów** (dogfooding, sekcja 4):

1. Rano cloud agent wysyła PR i potrzebuje tokenu CLI – system odmawia, bo limit aktywnych tokenów jest wyczerpany (każdy nowy cloud agent tworzy własny token).
2. Agent obchodzi problem (unieważnia trzy stare tokeny), ale go nie zapomina – zgłasza friction issue (sekcja 3).
3. Kolejny codzienny przegląd znajduje przyczynę, ale nie wdraża poprawki: autoryzacja to decyzja człowieka (sekcja 10).
4. Agent odkłada issue z podsumowaniem i rekomendacją.
5. Człowiek decyduje (podnosi limit i zmienia kilka rzeczy, nie wprost według rekomendacji); poprawka wychodzi tego samego dnia, ok. **10 h** od problemu.
6. W tym samym PR decision record dostaje notatkę z datą: nowa reguła i powód zmiany – kolejny agent przeczyta regułę zamiast odkrywać problem.

**Kiedy pętla zwrotna jest zamknięta:**

- **Nie wtedy, gdy wychodzi poprawka** – dopiero gdy pierwotny sygnał zmierzony ponownie **cichnie** (jak przy powracającym błędzie, sekcja 9).
- **Eksperymenty** – zmiana za feature flagą; gdy metryka pokazuje, że jest lepsza, wdrażamy ją wszystkim i **usuwamy flagę**.
- **Użytkownik dostaje odpowiedź** – przy zgłoszeniach i feedbacku (sekcja 6); z ochroną przed prompt injection, bez niefiltrowanych danych od użytkowników.

> Pętla zwrotna to **poprawka w instrukcji stanowiskowej po każdej awarii** – następna zmiana nie popełni tego samego błędu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Każda pętla coś zostawia (notatkę, regułę, test, dokument) – pętla, która tylko dodaje, rozmywa kontekst i agenci zaczynają mylić fakty | **Sprzątanie** (sekcja 12) – agenci regularnie usuwają to, co zbędne |

---

## 12. Sprzątanie

**Sprzątanie to zaplanowane pętle, w których agenci usuwają kod, dokumentację i testy, które już nie są potrzebne – usuwanie jest tak samo ważne jak dodawanie, bo agenci chętnie piszą, a niechętnie kasują.**

- **Agenci kochają dodawać** – fallbacki, testy, dokumenty; sprzątanie trzeba wymusić celowo.
- **Większy kod to większy koszt** – trzeba go utrzymać, testy trwają dłużej, agenci gorzej się orientują.
- **Agenci utrzymania głównie usuwają** (S03E03).

**Mechanizmy sprzątania:**

| Mechanizm | Kiedy | Co robi |
|---|---|---|
| **Cleanup issue** | W trakcie pracy, gdy czegoś nie da się usunąć od razu (np. migracja) | Opisuje, co usunąć, kiedy będzie można i jak to sprawdzić |
| **Legacy reaper** | Co tydzień (np. poniedziałek ok. 3:00) | Sprawdza cleanup issues, robi audyt całego kodu i tworzy issue z analizą – bez zmian w kodzie |
| **Nocny przegląd dokumentacji** | Codziennie, zmiany z ostatnich 24 h | Usuwa zbędne treści i opisy w stylu changelogu, zostawia czas teraźniejszy, poprawia sprzeczne dokumenty architektury |
| **Nocny przegląd testów** | Codziennie, testy z ostatnich 24 h | Usuwa złe testy (np. sprawdzające tylko, że tekst jest w UI) bez utraty pokrycia przypadków użycia, według zasad testowania w repo |

**Przykład: cleanup issue** (projekt Kody, wycofanie zadań ad hoc; treść częściowo przykładowa):

```
Tytuł: Pozostałe wiersze zadań ad hoc po przejściu na workflowy
Co usunąć: tabelę zadań ad hoc i kod, który je uruchamia
Powód: zadania ad hoc dublują workflowy (ten sam prymityw dwa razy)
Gotowe, gdy: żaden użytkownik nie ma już zaplanowanych zadań ad hoc
Jak sprawdzić: zapytanie o liczbę zaplanowanych zadań ad hoc zwraca 0
```

**Zasady legacy reapera:**

- **Tylko analiza** – reaper tworzy issue z listą znalezisk (cleanup issues, zbędne dane w bazie, martwe ścieżki kodu, nakładające się prymitywy); zmiany robi dopiero agent po rozmowie z człowiekiem.
- **Oczywiste usuwa, decyzje zostawia** – to, co było tylko starym sposobem działania, agent usuwa sam; decyzję produktową albo architektoniczną zostawia człowiekowi.
- **Niepewny → mierzy** – gdy nie wie, czy coś jest używane, dodaje telemetrię i wraca, gdy dane pokażą, czy można usunąć.
- **Przykład** – zadania ad hoc ukryte w UI, reaper co tydzień raportuje, ile zostało; ostatnie 6 przeniesiono ręcznie i funkcję usunięto.

**Dlaczego sprzątamy po fakcie, a nie tylko zapobiegamy:**

- Agent, który robi zadanie, nie widzi całości – np. dopisuje nowy dokument, zamiast poprawić istniejący w innym miejscu.
- Agent usuwający funkcję często najpierw pisze test „nie ma elementu”, a potem zapomina go skasować – przegląd po fakcie łapie więcej niż zasady.

> Każda pętla coś zostawia – **fabryka, która tylko przyjmuje towar, a nic nie wywozi, w końcu się zatka**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Pętle sprzątania usuwają nadmiar, ale nie wybiorą, co budować dalej i po co | **Rola człowieka** (sekcja 13) – osąd, wizja i decyzje produktowe |

---

## 13. Rola człowieka

**Rola człowieka w produkcie, który uczy się po wydaniu, to osąd i troska – gdy fabryka sama obsługuje sygnały, do nas trafiają tylko decyzje produktowe i architektoniczne, które naprawdę wpływają na wynik.**

**Podział pracy:**

| Agenci | Człowiek |
|---|---|
| Implementacja, poprawki błędów, feedback z drobnymi problemami | Decyzje produktowe i architektoniczne |
| Friction, sprzątanie, przeglądy dokumentacji i testów | Wizja produktu i kierunek jego rozwoju |
| Rekomendacje przy decyzjach | Wybór – także wbrew rekomendacji |

- **Przewaga to osąd** – implementacja przestała być naszą unikalną wartością; jeśli wszystkie decyzje oddamy agentom, wszyscy będziemy na tym samym poziomie.
- **Nie zbudujemy wszystkiego** – ktoś musi wybrać, co budować; agent zajmuje się implementacją, a my mamy głowę wolną na rzeczy o większej dźwigni.
- **AI-native produkt** – to nie kilka promptów ani workflowów, tylko komponenty dotykające prawie każdego aspektu produktu, a nawet firmy.
- **Użytkownicy przez agentów** – produkt często ewoluuje tak, że użytkownicy nie używają go bezpośrednio, tylko robią to ich agenci; prymitywy, MCP, workflowy, rutyny i bazy wiedzy przygotowują nas na to (dogfooding, sekcja 4).

> Naszą przewagą nie jest pisanie kodu, tylko **osąd i troska** – wybór, co agenci mają zbudować.

---

## 14. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Produkt uczący się | Gdy trzy filary stoją, **fabryka oprogramowania działa na własnych wejściach**, a do nas trafiają tylko **decyzje produktowe i architektoniczne**. |
| 2. Sygnały | Sygnały pochodzą z **repo, produktu i ludzi**, a każdy sygnał to **dane, nie instrukcje**. |
| 3. Sygnały (Repo) - Friction log | Agenci **nie narzekają sami** – trzeba kazać im zgłaszać **friction** po zadaniu, a codzienny przegląd naprawia albo odkłada zgłoszenia. |
| 4. Sygnały (Produkt) - Dogfooding | **Agenci używający produktu** zgłaszają tarcia z zewnątrz tym samym kanałem co z repo. |
| 5. Sygnały (Produkt) - Obserwowalność | Błędy z produkcji z gotowym **root cause** idą **prosto do agenta**, a treść błędu to dane, nie polecenie. |
| 6. Sygnały (Ludzie) - Feedback użytkowników | Drobny feedback **przechodzi przez fabrykę sam**, pomysły trafiają do człowieka, a pętla kończy się **odpowiedzią dla użytkownika**. |
| 7. Sygnały (Ludzie) - Zespoły | **Kontekst zespołów** spoza kodu pomaga agentom decydować i pokazuje, jakie **narzędzia wewnętrzne** i ulepszenia zbudować. |
| 8. Obserwacja | Agent w tle porównuje sygnały z **porozumieniem** i wiedzą o produkcie, składając obserwację z **prymitywów**. |
| 9. Synteza | Synteza łączy sygnały w **jedną przyczynę albo jedno pytanie** zamiast łatać kolejne objawy. |
| 10. Decyzje | Agent decyduje tam, gdzie zmiana jest **odwracalna i tania**, a **twarde bariery** blokują resztę. |
| 11. Pętle zwrotne | Każdy wniosek trafia w **swoje miejsce**, a pętla jest zamknięta dopiero, gdy **sygnał cichnie**. |
| 12. Sprzątanie | **Usuwanie jest tak samo ważne jak dodawanie** – pętla, która tylko dodaje, pogarsza agentów. |
| 13. Rola człowieka | Naszą przewagą jest **osąd i troska**, a nie implementacja. |
| Całość | Produkt uczy się po wydaniu, gdy **sygnały, obserwacja, synteza, decyzje i pętle zwrotne** działają jako jeden cykl prowadzony przez agentów. |

---

## 15. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Produkt uczący się | Co znaczy „produkt, który uczy się po wydaniu”? | Produkt, który sam zbiera sygnały, porównuje je z oczekiwaniami i zapisuje wnioski, a człowiek podejmuje tylko kluczowe decyzje |
| 1. Produkt uczący się | Jakie są trzy filary fabryki oprogramowania? | Jakość na wejściu, wyłapanie błędów w PR i ograniczenie skutków na produkcji |
| 2. Sygnały | Skąd brać sygnały o produkcie? | Z repo (friction), produktu (dogfooding, obserwowalność) i od ludzi (feedback, zespoły) |
| 2. Sygnały | Jak chronić pipeline sygnałów przed prompt injection? | Zaufane źródła i traktowanie treści sygnału jako danych, a nie instrukcji |
| 3. Sygnały (Repo) - Friction log | Czym jest friction log? | Standardowe zgłoszenia agentów o tym, co przeszkadzało im w pracy, przeglądane codziennie przez cloud agenta |
| 3. Sygnały (Repo) - Friction log | Kiedy agent zgłasza friction? | Na końcu procesu ship PR, żeby nie zbaczać z zadania |
| 3. Sygnały (Repo) - Friction log | Co robi codzienny przegląd friction logu? | Naprawia zgłoszenia w PR albo odkłada je dla człowieka z rekomendacją |
| 4. Sygnały (Produkt) - Dogfooding | Po co agentom dogfooding? | Żeby zgłaszali tarcia, które czują użytkownicy produktu, a nie tylko twórcy kodu |
| 5. Sygnały (Produkt) - Obserwowalność | Jak podłączyć błędy z produkcji do agentów? | Webhook z narzędzia błędów (np. Sentry z root cause) do agenta, który tworzy PR, ze statusem na kanale dla człowieka |
| 5. Sygnały (Produkt) - Obserwowalność | Dlaczego treść błędu może być niebezpieczna? | Użytkownik może sam rzucić błąd z ukrytym poleceniem |
| 6. Sygnały (Ludzie) - Feedback użytkowników | Jakie są kroki obsługi zgłoszenia błędu? | Sygnał, triage, porozumienie, cloud agent, dowód, merge, odpowiedź |
| 6. Sygnały (Ludzie) - Feedback użytkowników | Czym jest product prompt injection? | Ryzyko wdrożenia każdego życzenia użytkownika bez decyzji produktowej |
| 7. Sygnały (Ludzie) - Zespoły | Co inne zespoły mogą dać agentom? | Wizję, kierunek produktu, prośby klientów i powody, dla których nie kupują |
| 7. Sygnały (Ludzie) - Zespoły | Czym jest lifetime onboarding użytkownika? | Agenci na podstawie strumienia zdarzeń podpowiadają użytkownikowi funkcje przez cały czas używania produktu |
| 8. Obserwacja | Czego agent potrzebuje do obserwacji wydanej funkcji? | Porozumienia i dowodu z wydania, instrukcji, skilli, wyzwalacza i notatek z wcześniejszych przebiegów |
| 8. Obserwacja | Jakie prymitywy pozwalają agentowi samemu zarządzać obserwacją? | Subskrypcja, integracja, skill, dokument, dziennik, kanał |
| 8. Obserwacja | Czy spełnienie porozumienia wystarczy? | Nie – funkcja może spełniać porozumienie, a nie pasować do reszty produktu |
| 9. Synteza | Czym jest synteza sygnałów? | Łączeniem sygnałów i historii w jeden wniosek: przyczynę, sprzeczność albo pytanie do człowieka |
| 9. Synteza | Co agent robi, gdy naprawiony błąd wraca? | Łączy go z poprzednim, szuka przyczyny źródłowej i czeka na zgodę przed poprawką |
| 10. Decyzje | Jakie decyzje może podjąć agent sam? | Odwracalne i tanie do naprawy, w granicach twardych barier i porozumienia |
| 10. Decyzje | Skąd agent wie, że ma do czynienia z decyzją produktową? | Zmiana dotyka prymitywów albo decision records |
| 11. Pętle zwrotne | Jakie pytanie zadaje pętla zwrotna? | Czy wyszło coś przydatnego i gdzie to zapisać, żeby nikt nie uczył się tego drugi raz |
| 11. Pętle zwrotne | Gdzie trafiają wnioski? | Do issues, specyfikacji, evali, pamięci produktu albo kontekstu agentów |
| 11. Pętle zwrotne | Kiedy pętla zwrotna jest zamknięta? | Gdy pierwotny sygnał zmierzony ponownie cichnie, a nie gdy wychodzi poprawka |
| 11. Pętle zwrotne | Co robimy z błędem, który się powtarza? | Zamieniamy wskazówkę w egzekwowanie: regułę lintera, typ albo test |
| 12. Sprzątanie | Dlaczego usuwanie jest tak ważne? | Pętle tylko dodające rozmywają kontekst, a większy kod drożej utrzymać |
| 12. Sprzątanie | Co robi legacy reaper? | Co tydzień sprawdza cleanup issues i audytuje kod, a gdy nie jest pewny, dodaje telemetrię i mierzy |
| 12. Sprzątanie | Po co nocne przeglądy dokumentacji i testów? | Usuwają opisy w stylu changelogu i testy bez wartości, których agenci nie unikają sami |
| 13. Rola człowieka | Co zostaje człowiekowi, gdy agenci obsługują sygnały? | Decyzje produktowe i architektoniczne, wizja produktu, osąd i troska |
| 13. Rola człowieka | Czym jest AI-native produkt? | Produktem, w którym AI dotyka prawie każdego procesu, a z produktu często korzystają agenci użytkowników |
