# S03E03 – AI-native rozwój produktu

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. AI-native rozwój produktu](#1-ai-native-rozwój-produktu)
- [2. Mapa funkcji](#2-mapa-funkcji)
- [3. Utrzymanie mapy funkcji](#3-utrzymanie-mapy-funkcji)
- [4. Planowanie](#4-planowanie)
- [5. Wykonanie](#5-wykonanie)
- [6. Wykonanie - Research](#6-wykonanie---research)
- [7. Wykonanie - Struktura](#7-wykonanie---struktura)
- [8. Wykonanie - Ekosystem](#8-wykonanie---ekosystem)
- [9. Wykonanie - Harmonogramy](#9-wykonanie---harmonogramy)
- [10. Feedback](#10-feedback)
- [11. Bramka PR](#11-bramka-pr)
- [12. Bramka PR - Dowód](#12-bramka-pr---dowód)
- [13. Bramka PR - Zmiany systemu](#13-bramka-pr---zmiany-systemu)
- [14. Bramka PR - Reviewerzy AI](#14-bramka-pr---reviewerzy-ai)
- [15. Bramka PR - Kontrola deterministyczna](#15-bramka-pr---kontrola-deterministyczna)
- [16. Bramka PR - Proces ship](#16-bramka-pr---proces-ship)
- [17. Wnioski](#17-wnioski)
- [18. Pytania](#18-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, jak zbudować system, w którym agenci sami utrzymują swoją wiedzę i narzędzia, a ich pracę sprawdza proces zamiast człowieka czytającego kod – żeby produkt rozwijał się szybko bez utraty jakości.

> AI-native rozwój produktu to **prowadzenie restauracji zamiast gotowania**. Kucharze dostają **zeszyt z notatkami o każdym daniu**, który sami poprawiają (mapa funkcji i jej utrzymanie, sekcje 1–3). Nowe danie ustalamy w **rozmowie z szefem kuchni, który zna całe menu** (planowanie, sekcja 4). Sami nie stoimy przy garach, tylko **organizujemy kuchnię**: poznajemy nowe kuchnie świata na tyle, żeby ocenić danie, układamy pracę, wybieramy dostawców i ustalamy grafik sprzątania (wykonanie, sekcje 5–9). Kuchnia dostaje **podgląd sali i opinie gości** (feedback, sekcja 10), a każde danie przechodzi przez **wydawkę**, gdzie kucharz pokazuje talerz, kilku kontrolerów i sztywne normy sprawdzają go przed podaniem (bramka PR, sekcje 11–16).

---

## Słownik pojęć

1. **Meta-workflow** – workflow, który nie wykonuje pracy nad produktem, tylko utrzymuje i ulepsza system, w którym pracują agenci (wiedzę, skille, narzędzia) – sekcje 1 i 3.
2. **Mapa funkcji** (feature map) – zestaw krótkich dokumentów o funkcjach produktu: rola, jak do niej dotrzeć, jak ją zweryfikować i o czym pamiętać – sekcja 2.
3. **Harmonogram / trigger** – uruchamianie agenta cyklicznie (np. codziennie) albo zdarzeniem (np. nowy błąd w Sentry) – sekcje 3 i 9.
4. **Agent w tle** (background agent) – agent, który pracuje poza głównym wątkiem rozmowy, często w chmurze, i oddaje wynik, gdy skończy – sekcje 3, 4 i 9.
5. **Plan** – krótki dokument, który mówi, co ma powstać i jak wynik zostanie udowodniony, a nie jak to zrobić – sekcja 4.
6. **Dowód** – materiał, którym agent pokazuje, że wynik jest dobry (S03E02); w planie ustalony z góry (sekcja 4), w PR dołączony przez agenta (sekcja 12).
7. **Poziom zaufania** – jak bardzo polegamy na systemie agentów; decyduje, w które etapy się angażujemy (sekcja 4) i które zmiany agent merguje sam (sekcja 16).
8. **Sandbox** – odizolowane środowisko deweloperskie, w którym agent swobodnie steruje aplikacją – sekcja 10.
9. **Friction log** – miejsce, w którym agent zgłasza utrudnienia w pracy; zgłoszenia zamieniają się w nowe funkcje narzędzi (S03E02) – sekcje 10 i 16.
10. **Blast radius** – zasięg szkód, które może wyrządzić błąd, który przeszedł bramkę PR; jego ograniczanie to trzeci filar (sekcja 11).
11. **Preview environment** – środowisko podobne do produkcji, wdrażane osobno dla każdego PR i usuwane po jego zamknięciu – sekcja 12.
12. **Prymityw** – ogólny klocek systemu (UI, backend, model danych), z którego agent składa zmiany (S03E02) – sekcja 13.
13. **Reviewer AI** – agent inny niż agent implementujący, który recenzuje PR – sekcja 14.
14. **Kontrola deterministyczna** – sprawdzenie wykonywane kodem, które za każdym razem daje ten sam wynik (testy, lintery, type checking, własne reguły) – sekcja 15.
15. **Polityka ryzyka** – reguła, która na podstawie poziomu ryzyka zmiany mówi, czy agent może zmergować PR sam – sekcja 16.
16. **Progressive disclosure** – podawanie agentowi kontekstu porcjami, tylko na bieżący krok, zamiast całości z góry – sekcja 16.

---

## 1. AI-native rozwój produktu

**AI-native rozwój produktu to budowanie systemu, w którym agenci nie tylko wykonują pracę nad produktem, ale też sami utrzymują swoją wiedzę i narzędzia – system leczy się sam, wychodzi z problemów i z czasem staje się lepszy.**

**Dlaczego sama praca z agentami nie wystarcza:**

- Agenci radzą sobie z projektami greenfield i brownfield prawie od razu, ale **szybkość razem z jakością i zgodnością z potrzebami biznesu** wymaga dodatkowej pracy.
- Agent przy każdym zadaniu **eksploruje system od zera**, a z porażek **nie zostawia śladu ani notatek**, jeśli nie zbudujemy mu na to workflow.
- System z czasem się **przeładowuje**: część narzędzi przestaje być potrzebna, a stare dokumenty stają się szumem.
- Agenci często trafiają na **te same problemy** – tak jak my, potrzebują sposobu, żeby zapamiętać rozwiązanie: zbudować albo poprawić skill lub narzędzie.

**Elementy AI-native rozwoju produktu według faz pracy:**

| Faza | Element | Pytanie |
|---|---|---|
| Eksploracja | **Mapa funkcji** (sekcja 2) | Co agent musi wiedzieć o funkcjach, a czego nie wyczyta z kodu? |
| Eksploracja | **Utrzymanie mapy funkcji** (sekcja 3) | Jak sprawić, żeby mapa nie zestarzała się w szybko zmieniającym się systemie? |
| Planowanie | **Planowanie** (sekcja 4) | Jak zamienić krótką prośbę w dobry plan? |
| Wykonanie | **Wykonanie** (sekcje 5–9) | Co zostaje człowiekowi, gdy kod piszą i recenzują agenci? |
| Feedback | **Feedback** (sekcja 10) | Skąd agent wie, jak działa system i czy jego praca jest dobra? |
| Feedback | **Bramka PR** (sekcje 11–16) | Jak złapać błędy agentów przed produkcją bez czytania kodu? |

**Zasady budowania AI-native produktu:**

- **Meta-workflow** – oprócz workflow, które robią pracę nad produktem, budujemy workflow, które utrzymują sam system: dodają, poprawiają i usuwają wiedzę, skille i narzędzia.
- **Zaczynamy od małego** – zbudowanie wszystkiego zajmuje czas, a docelowy kształt systemu nie jest z góry znany.

> **Brak dokumentu jest lepszy niż zły dokument.**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent przy każdym zadaniu eksploruje system od zera, jakby robił to pierwszy raz, i nie zostawia notatek dla kolejnego agenta | **Mapa funkcji** (sekcja 2) – trwały opis funkcji, z którego korzysta każdy kolejny agent |

---

## 2. Mapa funkcji

**Mapa funkcji to zestaw krótkich dokumentów, po jednym na funkcję produktu, które opisują jej rolę, drogę do niej, sposób weryfikacji i to, o czym trzeba pamiętać – czyli kontekst, którego agent nie wyczyta z samego kodu.**

**Co agent znajdzie w kodzie, a co musi dać mu mapa funkcji:**

| Źródło | Co zawiera |
|---|---|
| Kod | Routing, komponenty, układ folderów – agent znajdzie to sam, więc nie trafia to do mapy |
| Mapa funkcji | Jak dotrzeć do funkcji, jak ją zweryfikować, o czym pamiętać – tego z kodu nie widać |

**Części dokumentu mapy funkcji:**

| Część | Na jakie pytanie odpowiada |
|---|---|
| **Rola** | Po co funkcja istnieje? |
| **Jak tam dotrzeć** | Jak wejść w interakcję z funkcją – w aplikacji i w systemach zewnętrznych? |
| **Jak zweryfikować** | Jak sprawdzić, że funkcja działa? |
| **O czym pamiętać** | Jakie nieoczywiste powiązania ma z innymi funkcjami? |

- **O czym pamiętać** to najcenniejsza część – w systemie produkcyjnym zmiana jednej funkcji często ma nieoczywisty wpływ na inną.
- Mapa obejmuje też **systemy zewnętrzne**: zdalne repozytoria, issue trackery, kanały komunikacji i infrastrukturę.
- Mapa poprawia nie tylko eksplorację, ale też **implementację i weryfikację** funkcji.

**Rola człowieka przy mapie funkcji:**

- **Tworzenie i poprawianie skilli**, które generują i utrzymują mapę (np. skille weryfikacji Lauren Tan, uruchamiane codziennie przez Cursor Cloud Agents).
- **Inicjalizacja mapy** – początkowy kształt decyduje o tym, jak mapa jest niezawodna i przydatna, i jak agenci będą ją później poprawiać.

**Przykład: agent naprawia błąd z pomocą mapy funkcji** (odtwarzacz muzyki):

1. Zadanie: „Błąd: po edycji playlisty shuffle odtwarza ten sam utwór dwa razy”.
2. Agent otwiera `playlist.md` i czyta: „Edycja playlisty przebudowuje kolejkę”.
3. Idzie za tym powiązaniem do `queue.md`; nie otwiera `player.md` ani `offline.md`.
4. Odtwarza błąd i znajduje przyczynę w kolejce: kolejność shuffle jest cache'owana.
5. Naprawia błąd w kolejce, a nie tylko w playliście.
6. Dopisuje do `queue.md` w części „O czym pamiętać”: „Kolejność shuffle jest cache'owana”.

**Przykład: dokument mapy funkcji po naprawie** (plik `queue.md`, treść przykładowa):

```markdown
# Kolejka

## Rola
Kolejność utworów do odtworzenia, także w trybie shuffle.

## Jak tam dotrzeć
Odtwarzacz → przycisk „Kolejka”.

## Jak zweryfikować
Dodaj trzy utwory, włącz shuffle i sprawdź, że żaden się nie powtarza.

## O czym pamiętać
- Edycja playlisty przebudowuje kolejkę (playlist.md).
- Kolejność shuffle jest cache'owana.          ← dopisane przez agenta (krok 6)
```

> Mapa funkcji to **notatki doświadczonego kolegi**: nie mówią, gdzie leży kod, tylko „uważaj, jak ruszysz to, zmieni się też tamto”.

| Ograniczenie | Rozwiązanie |
|---|---|
| W szybko zmieniającym się systemie mapa szybko się starzeje i zamiast pomagać, myli agenta | **Utrzymanie mapy funkcji** (sekcja 3) – agent w tle regularnie dodaje, zmienia i usuwa wpisy |

---

## 3. Utrzymanie mapy funkcji

**Utrzymanie mapy funkcji to meta-workflow, w którym agent w tle według harmonogramu albo triggera dodaje, zmienia i usuwa (archiwizuje) wpisy mapy – człowiek ustala tylko zasady, zakres i moment uruchomienia, a resztę agent ustala sam.**

**Podział pracy przy utrzymaniu mapy funkcji:**

| Kto | Co ustala |
|---|---|
| Człowiek | **Zasady** (czym się kierować), **zakres** (które obszary) i **harmonogram lub trigger** (kiedy) |
| Agent | Obecny stan mapy i to, co w niej poprawić – tego nie znamy z góry |

**Operacje utrzymania mapy funkcji:**

| Operacja | Kiedy |
|---|---|
| **Dodać** | Nowa funkcja albo nowe nieoczywiste powiązanie między funkcjami |
| **Zmienić** | Funkcja działa inaczej, niż mówi wpis |
| **Usunąć (zarchiwizować)** | Funkcji już nie ma albo wpis stał się szumem |

**Zasady utrzymania mapy funkcji:**

- **Najpierw sprzątanie** – większość agentów w tle, którzy utrzymują system, powinna skupić się na usuwaniu tego, co już niepotrzebne, a nie na dopisywaniu.
- **Historia działań** – agent ma dostęp do zapisu swoich wcześniejszych działań, więc nie powtarza błędów, a system naprawdę „się uczy”.
- **Raport zawsze** – agent komunikuje się z nami nie tylko w razie problemu, ale po każdym przebiegu, wizualnym artefaktem, w którym szybko widać zmiany i problemy.

**Cykl utrzymania mapy funkcji:**

1. Harmonogram (np. codziennie) albo trigger uruchamia agenta w tle.
2. Agent czyta zasady, zakres i historię swoich działań.
3. Porównuje mapę z obecnym stanem systemu.
4. Dodaje, zmienia albo archiwizuje wpisy.
5. Zapisuje swoje działania w historii.
6. Oddaje nam wizualny artefakt ze zmianami.

> Mapa bez utrzymania to **stary plan miasta**: im pewniej z niego korzystamy, tym częściej trafiamy w ślepą uliczkę.

| Ograniczenie | Rozwiązanie |
|---|---|
| Mapa jest aktualna, ale sama nie zamienia krótkiej prośby o zmianę w plan, który obejmie wszystkie powiązane funkcje | **Planowanie** (sekcja 4) – rozmowa z agentem, który zna mapę, i agenci w tle, którzy dopracowują plan |

---

## 4. Planowanie

**Planowanie to rozmowa z agentem, który zna mapę funkcji, zakończona krótkim planem: co ma powstać i jak wynik zostanie udowodniony, a nie jak to zrobić.**

**Przykład: rozmowa o nowej funkcji** (odtwarzacz muzyki, treść przykładowa):

```
Ja:    Dodajmy crossfade między utworami. Ma działać też z moimi pobranymi.
Agent: Crossfade dotyka trzech funkcji: odtwarzacza (player.md), kolejki (queue.md)
       i trybu offline (offline.md). Utwór offline nie ma preloadu, więc kolejka
       musi przygotować go wcześniej. Zacznijmy od kolejki.
Ja:    OK, zaplanuj to.
```

- Wystarczy krótka wzmianka o funkcji – agent sam łączy ją ze wszystkim, co potrzebne, więc **nie trzymamy wszystkiego w głowie**.
- Proces z czasem się poprawia, bo mapa funkcji i reszta kontekstu są coraz lepsze.

**Role w planowaniu:**

| Kto | Co robi |
|---|---|
| **Wątek główny** | Zostaje skupiony na najważniejszych sprawach i interaktywny |
| **Agenci w tle** | Eksplorują system, robią research, aktualizują grafy, wizualizacje i lab (S03E02); szukają edge case'ów i iterują plan |
| **Człowiek** | Podejmuje ostateczną decyzję |

**Przepływ: planowanie z agentami w tle** (wątek główny = my i agent prowadzący rozmowę):

```
Wątek główny ──uruchamia──┬──► Explore ─────┐
      ▲                   ├──► Research ────┼──► Wspólne notatki ──► Plan v1 → v2 → v3
      │                   └──► Visualize ───┘                                │
      └───────────────────── plan do decyzji człowieka ──────────────────────┘
```

**Cechy dobrego planu:**

- Opisuje, **co** ma powstać i **jak wynik zostanie udowodniony**, a nie jak to zrobić.
- Jest **krótki**; może odsyłać do innych plików.
- Daje **szybkie pętle feedbacku**, dopóki system nie poradzi sobie z dłuższymi zadaniami bez nadzoru.
- **Wzmacnia naszą wiedzę i osąd** – taki plan trudno byłoby nam przygotować nawet w bezpośredniej rozmowie z AI.

**Przykład: plan po trzech iteracjach** (plan v3, treść przykładowa):

```markdown
# Crossfade między utworami
Co: płynne przejście między utworami, maksymalnie 8 s, także dla utworów offline.
Dowód: przejście bez ciszy i bez powtórzeń, online i offline; nagranie przejścia.
Zależności: queue.md → player.md; offline.md (brak preloadu).
Decyzja: zatwierdzone, maksymalny fade 8 s.
```

- **Poziom zaufania** – razem z rodzajem funkcji decyduje, w które etapy (planowanie, wykonanie, review) się angażujemy.

> Agent, który zna mapę funkcji, to **kolega, który od lat pracuje przy projekcie**: wystarczy wspomnieć „pobrane”, a sam przypomni o braku preloadu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Plan jest zatwierdzony, a kod piszą, czytają i recenzują agenci – nie wiadomo, co w wykonaniu zostaje człowiekowi | **Wykonanie** (sekcja 5) – cztery obszary, za które nadal odpowiada człowiek |

---

## 5. Wykonanie

**Wykonanie w AI-native rozwoju produktu to etap, w którym kod piszą, czytają i coraz częściej recenzują agenci, a agenci zarządzają innymi agentami – człowiekowi zostają cztery obszary: research, struktura, ekosystem i harmonogramy.**

**Obszary człowieka w wykonaniu:**

| Obszar | Pytanie | Sekcja |
|---|---|---|
| **Research** | Jak daleko wchodzić w nieznane technologie i dziedziny? | Sekcja 6 |
| **Struktura** | Jak zorganizować system, żeby agenci wiedzieli, co robić, i mogli to zrobić? | Sekcja 7 |
| **Ekosystem** | Z jakich usług zewnętrznych złożyć produkt? | Sekcja 8 |
| **Harmonogramy** | Co ma działać cyklicznie, gdy pracuje wielu agentów naraz? | Sekcja 9 |

- Obszary idą od tego, **co musimy wiedzieć** (research), przez to, **jak organizujemy system** (struktura), do tego, **z czego się składa** (ekosystem) i **co w nim działa cyklicznie** (harmonogramy).

> Nie gotujemy – **prowadzimy kuchnię**.

---

## 6. Wykonanie - Research

**Research w wykonaniu to eksploracja z AI technologii i dziedzin spoza naszych kompetencji – bariery (np. Rust dla programisty JavaScript, Three.js, programowanie funkcyjne) prawie zniknęły, ale wchodzimy tylko do granicy, do której potrafimy jeszcze zweryfikować wynik.**

**Strefy researchu z AI** (od środka na zewnątrz):

| Strefa | Co w niej jest |
|---|---|
| **Nasze kompetencje** | To, co już znamy |
| **Zasięg bez AI** | To, czego nauczymy się w rozsądnym czasie |
| **Strefa eksplorowana z AI** | Dokumentacja produktu, mapa codebase, rynek, ograniczenia, wcześniejsze decyzje, konwencje – aż do granicy weryfikacji |
| **Poza naszym osądem** | Wyniki, których nie potrafimy sprawdzić – agent tam sięga, ale nie powinniśmy na nich polegać |

**Sprawdziany granicy weryfikacji:**

- Czy umiem to wyjaśnić własnymi słowami?
- Czy umiem powiedzieć, jak to sprawdzić?
- Czy niezależne eksploracje dają ten sam wynik?
- Czy podpisałbym się pod tym?

**Zasady researchu z AI:**

- To, że AI prawie bezbłędnie używa każdego narzędzia, **nie zwalnia nas z rozumienia**, jak ono działa – wręcz przeciwnie.
- Nie uczymy się wszystkiego: schodzimy do poziomu, który wystarcza, i **uczymy się rozpoznawać ten poziom**.
- Budujemy narzędzia i workflow, które pomagają w researchu i w sprawdzaniu jego wyników.

> Idziemy tak daleko, **jak potrafimy jeszcze sprawdzić**, a nie tak daleko, jak sięga agent.

| Ograniczenie | Rozwiązanie |
|---|---|
| Rozumiemy wynik na tyle, żeby go ocenić, ale każde pytanie agentów i tak wraca do nas | **Struktura** (sekcja 7) – system, w którym agenci sami wiedzą, co robić, i mogą to zrobić |

---

## 7. Wykonanie - Struktura

**Struktura w wykonaniu to organizowanie systemu, w którym pracują agenci – procesów, harmonogramów i wydajności oraz mechanizmów obserwowalności, stabilności i ulepszania – na meta-poziomie: nie mówimy agentom, co robić, tylko dbamy, żeby wiedzieli, co robić, i mogli to zrobić.**

- Architektura, dokumentacja, usługi zewnętrzne i infrastruktura **zostają** – ale pracę przy nich wykonują agenci, a my organizujemy system.
- **Lead agent** – agent, który dostaje od nas intencję i feedback, a zadania deleguje kolejnym agentom.

**Bezpośrednie zarządzanie agentami a organizowanie systemu:**

| | Bezpośrednie zarządzanie agentami | Organizowanie systemu |
|---|---|---|
| Rola człowieka | Rozdziela zadania każdemu agentowi | Organizuje procesy, harmonogramy i wydajność; dba o obserwowalność, stabilność i ulepszanie |
| Pytania agentów | Każde wraca do człowieka | Agent znajduje odpowiedź w systemie |
| Na czym polegają agenci | Na człowieku | Na systemie: wiedzą, co robić, i mogą to zrobić |
| Skala | Kończy się na uwadze człowieka | Lead agent deleguje do kolejnych agentów |

**Domyślna odpowiedź na problem:**

| Sposób pracy | Co robimy, gdy pojawia się problem |
|---|---|
| Przed AI | Naprawiamy sami |
| Bezpośrednia praca z agentem | Mówimy agentowi, żeby naprawił |
| AI-native | Sprawiamy, że agent **sam dostrzeże problem i umie na niego odpowiedzieć** |

**Pętla organizowania systemu:**

1. Człowiek organizuje system: procesy, harmonogramy, wydajność, obserwowalność, stabilność, ulepszanie.
2. Człowiek daje lead agentowi intencję i feedback.
3. Lead agent deleguje zadania kolejnym agentom.
4. Agenci korzystają z systemu: wiedzą, co robić, i mają czym to zrobić.
5. Agenci oddają dowody do obserwowalności i dopisują do systemu nowe narzędzia i skille.

> Szef kuchni nie odpowiada na każde pytanie kucharzy – **układa kuchnię tak, żeby pytań było mało**.

| Ograniczenie | Rozwiązanie |
|---|---|
| System obejmuje usługi zewnętrzne, a wybieramy je według tego, co znamy, a nie według tego, co najlepsze dla produktu | **Ekosystem** (sekcja 8) – agenci poznają za nas nowe platformy i porównują opcje |

---

## 8. Wykonanie - Ekosystem

**Ekosystem w wykonaniu to dobór usług zewnętrznych, z których składa się produkt – z agentami wybieramy najlepszą usługę do każdego zadania, a nie tę, którą już znamy.**

**Wybór usługi przed AI i z agentami** (przykład: observability):

| | Przed AI | Z agentami |
|---|---|---|
| Kryterium | Znajomość – znamy Axiom, więc wybieramy Axiom, nawet gdy Datadog albo Better Stack mają lepsze funkcje | Możliwości biznesowe i czynniki organizacyjne |
| Poznanie nowej platformy | Wysiłek, którego rzadko się podejmujemy | Raport w godzinę: porównanie opcji, mapa architektury i nakład pracy, dopasowane do nas |
| Wymiana usługi | Droga | Prosta – zwłaszcza przy prostych integracjach |

**Zasady ekosystemu:**

- **Najlepsza usługa do każdego zadania** – decyduje biznes i organizacja, a nie osobiste preferencje czy doświadczenie.
- **Nie budujemy tego, co jest gotowe** – mimo że da się wygenerować spersonalizowane oprogramowanie.
- **Głęboka integracja** – agenci budują integracje, które w pełni wykorzystują możliwości usługi.
- **Proste integracje** – dobre decyzje architektoniczne sprawiają, że wymiana usługi jest łatwa.

**Przykład: stack MEGA** (mega.dev i MEGA HQ):

| Część | Platforma | Usługi |
|---|---|---|
| MEGA HQ – lekcje, wyzwania, serwer MCP | Cloudflare | Airtable, Resend |
| mega.dev – strona, konta, ocena | Vercel, Next.js | OpenRouter, Cloudinary, Stripe, Postmark, Sentry |
| Treść lekcji | GitHub, build Astro | Trafia do MEGA HQ przy wdrożeniu |

> Usługę wybieramy jak **dostawcę do restauracji**: najlepszego do danego produktu, a nie tego, którego znamy od lat.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wielu agentów pracuje naraz i uruchamia testy, kompilatory i sandboxy – kończą się zasoby, a system i jego usługi trzeba stale pilnować | **Harmonogramy** (sekcja 9) – cykliczne sprzątanie, monitoring i praca nad produktem |

---

## 9. Wykonanie - Harmonogramy

**Harmonogramy w wykonaniu to cykliczne zadania agentów, które optymalizują zasoby, monitorują system i wykonują pracę nad produktem – dobrze ustawione robią realną różnicę, a nawet dają przewagę konkurencyjną.**

**Rodzaje harmonogramów:**

| Rodzaj | Co robi | Przykłady |
|---|---|---|
| **Optymalizacja zasobów** | Utrzymuje CPU, GPU, RAM i dysk w normie | Pruning co noc, zatrzymywanie starych procesów co godzinę, kolejka kompilacji |
| **Monitoring** | Szuka anomalii, nietypowych zachowań użytkowników i problemów bezpieczeństwa | Skill `security-audit`, Sentry, który zgłasza problemy wprost agentom |
| **Praca nad produktem** | Rozwiązuje issues, naprawia błędy, recenzuje funkcje, refaktoryzuje | Zwykle w chmurze, niezależnie od czyjegokolwiek komputera |

**Optymalizacja zasobów krok po kroku:**

1. Zauważamy, że kończą się zasoby – narzędzia nie powstały z myślą o wielu agentach, więc nawet 128 GB RAM nie wystarcza.
2. Prosimy agentów o **audyt**, który znajduje wąskie gardła.
3. Wdrażamy jednorazowe poprawki, które znalazł audyt.
4. Resztę obsługuje harmonogram: pruning, wyszukiwanie starych procesów i pozostałości.
5. Najcięższe procesy (np. kompilację) obsługujemy **kolejką albo throttlingiem**.
6. Gdy optymalizacja nie wystarcza – **cloud agents** zamiast nowego sprzętu: mniej elastyczne niż VPS czy własna maszyna, ale dobrze się skalują.

**Skutki harmonogramów zasobów** (kształt przykładowy, nie pomiary):

| Zasób | Bez harmonogramów | Z harmonogramami |
|---|---|---|
| RAM w ciągu dnia | Pozostałe procesy co godzinę podnoszą bazę; po południu swap, awarie i wolni agenci | Zatrzymywanie starych procesów co godzinę trzyma bazę na stałym poziomie |
| Dysk w ciągu tygodnia | Zajętość rośnie schodkami aż do pełnego dysku w piątek | Pruning co noc wraca do tego samego niskiego poziomu |
| 6 kompilacji w godzinie | Wszystkie naraz – jeden wysoki szczyt | Kolejka po 2 naraz – praca rozłożona na godzinę |

- **Bezpieczeństwo** – monitoring to dziś krytyczna część systemu: atakują nie proste boty, które łatwo odeprzeć, tylko **dynamiczni agenci**, którzy szukają drogi do systemu.

> Najpierw **sprzątanie według harmonogramu i kolejka na szczyty**, dopiero potem nowy sprzęt.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci pracują bez przerwy, ale bez danych z działającego systemu nie wiedzą, jak on działa ani czy ich praca jest dobra | **Feedback** (sekcja 10) – system przebudowany tak, żeby dawał agentom dane |

---

## 10. Feedback

**Feedback to dane o działającym systemie, które agent dostaje w czasie rzeczywistym – z sandboxa, w którym steruje aplikacją, i z produkcji, którą tylko czyta – a system trzeba przebudować tak, żeby je dawał, nie dla nas, tylko dla agentów.**

**Źródła feedbacku dla agenta:**

| Miejsce | Co robi agent | Przykłady |
|---|---|---|
| Sandbox (development) | Steruje aplikacją | Klikanie, wpisywanie, logowanie |
| Sandbox (development) | Obserwuje aplikację | Zrzuty ekranu, logi, nagrania |
| Sandbox (development) | Dołącza dowód | Stan przed i po, zaliczone sprawdzenia |
| Produkcja (tylko odczyt) | Czyta sygnały | Logi i błędy, session replays, feedback użytkowników |

**Przepływ: skąd agent bierze feedback:**

```
Agent ◄──steruje, obserwuje──► Sandbox (development) ──wdrożenie──► Produkcja (tylko odczyt)
  ▲                                                                     │
  └───────────────────────── czyta sygnały z produkcji ─────────────────┘
```

**Budowa feedbacku krok po kroku:**

1. Decydujemy, jakich informacji potrzebują agenci.
2. Przebudowujemy albo rozszerzamy system, żeby je dawał – to dużo więcej niż prosty logger, więc musi być priorytetem.
3. Zaczynamy od małego – trudno z góry powiedzieć, czego dokładnie potrzeba, zarówno w istniejącym systemie, jak i w nowym.
4. Ustawiamy harmonogramy (sekcja 9), żeby agenci utrzymywali te narzędzia i poprawiali je na podstawie logów.

**Feedback w całym systemie:**

- Interaktywne środowisko bogate w dane **rzadko istnieje** w oprogramowaniu – zwykle trzeba je zbudować.
- Feedback to **fundament całego systemu**: buduje zaufanie i pozwala agentom niezawodnie weryfikować swoją pracę.
- Utrudnienia w weryfikacji agent zgłasza do **friction logu**, a z nich powstają nowe funkcje narzędzi.

> Agent bez feedbacku to **kucharz bez smaku i bez widoku na salę**: gotuje według przepisu i nie wie, czy goście jedzą.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent ma dane i potrafi sprawdzić swoją pracę, ale ktoś musi zdecydować, czy zmiana może trafić na produkcję – a człowiek nie przeczyta każdej zmiany | **Bramka PR** (sekcja 11) – proces, który łapie błędy przed produkcją bez czytania kodu |

---

## 11. Bramka PR

**Bramka PR to pull request jako miejsce, w którym błędy agentów zostają złapane przed produkcją: agent udowadnia swoją pracę, inni agenci i kontrola deterministyczna ją sprawdzają, a merge zależy od ryzyka – więc człowiek nie musi czytać kodu.**

**Trzy filary projektu na autopilocie:**

| Filar | Cel | Gdzie |
|---|---|---|
| 1. Dobry PR | Jakościowe wejście: intencja, kontekst produktu, porozumienie | S03E02 |
| 2. Bramka PR | Złapać błędy przed produkcją | Sekcje 11–16 |
| 3. Mały blast radius | Ograniczyć szkody błędów, które przeszły bramkę | Poza tą lekcją |

- Błędy zdarzają się i ludziom, i agentom – bramkę projektujemy, **zakładając je z góry**.
- **Agent implementujący** – agent, który napisał zmianę i otworzył PR; odpowiada na review i poprawia PR.

**Elementy bramki PR:**

| Element | Kto sprawdza | Co daje | Sekcja |
|---|---|---|---|
| **Dowód** | Agent implementujący | Zrzuty ekranu, nagrania, sprawdzenie na preview environment | Sekcja 12 |
| **Zmiany systemu** | Agent implementujący | Klasyfikacja prymitywów i ryzyka zmiany | Sekcja 13 |
| **Reviewerzy AI** | Inni agenci | Niezależne review – każdy łapie co innego | Sekcja 14 |
| **Kontrola deterministyczna** | CI | Testy, lintery i własne reguły, które blokują merge i deploy | Sekcja 15 |
| **Proces ship** | Deterministyczny program | Prowadzi PR od draftu do sprawdzonego wdrożenia; merge według ryzyka | Sekcja 16 |

**Pętla bramki PR:**

```
             otwiera lub aktualizuje PR
Agent implementujący ──────────────────────► PR ──uruchamia──┬──► Reviewerzy AI ────────────────┐
        ▲                                                    └──► Kontrola deterministyczna ────┤
        │                                                                                       │
        └──────────────────────────────── komentarze i błędy ───────────────────────────────────┘
```

- Każda aktualizacja PR – odpowiedź na komentarz reviewera albo poprawka po błędzie builda – **uruchamia od nowa** całą kontrolę i review, aż wszystko będzie zielone.

> Nie czytam kodu, bo **ufam procesowi**, a nie dlatego, że ufam agentowi.

---

## 12. Bramka PR - Dowód

**Dowód w bramce PR to materiał, którym agent implementujący sam pokazuje, że zmiana działa – zrzuty ekranu przed i po, nagranie, sprawdzenie na preview environment – co zmusza go do weryfikacji, a człowiekowi pozwala szybko rzucić okiem na wynik.**

**Rodzaje dowodu w PR:**

| Rodzaj | Kiedy | Przykład |
|---|---|---|
| **Zrzuty przed i po** | Zmiana wizualna | Stopka trzyma się dołu ekranu na krótkich stronach konta – bez pustego pasa pod spodem |
| **Nagranie** | Interakcja z wieloma krokami | Proces, którego nie pokaże jeden zrzut |
| **Sprawdzenie na preview environment** | Zmiana, która wymaga środowiska jak produkcja | Webhook: 24 godziny tolerancji przy rotacji sekretów podpisu |

**Elementy preview environment:**

- **GitHub Action** wdraża wersję z PR – kilka workerów na Cloudflare z bazą D1 i KV – oraz **worker z mockami** usług zewnętrznych, których nie chcemy dotykać.
- **Seed data** – gotowe dane, więc agent nie zakłada konta krok po kroku.
- **Aktualizacja i sprzątanie** – preview zmienia się razem z PR i znika po jego zamknięciu albo merge.
- **Mocki poza kodem produktu** – logikę preview i mocków ograniczamy w kodzie źródłowym do minimum, np. przez zmienne środowiskowe.
- **CLI do preview** – komenda w CLI projektu (Control Kody, S03E02) ustawia dane testowe i sprawdza wskazany URL w preview; korzystają z niej też reviewerzy AI.

**Przykład: sprawdzenie strony w preview PR** (nazwa komendy i flag przykładowe):

```
control-kody preview --pr 1234 --check /account
```

- Agent poradzi sobie bez CLI – sam otworzy preview i poklika – ale CLI jest **szybsze i powtarzalne**. Większość komend dopisali agenci na podstawie friction logu.

**Test automatyczny a jednorazowe sprawdzenie:**

| | Test automatyczny | Jednorazowe sprawdzenie przez CLI |
|---|---|---|
| Kiedy | Zachowanie, które trzeba chronić na stałe | Sprawdzenie jednej zmiany |
| Koszt | Zostaje w repozytorium i spowalnia CI | Nic nie zostaje w repozytorium |
| Odpowiednik przed AI | Testy automatyczne | Ręczne testowanie – tylko część z niego stawała się testem |

> Zrzut ekranu w PR jest **przede wszystkim dla agenta**: żeby go zrobić, agent musi sam zobaczyć, czy zmiana działa.

| Ograniczenie | Rozwiązanie |
|---|---|
| Dowód pokazuje, że zmiana działa, ale nie mówi, co zmienia w systemie i jakie niesie ryzyko | **Zmiany systemu** (sekcja 13) – agent sam klasyfikuje prymitywy i ryzyko |

---

## 13. Bramka PR - Zmiany systemu

**Zmiany systemu w bramce PR to część opisu PR (S03E02), w której agent implementujący sam klasyfikuje, które prymitywy zmiana tworzy, usuwa, rozszerza albo składa, i jakie stąd wynika ryzyko – to zmusza go do przemyślenia prymitywów i daje reviewerom punkt odniesienia.**

**Wpływ zmiany na prymityw:**

| Wpływ | Ryzyko |
|---|---|
| **Składa** (compose) | Niskie – dobry znak: zmiana łączy istniejące klocki |
| **Rozszerza** | Wyższe – trzeba sprawdzić, czy prymityw nadal pasuje |
| **Tworzy** | Wysokie – w systemie pojawia się nowy klocek |
| **Usuwa** | Wysokie – może zepsuć to, co z prymitywu korzysta |

**Przykład: zmiany systemu w PR o niskim ryzyku** (opis PR):

```
Zmiany systemu · ryzyko: niskie

  ○ user meter      złożony (compose)
  ○ entitlements    złożony (compose)
  ○ email           złożony (compose)
```

- Opis PR ma też **diagram sekwencji przepływu użytkownika** – pokazuje outcome zmiany, a nie tylko jej output.

**Komu pomagają zmiany systemu:**

| Kto | Jak |
|---|---|
| **Agent implementujący** | Patrzy na prymitywy i poprawia implementację („nie wiedziałem, że jest tu prymityw”) |
| **Reviewerzy AI** | Porównują deklarację z kodem: „miało być tylko składanie, a ten prymityw jest rozszerzony” |
| **Człowiek** | Przy wysokim ryzyku dostaje flagę; po rozkręceniu procesu rzadko czyta zmiany systemu |

> Zmiany systemu to **deklaracja celna**: agent sam deklaruje, co wwozi, a celnik sprawdza, czy bagaż się zgadza.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zmianę i jej klasyfikację ocenia agent, który ją napisał – nie spojrzy na własną pracę świeżym okiem | **Reviewerzy AI** (sekcja 14) – inni agenci, najlepiej na innym modelu |

---

## 14. Bramka PR - Reviewerzy AI

**Reviewerzy AI w bramce PR to agenci inni niż agent implementujący, którzy recenzują każdy PR i każdą jego aktualizację – każdy łapie co innego, więc kilku daje lepszy wynik niż jeden.**

**Przykład: reviewerzy AI w projekcie Kody** (bez dostrajania):

| Reviewer | Mocna strona |
|---|---|
| **Cursor BugBot** | Najczęściej znajduje to, czego szukamy – gdyby trzeba było wybrać jednego |
| **CodeRabbit** | Łapie inne problemy niż pozostali |
| **Devin** | Szczególnie dobrze znajduje problemy bezpieczeństwa |

**Zasady własnego reviewera AI:**

- **Reviewer to nie agent implementujący** – świeży kontekst jest cenny, tak jak u ludzi, którzy proszą o review innych.
- **Inny model** – zwykle daje dodatkową perspektywę.
- **Rada adwersarzy** (adversarial council) – agent implementujący broni zmiany: odpowiada „naprawione” albo „oto dlaczego nie tak”.
- Review może działać lokalnie; usługi w chmurze są dostrojone do tego zadania i dobrze obsługują aktualizacje PR.

**Granice review AI:**

- Każdy reviewer znajduje co innego, więc czwarty pewnie znalazłby jeszcze coś – review **nie daje gwarancji**, tak samo jak review ludzi; stąd trzeci filar (sekcja 11).
- Przez miesiące pracy reviewerzy nie przepuścili na produkcję żadnego ważnego problemu, a drobne rzeczy sprząta proces po fakcie.

> Nikt nie recenzuje własnego PR-a – **ani człowiek, ani agent**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Reviewerzy AI kosztują i mogą coś przepuścić, a wiele sprawdzeń da się wykonać kodem – taniej i za każdym razem tak samo | **Kontrola deterministyczna** (sekcja 15) – sprawdzenia w CI, które blokują merge |

---

## 15. Bramka PR - Kontrola deterministyczna

**Kontrola deterministyczna w bramce PR to sprawdzenia wykonywane kodem – analiza statyczna, linting, type checking, testy i własne reguły – które blokują merge i deploy; pewna jakość jest ważniejsza niż minuta czy dwie dłuższego CI.**

**Przykład: sprawdzenia w `npm run validate`** (33 sprawdzenia naraz):

| Sprawdzenie | Co blokuje |
|---|---|
| **Analiza statyczna, linting, type checking** | Typowe błędy w kodzie |
| **`knip`** | Martwy kod – eksporty, których nikt nie importuje |
| **Slop ratchet** | Typowy slop agentów, np. za długie pliki i wielkie komentarze-banery |
| **Sprawdzenia prymitywów i decision docs** | Zmianę niezgodną z listą prymitywów i ADR (S03E02) |
| **Deploy guardrails** | Niebezpieczne wdrożenie |
| **Testy** | Regresje |

**Zasady kontroli deterministycznej:**

- **Slop zamieniamy w kod** – slop ratchet zaproponowali sami agenci; każdy powtarzający się slop, który widzimy, zamieniamy w deterministyczne sprawdzenie.
- **Każda aktualizacja PR** uruchamia validate od nowa.
- **Czas CI jest tańszy niż czas człowieka** – lepiej dodać sprawdzenie, niż później samemu cofać zły deploy.

**Przyspieszenie przez wspólny cache** (np. NX, Turborepo):

1. Cloud agent uruchamia testy, type checking i linting w swoim środowisku.
2. Zapisuje wyniki do **cache w chmurze** – wystarczą zmienne środowiskowe.
3. CI w PR trafia w cache i kończy się szybko.

> CI to **sztywne normy na wydawce**: nie męczą się, nie kosztują za każdy talerz i zawsze mierzą tak samo.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wszystkie sprawdzenia istnieją, ale agent musi sam przejść cały proces od draftu do wdrożenia – długi skill opisujący każdy krok zużywa tokeny i bywa zawodny | **Proces ship** (sekcja 16) – deterministyczny program, który prowadzi agenta krok po kroku |

---

## 16. Bramka PR - Proces ship

**Proces ship w bramce PR to deterministyczny program (np. paczka `ship-pr` w CLI projektu), który jak maszyna stanów prowadzi agenta od draftu PR do sprawdzonego wdrożenia – krótki skill tylko go uruchamia, a każdy krok podaje agentowi kontekst na następny.**

**Etapy procesu ship:**

1. Oznaczenie PR jako ready (z draftu) – startują reviewerzy AI.
2. Czekanie na CI i reviewerów AI; iteracja, aż oba są zielone.
3. Merge według polityki ryzyka.
4. Deploy i obserwacja workflow wdrożenia dla danego commita.
5. Sprawdzenie health endpointu na produkcji.
6. Zgłoszenie utrudnień do friction logu i raport na Discord.

**Polityka ryzyka przy merge:**

| Ryzyko zmiany | Kto merguje |
|---|---|
| Niskie, średnie | Agent – auto-merge, gdy wszystko jest zielone |
| Wysokie | Agent tylko po wyraźnej zgodzie człowieka |

- Próg auto-merge zależy od **poziomu zaufania** do danego repozytorium.

**Przykład: skill, który tylko uruchamia proces** (plik `SKILL.md`, nazwy przykładowe):

```markdown
---
name: ship-pr
description: Doprowadź PR od draftu do wdrożenia na produkcję.
---
Uruchom `npx kody ship-pr <numer PR>` i wykonaj instrukcję z wyniku.
Powtarzaj, aż komenda zgłosi koniec.
```

**Przykład: wynik jednego kroku procesu ship** (treść przykładowa):

```
$ npx kody ship-pr 1234
Etap 2/6: CI i reviewerzy AI
CI: ✗ typecheck – src/billing/meter.ts:42
Cursor BugBot: 1 komentarz bez odpowiedzi
Następny krok: popraw błąd, odpowiedz na komentarz, wypchnij zmiany i uruchom komendę ponownie.
```

- **Progressive disclosure** – agent dostaje tylko kontekst bieżącego etapu; nie czyta instrukcji merge i deployu dla PR, który i tak zostanie zamknięty.

**Długi skill a skill z deterministycznym programem:**

| | Długi skill | Krótki skill + deterministyczny program |
|---|---|---|
| Tokeny | Cały proces w kontekście | Tylko bieżący etap |
| Niezawodność | Agent może pominąć krok | Maszyna stanów pilnuje kolejności |
| Powtarzalność | Zależy od modelu | Ten sam przebieg za każdym razem |
| Przenośność | Zależy od harnessu | Działa z każdym agentem |

> Skill mówi agentowi, **co** zrobić; program pilnuje, **żeby to się stało**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Reviewerzy AI i kontrola deterministyczna nadal mogą przepuścić błąd na produkcję | **Mały blast radius** – trzeci filar (sekcja 11), opisany poza tą lekcją |

---

## 17. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. AI-native rozwój produktu | AI-native produkt to system, który **sam się utrzymuje** dzięki **meta-workflow** – a **brak dokumentu jest lepszy niż zły dokument**. |
| 2. Mapa funkcji | **Mapa funkcji** daje agentowi to, czego nie ma w kodzie: **jak dotrzeć, jak zweryfikować i o czym pamiętać**. |
| 3. Utrzymanie mapy funkcji | Człowiek ustala **zasady, zakres i harmonogram**, a agent w tle głównie **sprząta** i zawsze raportuje. |
| 4. Planowanie | Plan mówi, **co ma powstać i jak to udowodnimy**, a agenci w tle iterują go, zanim **człowiek zdecyduje**. |
| 5. Wykonanie | Gdy kod piszą i recenzują agenci, człowiekowi zostają **research, struktura, ekosystem i harmonogramy**. |
| 6. Wykonanie - Research | Wchodzimy w nowe technologie tylko do **granicy, którą potrafimy zweryfikować**. |
| 7. Wykonanie - Struktura | Nie mówimy agentom, co robić – dbamy, żeby **wiedzieli, co robić, i mogli to zrobić**. |
| 8. Wykonanie - Ekosystem | Z agentami wybieramy **najlepszą usługę do zadania**, a nie tę, którą znamy. |
| 9. Wykonanie - Harmonogramy | **Sprzątanie według harmonogramu, kolejki i monitoring** to dziś krytyczna część systemu i przewaga konkurencyjna. |
| 10. Feedback | System trzeba przebudować tak, żeby dawał **dane agentom**: sterowanie w **sandboxie** i odczyt z **produkcji**. |
| 11. Bramka PR | **Bramka PR** łapie błędy przed produkcją, więc człowiek **nie czyta kodu**. |
| 12. Bramka PR - Dowód | **Zrzuty, nagrania i preview environment** zmuszają agenta do weryfikacji własnej pracy. |
| 13. Bramka PR - Zmiany systemu | Agent sam klasyfikuje **prymitywy i ryzyko**, a reviewerzy sprawdzają, czy deklaracja zgadza się z kodem. |
| 14. Bramka PR - Reviewerzy AI | **Reviewer to nie agent implementujący**, a kilku reviewerów łapie więcej niż jeden. |
| 15. Bramka PR - Kontrola deterministyczna | Wszystko, co da się sprawdzić **kodem**, blokuje merge – także **slop**. |
| 16. Bramka PR - Proces ship | Skill zamieniamy w **deterministyczny program** z **progressive disclosure** i merge według **polityki ryzyka**. |
| Całość | AI-native produkty rozwijają się **szybciej przy zachowaniu jakości** – praca bezpośrednio z agentami nie dotrzyma im kroku, a to wymaga **nowego sposobu myślenia**, daleko poza kodem. |

---

## 18. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. AI-native rozwój produktu | Czym różni się AI-native rozwój produktu od pracy bezpośrednio z agentami? | Agenci nie tylko wykonują pracę, ale też sami utrzymują i ulepszają wiedzę i narzędzia systemu |
| 1. AI-native rozwój produktu | Czym jest meta-workflow? | Workflow, który utrzymuje system agentów (wiedzę, skille, narzędzia), a nie robi pracy nad produktem |
| 1. AI-native rozwój produktu | Dlaczego stare dokumenty szkodzą? | Stają się szumem i mylą agenta – brak dokumentu jest lepszy niż zły |
| 2. Mapa funkcji | Czym jest mapa funkcji? | Zestawem krótkich dokumentów o funkcjach: rola, jak dotrzeć, jak zweryfikować, o czym pamiętać |
| 2. Mapa funkcji | Czym mapa funkcji różni się od mapy codebase? | Nie opisuje tego, co agent znajdzie w kodzie (routing, komponenty), tylko nieoczywisty kontekst |
| 2. Mapa funkcji | Jaka jest rola człowieka przy mapie funkcji? | Tworzy skille do jej generowania i utrzymania oraz inicjalizuje jej kształt |
| 3. Utrzymanie mapy funkcji | Co człowiek ustala przy utrzymaniu mapy? | Zasady, zakres i harmonogram lub trigger – resztę ustala agent |
| 3. Utrzymanie mapy funkcji | Na czym powinien skupić się agent utrzymujący mapę? | Głównie na zmianie i usuwaniu nieaktualnych wpisów, nie tylko na dopisywaniu |
| 3. Utrzymanie mapy funkcji | Po co agentowi historia jego działań? | Żeby nie powtarzał błędów, a system naprawdę się uczył |
| 4. Planowanie | Co powinien zawierać plan? | Co ma powstać i jak wynik zostanie udowodniony – nie jak to zrobić |
| 4. Planowanie | Po co agenci w tle przy planowaniu? | Robią research, eksplorację i wizualizacje, a wątek główny zostaje skupiony i interaktywny |
| 4. Planowanie | Od czego zależy, jak bardzo angażujemy się w proces? | Od rodzaju funkcji i poziomu zaufania do systemu |
| 5. Wykonanie | Co zostaje człowiekowi, gdy kod piszą i recenzują agenci? | Research, struktura, ekosystem i harmonogramy |
| 6. Wykonanie - Research | Jak daleko wchodzić z AI w nieznaną technologię? | Do granicy, do której potrafimy jeszcze zweryfikować wynik |
| 6. Wykonanie - Research | Jak sprawdzić, że jesteśmy w granicy weryfikacji? | Umiemy to wyjaśnić, wiemy, jak to sprawdzić, niezależne eksploracje się zgadzają i podpisalibyśmy się pod tym |
| 7. Wykonanie - Struktura | Na czym polega praca na meta-poziomie? | Nie mówimy agentom, co robić, tylko dbamy, żeby wiedzieli, co robić, i mogli to zrobić |
| 7. Wykonanie - Struktura | Jak w AI-native odpowiadamy na problem? | Sprawiamy, że agent sam go dostrzeże i umie na niego odpowiedzieć |
| 8. Wykonanie - Ekosystem | Jak AI zmienia wybór usług zewnętrznych? | Agent w godzinę porównuje opcje, więc wybieramy najlepszą usługę, a nie znaną |
| 8. Wykonanie - Ekosystem | Budować własne rozwiązanie czy brać gotową usługę? | Brać gotową usługę i zlecić agentom głęboką integrację |
| 9. Wykonanie - Harmonogramy | Jakie są rodzaje harmonogramów? | Optymalizacja zasobów, monitoring i praca nad produktem |
| 9. Wykonanie - Harmonogramy | Co zrobić, gdy agenci zjadają zasoby maszyny? | Audyt, harmonogram sprzątania, kolejka dla ciężkich procesów, a potem cloud agents zamiast nowego sprzętu |
| 9. Wykonanie - Harmonogramy | Dlaczego monitoring bezpieczeństwa jest dziś krytyczny? | Atakują dynamiczni agenci, którzy sami szukają drogi do systemu |
| 10. Feedback | Jakiego feedbacku potrzebuje agent? | Sterowania i obserwacji aplikacji w sandboxie oraz odczytu sygnałów z produkcji |
| 10. Feedback | Dlaczego agent tylko czyta produkcję? | Na produkcji działa tylko odczyt – zmiany testuje w sandboxie |
| 10. Feedback | Od czego zacząć budowę feedbacku? | Od decyzji, jakich danych potrzebują agenci, małego zakresu i harmonogramów do utrzymania narzędzi |
| 11. Bramka PR | Jakie są trzy filary projektu na autopilocie? | Dobry PR, bramka PR przed produkcją i mały blast radius |
| 11. Bramka PR | Co się dzieje po każdej aktualizacji PR? | Kontrola deterministyczna i review AI uruchamiają się od nowa |
| 12. Bramka PR - Dowód | Po co agent dodaje zrzuty ekranu do PR? | Żeby musiał sam zweryfikować zmianę; człowiek może przy okazji rzucić okiem |
| 12. Bramka PR - Dowód | Co daje preview environment? | Środowisko jak produkcja dla każdego PR, z mockami i seed data, np. do testów webhooków |
| 12. Bramka PR - Dowód | Test automatyczny czy jednorazowe sprawdzenie? | Test dla zachowania chronionego na stałe, sprawdzenie przez CLI dla jednej zmiany |
| 13. Bramka PR - Zmiany systemu | Dlaczego składanie prymitywów to niskie ryzyko? | Zmiana łączy istniejące klocki, nie tworzy, nie rozszerza i nie usuwa żadnego |
| 13. Bramka PR - Zmiany systemu | Komu pomaga klasyfikacja zmian systemu? | Agentowi (przemyślenie prymitywów), reviewerom (porównanie z kodem) i człowiekowi (flaga przy wysokim ryzyku) |
| 14. Bramka PR - Reviewerzy AI | Dlaczego reviewer nie może być agentem implementującym? | Brakuje mu świeżego kontekstu – tak jak człowiek nie recenzuje własnego PR |
| 14. Bramka PR - Reviewerzy AI | Po co kilku reviewerów AI? | Każdy łapie inne problemy |
| 14. Bramka PR - Reviewerzy AI | Czym jest rada adwersarzy? | Agent implementujący broni zmiany przed reviewerami: poprawia albo uzasadnia |
| 15. Bramka PR - Kontrola deterministyczna | Dlaczego nie wystarczą reviewerzy AI? | Kosztują i mogą coś przepuścić, a sprawdzenia kodem są tanie i powtarzalne |
| 15. Bramka PR - Kontrola deterministyczna | Czym jest slop ratchet? | Deterministyczne sprawdzenie, które blokuje typowy slop agentów, np. za długie pliki i komentarze-banery |
| 15. Bramka PR - Kontrola deterministyczna | Jak przyspieszyć ciężkie CI? | Wspólnym cache w chmurze (np. NX), do którego pisze cloud agent, a CI z niego korzysta |
| 16. Bramka PR - Proces ship | Dlaczego zamieniać skill w deterministyczny program? | Mniej tokenów, większa niezawodność i powtarzalność, działa z każdym agentem |
| 16. Bramka PR - Proces ship | Jak działa progressive disclosure w procesie ship? | Każde uruchomienie komendy podaje agentowi kontekst tylko na bieżący etap |
| 16. Bramka PR - Proces ship | Kiedy agent może zmergować PR sam? | Gdy wszystko jest zielone, a ryzyko niskie lub średnie; wysokie wymaga zgody człowieka |
