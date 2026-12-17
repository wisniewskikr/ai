# Szablon promptu: interview

Prompt do tworzenia notatki "interview" z jednej lekcji kursu. Każda lekcja ma dwa pliki źródłowe: transkrypcję filmu i tekst lekcji. Prompt łączy oba pliki w jedną krótką bazę wiedzy przed interview. Działa jak foremka do ciastek: za każdym razem daje ten sam kształt.

Razem z promptem podajemy trzy informacje:

| Parametr | Znaczenie | Przykład |
|---|---|---|
| `<PLIK_FILM>` | ścieżka do transkrypcji filmu | `s01e02/s01e02-transcript.md` |
| `<PLIK_TEKST>` | ścieżka do tekstu lekcji | `s01e02/s01e02-<tytul-lekcji>.md` |
| `<PLIK_DOCELOWY>` | nazwa pliku docelowego, tworzonego w tym samym folderze co pliki źródłowe | `s01e02-interview.md` |

| Krok | Co zrobić |
|---|---|
| 1 | Skopiuj prompt poniżej |
| 2 | Zamień `<PLIK_FILM>`, `<PLIK_TEKST>` i `<PLIK_DOCELOWY>` na właściwe nazwy |
| 3 | Wklej prompt do Claude Code |

Przykład dla lekcji S01E01:

| Rola | Plik |
|---|---|
| Film (input) | [s01e01-transcript.md](./s01e01/s01e01-transcript.md) |
| Tekst (input) | [s01e01-mechanics-behind-generative-ai.md](./s01e01/s01e01-mechanics-behind-generative-ai.md) |
| Wzorzec (output) | [s01e01-interview.md](./s01e01/s01e01-interview.md) |

---

## Prompt

```
Plik film: <PLIK_FILM>
Plik tekst: <PLIK_TEKST>
Plik docelowy: <PLIK_DOCELOWY>

Na podstawie obu plików źródłowych stwórzmy plik docelowy w języku polskim. Plik docelowy zapisujemy w tym samym folderze, w którym leżą pliki źródłowe.

Zasady ogólne:
* Nie używajmy skila "/wisniewk-doc-rules"
* Przeczytajmy oba pliki w całości przed pisaniem. Wzorcem formatu, stylu i poziomu szczegółowości jest plik docs-pl/mega/s01e01/s01e01-interview.md – przeczytajmy go przed pisaniem
* Łączymy oba źródła w jedną spójną całość, uporządkowaną tematami, a nie źródłami. Nie piszemy, z którego pliku pochodzi informacja
* Film zwykle pokazuje mechanikę na demo (np. ChatML, pętla agenta), a tekst daje szerszy przegląd (np. ograniczenia, dostawcy, harness). Bierzemy z obu to, co kluczowe
* Gdy źródła podają różne liczby, wybieramy wartość bardziej ogólną lub podajemy zakres
* Zostawiamy tylko kluczowe elementy warte zapamiętania. Szczegóły można doczytać w plikach źródłowych
* Zasada "mniej znaczy lepiej": tylko kluczowe pojęcia z krótkimi, ale jasnymi definicjami
* Dokument ma pomóc szybko przypomnieć sobie wiedzę przed interview albo przed implementacją własnego projektu z agentami AI
* Można dodać pojęcia spoza źródeł, jeśli są ściśle związane z tematem, często padają na interview i domykają obraz (np. prompt injection przy ograniczeniach modelu). Dodajemy je oszczędnie i tylko pewną wiedzę
* Bez linków do zewnętrznych materiałów, figur i przykładów z repozytorium kursu

Logika dokumentu (NAJWAŻNIEJSZA ZASADA):
* Sensowne ułożenie sekcji jest ważniejsze niż kompletność treści. Dokument ma być jedną historią, a nie listą tematów
* Dlaczego historia: człowiek łatwiej zapamiętuje historię niż suche fakty. Gdy sekcje tworzą logiczny ciąg, przed interview wystarczy przypomnieć sobie ten ciąg, a szczegóły same wracają
* Najpierw ogólny obraz, potem szczegóły: sekcje wcześniejsze dają podstawy, a sekcje późniejsze z nich korzystają
* Każda sekcja wynika z poprzedniej: odpowiada na pytanie albo problem, który zostawiła poprzednia sekcja. Typowe przejścia:
  * pojęcie → jego elementy (np. Model → Wejście, Wyjście)
  * ograniczenie → rozwiązanie (np. Ograniczenia → Rozwiązania ograniczeń)
  * część → całość, która ją obudowuje (np. Model → Harness → Agent)
  * przegląd → warianty (np. Strategie narzędzi → Function calling, Dispatcher, Tool search, Code mode)
* Łańcuch wariantów ("każdy kolejny łata słabość poprzedniego") tworzą tylko warianty, które działają na tej samej osi, czyli odpowiadają na to samo pytanie. Wariant z innej osi (np. decision models zawężają, gdzie szukać, a grep, semantic search i hybrid search dopasowują dokumenty) nie trafia do środka łańcucha:
  * stawiamy go przed łańcuchem albo po nim, tak żeby przejście do niego i od niego miało prawdziwy powód (np. "Hybrid search → Decision models": wyniki są trafne, ale eksploracja nadal kosztuje)
  * w jego sekcji jednym punktem mówimy, na czym polega inna oś i jak wariant łączy się z resztą (np. "może stać przed każdą metodą wyszukiwania")
  * wariant łączący inne (np. hybrid search) wymienia w tezie, które warianty łączy, żeby było jasne, czego nie obejmuje
* Przed pisaniem zaplanujmy szkielet (tylko w myślach, nie zapisujemy go w pliku docelowym):
  1. Wypiszmy kandydatów na sekcje
  2. Dla każdej sekcji odpowiedzmy: dlaczego ta sekcja jest w dokumencie? Jak pomaga zrealizować cel wykładu i czy padnie o nią pytanie na interview? Sekcję bez dobrej odpowiedzi usuwamy albo łączymy z inną
  3. Dla każdej sekcji odpowiedzmy: dlaczego stoi właśnie w tym miejscu? Co z poprzedniej sekcji jest potrzebne, żeby ją zrozumieć, i do czego prowadzi następna?
  4. Rozważmy co najmniej dwie inne kolejności sekcji (np. od problemu do rozwiązania, od części do całości, w kolejności przepływu danych). Porównajmy je i wybierzmy tę, w której najmniej sekcji odwołuje się do pojęć wyjaśnionych dopiero później
  5. Dopiero potem piszemy treść
* Szkielet opisujemy jedną analogią z kilku ogniw, która pokazuje drogę przez cały dokument. Wzorzec: **silnik** (model) → **samochód** (harness) → **kierowca w trasie** (agent z narzędziami). Analogia trafia do sekcji "Opis"
* Powiązania między sekcjami są widoczne w tekście:
  * sekcja przeglądowa wymienia swoje podsekcje z odwołaniami "(sekcja N)"
  * tabela ograniczeń kończy się rozwiązaniem, które wskazuje kolejną sekcję
  * późniejsze sekcje odwołują się do wcześniejszych zamiast powtarzać treść
* Kolejność sekcji nie musi odpowiadać kolejności w plikach źródłowych. Możemy ją zmienić, ale nie musimy: zostawiamy kolejność ze źródeł, jeśli już tworzy logiczny ciąg, a zmieniamy ją, jeśli inna kolejność daje spójniejszą historię

Struktura dokumentu (w tej kolejności):
1. Tytuł: "# <identyfikator z nazwy pliku, np. S01E02> – <temat lekcji po polsku>"
2. "## Spis treści": lista odnośników do wszystkich sekcji (#opis, #słownik-pojęć, #1-nazwa, #2-nazwa---podsekcja, ...)
3. "## Opis":
   * jedna linia "**Cel wykładu:** ..." (jedno zdanie)
   * cytat "> ..." z analogią szkieletu (patrz "Logika dokumentu"), która pokazuje drogę przez sekcje (np. "Najpierw **silnik** (model, sekcje 1–5), potem **samochód** (harness, sekcja 6), na końcu **kierowca w trasie** (agent z narzędziami, sekcje 7–17).")
   * bez listy przejść między sekcjami: logiczny porządek widać w kolejności sekcji, ich tezach i odwołaniach "(sekcja N)"
4. "## Słownik pojęć": numerowana lista kluczowych pojęć używanych w całym dokumencie, żeby żadna sekcja nie korzystała z pojęcia, którego czytelnik jeszcze nie zna:
   * każdy punkt ma postać "N. **Pojęcie** (ewentualnie oryginalna nazwa) – krótka definicja w jednym zdaniu – sekcja N." (np. "3. **Trace** – zapis jednego przebiegu krok po kroku: wywołania modelu, tool calle, ich wejścia i wyniki, koszt i czas – sekcja 2.")
   * odwołanie "– sekcja N" wskazuje sekcję, która opisuje pojęcie szczegółowo; pojęcie używane w kilku miejscach może wskazać kilka sekcji (np. "używany jako sędzia w evalach (sekcja 9) i jako guardrail (sekcja 15)"); pojęcie bez własnej sekcji (np. kontekst, kontrola deterministyczna) zostaje bez odwołania
   * trafiają tu pojęcia, które pojawiają się w kilku sekcjach albo przed swoją sekcją szczegółową, oraz pojęcia spoza źródeł, które domykają obraz (np. prompt injection). Nie przepisujemy tu wszystkich definicji z sekcji: zwykle 8–15 pojęć
   * pojęcia idą w kolejności, w jakiej pojawiają się w dokumencie, a pojęcia ogólne (np. kontekst, przebieg) przed tymi, które z nich korzystają
   * definicja w słowniku jest krótsza niż w sekcji szczegółowej i nie może jej przeczyć; sekcja szczegółowa rozwija definicję ze słownika, a nie powtarza jej słowo w słowo
   * lista nie ma pogrubionego podpisu, bo jego rolę pełni nagłówek (jak w spisie treści)
5. Sekcje merytoryczne "## N. <Nazwa>":
   * numerowane, z krótkimi nazwami (1–3 słowa)
   * ułożone zgodnie z zasadą "Logika dokumentu": od ogólnego obrazu do szczegółów, każda sekcja wynika z poprzedniej
   * duży temat dzielimy na sekcję przeglądową "## N. <Temat>" i sekcje szczegółowe "## N+1. <Temat> - <Wariant>" (np. "## 8. Strategie narzędzi", "## 9. Strategie narzędzi - Function calling")
   * gdy warianty jednego tematu dzielą się na grupy, nazwę grupy dodajemy w nawiasie: "## N+1. <Temat> (<Grupa>) - <Wariant>" (np. "## 5. Personalizacja (Wiedza) - AGENTS.md", "## 10. Personalizacja (Działanie) - Narzędzia")
   * sekcja przeglądowa zawiera tabelę porównawczą wszystkich wariantów z odwołaniami "(sekcja N)". Tabela wymienia też powiązane elementy opisane w sekcjach bez jej prefiksu (np. narzędzia i subagenty w tabeli personalizacji)
   * tabela przeglądowa wymienia rodzaje elementów, a nie sposoby ich dostarczania (np. "Narzędzia", a nie "CLI / MCP"; "Hooki", a nie "Hooki, rozszerzenia"). Nazwa wiersza jest taka sama jak nazwa sekcji, do której prowadzi "(sekcja N)". Kanały dostarczania (np. MCP, pluginy) opisujemy w punkcie pod tabelą albo w sekcji szczegółowej
   * gdy warianty dzielą się na grupy, tabela przeglądowa ma kolumnę "Rola" z nazwą grupy, a wiersze idą według grup, w kolejności sekcji
   * spójność wariantów: każdy wariant z tabeli przeglądowej ma własną sekcję szczegółową, nawet krótką (teza, kilka definicji, przykład, tabela przejścia do kolejnej sekcji). Nie zostawiamy wariantów opisanych tylko w tabeli. Gdy źródła mówią o wariancie mało, sekcję uzupełniamy oszczędnie pewną wiedzą (patrz "Zasady ogólne")
   * temat i grupę nadajemy według roli w historii, a nie według cech technicznych (np. skill i subagent to podobne pliki, ale skill daje wiedzę, a subagent działa, więc trafiają do różnych grup). Sekcja przeglądowa krótko podaje kryterium podziału na grupy
   * nazwa podsekcji "### <Nazwa>" zawiera pełną nazwę tematu sekcji, żeby była zrozumiała bez nagłówka sekcji (np. w "## 17. Osobista baza wiedzy": "### Skill osobistej bazy wiedzy", a nie "### Skill bazy wiedzy"; "### Układ osobistej bazy wiedzy", a nie "### Układ bazy"). Ta sama zasada dotyczy nazw sekcji, które rozwijają temat poprzedniej (np. "## 3. Warstwy naprawy systemu wiedzy", a nie "## 3. Warstwy naprawy")
   * w sekcji można użyć podsekcji "### <Nazwa>", każda z własną pogrubioną tezą ułożoną według tego samego schematu co teza sekcji: "<Nazwa> to ..." + ewentualnie najważniejsza informacja podsekcji (np. "### Request" → "**Request to wywołanie narzędzia przez model ... – schemat pilnuje kształtu wywołania, ale ...**"). Gdy tytuł podsekcji nie jest nazwą pojęcia, teza wyjaśnia, co oznacza tytuł (np. "### Jak pisać skills" → "**Dobrze napisany skill to ...**", "### Skills vs subagenty" → "**Skills vs subagenty to wybór, czy ...**")
   * spójność podsekcji: gdy choć jeden element tabeli w sekcji (np. mechanizm, źródło, zasada) ma własną podsekcję "### <Nazwa>", własną podsekcję dostają też wszystkie pozostałe elementy tej tabeli, nawet krótką (teza i jedno zdanie). Podsekcje idą w kolejności wierszy tabeli (np. tabela "Single entry point, Harmonogramy, Zdarzenia" → trzy podsekcje, a nie tylko "### Zdarzenia w utrzymaniu bazy wiedzy")
6. "## N. Wnioski": tabela | Sekcja | Wniosek |, gdzie wniosek to jedno zdanie z pogrubionymi kluczowymi słowami; kolumna "Sekcja" ma postać "N. Nazwa", zakres "8–12. Nazwa" albo "Całość"
7. "## N. Pytania": tabela | Sekcja | Pytanie | Krótka odpowiedź |, czyli typowe pytania z interview, z odpowiedziami w jednym zdaniu; po kilka pytań do każdej sekcji merytorycznej, w kolejności sekcji

Format każdej sekcji merytorycznej:
* Pierwsza linia to pogrubiona teza sekcji w jednym zdaniu, ułożona według schematu: **wyjaśnienie tytułu sekcji + ewentualnie najważniejsza informacja tej sekcji** (np. "**Personalizacja harnessu to dopasowanie harnessu do nas i projektu tak, żeby sam dawał agentowi potrzebny kontekst – podstawowym budulcem są pliki tekstowe.**", "**Ograniczenia kontekstu to powody, przez które model nie używa tego, co ma w kontekście – prompt to nie program wykonywany linia po linii.**")
  * teza zaczyna się od nazwy z tytułu: "<Nazwa> to ..."; w sekcji "<Temat> - <Wariant>" wyjaśniamy wariant w odniesieniu do tematu (np. "## 2. Kontekst - Ograniczenia" → "Ograniczenia kontekstu to ...")
  * definicje pod tezą nie powtarzają wyjaśnienia tytułu, tylko je rozwijają
* Definicje zapisujemy jako "- **Pojęcie** – krótka definicja"
* Porównania, warianty, role, ograniczenia zapisujemy w tabelach. Typowe tabele:
  * porównanie wariantów: | | Wariant A | Wariant B | z wierszami np. "W kontekście", "Koszt kontekstu", "Wdrożenie", "Ryzyko"
  * kolumny i wiersze, jeśli to możliwe, szeregujemy od ogółu do szczegółu (np. "Control plane" przed "Harness", bo control plane obejmuje wiele harnessów)
  * ograniczenia: | Ograniczenie | Przyczyna | Rozwiązanie |
  * rozwiązania: | Rozwiązanie | Jak działa | Na jakie ograniczenie (sekcja N) |
  * na końcu sekcji szczegółowej: | Ograniczenie | Rozwiązanie |, które prowadzi do kolejnej sekcji
  * ograniczenie opisuje konkretną sytuację, którą rozwiązanie naprawia, a nie regułę ogólną. Nie piszemy "zawsze" ani zdań w stylu "X żyje w Y", gdy X może być też gdzie indziej. Gdy element ma kilka możliwych miejsc lub źródeł, ograniczenie mówi, w którym przypadku występuje (np. "Gdy narzędzie pochodzi z serwera MCP, a skill leży w plikach harnessu, ...", a nie "Skill żyje w harnessie, a narzędzie na serwerze MCP"), a definicja pojęcia wymienia możliwe miejsca (np. "**Miejsce skilla** – zwykle pliki w harnessie; może go też wystawić serwer MCP")
* Procesy krok po kroku zapisujemy jako listę numerowaną
* Każda tabela, lista (punktowana i numerowana) i diagram ma nad sobą krótki pogrubiony podpis zakończony dwukropkiem, który mówi, co pokazuje (np. "**Cykl życia zadania:**", "**Role w układzie koordynator–workery:**"). Czytelnik ma od razu wiedzieć, czym jest element, bez domyślania się z kontekstu. Wyjątek: listy w "## Spis treści" i "## Słownik pojęć" nie mają podpisu, bo jego rolę pełni nagłówek
* Formaty, komendy i przykłady zapisujemy w blokach kodu z krótkim podpisem (np. "**Przykład: lista narzędzi, pytanie, tool call i odpowiedź** (format Qwen, ChatML):")
* Jeden blok kodu = jeden przykład. Różnych rzeczy (np. drzewa folderów i zawartości pliku) nie łączymy w jednym bloku, tylko dajemy każdej osobny blok z własnym podpisem. Gdy blok pokazuje fragment pliku, podpis mówi, z którego pliku pochodzi (np. "**Przykład: metadane skilla** (początek pliku `full-send/SKILL.md`):")
* Powiązane przykłady muszą być ze sobą spójne: komentarz, nazwa folderu czy opis w jednym przykładzie nie może przeczyć treści drugiego (np. folder `universal/` z komentarzem "wszędzie", a w metadanych skilla zawężenie do trzech harnessów)
* Przykłady pokazujemy tak, jak widzi je model (np. ChatML), a w powiązanych sekcjach używamy tego samego przykładu (np. pytanie "Jaki jest mój e-mail?"), żeby łatwo porównać warianty
* Proste diagramy przepływu rysujemy w blokach kodu (np. "User ↔ Harness ↔ Serwer API ↔ Model")
* Diagram osi czasu (np. instancje na harmonogramie) ma równą skalę: każdy odstęp na osi oznacza ten sam czas, a paski zaczynają się i kończą dokładnie pod swoimi godzinami. Wiersze różnych uczestników oddzielamy przerywaną linią `┄┄┄`, a adnotacje (np. "▲ czyta wspólne pliki") stoją w bloku tego uczestnika, który wykonuje daną czynność
* Diagram torów (swimlane, np. kroki procesu rozpisane na człowieka, agenta i tło) ma tory oddzielone przerywaną linią `┄┄┄`, z nazwą toru na początku jego pierwszego wiersza. Gdy dokument wcześniej nazwał etapy procesu (np. produce, package, release, learn), etapy są nagłówkami kolumn. Każdy krok stoi w torze tego, kto go wykonuje. Blokadę rysujemy przy tym, kogo blokuje (np. strzałka agenta zatrzymuje się na ścianie `═══✗═══ kod` pod krokiem człowieka), a nie przy kroku, który może wykonać ktoś inny
* Strzałka w diagramie mówi, kto co uruchamia i komu oddaje wynik, więc musi wychodzić od tego elementu, który naprawdę to robi według tekstu. Gdy jeden element steruje pozostałymi (np. lead agent uruchamia obie fale researchu), strzałki wychodzą od niego i do niego wracają, a nie łączą sterowanych elementów między sobą (np. strzałka spod agenta z fali 1 do fali 2 sugeruje, że to ten agent uruchamia falę 2)
* Każda strzałka i linia w diagramie kończy się na konkretnym elemencie, a nie w pustym miejscu (np. "Człowiek ─ ─ przypadki brzegowe ─ ─►" bez celu). Element, który działa na kilka elementów naraz (np. playbook sterujący wszystkimi etapami), łączymy z nimi wszystkimi klamrą (`└──┴──┬──┴──┘`), a nie jedną strzałką, która przez wyrównanie trafia pod jeden z nich. Gdy podpis diagramu nazywa jakiś element (np. "agenci publikacji"), ten element jest na diagramie widoczny (np. ramka z nazwą, znacznik `●` przy etapie z legendą)
* Najważniejszą myśl sekcji wyróżniamy cytatem "> ...". Krótka analogia z życia ułatwia zapamiętanie (np. "jak foremka do ciastek: pilnuje kształtu, nie smaku")
* Konkretne przykłady i liczby z materiału zostawiamy, jeśli ułatwiają zapamiętanie (np. "say hi" ≈ 21 000 tokenów)
* Odwołania do innych sekcji zapisujemy jako "(sekcja N)" lub "(sekcje N–M)", bez powtarzania treści
* Terminy techniczne zostawiamy w oryginale (np. harness, tool call), a nazwy kodu, ról, narzędzi i plików zapisujemy w `backtickach`
* Jeden termin = jedno znaczenie w całym dokumencie. Gdy źródło używa tego samego słowa w dwóch sensach (np. "worker" jako rodzaj instancji subagenta i "worker" jako rola wykonawcy w hierarchii), jedno znaczenie zostawiamy pod tym słowem, a drugie nazywamy inaczej (np. "Wykonawca"), także w diagramach, wnioskach i pytaniach. Gdy oba pojęcia się łączą, definicja wyjaśnia związek (np. "**Wykonawca** – ...; to subagent albo worker (sekcja 4)")
* Słowo, które w różnych kontekstach znaczy co innego (np. onboarding użytkownika w produkcie i onboarding pracownika w firmie), zawsze zapisujemy z określeniem, o kogo lub o co chodzi (np. "onboarding użytkownika", "onboarding pracownika"), a nie samo słowo. Robimy tak w całym dokumencie, także w nagłówkach, słowniku, cytatach, wnioskach i pytaniach, nawet gdy dokument używa tylko jednego znaczenia
* Proces i jego krok mają osobne definicje, które pokazują związek między nimi (np. "**Handoff** – moment przekazania zadania z kontekstem; jeden krok delegowania" i "**Delegowanie** – decyzja i kontrakt, które obudowują handoff"). Nie definiujemy ich tymi samymi słowami i nie używamy jednego zamiast drugiego, także we wnioskach i pytaniach (np. "Dobry handoff to kontrakt", gdy kontraktem jest delegowanie)
* Role protokołów zawsze nazywamy pełną nazwą (np. "klient MCP", "serwer MCP", a nie samo "klient", "serwer"), także w tabelach, diagramach, wnioskach i pytaniach. Samo "klient" czy "serwer" myli się z innymi znaczeniami (np. klient sklepu, serwer API) i sugeruje, że klient MCP to osobny agent, a nie komponent hosta
* Treść przykładów w języku naturalnym tłumaczymy na polski: prompty, instrukcje w plikach `SKILL.md`, opisy w metadanych, dobre i złe przykłady (np. "Bad:" / "Good:" → "Źle:" / "Dobrze:"). W oryginale zostawiamy identyfikatory (np. `name: full-send`, nazwy skilli, komend i plików), nazwy modeli i produktów oraz terminy techniczne (np. PR, merge, CI, WebSocket)

Separatory i styl:
* Sekcje oddzielamy linią "---" (także po spisie treści, po opisie i po słowniku pojęć)
* Bez wstępów i bez lania wody: tabele, punkty lub myślniki wszędzie tam, gdzie to możliwe

Na koniec sprawdźmy:
* czy czytając same nagłówki i tezy sekcji po kolei, dostajemy spójną historię, w której każda sekcja wynika z poprzedniej. Jeśli nie, zmieniamy kolejność lub podział sekcji
* czy teza każdej sekcji merytorycznej i każdej podsekcji "### <Nazwa>" zaczyna się od wyjaśnienia tytułu ("<Nazwa> to ...")
* czy nazwa każdej podsekcji "### <Nazwa>" zawiera pełną nazwę tematu sekcji (np. "Skill osobistej bazy wiedzy", a nie "Skill bazy wiedzy")
* czy każda sekcja ma powód, żeby być w dokumencie, i czy żadna sekcja nie korzysta z pojęcia wyjaśnionego dopiero w późniejszej sekcji. Pojęcie użyte przed swoją sekcją szczegółową dostaje krótką definicję w "## Słownik pojęć", z odwołaniem do sekcji szczegółowej (np. reasoning: używany w sekcjach 3–4 jako ustawienie i blok `thinking`, opisany w sekcji 6)
* czy "## Słownik pojęć" stoi zaraz po "## Opis", ma pojęcia w kolejności pojawiania się w dokumencie, każde z odwołaniem do właściwej sekcji (o ile ją ma), i czy definicje w słowniku nie przeczą definicjom w sekcjach
* czy analogia w "Opisie" pasuje do faktycznej kolejności sekcji
* czy każde przejście między sekcjami ma prawdziwy powód (pytanie albo problem), a nie tylko "następny temat"
* czy rozwiązanie w tabeli | Ograniczenie | Rozwiązanie | na końcu każdej sekcji naprawdę usuwa ograniczenie tej sekcji (np. hybrid search nie usuwa ograniczenia decision models, bo łączy tylko grep i semantic search) i czy w łańcuchu wariantów nie ma wariantu z innej osi
* czy ograniczenia i definicje nie uogólniają typowego przypadku do reguły (np. "skill żyje w harnessie", "narzędzie pochodzi z serwera MCP"), gdy dokument sam opisuje inne przypadki
* czy podział na grupy jest widoczny w nagłówkach "(<Grupa>)" i czy sekcja przeglądowa wymienia wszystkie warianty i podaje kryterium podziału
* czy gdy choć jeden element tabeli ma własną podsekcję "### <Nazwa>", podsekcje mają też wszystkie pozostałe elementy tej tabeli, w kolejności wierszy
* czy każdy wariant z tabeli przeglądowej ma własną sekcję szczegółową i odwołanie "(sekcja N)", a nazwa wiersza zgadza się z nazwą tej sekcji
* czy każdy blok kodu pokazuje jeden przykład z własnym podpisem i czy powiązane przykłady sobie nie przeczą
* czy strzałki w diagramach wychodzą od elementu, który według tekstu naprawdę uruchamia kolejny krok i zbiera wynik
* czy każda strzałka i linia w diagramach kończy się na konkretnym elemencie, czy element działający na kilka elementów łączy się z nimi klamrą i czy elementy nazwane w podpisie diagramu są na nim widoczne
* czy diagramy osi czasu mają równą skalę, paski wyrównane do godzin i wiersze uczestników oddzielone linią `┄┄┄`
* czy diagramy torów mają tory oddzielone linią `┄┄┄`, etapy jako kolumny, każdy krok w torze tego, kto go wykonuje, i blokady przy tym, kogo blokują
* czy treść przykładów w języku naturalnym jest po polsku, a identyfikatory, nazwy modeli i terminy techniczne zostały w oryginale
* czy każdy termin ma w całym dokumencie jedno znaczenie (np. "worker" nie oznacza raz rodzaju instancji, a raz roli w hierarchii)
* czy słowa o kilku znaczeniach w różnych kontekstach (np. onboarding) mają wszędzie określenie, o kogo lub o co chodzi (np. "onboarding użytkownika")
* czy proces i jego krok (np. delegowanie i handoff) mają różne definicje, które pokazują związek, i czy nigdzie nie są używane zamiennie
* czy role protokołów mają wszędzie pełne nazwy (np. "klient MCP", "serwer MCP")
* czy każda tabela, lista i diagram (poza spisem treści) ma nad sobą pogrubiony podpis, który mówi, co pokazuje
* czy odnośniki w spisie treści pasują do nagłówków
* czy każde odwołanie "(sekcja N)" wskazuje właściwą sekcję
* czy każda sekcja merytoryczna ma wiersz we wnioskach i co najmniej jedno pytanie
```
