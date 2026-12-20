# Szablon promptu: agents factory

Prompt łączy dwa pliki interview w jeden dokument `agents-factory.md`, który opisuje, jak zbudować własną fabrykę agentów AI i jak w niej pracować. Dokument jest praktyczny: zostają w nim tylko informacje, które zmieniają decyzję albo działanie przy budowie fabryki. Bazuje na [interview-prompt.md](./interview-prompt.md): format, styl i zasady logiki są te same, zmienia się wejście, wyjście, cel i filtr treści.

Razem z promptem podajemy dwie informacje:

| Parametr | Znaczenie | Przykład |
|---|---|---|
| `<PLIK_A>` | pierwszy plik wejściowy | `s01/s01-interview.md` albo `agents-factory.md` |
| `<PLIK_B>` | drugi plik wejściowy | `s02/s02-interview.md` |

| Krok | Co zrobić |
|---|---|
| 1 | Skopiuj prompt poniżej |
| 2 | Zamień `<PLIK_A>` i `<PLIK_B>` na właściwe nazwy |
| 3 | Wklej prompt do Claude Code |

Kolejność łączenia:

| Krok | `<PLIK_A>` | `<PLIK_B>` | Wynik |
|---|---|---|---|
| 1 | `s01/s01-interview.md` | `s02/s02-interview.md` | nowy `agents-factory.md` |
| 2 | `agents-factory.md` | `s03/s03-interview.md` | zaktualizowany `agents-factory.md` |
| 3 | `agents-factory.md` | `s04/s04-interview.md` | zaktualizowany `agents-factory.md` |

---

## Prompt

```
Plik A: <PLIK_A>
Plik B: <PLIK_B>
Plik docelowy: docs-pl/mega/mega/agents-factory.md

Połączmy oba pliki wejściowe w jeden plik docelowy w języku polskim. Gdy jednym z plików wejściowych jest już plik docelowy, aktualizujemy go: wplatamy w niego treść drugiego pliku.

Cel:
* Po połączeniu wszystkich sezonów powstaje jeden dokument, który opisuje, jak zbudować własną fabrykę agentów AI i jak w niej pracować
* Dokument ma pomóc zaprojektować, zbudować i prowadzić własną fabrykę agentów. To nie jest ściąga na interview ani podręcznik teorii

Zasady bazowe:
* Nie używajmy skila "/wisniewk-doc-rules"
* Przeczytajmy docs-pl/mega/interview-prompt.md i stosujmy jego zasady z części "Logika dokumentu", "Struktura dokumentu", "Format każdej sekcji merytorycznej", "Separatory i styl" i "Na koniec sprawdźmy". Wyjątki i uzupełnienia opisują punkty poniżej i mają pierwszeństwo
* Wzorcem formatu jest docs-pl/mega/s01e01/s01e01-interview.md
* Wyjątki od interview-prompt.md:
  * nie ma sekcji "## N. Pytania" ani pytań w żadnej innej formie
  * pytanie w kroku 2 planowania szkieletu brzmi: "Jak sekcja pomaga zbudować albo prowadzić fabrykę?" (zamiast "czy padnie o nią pytanie na interview?")
  * cytat "> ..." zostawiamy tylko wtedy, gdy jest regułą do zastosowania (np. "Tani token to nie tanie zadanie – liczy się cost per task"). Analogie i ciekawostki, które tylko ułatwiają zapamiętanie, usuwamy. Analogia drogi przez etapy w "## Opis" zostaje
  * przykłady pokazujemy tak, jak używa ich budujący fabrykę (konfiguracja, plik, komenda, prompt), a nie tak, jak widzi je model (np. bez ChatML)
  * słownik pojęć ma zwykle 20–35 pojęć i zawiera tylko pojęcia potrzebne przy budowie
  * listę "Na koniec sprawdźmy" z interview-prompt.md stosujemy bez punktów o pytaniach

Filtr praktyczny (NAJWAŻNIEJSZA ZASADA TREŚCI):
* Każdą informację z obu plików sprawdzamy jednym testem: "Czy ta informacja zmienia decyzję albo działanie przy budowie lub prowadzeniu fabryki agentów?". Jeśli nie, nie trafia do dokumentu
* Wypada (przykłady): jak model działa w środku (tokeny, tokenizer, wagi, ChatML, role z treningu, temperature jako mechanizm losowania, constrained decoding), droga requestu przez serwer API, przegląd dostawców i historia modeli, teoria dla samej teorii, ciekawostki, anegdoty i opisy demo
* Zostaje (przykłady): decyzje i ich kryteria (dobór modelu, cost per task, wybór harnessu, architektura), reguły i progi (reguła 30–40% okna, cache hit rate), wzorce i konfiguracje (AGENTS.md, skills, hooki, MCP, evals, guardrails), ograniczenia w formie "problem → co robimy", przykłady plików, komend i promptów do skopiowania
* Wiedzę teoretyczną zostawiamy tylko jako krótkie uzasadnienie praktyki, w jednym zdaniu przy regule, której dotyczy (np. "instrukcja i dane to dla modelu ten sam tekst, więc ryzykowne akcje blokujemy uprawnieniami"), a nie jako osobną sekcję
* Ograniczenia opisujemy w tabeli | Problem | Co robimy |. Kolumnę "Przyczyna" dajemy tylko wtedy, gdy przyczyna zmienia wybór rozwiązania

Czytanie wejścia:
* Pliki wejściowe są duże (200–300 KB), więc czytamy je w częściach: najpierw spisy treści i słowniki pojęć, potem kolejne sekcje
* Przed pisaniem musimy znać całą treść obu plików. Nie pomijamy żadnej części

Łączenie:
* Łączymy oba pliki w jedną całość, uporządkowaną według szkieletu fabryki (patrz niżej), a nie według plików, sezonów czy lekcji. Nie piszemy, z którego pliku, sezonu ani lekcji pochodzi informacja
* Powtórzenia usuwamy: pojęcie, ograniczenie, przykład czy pytanie opisane w obu plikach zostaje raz, w etapie, w którym pojawia się po raz pierwszy. Późniejsze miejsca odwołują się do niego "(sekcja N)"
* Gdy oba pliki opisują to samo różnie, łączymy opisy w jeden, pełniejszy. Gdy podają różne liczby, wybieramy wartość ogólniejszą albo zakres
* Ujednolicamy terminy: jeden termin = jedno znaczenie w całym dokumencie. Gdy dwa pliki nazywają to samo inaczej, wybieramy jedną nazwę. Gdy używają tego samego słowa w różnych znaczeniach, jedno znaczenie dostaje inną nazwę (zasada z interview-prompt.md)
* Każda lekcja ma teraz własny słownik, wnioski i pytania. W pliku docelowym jest jeden "## Słownik pojęć", jedne "## N. Wnioski" i nie ma pytań (patrz wyjątki wyżej)
* Przykłady: zostawiamy jeden reprezentatywny przykład na pojęcie. Gdy kilka lekcji pokazuje ten sam mechanizm na różnych demach, wybieramy najprostsze demo

Rozmiar:
* Plik docelowy ma najwyżej 120 KB. Limit obowiązuje po każdym łączeniu, także gdy dokładamy kolejny sezon
* Łączenie kompresuje, a nie tylko usuwa duplikaty. Gdy zbliżamy się do limitu, skracamy według kolejności: teoria, która przeszła filtr jako uzasadnienie → szczegóły demo i powtarzające się przykłady → podsekcje "###" mniej ważnych elementów (łączymy je w tabelę) → poboczne warianty. Kluczowych pojęć, tez sekcji, list "Decyzje do podjęcia" i przejść między sekcjami nie usuwamy
* Zasada "mniej znaczy lepiej": zostawiamy to, co przyda się przy budowie i prowadzeniu fabryki. Szczegóły i teoria zostają w plikach sezonów

Stały szkielet fabryki:
* Dokument ma sześć etapów. Każdy etap to grupa sekcji: sekcja przeglądowa "## N. <Etap>" z tabelą sekcji etapu i odwołaniami "(sekcja N)", potem sekcje szczegółowe "## N+1. <Etap> - <Temat>"
* Etapy i ich kolejność są stałe. Nowy sezon wplata treść w istniejące etapy i nie zmienia ich kolejności. Etap, dla którego nie ma jeszcze treści, pomijamy (nie zostawiamy pustych sekcji); dodajemy go, gdy przyjdzie sezon, który go opisuje

| # | Etap | Pytanie, na które odpowiada | Typowa treść |
|---|---|---|---|
| 1 | Model i kontekst | Jaki model wybrać i jak zarządzać kontekstem? | ograniczenia modelu i kontekstu jako problem → co robimy, dobór modelu, gateway modeli, sterowanie kontekstem |
| 2 | Wiedza i harness | Jak dać modelowi wiedzę i obudowę? | systemy wiedzy, harness, workflowy |
| 3 | Agent | Jak zbudować jednego agenta? | pętla, instrukcje, pamięć, narzędzia, personalizacja, MCP, skills |
| 4 | Wiele agentów i niezawodność | Jak zbudować zespół agentów, któremu można ufać? | architektury, A2A, orkiestracja, observability, evals, guardrails |
| 5 | Produkt | Jak zamienić pracę agentów w produkt? | od outputu do outcome, intencja, rozwój AI-native, weryfikacja, uczenie się po wydaniu |
| 6 | Autonomia | Jak fabryka działa sama i sama się ulepsza? | mechanika systemów autonomicznych, control plane, zespoły agentów, agenci domenowi, praca poza kodem, samodoskonalenie |

* Tematu, który nie pasuje do typowej treści żadnego etapu, nie dokładamy jako nowego etapu: wybieramy etap, na którego pytanie temat odpowiada
* Wewnątrz etapu sekcje układamy według zasad "Logika dokumentu" z interview-prompt.md: od ogółu do szczegółów, każda sekcja wynika z poprzedniej. Przy aktualizacji wolno zmienić kolejność i podział sekcji wewnątrz etapu, jeśli nowa treść daje spójniejszą historię
* Ostatnia sekcja etapu kończy się tabelą | Ograniczenie | Rozwiązanie |, która prowadzi do pierwszej sekcji następnego etapu
* Sekcja przeglądowa etapu kończy się listą numerowaną "**Decyzje do podjęcia:**" (3–6 punktów): konkretne decyzje albo kroki, które budujący fabrykę musi wykonać w tym etapie, z odwołaniem "(sekcja N)" do sekcji, która podaje kryteria (np. "1. Wybierz model primary i secondary oraz poziom reasoning (sekcja 3)")
* Analogia w "## Opis" pokazuje drogę przez etapy, np. "Najpierw **silnik** (wybór modelu i kontekst, sekcje 1–N), potem **samochód** (harness i wiedza, sekcje …), **kierowca w trasie** (agent, sekcje …), **flota z dyspozytornią** (wiele agentów, sekcje …), **firma przewozowa** (produkt, sekcje …), na końcu **fabryka, która sama się ulepsza** (autonomia, sekcje …)". Analogia obejmuje tylko etapy obecne w dokumencie
* Tytuł: "# Fabryka agentów AI – podsumowanie". "**Cel wykładu:**" w "## Opis" zastępujemy "**Cel dokumentu:**"

Przed pisaniem (tylko w myślach, nie w pliku):
1. Wypiszmy wszystkie pojęcia i sekcje z obu plików, przepuśćmy każde przez filtr praktyczny i przypiszmy to, co zostaje, do etapu
2. Znajdźmy powtórzenia i konflikty terminów, zdecydujmy, gdzie zostaje każde pojęcie i pod jaką nazwą
3. Oszacujmy rozmiar i zdecydujmy, co skracamy, żeby zmieścić się w 200 KB
4. Dla każdego etapu zaplanujmy kolejność sekcji według kroków z części "Logika dokumentu" w interview-prompt.md
5. Dopiero potem piszemy treść

Na koniec sprawdźmy (oprócz listy z interview-prompt.md):
* czy plik ma najwyżej 120 KB (sprawdźmy faktyczny rozmiar pliku)
* czy każda informacja przechodzi filtr praktyczny i czy nie zostały sekcje czysto teoretyczne (jak działa model w środku, tokeny, ChatML, dostawcy)
* czy sekcja przeglądowa każdego etapu ma listę "Decyzje do podjęcia" z odwołaniami do właściwych sekcji
* czy dokument nie ma sekcji pytań
* czy żadne pojęcie, ograniczenie ani przykład nie jest opisane dwa razy
* czy etapy stoją w kolejności ze szkieletu i czy każdy etap ma sekcję przeglądową z tabelą sekcji
* czy przejście między etapami ma prawdziwy powód (ograniczenie poprzedniego etapu → rozwiązanie w następnym)
* czy dokument nie wspomina plików, sezonów ani lekcji, z których pochodzi treść
* czy każde kluczowe pojęcie ze słowników obu plików wejściowych jest w dokumencie albo zostało świadomie wycięte (przez filtr praktyczny albo limit)

Po zapisaniu pliku podajmy w odpowiedzi (nie w pliku) krótki raport:
* rozmiar pliku przed i po łączeniu
* jakie powtórzenia połączyliśmy i jakie terminy ujednoliciliśmy
* co wycięliśmy przez filtr praktyczny, a co przez limit, i dlaczego
```
