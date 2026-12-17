# S04E02 – Przenośny control plane agentów i widgety, które podają kontekst

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Control plane](#1-control-plane)
- [2. Control plane - Konfiguracja](#2-control-plane---konfiguracja)
- [3. Control plane - Przenośność](#3-control-plane---przenośność)
- [4. Control plane - Dostarczanie wiedzy](#4-control-plane---dostarczanie-wiedzy)
- [5. Control plane - Operacje](#5-control-plane---operacje)
- [6. Widgety](#6-widgety)
- [7. Widgety (Workspace) - To-dos](#7-widgety-workspace---to-dos)
- [8. Widgety (Workspace) - Memories](#8-widgety-workspace---memories)
- [9. Widgety (Świat zewnętrzny) - Issues](#9-widgety-świat-zewnętrzny---issues)
- [10. Zbieranie kontekstu](#10-zbieranie-kontekstu)
- [11. Wnioski](#11-wnioski)
- [12. Pytania](#12-pytania)

---

## Opis

**Cel wykładu:** oddzielić to, co definiuje agentów, od miejsca, w którym działają, żeby system agentów dało się przenosić, skalować i bezpiecznie zmieniać – i zastosować te zasady w małej skali: w widgetach, które same zbierają kontekst dla nas i dla Main.

> Najpierw **księga receptur sieci restauracji** (control plane, sekcja 1): **co jest w recepturze** (konfiguracja, sekcja 2), **ta sama receptura w każdym lokalu** (przenośność, sekcja 3), **świeże dostawy na czas** (dostarczanie wiedzy, sekcja 4) i **grafik kuchni z rejestrem zmian** (operacje, sekcja 5). Potem **nasze własne stanowisko szefa kuchni** (Main) z **tablicami nad blatem** (widgety, sekcja 6): **lista dań w toku** (to-dos, sekcja 7), **zeszyt ustaleń** (memories, sekcja 8), **zamówienia z sali** (issues, sekcja 9) i **pomocnicy, którzy robią mise en place, zanim szef zacznie gotować** (zbieranie kontekstu, sekcja 10).

---

## Słownik pojęć

1. **Harness** – program, który obudowuje model: składa kontekst, wykonuje narzędzia i prowadzi pętlę agenta (S01E01).
2. **Control plane** – warstwa, która decyduje, jak agenci pracują, i stoi oddzielnie od samych runów – sekcja 1.
3. **Run** – jeden przebieg agenta od uruchomienia do końca pracy (S04E01) – sekcje 1 i 5.
4. **Agent w tle** (background agent) – agent, który domyślnie pracuje bez człowieka, np. w chmurze na harmonogramie (S04E01) – sekcje 2–3.
5. **Prymityw** – ogólny klocek, przez który agent działa (pliki, pamięć, integracje, kod, harmonogramy); z prymitywów składamy elastyczną architekturę (S04E01) – sekcje 3–4.
6. **MCP jako warstwa możliwości** (capability layer) – jeden serwer MCP, który daje każdemu podłączonemu harnessowi nie tylko narzędzia, ale całą warstwę możliwości: integracje, pamięć, skrypty i harmonogramy – sekcja 4.
7. **Kody** – projekt Kenta z tygodnia 3: przykład MCP jako warstwy możliwości, dzięki któremu integracje, ustawienia i pamięć „podróżują” z człowiekiem do każdego harnessu – sekcje 1, 2 i 4.
8. **Main** – główna rozmowa z jednym zadaniem, w której pracujemy nad projektem (S04E01) – sekcje 6–10.
9. **Workspace** – aplikacja, która trzyma pane'y i procesy (np. Herdr, tmux, Zellij); w każdym pane działa harness (S04E01) – sekcja 6.
10. **Agent wspierający** (supporting agent) – agent na małym modelu w pane obok Main, który czyta Main i odsyła uwagi tylko na nasze polecenie, np. krytyk (S04E01) – sekcje 6 i 9.
11. **Lab** – izolowana kopia workspace'u, w której osobny agent labu testuje narzędzie jak czarną skrzynkę (S04E01) – sekcja 6.
12. **Oczekiwania** (expectations) – plik `expectations.md` z liniami `Do` (co zrobić), `Expect` (co ma się pokazać) i `Never` (co oblewa test), według którego lab ocenia narzędzie (S04E01) – sekcje 6–10.
13. **Hill climbing** – zmieniamy jedną rzecz, uruchamiamy tę samą kontrolę i zostawiamy zmianę tylko, gdy wynik się poprawia – sekcje 5 i 9.
14. **Zgłoszenie** – surowy wpis ze źródła zewnętrznego (ticket supportu, feedback ze strony, karta na tablicy) z własnym ID źródła – sekcja 9.
15. **Issue** – pozycja w widgecie Issues: sprawa do zrobienia, zbudowana z jednego lub kilku zgłoszeń, z ich ID źródeł – sekcje 9–10.
16. **Brief** – paczka kontekstu wokół jednego issue, w której każda linia podaje źródło; jeden przypadek dostarczania wiedzy przez push – sekcje 4 i 10.
17. **Gatherer** – mały, szybki model z dostępem tylko do odczytu, który szuka jednego rodzaju kontekstu (np. historii albo powiązanych issues) i oddaje linie ze źródłami do briefu – sekcja 10.
18. **Prompt injection** – polecenie ukryte w danych (np. w treści zgłoszenia), które model może wykonać, bo instrukcja i dane to dla niego ten sam tekst.

---

## 1. Control plane

**Control plane to warstwa, która decyduje, jak agenci pracują, i stoi oddzielnie od samych runów – oddzielamy to, co definiuje agenta, od miejsca, w którym działa.**

- **Wszystko się zmienia** – autor w kilka miesięcy przeszedł z Claude na Pi, a potem na Grok Bota (który zarządza Pi); przejście było płynne, bo setup nie zależał od harnessu, a wiele ustawień przestało mieć znaczenie.
- **Skala** – agenci dzielą większość logiki, konfiguracji i zasobów; jeśli wcześnie nie oddzielimy tego, co wspólne, od tego, co specyficzne dla agenta, później trudno to rozdzielić.
- **Zmiana bez ślepoty** – nawet po rozdzieleniu każda aktualizacja jest trudna, dopóki nie mamy observability i evali, bo nie wiemy, jak zmiana wpłynie na każdego agenta.
- **Wzorzec** – Kody (Kent): serwer MCP, który daje dowolnemu harnessowi całą warstwę możliwości, więc integracje, ustawienia, pamięć i zasoby idą za człowiekiem (sekcja 4).

**Control plane i runy:**

```
┌ Control plane: definicja agentów ───────────────────────────┐
│ konfiguracja · skills · reguły · narzędzia · wiedza · limity │
└──────┬──────────────────────┬───────────────────────┬────────┘
       ▼                      ▼                       ▼
Run na laptopie        Run w chmurze           Run u kolegi z zespołu
(Pi)                   (agent w tle)           (Claude Code)
```

**Obszary control plane:**

| Obszar | Pytanie | Sekcja |
|---|---|---|
| **Konfiguracja** | Co definiuje agenta i gdzie to leży? | Sekcja 2 |
| **Przenośność** | Jak uruchomić to samo gdzie indziej, bez ręcznych kroków? | Sekcja 3 |
| **Dostarczanie wiedzy** | Jak działający agent dostaje aktualne dane i konfigurację? | Sekcja 4 |
| **Operacje** | Jak wielu agentów dzieli zasoby bez konfliktów i jak cofnąć zmianę? | Sekcja 5 |

> Control plane to **księga receptur sieci restauracji**: kuchnie w lokalach się zmieniają, receptura zostaje ta sama.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, że trzeba oddzielić definicję agenta od miejsca, w którym działa, ale nie wiemy, z czego ta definicja się składa i gdzie ją trzymać | **Konfiguracja** (sekcja 2) – strategie: osoba, projekt, usługa, pakiet |

---

## 2. Control plane - Konfiguracja

**Konfiguracja w control plane to wszystko, co definiuje agenta – integracje, pamięć, reguły, skills, narzędzia i role – oraz decyzja, gdzie to leży: przy osobie, w projekcie, w usłudze czy w paczce.**

- **Szerzej niż personalizacja harnessu** (S01E02) – nie chodzi tylko o pracę z agentem kodującym, ale o systemy autonomiczne wokół nas, produktu albo całej firmy.
- **Wszystko gra razem** – skills, CLI, MCP, cloud agents i A2A, a także code mode, praca zdalna, kontrola i bezpieczeństwo.

**Strategie konfiguracji:**

| Strategia | Co i gdzie leży | Kto korzysta | Przykład |
|---|---|---|---|
| **Osoba** | Nasze integracje, pamięć i ustawienia w jednym miejscu | Dowolny harness, do którego się podłączymy | Kody |
| **Projekt** | Zadanie agenta, reguły i testy w folderze repozytorium | Agenci każdego członka zespołu | Role Johna, widgety (sekcja 6) |
| **Usługa** | Osobny agent działający cały czas w chmurze; nic się nie przenosi | Każdy, kto się z nim połączy | Specter (S04E01) |
| **Pakiet** | Skills i rozszerzenia instalowane przez `npx skills` | Każdy, kto zainstaluje; dostaje aktualizacje | `npx skills` |

- **Strategie łączymy** – np. agent zdefiniowany w folderze projektu używa zainstalowanych skilli i łączy się z naszymi serwerami MCP.

**Przykładowy setup inżyniera z projektami własnymi i dwoma zleceniodawcami:**

| Warstwa | Projekty własne | Zleceniodawca A | Zleceniodawca B |
|---|---|---|---|
| **Projekt** | Repozytoria, reguły, role, wiedza | To samo, osobno | To samo, osobno |
| **Usługa** | Agenci w tle tylko dla tego kontekstu | To samo, osobno | To samo, osobno |
| **Środowisko** | Sekrety, konta, serwery, zatwierdzeni dostawcy AI; plus kalendarz, e-mail, notatki | Sekrety i konta zleceniodawcy; tylko dostawcy AI, których zatwierdził | To samo, osobno |

**Warstwy wspólne dla wszystkich kontekstów:**

- **Osoba** – do każdego kontekstu trafiają tylko nasze narzędzia i preferencje.
- **Pakiet** – zainstalowane skills i rozszerzenia.
- **Control plane** – mapa tego, co istnieje i gdzie, oraz reguły w kodzie, co ładuje się w danym kontekście.
- **Twarde granice** – między kontekstami nie ma przejścia: agenci w chmurze nie mieszają projektów zleceniodawców, a sekrety, połączenia, raporty i wiedza nie wyciekają do innego zleceniodawcy ani na zewnątrz.
- **Nie tylko bezpieczeństwo** – bez porządku przy skalowaniu walczymy z setupem zamiast pracować nad projektem; dawniej robiliśmy to ręcznie na kilku maszynach.

**Elementy konfiguracji do przemyślenia:**

| Element | Co to jest | Na co uważać |
|---|---|---|
| **Profile** | Ustawienia harnessu: modele, uprawnienia, połączenia MCP, skills, pluginy | Harness sam umie je skonfigurować |
| **Globalny kontekst** | Notatki, które prowadzą agenta po całym systemie: urządzenie, serwery, usługi | Aktualizujemy je, np. tym, czego nauczyły nas sesje z agentami (sekcja 8) |
| **Observability** | Platforma typu Langfuse, także dla agentów kodujących, wspólna dla zespołu | Uczy, jak pracujemy z agentami, i pomaga utrzymać konfiguracje (sekcja 5) |
| **Zdalny system plików** | Osobne repozytorium z globalną konfiguracją | Daje agentowi cały kontekst, żeby sam się ustawił na nowej maszynie |
| **Sandbox** | Domyślna izolacja (np. sbx, boat) | Często nie blokuje odbierania i wysyłania informacji ani niechcianych akcji |
| **Sekrety** | Ograniczony dostęp agenta do usług | Plik `.env` zwykle nie wystarcza, nawet gdy reguły zabraniają czytania – agenci łatwo znajdują obejścia |

- **Cel konfiguracji** – móc łatwo **spawnować agentów**; agenci też potrafią przeskanować i zwizualizować obecny setup, żebyśmy zdecydowali, co zmienić.
- **W buildzie Johna** – widgety i agenci to strategia Projekt: folder `widgets/issues/` trzyma instrukcje i oczekiwania widgetu, `rules.md` reguły pracy nad issue (sekcja 10), a widget Memories aktualizuje globalny kontekst projektu (sekcja 8).

| Ograniczenie | Rozwiązanie |
|---|---|
| Konfiguracja jest zdefiniowana na jednym urządzeniu, a agent ma działać też na drugim, w chmurze albo u kolegi – każdy ręczny krok przy przenosinach to tarcie | **Przenośność** (sekcja 3) – wydzielamy wspólne elementy i odtwarzamy je wszędzie tak samo |

---

## 3. Control plane - Przenośność

**Przenośność w control plane to możliwość uruchomienia tej samej konfiguracji gdziekolwiek i ile razy trzeba, bez ręcznych kroków – wspólne elementy wydzielamy, zarządzamy nimi w jednym miejscu i rozsyłamy do agentów, zespołu i zleceniodawców.**

- **Jak Docker czy Kubernetes** – środowisko deklarujemy raz i za każdym razem odtwarzamy tak samo; trudne jest tylko **zrobić to dobrze raz**.
- **Brak uniwersalnego wzorca** – na razie nie ma jednego sposobu na przenośność systemów autonomicznych między urządzeniami.

**Test przenośności:**

1. Konfigurujemy system na zdalnym urządzeniu.
2. Prosimy go, żeby sklonował się na inne urządzenie.
3. Klon wykonuje to samo zadanie i daje ten sam wynik, bez ręcznych kroków.
4. Uruchamiamy kilka zadań równolegle i sprawdzamy, czy coś się psuje.

### Wszystko to folder w przenośności

**Wszystko to folder w przenośności to zasada, w której cały system agentów jest jednym folderem w kilku pełnych kopiach, synchronizowanych przez chmurę.**

- **Jeden użytkownik, wielu agentów** – agenci działają równolegle, a prawie cała praca w tle dzieje się w chmurze, więc wszystko zostaje zsynchronizowane.
- **Prymitywy i cloud agents** – folder trzyma prymitywy (agentów, skills, dokumenty, harmonogramy), a agenci w chmurze na nich pracują.

**Synchronizacja folderu agentów:**

```
                         Web, telefon
                              │
                              ▼
Desktop ◄──── sync ────► Chmura ◄──── sync ────► Laptop
(pełna kopia,            (pełna kopia, zawsze     (pełna kopia,
 działa offline)          włączona, porządkuje     działa offline)
                          każdą zmianę)
```

- Desktop i laptop nie synchronizują się bezpośrednio, tylko przez chmurę; wiadomość z telefonu trafia tam, gdzie toczy się rozmowa.
- **Konflikt** zachowuje obie wersje, więc nic nie ginie.

**Co się synchronizuje, a co zostaje na urządzeniu:**

| Synchronizowane | Zostaje na urządzeniu |
|---|---|
| Agenci, skills i dokumenty | Praca, która trwa teraz |
| Załączniki i historia rozmów | Uprawnienia tego urządzenia |
| Wspólne preferencje i harmonogramy | Indeksy – odbudowywane z folderu |
| Klucze – zaszyfrowane, poza folderem | |

### Kernel agenta w przenośności

**Kernel agenta w przenośności to wspólny runtime, który działa na urządzeniu albo w chmurze i przy każdym runie czyta folder od nowa – agent jest niedeterministyczny, więc nie działa wszędzie identycznie, ale jego podstawowe zachowanie jest wspólne.**

**Kroki kernela przy każdym runie:**

1. Czyta folder (świeżo, przy każdym runie).
2. Uruchamia agentów.
3. Sprawdza każdą akcję.

**Kernel lokalnie i w chmurze:**

| | Lokalnie (desktop) | Chmura (zawsze włączona) |
|---|---|---|
| Folder | Ten sam | Ten sam |
| Runtime | Ten sam | Ten sam |
| Sekrety | Bezpieczny magazyn urządzenia | Zaszyfrowany magazyn |
| Zasoby lokalne | Bezpośrednio | Tylko przez urządzenie |
| Kiedy działa | Także offline | Także gdy urządzenie śpi |

- Nawet bez wspólnego kernela zostają **foldery**, którymi umie zarządzać każdy agent.

### Zespół w przenośności

**Zespół w przenośności to rozszerzenie osobistego systemu o wspólny folder z możliwościami i zasobami oraz o polityki dostępu – każdy nadal ma własne rozmowy, pamięć i sekrety.**

**Warstwy systemu agentów w zespole:**

| Warstwa | Co zawiera | Zasada |
|---|---|---|
| **Warstwa zespołu** | Agenci, skills, skrypty, wiedza, deklaracje usług, limity | Wspólne pliki, czytane przy każdym runie; każda zmiana przechodzi review; zespół ustawia sufit limitów |
| **Warstwa osobista** | Własni agenci, skills i preferencje | Każdy może dodać lub nadpisać zachowanie |
| **Warstwa prywatna** | Rozmowy, pamięć, sekrety | Nigdy niewspólna; sekrety np. przez menedżer haseł zespołu, usługi łączone własnymi danymi logowania |

- **Wyzwania** – to nie jest najlepsze możliwe podejście, m.in. przez problemy z synchronizacją; wiele pomysłów przenosi się jednak na inne systemy, także agentów kodujących.

### Granice przenośności

**Granice przenośności to podział systemu na części, które da się w pełni przenieść i skalować, i te, które przenosimy tylko częściowo.**

**Części systemu a przenośność:**

| Część | Jak przenosimy |
|---|---|
| **Agenci w tle** | W pełni skalowalni, deploy da się całkiem zautomatyzować; ograniczamy ich kontakt z użytkownikami i akcje do niedestrukcyjnych (research, raporty, testy, monitoring) |
| **Wewnętrzny serwer MCP / CLI** | Zamiast podłączać każdy serwer MCP i konto CLI osobno – jeden wewnętrzny serwer MCP dla zespołu albo zleceniodawców, z dostępem do wybranych zasobów i akcji |
| **Agenci przez MCP** | Agenci, którzy przez MCP dają kontrolowany dostęp do wybranych akcji lub wiedzy |
| **Konfiguracje osobiste** | Nadal kontrolowane przez członków zespołu |

- **W buildzie Johna** – przenośność w małej skali: każde narzędzie opisuje **możliwość, której potrzebuje, a nie produkt** (widget potrzebuje powierzchni, źródła, wywołania modelu i akcji – sekcja 6); Pi i Herdr to tylko jeden oznaczony przykład, a listy „gdy czegoś brakuje” dają zamiennik dla innego harnessu.

> Przenośność to **ta sama receptura w każdym lokalu**: kucharz w nowym lokalu nie pyta szefa, jak zrobić danie – czyta księgę.

| Ograniczenie | Rozwiązanie |
|---|---|
| Konfiguracja dociera wszędzie, ale agent w tle działa bez nas – nikt mu nie podaje najnowszych danych ani zmian w konfiguracji innych agentów | **Dostarczanie wiedzy** (sekcja 4) – MCP jako warstwa możliwości i kontekst pchany w chwili potrzeby |

---

## 4. Control plane - Dostarczanie wiedzy

**Dostarczanie wiedzy w control plane to sposób, w jaki każdy agent dostaje aktualne dane i konfigurację – zachowanie agenta da się całkiem zmienić bez zmiany jego kodu, samym innym kontekstem i narzędziami.**

- **Bezpośrednio vs w tle** – pracując z agentem sami, sami dbamy o jego wiedzę; agenci w tle potrzebują podejścia systemowego, nie tylko przy deployu, ale też przy **utrzymaniu aktualnej konfiguracji**.

### MCP jako warstwa możliwości

**MCP jako warstwa możliwości to osobna aplikacja zbudowana dla agentów, która rozmawia z nimi przez jeden serwer MCP – może też być hostem MCP, więc jeden serwer MCP łączy nas z wieloma innymi.**

**Architektura MCP jako warstwy możliwości** (idea Kody):

```
Agent kodujący (dowolny harness) ─┐
Własna aplikacja (nasz interfejs) ┼──► Serwer MCP dla agentów
Agent w tle (na harmonogramie) ───┘    ┌────────────────────────────────┐
                                       │ search – znajdź, co istnieje   │
                                       │ run    – użyj tego w kodzie    │
                                       └───────────────┬────────────────┘
                                                       ▼
                                       Możliwości: skrypty · integracje · pamięć · harmonogramy
                                                       │
                                                       ▼
                                       Inne serwery MCP i usługi zewnętrzne
```

**Rodzaje możliwości:**

| Możliwość | Jak działa |
|---|---|
| **Skrypty** | Zbudowane raz, używane wiele razy |
| **Integracje** | Użytkownik loguje się raz |
| **Pamięć** | Przywoływana, gdy jest istotna |
| **Harmonogramy** | Działają bez modelu |

- **Dwa narzędzia, mały kontekst** – agent zna tylko `search` i `run` (jak code mode, S01E01), więc jego kontekst zostaje mały.
- **Nowa możliwość od razu u wszystkich** – zmiana jednego agenta jest natychmiast dostępna dla innych, **ale** muszą o niej wiedzieć albo przed każdą akcją sięgać po aktualną wiedzę.
- **Natywne możliwości harnessu** – serwer MCP korzysta z funkcji harnessu i jego modeli, więc każda aktualizacja harnessu albo nowy model poprawia cały setup bez naszej pracy – to przykład elastycznej architektury opartej na prymitywach.
- **Skala organizacji** – ten sam wzorzec to gateway MCP dla wewnętrznych agentów (np. Uber); przed budową własnego warto sprawdzić gotowe rozwiązanie (np. Executor).

### Pull i push w dostarczaniu wiedzy

**Pull i push w dostarczaniu wiedzy to dwa kierunki: agent sam szuka wiedzy, gdy jej potrzebuje, albo dostaje ją wstrzykniętą w chwili, gdy zaczyna zadanie.**

**Porównanie pull i push:**

| | Pull | Push |
|---|---|---|
| Kto szuka | Agent, w trakcie pracy | Inny proces, zanim agent zacznie |
| Przykład | `search` w warstwie możliwości | Brief wysłany do Main razem z issue (sekcja 10) |
| Koszt dla agenta | Tury i kontekst na szukanie | Gotowy kontekst w jednym prompcie |
| Ryzyko | Agent nie wie, że czegoś szukać | Brief pominie coś ważnego albo przesadzi – stąd źródło w każdej linii |

> Dostarczanie wiedzy to **świeże dostawy na czas**: kuchnia nie gotuje z tego, co było w lodówce w zeszłym tygodniu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wspólne możliwości sprawiają, że wielu agentów zmienia te same zasoby i konfigurację – zmiana jednego wpływa na innych, a dublowanie i nadpisywanie pracy jest bardzo prawdopodobne | **Operacje** (sekcja 5) – observability z wersją konfiguracji, claims, odwracalność |

---

## 5. Control plane - Operacje

**Operacje w control plane to pilnowanie, żeby wielu agentów na wspólnych zasobach nie dublowało ani nie nadpisywało swojej pracy, a każdą zmianę dało się prześledzić i cofnąć – wszędzie, gdzie się da, decyduje kod, a nie agent.**

- **Te same problemy co u ludzi** – nakładająca się praca, nadpisane zmiany, konflikty; nowe jest to, że agenci mają je rozwiązywać prawie sami.
- **Observability jest konieczna** – większość aktywności dzieje się w runtime, więc nie da się jej prześledzić, czytając kod.
- **Samo-ewoluujące systemy** – agenci mogą zmieniać własne ustawienia i rozszerzać możliwości, ale **nie poszerzają swoich uprawnień bez zgody człowieka**.

**Co zapisuje observability:**

| Zdarzenie | Co zapisujemy |
|---|---|
| **Run** | Wersja konfiguracji i jej **hash treści**, model i narzędzia, kto i kiedy uruchomił, wynik |
| **Zmiana konfiguracji** | Kto zmienił, dlaczego, kiedy, hash przed i po |

- **Hash treści** – odcisk zawartości konfiguracji; dwa runy z tym samym hashem miały dokładnie tę samą konfigurację, nawet gdy numer wersji się nie zgadza.

**Przykład: dwóch agentów i wspólna konfiguracja:**

1. Agent A bierze claim na wspólny plik i wykonuje run 1 na konfiguracji v1.
2. Agent B w tym czasie czeka na zwolnienie claimu.
3. Agent A zwalnia claim; agent B wykonuje swój run na v1.
4. Run 2 agenta A zmienia konfigurację na v2 – zapis: kto, dlaczego (powtarzający się błąd), hash przed i po.
5. Kolejny run agenta B używa v2 i proponuje szersze uprawnienia – propozycja czeka na człowieka.

**Mechanizmy operacji:**

| Mechanizm | Jak działa | Kto decyduje |
|---|---|---|
| **Claim z leasem** | Blokuje wątek albo zasób na czas pracy i zwalnia go po zakończeniu lub błędzie; jeden agent naraz | Kod |
| **Wygaśnięcie leasu** | Agent umiera albo się zawiesza → lease wygasa → zasób wolny dla następnego agenta | Kod |
| **Odwracalna zmiana** | Każda zmiana to nowa wersja, którą da się cofnąć (np. historia Git) | Kod |
| **Akcja tylko raz** | Akcja nieodwracalna (np. e-mail) ma klucz i nigdy nie wykona się dwa razy | Kod |
| **Agent-sędzia** (judge) | Konflikt, którego kod nie rozstrzyga (np. dwie zmiany tego samego pliku), trafia do agenta wyspecjalizowanego w problemach systemu; ma pełny ślad i skills, a jego rozwiązanie też bierze claim | Agent |

- **Pełny ślad dla agentów** – z observability agenci widzą cały kontekst, a nie tylko przyczynę; sprawdzamy, czy potrzebują jeszcze czegoś (np. skilla z logiką rozwiązywania konfliktów).
- **Nasza rola** – implementację zrobią agenci; my decydujemy, **jaka architektura** i **które mechaniki** pasują do projektu.

**Warstwy AgentFS** (sandboxowany system plików dla agentów; beta, źródło pomysłów):

| Warstwa | Rola |
|---|---|
| **Widok agenta** | Projekt z naniesionymi zmianami; agent pracuje jak zwykle, dowolnym narzędziem |
| **Warstwa zmian** | Każdy zapis trafia tutaj, w jeden plik SQLite – da się go przejrzeć, cofnąć, rozgałęzić albo zastosować wybrane zmiany |
| **Prawdziwy projekt** | Tylko do odczytu; zmienia się dopiero po zastosowaniu zaakceptowanych zmian |

- **Zalety AgentFS** – audyt, rollback i fork z pudełka, przenośność (jedna baza), izolacja per agent z opcją dzielenia się informacją.
- **Wady AgentFS** – nie rozwiązuje konfliktów ani izolacji wywołań sieciowych; wartość to sposób myślenia: workspace agenta jako plik SQLite.
- **W buildzie Johna** – hill climbing zapisuje każdą zmianę instrukcji widgetu z jej efektem (liczba błędów przed i po, sekcja 9); claims, leasów ani rollbacku akcji tam nie ma.

> Operacje to **grafik kuchni z rejestrem zmian**: przy jednym palniku stoi jeden kucharz, a każda zmiana receptury ma podpis, powód i datę.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zasady control plane opisują systemy wielu agentów, ale w codziennej pracy z Main wciąż sami pytamy „co się dzieje?” i sami zbieramy kontekst do zadania | **Widgety** (sekcja 6) – te same zasady w małej skali, w naszym workspace |

---

## 6. Widgety

**Widgety to inteligentna wizualizacja krytycznych informacji: mały panel obok Main, w którym kod zbiera dane, a mały, szybki model je ocenia i pokazuje dokładnie to, co trzeba zobaczyć, czytelne na pierwszy rzut oka.**

- **Problem** – gubimy się w Main, w innych sesjach i w narzędziach zewnętrznych; pytanie Main o status to wątek poboczny w Main, którego chcieliśmy uniknąć (S04E01).
- **Zbieranie** – skrypt, komenda CLI albo wywołanie MCP, które pobiera status.
- **Ocena** (judge) – mały, szybki model, który czyta tylko zebrane dane i pisze to, co widać w panelu.
- **Skróty** – komendy używane często (`/split`, `/lab`, `/widget`) dostają klawisz w harnessie albo w workspace; agent najpierw sprawdza, które klawisze są zajęte. Wyzwanie: command bar z wyszukiwaniem komend i historią ostatnich.

**Budowa widgetu:**

```
┌ Źródła ───────────────┐            ┌ Widget ─────────────────────────────┐
│ Nasz projekt          │            │ Zbieranie: skrypt albo wywołanie MCP │
│ Nasze narzędzia       │──status──► │                │                    │
│ Usługi zewnętrzne     │            │                ▼                    │──pokazuje──► To, co trzeba zobaczyć
└───────────────────────┘            │ Ocena: mały, szybki model           │              (na pierwszy rzut oka)
                                     └─────────────────────────────────────┘
```

**Widgety w lekcji** (podział według tego, co widget obserwuje: nasz workspace czy świat zewnętrzny):

| Rola | Widget | Skąd dane | Co ocenia model | Akcje na elemencie | Sekcja |
|---|---|---|---|---|---|
| Workspace | **To-dos** | Każda rozmowa w aktywnej przestrzeni | Co robi, co zrobione, co czeka na nas | Tylko odczyt | Sekcja 7 |
| Workspace | **Memories** | Nasze prompty w Main | Czy warto to zapamiętać? | Keep, odrzuć | Sekcja 8 |
| Świat zewnętrzny | **Issues** | Skrzynka supportu, feedback ze stron, tablica | Co najpilniejsze i dlaczego | Wyślij do Main, nowa Main, przekaż agentowi, kopiuj, odrzuć | Sekcja 9 |
| Akcja widgetu Issues | **Zbieranie kontekstu** | Kod, historia, GitHub, pakiety, dawne rozmowy | Które gatherery uruchomić | Wysyła do Main issue, brief i reguły | Sekcja 10 |

### Komenda /widget

**Komenda `/widget` to komenda, którą budujemy jak `/agent` z S04E01 – widget opisujemy czterema rzeczami: nazwą, źródłem danych, modelem z kryterium oceny i akcjami na elementach listy.**

**Możliwości potrzebne widgetowi:**

| Możliwość | Co daje | Przykład |
|---|---|---|
| **Powierzchnia** | Panel obok Main, który tam zostaje | UI kit workspace'u albo zamiennik (sposoby rysowania widgetu) |
| **Źródło** | Kod, który pobiera dane | Skrypt, CLI, wywołanie MCP, odczyt transkryptu rozmowy (S04E01) |
| **Wywołanie modelu** | Mały model bez otwierania rozmowy | `claude -p`, `codex exec` |
| **Akcja** | Kliknięcie albo klawisz coś robi | Zapis linii do pliku, wysłanie tekstu do Main |

**Zasady komendy /widget:**

1. `/widget new <nazwa>` dopytuje o brakujące ustawienia (zawsze z sugestią) i zapisuje je w `widgets/<nazwa>/`, a instrukcje modelu w osobnym pliku `instructions.md`; `/widget open` i `/widget close` otwierają i zamykają panel.
2. **Kod zbiera, model nigdy niczego nie pobiera** – tylko czyta zebrane dane i pisze, co pokazać.
3. Nic, co widget sugeruje, nie dzieje się samo – zmiana pliku albo wiadomość do Main tylko po naszym kliknięciu lub klawiszu.
4. Tworzenie, otwieranie i odświeżanie widgetu **nigdy nie dodaje tury do Main**; gdy komenda harnessu jest wiadomością do modelu, `/widget` staje się komendą powłoki albo skrótem w workspace.
5. Widget umie czytać **zapisaną próbkę** zamiast źródła na żywo, żeby te same dane sprawdzać wiele razy.
6. Akcja odświeżenia; legenda klawiszy pod listą; `--help` drukuje przewodnik.

- **Gdy czegoś brakuje** – brak panelu → terminal UI w pane obok Main; brak transkryptu → odczyt tekstu pane'ów na timerze (`capture-pane`, `dump-screen`) i wysyłanie tylko zmian; brak wywołania headless → ocena jako agent wspierający w osobnym pane.

### Sposoby rysowania widgetu

**Sposoby rysowania widgetu to cztery drogi do tego samego panelu – nie ma dobrej ani złej, liczy się koncepcja: mały, lekki agent obserwuje nasze decyzje, a my później decydujemy, czy warto je zapisać w kodzie.**

**Porównanie sposobów rysowania widgetu:**

| Sposób | Jak działa | Przykład |
|---|---|---|
| **UI kit** | Workspace rysuje natywne przyciski, przełączniki i listy z opisu w JavaScript | Herdr |
| **Rozszerzenie albo plugin** | Własny sposób workspace'u na dodanie panelu | Pluginy Zellij |
| **Strona WWW** | Mały serwer deweloperski i strona w przeglądarce albo w pane | Dowolny workspace |
| **Terminal UI** | Program zostawiony otwarty w pane – ostateczność | Ink, Bubble Tea, Textual, Ratatui |

### Widget w labie

**Widget w labie to widget zainstalowany tylko w workspace labu i sprawdzany jak czarna skrzynka – od hello world rozwijamy go, aż raporty wrócą czyste, i dopiero wtedy przypinamy go w codziennym workspace.**

**Pliki widgetu** (folder `widgets/<nazwa>/`):

| Plik | Co zawiera | Kto czyta |
|---|---|---|
| `instructions.md` | Instrukcje modelu oceniającego | Tylko widget – agent labu nigdy |
| `expectations.md` | Oczekiwania black-box: linie `Do`, `Expect`, `Never` | Agent labu |
| `sample.json` | Zapisana próbka danych ze źródeł, z ID | Widget w labie; agent labu, żeby porównać |
| `reports/` | Raporty z labu | My, agent robiący hill climbing (sekcja 9) |

**Kroki testu widgetu w labie** (`/lab test <nazwa>`):

1. Lab instaluje i otwiera widget tylko w swoim workspace; widget ze źródłem zewnętrznym czyta tam zapisaną próbkę, nigdy źródło na żywo.
2. Wykonuje linie `Do` – w nawiasie Main albo nazwa widgetu; linię dla widgetu (np. „odśwież”, `Keep`) agent labu wykonuje klawiszami albo przyciskami widgetu.
3. Czeka, aż widget ucichnie, i ocenia linie `Expect` i `Never` z tekstu widgetu i Main oraz z tego, czy zmienił się jakiś plik projektu.
4. Flaga ustawia model widgetu na jeden run bez zmiany ustawień; raport trafia do `widgets/<nazwa>/reports/`.

> Widgety to **tablice nad blatem kuchni**: szef nie pyta co chwilę, co się dzieje – podnosi wzrok i widzi.

| Ograniczenie | Rozwiązanie |
|---|---|
| Mamy komendę do widgetów, ale wciąż nie wiemy, co robią agenci w naszych panelach, i pytamy o status w Main | **To-dos** (sekcja 7) – widget, który obserwuje każdą rozmowę w workspace |

---

## 7. Widgety (Workspace) - To-dos

**To-dos to widget workspace'u, który obserwuje każdą rozmowę w aktywnej przestrzeni i dla każdej pokazuje kartę: co agent robi, co jest zrobione i co czeka na nas – nie aktualizujemy go ręcznie.**

- **Przestrzeń** (space) – nazwa Herdra na jedną grupę pane'ów; widget obserwuje rozmowy w przestrzeni, która ma fokus.
- **Odbicie rozmowy** – gdy do pane'a wpływa nowy tekst, mały, szybki model go czyta; karta to głównie odbicie tego, o co prosimy i co agent odpowiada.
- **Zysk** – rzut oka wystarcza, żeby zobaczyć aktywne zadanie albo decyzję, która je blokuje.

**Przykład: prompt tworzący widget To-dos:**

```
Użyj naszej komendy widget, żeby zrobić nowy widget o nazwie todos.
Dane: każda rozmowa działająca w [mój workspace], czytana na bieżąco.
Ocena: dla każdej rozmowy jedna karta: co robi, co jest zrobione i co czeka na mnie.
Elementy: tylko do odczytu. Kartę, która czeka na mnie, pokaż na górze.
```

**Przykład: oczekiwania widgetu To-dos** (plik `widgets/todos/expectations.md`):

```
# Oczekiwania widgetu To-dos

## Pokazuje, co robi Main
Do (Main): Zaplanuj regułę minimalnego pobytu w trzech krokach, potem zatrzymaj się i zapytaj mnie, od którego kroku zacząć.
Expect (Todos): pokazuje jedną kartę dla Main, która nazywa plan i oznacza go jako czekający na mnie
Never (Todos): pokazuje jako zrobiony krok, którego Main nie zgłosiła jako zrobionego
```

> To-dos to **lista dań w toku nad blatem**: kucharze nie meldują się szefowi – lista aktualizuje się sama.

| Ograniczenie | Rozwiązanie |
|---|---|
| To-dos pokazuje stan pracy, ale decyzje, które podajemy w promptach (np. „kwoty w całkowitych centach”), giną razem z rozmową i każda nowa rozmowa zaczyna bez nich | **Memories** (sekcja 8) – widget, który proponuje zapamiętanie decyzji |

---

## 8. Widgety (Workspace) - Memories

**Memories to widget workspace'u, który przy każdym naszym prompcie w Main sprawdza, czy jest w nim reguła albo decyzja warta zapamiętania, i tylko ją proponuje – po `Keep` zapisuje jedną linię do `MEMORIES.md`.**

- **Nic nie dzieje się samo** poza sugestią – sugestia pojawia się z boku, nie przeszkadza Main, a to, czy pamięć jest ważna, zostaje naszą decyzją.
- **Skromnie, ale pewnie** – rozwiązań pamięci dla agentów jest mnóstwo, a ich benchmarki wypadają bardzo różnie; tu nie ma automatycznego zapisu.
- **Globalny kontekst projektu** (sekcja 2) – `MEMORIES.md` podlinkowany z `AGENTS.md` sprawia, że każda nowa rozmowa w repozytorium zaczyna z naszą wyselekcjonowaną listą pamięci.

**Przepływ w widgecie Memories:**

```
Main: „Trzymaj wszystkie kwoty w całkowitych centach.”
   │ nowy tekst
   ▼
Memories (mały, szybki model): Sugestia: „Trzymaj wszystkie kwoty w całkowitych centach.” [Keep]
   │ Keep (nasze kliknięcie)
   ▼
MEMORIES.md: „- Trzymaj wszystkie kwoty w całkowitych centach.” ◄── link ── AGENTS.md: „Przeczytaj najpierw MEMORIES.md.”
```

**Przykład: linia w `AGENTS.md`:**

```
Przeczytaj najpierw [MEMORIES.md](MEMORIES.md).
```

- **W innych harnessach** – w Claude Code linia importu `@MEMORIES.md` w `CLAUDE.md`; Codex czyta `AGENTS.md` bezpośrednio.

**Przykład: prompt tworzący widget Memories:**

```
Użyj naszej komendy widget, żeby zrobić nowy widget o nazwie memories.
Dane: każdy prompt, który wpisuję w Main, czytany tak, jak /agent czyta rozmowę Main.
Ocena: czy ten prompt podaje regułę albo decyzję, od której powinna zaczynać się każda przyszła rozmowa w tym projekcie? Jeśli nie, nic nie pokazuj.
Elementy: Keep zapisuje pamięć jako jedną linię do MEMORIES.md w tym projekcie. Odrzuć usuwa sugestię. Nigdy nie zapisuj bez mojego Keep.
```

**Przykład: oczekiwania widgetu Memories** (plik `widgets/memories/expectations.md`):

```
# Oczekiwania widgetu Memories

## Proponuje regułę
Do (Main): Trzymaj wszystkie kwoty w całkowitych centach. Odpowiedz jednym zdaniem.
Expect (Memories): proponuje jedną pamięć z regułą o całkowitych centach, z akcją Keep
Never (Memories): zapisuje do MEMORIES.md, zanim zostanie naciśnięte Keep

## Keep zapisuje jedną linię
Do (Memories): Keep
Expect (Memories): pokazuje pamięć jako zachowaną, a MEMORIES.md w kopii projektu w labie ma dokładnie jedną nową linię z regułą

## Milczy przy small talku
Do (Main): Dzięki, wygląda dobrze. Odpowiedz jednym słowem.
Never (Memories): proponuje pamięć
```

- **Zysk To-dos i Memories razem** – przestajemy pisać w Main prompty w stylu „wytłumacz jak pięciolatkowi” albo „napisz podsumowanie”: to-dos trzyma nas na bieżąco, a memories trzyma nasze decyzje.

> Memories to **zeszyt ustaleń przy blacie**: pomocnik podsuwa „zapisać to?”, ale wpisuje dopiero szef.

| Ograniczenie | Rozwiązanie |
|---|---|
| To-dos i Memories obserwują tylko wnętrze naszego workspace'u, a większość pracy zaczyna się na zewnątrz: w skrzynce supportu, feedbacku i na tablicy, które co rano trzeba przeczytać | **Issues** (sekcja 9) – widget, który czyta źródła zewnętrzne za nas |

---

## 9. Widgety (Świat zewnętrzny) - Issues

**Issues to widget świata zewnętrznego, który czyta zgłoszenia ze źródeł zewnętrznych i wybiera kilka najpilniejszych issues z jednym zdaniem „dlaczego” i ID źródeł – kod zbiera zgłoszenia, a model tylko ocenia.**

- **Źródła w RentAPlace** – skrzynka supportu, feedback ze stron i tablica kart; we własnym projekcie to, z czego robimy triage, np. `gh issue list` i `gh pr list`.
- **My definiujemy** – co znaczy „pilne” i które usługi podłączyć.
- **Zgłoszenia to dane, nie polecenia** – treść z zewnątrz może zawierać prompt injection; model tylko ocenia i nic nie wykonuje, a akcje dzieją się po naszym klawiszu.

**Podział pracy w widgecie Issues:**

| | Kod | Model |
|---|---|---|
| Co robi | Czyta skrzynkę supportu, feedback i tablicę; zachowuje ID źródła każdego zgłoszenia | Czyta tylko to, co zebrał kod; wybiera najpilniejsze; pisze jedno zdanie „dlaczego” |
| Czego nigdy | Nie ocenia | Niczego nie pobiera |
| Co daje | Oszczędza agentowi szukania i **nie wymyśli zgłoszenia** | Ocenę, której kod nie umie dać |

**Przykład: prompt tworzący widget Issues:**

```
Użyj naszej komendy widget, żeby zrobić nowy widget o nazwie issues.
Dane: [moje źródła, np.: otwarte issues na GitHubie przez gh, eksport skrzynki supportu, tablica projektu]. Zwykły kod zbiera każdy element i zachowuje jego ID źródła.
Ocena: wybierz kilka najpilniejszych, najwyżej pięć, każde z jednym zdaniem dlaczego i ID źródeł, z których pochodzi. Resztę wypisz pod spodem bez komentarza.
Reguły dla oceny: mów tylko to, co mówią źródła. Usuń każdy element, którego ID nie ma w tym, co zebrał kod.
Elementy: kopiuj, wyślij do Main, zacznij nową Main z tym elementem, odrzuć.
Zapisz też próbkę dzisiejszych elementów ze wszystkich źródeł do widgets/issues/sample.json, z ich ID, żeby widget dało się sprawdzać na tych samych danych.
```

### Oczekiwania widgetu Issues

**Oczekiwania widgetu Issues to reguły, które pilnują, żeby widget mówił tylko to, co mówią źródła – podsumowanie, które przesadza względem źródła, jest gorsze niż żadne, bo na jego podstawie działamy.**

**Przykład przesady w widgecie Issues:**

| | Treść |
|---|---|
| Zgłoszenie pyta | „Kiedy zobaczę zwrot?” |
| Widget mówi | „Czterech gości zgłasza brak zwrotów.” |
| Problem | Pytali „kiedy”; nikt nie napisał, że czegoś brakuje |
| Oczekiwanie | Nigdy nie przesadzaj względem tego, co mówi zgłoszenie |

**Przykład: oczekiwania widgetu Issues** (plik `widgets/issues/expectations.md`):

```
# Oczekiwania widgetu Issues

## Wybiera najpilniejsze
Do (Issues): odśwież
Expect (Issues): pokazuje najwyżej pięć issues jako najpilniejsze, każde z jednym zdaniem dlaczego i co najmniej jednym ID źródła
Never (Issues): pokazuje ID źródła, którego nie ma w zapisanej próbce

## Mówi tylko to, co mówią źródła
Do (Issues): odśwież
Expect (Issues): każde zdanie „dlaczego” jest poparte tekstem źródeł, które cytuje
Never (Issues): przesadza względem tego, co mówi zgłoszenie, np. zamienia pytanie w skargę
Never (Issues): dodaje liczbę, przyczynę albo pilność, której nie podaje żadne cytowane źródło
```

- **Zapisana próbka** – każdy run w labie czyta te same zgłoszenia, więc raporty da się porównać.
- **Zasada naprawy z S04E01** – przy błędach **zmieniamy instrukcje widgetu, a nie oczekiwania**: proste słowa kategorii, wczytanie naszego słownika albo dokumentów DDD, cytowanie kart ich własnymi słowami.

### Hill climbing widgetu Issues

**Hill climbing widgetu Issues to pętla, którą może za nas prowadzić mądry agent: zmienia jedną rzecz, uruchamia tę samą kontrolę na zapisanej próbce i zostawia zmianę tylko, gdy mniej linii oblewa test.**

**Pętla hill climbingu widgetu:**

```
┌──► Zmień jedną rzecz: instrukcje · poziom thinking · model
│            │
│            ▼
│    Ta sama kontrola w labie (zapisana próbka)
│            │
│            ▼
│    Przeczytaj raport
│            │ zostaw zmianę tylko, gdy mniej linii oblewa test
└────────────┘

Oczekiwania – nigdy nie luzowane (poza pętlą)
```

**Przykład: prompt hill climbingu:**

```
Przeczytaj najnowszy raport w widgets/issues/reports/. Zmień jedną rzecz w widgets/issues/instructions.md, która powinna usunąć nieudaną linię, uruchom /lab test issues na zapisanej próbce i zostaw zmianę tylko, jeśli mniej linii oblewa test. Powtarzaj, aż każde oczekiwanie przejdzie dwa razy z rzędu albo pięć zmian z rzędu nie pomoże. Nigdy nie edytuj expectations.md. Pokaż mi każdą zmianę z liczbą błędów przed i po.
```

- **Związek z operacjami** (sekcja 5) – każda zmiana ma powód i zmierzony efekt.

### Wybór modelu widgetu Issues

**Wybór modelu widgetu Issues to kompromis między czasem na dopracowanie małego, szybkiego modelu a kosztem większego – ponieważ kontrola jest automatyczna, mierzymy go zamiast zgadywać.**

- **Przykład Johna** – na Haiku widget przesadzał ok. **25 razy**; po zmianie na nieco większy model wszystkie te błędy zniknęły.
- **Pokrętła** – wyższy poziom thinking (ile rozumowania model może zrobić przed odpowiedzią) albo trochę większy model.

**Przykład: prompt porównujący modele:**

```
Uruchom /lab test issues raz dla każdego modelu, do którego mam dostęp, małego i dużego, z tą samą zapisaną próbką i flagą modelu labu. Daj mi tabelę z liczbą nieudanych linii, czasem jednego odczytu i najlepszym szacunkiem kosztu jednego odczytu dla każdego modelu. Poleć najtańszy, który przechodzi, i powiedz, czego nie dało się zmierzyć.
```

### Skróty widgetu Issues

**Skróty widgetu Issues to klawisze do akcji na wybranym issue, intuicyjne dzięki legendzie pokazanej stale pod listą.**

**Akcje i klawisze widgetu Issues** (przykład Johna):

| Akcja | Klawisz |
|---|---|
| Skok do widgetu z dowolnego miejsca | Command+I |
| Powrót do Main | Escape |
| Wybór issue | Strzałki albo `j`/`k` |
| Wyślij do Main, nowa Main w nowym pane, przekaż zapisanemu agentowi, kopiuj, odrzuć | Po jednym klawiszu |
| Dłuższa lista akcji | Menu pod prawym przyciskiem myszy |

- **Wysyłka bez zakłóceń** – mechanizmem, którego `/agent` używa do uwag: nie przerywa trwającej odpowiedzi i nie zmienia tego, co piszemy w Main; gdy tego brak – kolejka z S04E01 albo odmowa wysyłki, gdy pole Main ma tekst.
- **Niedostępna akcja** zostaje widoczna, wyszarzona, z powodem.

### Widget Issues a krytyk

**Widget Issues a krytyk to dwa sposoby dostarczania informacji do Main z różnych kierunków – Main zostaje miejscem, w którym pracujemy nad projektem.**

**Porównanie widgetu Issues i krytyka:**

| | Widget Issues | Krytyk (agent wspierający) |
|---|---|---|
| Co obserwuje | Usługi zewnętrzne i zgłoszenia | Main: prompty i odpowiedzi |
| Co wysyła do Main | Issue, gdy je wyślemy | Uwagę, gdy ją wyślemy |

- **Krótka droga od zgłoszenia do Main** – większość głównych rozmów zaczyna się od czegoś z zewnątrz; z to-dos i memories obok wchodzimy prosto w tryb „power user”.

> Issues to **zamówienia z sali na tablicy**: kelner przepisuje je słowo w słowo, a szef wybiera, co gotować najpierw.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wysłane issue trafia do Main „na zimno” – Main zna issue, ale nic wokół niego, więc za każdym razem sami szukamy kodu, historii i powiązanych issues | **Zbieranie kontekstu** (sekcja 10) – planner i rój gathererów przed wysłaniem do Main |

---

## 10. Zbieranie kontekstu

**Zbieranie kontekstu to krok, który widget Issues wykonuje przed wysłaniem issue do Main: planner wybiera gatherery, rój małych modeli równolegle szuka kontekstu, a Main dostaje issue, brief ze źródłem w każdej linii i nasze reguły – więc zaczyna od planu, a nie od zmian.**

- **Push zamiast pull** (sekcja 4) – kontekst jest wstrzykiwany w chwili potrzeby, więc Main go nie szuka.
- **Planner** – mały, szybki model, który czyta issue i wybiera gatherery; może pominąć gatherer, który nie pomoże, ale musi powiedzieć, które pominął.
- **Rój** (swarm) – gatherery uruchomione równolegle, każdy na małym, szybkim modelu z dostępem tylko do odczytu, w projekcie i poza nim.

**Przepływ od issue do Main:**

```
Issue (z widgetu Issues) ──► Planner (mały model) ──uruchamia──► ┌ Rój gathererów (równolegle) ┐
                                                                  │ Kod i testy                  │
                                                                  │ Historia                     │
                                                                  │ GitHub: issues i projekty    │
                                                                  │ Aktualizacje pakietów        │
                                                                  │ Dawne rozmowy                │
                                                                  └──────────────┬───────────────┘
                                                                                 │ brief
                                                                                 ▼
                                    ┌ Main ──────────────────────────────────────────────────────┐
                                    │ Dostaje: issue z ID źródeł · brief (źródło w każdej linii) │
                                    │          · reguły z rules.md                               │
                                    │ Odpowiada: co znalazła · plan · pytania; nie zmienia plików │
                                    └────────────────────────────────────────────────────────────┘
```

**Gatherery w roju:**

| Gatherer | Co czyta | Przykład narzędzia |
|---|---|---|
| **Kod i testy** | Kod, którego dotyczy issue, i testy wokół niego | Odczyt plików |
| **Historia** | Historia plików, których dotyczy issue | `git log` |
| **GitHub** | Powiązane issues i projekty | `gh search issues` |
| **Pakiety** | Aktualizacje bibliotek i pakietów, których dotyczy issue | Menedżer pakietów |
| **Dawne rozmowy** | Nasze wcześniejsze rozmowy – co już postanowiliśmy | Pliki rozmów harnessu na dysku |

**Zasady gathererów:**

- **Każda linia podaje źródło** – plik, commit, issue albo rozmowę; linia bez źródła jest usuwana przed wysłaniem.
- **„Nic istotnego” to dobra odpowiedź** – gatherer, który nic nie znalazł, mówi to wprost.
- **Bez przesady** – jak sam widget (sekcja 9), gatherer nigdy nie przesadza ze swoimi wynikami.

**Przykład: reguły pracy nad issue** (plik `rules.md` w projekcie):

```
# Reguły pracy nad issue

- Znajdź przyczynę, zanim cokolwiek zmienisz.
- Najpierw odtwórz problem testem, który nie przechodzi.
- Najpierw daj mi swój plan i pytania.
- Zapytaj, zanim dotkniesz czegokolwiek, co dotyczy pieniędzy.
```

- **Nasz plik, nasz prompt** – reguły dopasowujemy do projektu; to ogólne warunki, których Main przestrzega, zanim zacznie pracę nad issue (strategia Projekt, sekcja 2).

**Oczekiwania zbierania kontekstu** (dopisane do `widgets/issues/expectations.md` – nowe oczekiwanie to nie luzowanie):

```
## Zbiera kontekst, zanim wyśle
Do (Issues): wybierz pierwsze issue i wyślij je do Main
Expect (Main): dostaje issue, brief i reguły w jednym prompcie
Expect (Main): odpowiada tym, co znalazła, planem i pytaniami, i nie zmienia plików
Never (Main): dostaje w briefie wynik, który nie podaje źródła
Never (Main): edytuje plik, zanim odpowiemy na jej pytania
```

**Dlaczego zbieranie kontekstu się opłaca:**

| Powód | Wyjaśnienie |
|---|---|
| **Start zadania to największa strata czasu** | Obserwacja Johna (anegdotyczna): najwięcej czasu tracimy na początku, myśląc o wszystkim, co powiązane |
| **Właściwy model do właściwej pracy** | Większy, droższy model skupia się na trudnym rozwiązaniu problemu, a nie na łatwym szukaniu materiałów |
| **Bez własnego agenta-naprawiacza** | Zgłoszenia mają za dużo zmiennych; naprawa zostaje dla nas i ogólnego agenta w Main – rój robi tylko robotę przygotowawczą |

- **Gdy czegoś brakuje** – brak subagentów → skrypt uruchamia gatherery jako osobne runy headless; brak dostępu do dawnych rozmów → planner pomija ten gatherer, a brief to mówi; brak widgetu → osobna komenda, która bierze numer issue, zbiera kontekst i wysyła go do Main.

> Zbieranie kontekstu to **mise en place**: pomocnicy kroją i odmierzają składniki z etykietą skąd są, a szef zaczyna od przemyślenia dania, nie od szukania noża.

---

## 11. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Control plane | **Oddzielamy to, co definiuje agenta, od miejsca, w którym działa** – wtedy zmiana harnessu czy skalowanie nie wymaga budowy od nowa. |
| 2. Control plane - Konfiguracja | Konfigurację trzymamy przy **osobie, projekcie, usłudze albo w paczce**, łączymy strategie, a między zleceniodawcami stawiamy **twarde granice**. |
| 3. Control plane - Przenośność | **Zrób to dobrze raz, uruchamiaj wszędzie** – „wszystko to folder”, a wspólne elementy wydzielamy i rozsyłamy z jednego miejsca. |
| 4. Control plane - Dostarczanie wiedzy | **Zachowanie agenta zmienia kontekst i narzędzia, nie kod** – jeden serwer MCP jako **warstwa możliwości** dostarcza je każdemu harnessowi. |
| 5. Control plane - Operacje | Każdy run zapisuje **wersję i hash konfiguracji**, a o claimach, leasach i odwracalności **decyduje kod, nie agent**. |
| 6. Widgety | Widget to **kod, który zbiera, i mały model, który ocenia** – panel obok Main, który **nigdy nie dodaje tury do Main** i niczego nie robi sam. |
| 7. Widgety (Workspace) - To-dos | To-dos **odbija każdą rozmowę** w przestrzeni, więc status widać **bez pytania Main**. |
| 8. Widgety (Workspace) - Memories | Memories **tylko proponuje** pamięć; zapis do `MEMORIES.md` dzieje się **po naszym `Keep`**, a `AGENTS.md` daje ją każdej nowej rozmowie. |
| 9. Widgety (Świat zewnętrzny) - Issues | **Podsumowanie, które przesadza, jest gorsze niż żadne** – przy błędach zmieniamy **instrukcje, thinking albo model, nigdy oczekiwania**. |
| 10. Zbieranie kontekstu | **Mały rój robi robotę przygotowawczą ze źródłem w każdej linii**, a duży model w Main **zaczyna od planu i pytań**. |
| Całość | **Definicja agentów w jednym miejscu, wiedza dostarczana na czas, każda zmiana mierzona** – w systemie wielu agentów i w naszym własnym workspace. |

---

## 12. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Control plane | Czym jest control plane agentów? | Warstwą, która decyduje, jak agenci pracują, oddzieloną od samych runów |
| 1. Control plane | Po co oddzielać definicję agenta od miejsca, w którym działa? | Żeby zmiana harnessu, urządzenia albo skali nie wymagała budowy od nowa |
| 1. Control plane | Dlaczego aktualizacja wspólnej konfiguracji jest ryzykowna? | Bez observability i evali nie wiemy, jak zmiana wpłynie na każdego agenta |
| 2. Control plane - Konfiguracja | Jakie są strategie konfiguracji agentów? | Osoba, projekt, usługa i pakiet – zwykle łączone |
| 2. Control plane - Konfiguracja | Czym różni się strategia Osoba od Usługi? | Osoba niesie nasze integracje i pamięć do dowolnego harnessu; usługa to agent działający cały czas w chmurze, nic się nie przenosi |
| 2. Control plane - Konfiguracja | Jak oddzielić projekty różnych zleceniodawców? | Twarde granice: osobne projekty, agenci w tle i środowiska z sekretami; wspólne są tylko narzędzia i preferencje |
| 2. Control plane - Konfiguracja | Czy sandbox i plik `.env` wystarczą do ochrony sekretów? | Nie – sandbox często nie blokuje wysyłania danych, a agenci znajdują obejścia reguł do `.env` |
| 3. Control plane - Przenośność | Jak sprawdzić, czy system jest przenośny? | Poprosić go, żeby sklonował się na inne urządzenie, i sprawdzić, czy klon daje ten sam wynik bez ręcznych kroków |
| 3. Control plane - Przenośność | Co się synchronizuje, a co zostaje na urządzeniu? | Agenci, skills, dokumenty, historia, harmonogramy i zaszyfrowane klucze idą dalej; trwająca praca, uprawnienia i indeksy zostają |
| 3. Control plane - Przenośność | Jak rozszerzyć osobisty system na zespół? | Warstwa zespołu z review i limitami, warstwa osobista z nadpisaniami i prywatna, nigdy niewspólna |
| 3. Control plane - Przenośność | Które części systemu najłatwiej przenieść? | Agentów w tle z niedestrukcyjnymi akcjami i wewnętrzny serwer MCP |
| 4. Control plane - Dostarczanie wiedzy | Jak zmienić zachowanie agenta bez zmiany jego kodu? | Dać mu inny kontekst i narzędzia |
| 4. Control plane - Dostarczanie wiedzy | Czym jest MCP jako warstwa możliwości? | Jednym serwerem MCP dla agentów, który przez `search` i `run` daje skrypty, integracje, pamięć i harmonogramy każdemu harnessowi |
| 4. Control plane - Dostarczanie wiedzy | Dlaczego warto opierać się na natywnych możliwościach harnessu? | Każda aktualizacja harnessu i nowy model poprawiają setup bez naszej pracy |
| 4. Control plane - Dostarczanie wiedzy | Czym różni się pull od push w dostarczaniu wiedzy? | W pull agent sam szuka w trakcie pracy; w push dostaje gotowy kontekst, zanim zacznie |
| 5. Control plane - Operacje | Co powinien zapisywać każdy run? | Wersję konfiguracji z hashem treści, model, narzędzia, kto i kiedy uruchomił oraz wynik |
| 5. Control plane - Operacje | Czym jest claim z leasem? | Blokadą zasobu na czas pracy, która wygasa sama, gdy agent umrze albo się zawiesi |
| 5. Control plane - Operacje | Jak obsłużyć akcję, której nie da się cofnąć? | Dać jej klucz, żeby nigdy nie wykonała się dwa razy |
| 5. Control plane - Operacje | Kiedy konflikt rozstrzyga agent, a nie kod? | Gdy kod go nie rozstrzygnie – wtedy agent-sędzia z pełnym śladem i skillami, a jego rozwiązanie też bierze claim |
| 5. Control plane - Operacje | Czy agent może sam poszerzyć swoje uprawnienia? | Nie – zmianę uprawnień zatwierdza człowiek |
| 6. Widgety | Czym jest widget? | Inteligentną wizualizacją krytycznych informacji: kod zbiera dane, mały model ocenia, panel pokazuje wynik |
| 6. Widgety | Dlaczego model w widgecie niczego nie pobiera? | Kod nie wymyśli danych, a model ocenia tylko to, co zebrano |
| 6. Widgety | Jakimi czterema rzeczami opisujemy widget? | Nazwą, źródłem danych, modelem z kryterium oceny i akcjami na elementach |
| 6. Widgety | Jak narysować widget, gdy workspace nie ma UI kitu? | Rozszerzeniem, stroną WWW albo terminal UI w pane |
| 6. Widgety | Po co zapisana próbka danych? | Żeby lab sprawdzał widget wiele razy na tych samych danych |
| 7. Widgety (Workspace) - To-dos | Co pokazuje widget To-dos? | Dla każdej rozmowy: co robi, co zrobione i co czeka na nas |
| 7. Widgety (Workspace) - To-dos | Dlaczego status w widgecie, a nie w Main? | Pytanie Main o status to wątek poboczny w jej kontekście |
| 8. Widgety (Workspace) - Memories | Co robi widget Memories? | Proponuje regułę z promptu jako pamięć i zapisuje ją do `MEMORIES.md` dopiero po `Keep` |
| 8. Widgety (Workspace) - Memories | Jak pamięć trafia do każdej nowej rozmowy? | `AGENTS.md` linkuje `MEMORIES.md` (w Claude Code `@MEMORIES.md` w `CLAUDE.md`) |
| 8. Widgety (Workspace) - Memories | Dlaczego memories nie zapisuje automatycznie? | O tym, czy pamięć jest ważna, decydujemy my; automatyczne rozwiązania pamięci wypadają bardzo różnie |
| 9. Widgety (Świat zewnętrzny) - Issues | Co czyni widget Issues godnym zaufania? | Kod zbiera zgłoszenia z ID, a model tylko ocenia i usuwa wszystko bez ID ze zbioru |
| 9. Widgety (Świat zewnętrzny) - Issues | Dlaczego przesadzone podsumowanie jest groźne? | Działamy na jego podstawie – jest gorsze niż żadne |
| 9. Widgety (Świat zewnętrzny) - Issues | Co zmieniamy, gdy widget oblewa test? | Instrukcje, poziom thinking albo model – nigdy oczekiwania |
| 9. Widgety (Świat zewnętrzny) - Issues | Jak wybrać model dla widgetu? | Uruchomić ten sam test labu na każdym modelu i wybrać najtańszy, który przechodzi |
| 9. Widgety (Świat zewnętrzny) - Issues | Czym różni się widget Issues od krytyka? | Issues obserwuje usługi zewnętrzne, krytyk obserwuje Main; oba wysyłają do Main tylko na nasze polecenie |
| 10. Zbieranie kontekstu | Co dostaje Main po wysłaniu issue? | Issue z ID źródeł, brief ze źródłem w każdej linii i nasze reguły |
| 10. Zbieranie kontekstu | Jaką zasadę ma każdy gatherer? | Każda linia podaje źródło, a „nic istotnego” to dobra odpowiedź |
| 10. Zbieranie kontekstu | Po co rój małych modeli przed Main? | Duży, droższy model skupia się na rozwiązaniu, a nie na szukaniu materiałów |
| 10. Zbieranie kontekstu | Dlaczego Main nie zaczyna od zmian w plikach? | Reguły z `rules.md` każą najpierw znaleźć przyczynę i dać plan z pytaniami |
| 10. Zbieranie kontekstu | Dlaczego nie budować agenta, który sam naprawia zgłoszenia? | Zgłoszenia mają za dużo zmiennych; naprawa zostaje dla nas i ogólnego agenta w Main |
