# Szablon promptu: interview summary

Prompt łączy dwa pliki interview w jeden dokument `interview-summary.md`, który opisuje, jak zbudować własną fabrykę agentów AI i jak w niej pracować. Bazuje na [interview-prompt.md](./interview-prompt.md): format, styl i zasady logiki są te same, zmienia się wejście, wyjście i cel.

Razem z promptem podajemy dwie informacje:

| Parametr | Znaczenie | Przykład |
|---|---|---|
| `<PLIK_A>` | pierwszy plik wejściowy | `s01/s01-interview.md` albo `interview-summary.md` |
| `<PLIK_B>` | drugi plik wejściowy | `s02/s02-interview.md` |

| Krok | Co zrobić |
|---|---|
| 1 | Skopiuj prompt poniżej |
| 2 | Zamień `<PLIK_A>` i `<PLIK_B>` na właściwe nazwy |
| 3 | Wklej prompt do Claude Code |

Kolejność łączenia:

| Krok | `<PLIK_A>` | `<PLIK_B>` | Wynik |
|---|---|---|---|
| 1 | `s01/s01-interview.md` | `s02/s02-interview.md` | nowy `interview-summary.md` |
| 2 | `interview-summary.md` | `s03/s03-interview.md` | zaktualizowany `interview-summary.md` |
| 3 | `interview-summary.md` | `s04/s04-interview.md` | zaktualizowany `interview-summary.md` |

---

## Prompt

```
Plik A: <PLIK_A>
Plik B: <PLIK_B>
Plik docelowy: docs-pl/mega/interview-summary.md

Połączmy oba pliki wejściowe w jeden plik docelowy w języku polskim. Gdy jednym z plików wejściowych jest już plik docelowy, aktualizujemy go: wplatamy w niego treść drugiego pliku.

Cel:
* Po połączeniu wszystkich sezonów powstaje jeden dokument, który opisuje, jak zbudować własną fabrykę agentów AI i jak w niej pracować
* Dokument ma pomóc szybko przypomnieć sobie wiedzę przed interview albo przed budową własnej fabryki agentów

Zasady bazowe:
* Nie używajmy skila "/wisniewk-doc-rules"
* Przeczytajmy docs-pl/mega/interview-prompt.md i stosujmy jego zasady z części "Logika dokumentu", "Struktura dokumentu", "Format każdej sekcji merytorycznej", "Separatory i styl" i "Na koniec sprawdźmy". Wyjątki i uzupełnienia opisują punkty poniżej i mają pierwszeństwo
* Wzorcem formatu jest docs-pl/mega/s01e01/s01e01-interview.md

Czytanie wejścia:
* Pliki wejściowe są duże (200–300 KB), więc czytamy je w częściach: najpierw spisy treści i słowniki pojęć, potem kolejne sekcje
* Przed pisaniem musimy znać całą treść obu plików. Nie pomijamy żadnej części

Łączenie:
* Łączymy oba pliki w jedną całość, uporządkowaną według szkieletu fabryki (patrz niżej), a nie według plików, sezonów czy lekcji. Nie piszemy, z którego pliku, sezonu ani lekcji pochodzi informacja
* Powtórzenia usuwamy: pojęcie, ograniczenie, przykład czy pytanie opisane w obu plikach zostaje raz, w etapie, w którym pojawia się po raz pierwszy. Późniejsze miejsca odwołują się do niego "(sekcja N)"
* Gdy oba pliki opisują to samo różnie, łączymy opisy w jeden, pełniejszy. Gdy podają różne liczby, wybieramy wartość ogólniejszą albo zakres
* Ujednolicamy terminy: jeden termin = jedno znaczenie w całym dokumencie. Gdy dwa pliki nazywają to samo inaczej, wybieramy jedną nazwę. Gdy używają tego samego słowa w różnych znaczeniach, jedno znaczenie dostaje inną nazwę (zasada z interview-prompt.md)
* Każda lekcja ma teraz własny słownik, wnioski i pytania. W pliku docelowym jest jeden "## Słownik pojęć" (zwykle 20–40 pojęć), jedne "## N. Wnioski" i jedne "## N. Pytania" (2–4 pytania na sekcję merytoryczną)
* Przykłady: zostawiamy jeden reprezentatywny przykład na pojęcie. Gdy kilka lekcji pokazuje ten sam mechanizm na różnych demach, wybieramy najprostsze demo

Rozmiar:
* Plik docelowy ma najwyżej 200 KB. Limit obowiązuje po każdym łączeniu, także gdy dokładamy kolejny sezon
* Łączenie kompresuje, a nie tylko usuwa duplikaty. Gdy zbliżamy się do limitu, skracamy według kolejności: szczegóły demo i powtarzające się przykłady → podsekcje "###" mniej ważnych elementów (łączymy je w tabelę) → pytania → poboczne warianty. Kluczowych pojęć, tez sekcji i przejść między sekcjami nie usuwamy
* Zasada "mniej znaczy lepiej": zostawiamy to, co warto pamiętać na interview albo przy budowie fabryki. Szczegóły zostają w plikach sezonów

Stały szkielet fabryki:
* Dokument ma sześć etapów. Każdy etap to grupa sekcji: sekcja przeglądowa "## N. <Etap>" z tabelą sekcji etapu i odwołaniami "(sekcja N)", potem sekcje szczegółowe "## N+1. <Etap> - <Temat>"
* Etapy i ich kolejność są stałe. Nowy sezon wplata treść w istniejące etapy i nie zmienia ich kolejności. Etap, dla którego nie ma jeszcze treści, pomijamy (nie zostawiamy pustych sekcji); dodajemy go, gdy przyjdzie sezon, który go opisuje

| # | Etap | Pytanie, na które odpowiada | Typowa treść |
|---|---|---|---|
| 1 | Model i kontekst | Czym jest surowiec fabryki? | tokeny, wejście i wyjście modelu, okno kontekstu, sterowanie kontekstem, ograniczenia modelu |
| 2 | Wiedza i harness | Jak dać modelowi wiedzę i obudowę? | systemy wiedzy, harness, workflowy |
| 3 | Agent | Jak zbudować jednego agenta? | pętla, instrukcje, pamięć, narzędzia, personalizacja, MCP, skills |
| 4 | Wiele agentów i niezawodność | Jak zbudować zespół agentów, któremu można ufać? | architektury, A2A, orkiestracja, observability, evals, guardrails |
| 5 | Produkt | Jak zamienić pracę agentów w produkt? | od outputu do outcome, intencja, rozwój AI-native, weryfikacja, uczenie się po wydaniu |
| 6 | Autonomia | Jak fabryka działa sama i sama się ulepsza? | mechanika systemów autonomicznych, control plane, zespoły agentów, agenci domenowi, praca poza kodem, samodoskonalenie |

* Tematu, który nie pasuje do typowej treści żadnego etapu, nie dokładamy jako nowego etapu: wybieramy etap, na którego pytanie temat odpowiada
* Wewnątrz etapu sekcje układamy według zasad "Logika dokumentu" z interview-prompt.md: od ogółu do szczegółów, każda sekcja wynika z poprzedniej. Przy aktualizacji wolno zmienić kolejność i podział sekcji wewnątrz etapu, jeśli nowa treść daje spójniejszą historię
* Ostatnia sekcja etapu kończy się tabelą | Ograniczenie | Rozwiązanie |, która prowadzi do pierwszej sekcji następnego etapu
* Analogia w "## Opis" pokazuje drogę przez etapy, np. "Najpierw **silnik** (model, sekcje 1–N), potem **samochód** (harness i wiedza, sekcje …), **kierowca w trasie** (agent, sekcje …), **flota z dyspozytornią** (wiele agentów, sekcje …), **firma przewozowa** (produkt, sekcje …), na końcu **fabryka, która sama się ulepsza** (autonomia, sekcje …)". Analogia obejmuje tylko etapy obecne w dokumencie
* Tytuł: "# Fabryka agentów AI – podsumowanie". "**Cel wykładu:**" w "## Opis" zastępujemy "**Cel dokumentu:**"

Przed pisaniem (tylko w myślach, nie w pliku):
1. Wypiszmy wszystkie pojęcia i sekcje z obu plików i przypiszmy każde do etapu
2. Znajdźmy powtórzenia i konflikty terminów, zdecydujmy, gdzie zostaje każde pojęcie i pod jaką nazwą
3. Oszacujmy rozmiar i zdecydujmy, co skracamy, żeby zmieścić się w 200 KB
4. Dla każdego etapu zaplanujmy kolejność sekcji według kroków z części "Logika dokumentu" w interview-prompt.md
5. Dopiero potem piszemy treść

Na koniec sprawdźmy (oprócz listy z interview-prompt.md):
* czy plik ma najwyżej 200 KB (sprawdźmy faktyczny rozmiar pliku)
* czy żadne pojęcie, ograniczenie ani przykład nie jest opisane dwa razy
* czy etapy stoją w kolejności ze szkieletu i czy każdy etap ma sekcję przeglądową z tabelą sekcji
* czy przejście między etapami ma prawdziwy powód (ograniczenie poprzedniego etapu → rozwiązanie w następnym)
* czy dokument nie wspomina plików, sezonów ani lekcji, z których pochodzi treść
* czy każde kluczowe pojęcie ze słowników obu plików wejściowych jest w dokumencie albo zostało świadomie wycięte

Po zapisaniu pliku podajmy w odpowiedzi (nie w pliku) krótki raport:
* rozmiar pliku przed i po łączeniu
* jakie powtórzenia połączyliśmy i jakie terminy ujednoliciliśmy
* co wycięliśmy, żeby zmieścić się w limicie, i dlaczego
```
