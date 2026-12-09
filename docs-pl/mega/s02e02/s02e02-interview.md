# S02E02 – Budowanie agenta

## Spis treści

- [Opis](#opis)
- [1. Własny agent](#1-własny-agent)
- [2. Architektura agenta](#2-architektura-agenta)
- [3. Prymitywy środowiska](#3-prymitywy-środowiska)
- [4. Decyzje agenta](#4-decyzje-agenta)
- [5. Decyzje agenta - Kod](#5-decyzje-agenta---kod)
- [6. Decyzje agenta - Decision model](#6-decyzje-agenta---decision-model)
- [7. Decyzje agenta - LLM](#7-decyzje-agenta---llm)
- [8. Narzędzia agenta](#8-narzędzia-agenta)
- [9. Kontekst agenta](#9-kontekst-agenta)
- [10. Wyjście agenta](#10-wyjście-agenta)
- [11. Workflow](#11-workflow)
- [12. Niezawodność](#12-niezawodność)
- [13. Długie zadania](#13-długie-zadania)
- [14. Wnioski](#14-wnioski)
- [15. Pytania](#15-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, kiedy warto zbudować własnego agenta i jak go zaprojektować – od prymitywów środowiska, przez podział decyzji między kod a modele, po narzędzia, kontekst i workflow, które czynią go niezawodnym.

> Zamiast zamawiać z cudzej kuchni (harness użytkownika), otwieramy **własną restaurację** (własny agent, sekcja 1). Najpierw **projekt lokalu** (architektura i prymitywy, sekcje 2–3), potem **podział pracy w kuchni**: co robi maszyna, co pomocnik od sortowania, a co szef kuchni (kod, decision model, LLM, sekcje 4–7), potem **sprzęt i blat** (narzędzia i kontekst, sekcje 8–9), potem **wydawka** (wyjście do użytkownika i UI, sekcja 10), na końcu **procedury**: zamówienie z akceptacją gościa, ochrona przed podwójnym wydaniem i praca przez wiele zmian (workflow, niezawodność, długie zadania, sekcje 11–13).

---

## 1. Własny agent

**Własny agent to agent z naszym własnym harnessem – budujemy go wtedy, gdy harness użytkownika (np. Claude podłączony przez MCP) nie wystarczy, bo potrzebujemy danych z całej platformy, własnych reguł albo pracy w tle.**

**Harness użytkownika a własny harness:**

| | Harness użytkownika (np. Claude + MCP) | Własny harness |
|---|---|---|
| Kto go kontroluje | Użytkownik (tenant) | My |
| Do czego ma dostęp | Do konta jednego użytkownika przez MCP | Do danych i wniosków z całej platformy |
| Reguły i polityki | Model może je pominąć | Wymuszamy je w kodzie (sekcja 5) |
| Praca w tle | Zwykle nie – czeka na użytkownika | Tak – harmonogram i zdarzenia (sekcja 13) |
| Przykład | Sprzedawca zarządza produktami z Claude | Agent poleca sprzedawcy optymalizacje kampanii na podstawie wniosków z całej platformy |

**Sposoby budowy własnego agenta:**

| Sposób | Przykłady | Zaleta | Wada |
|---|---|---|---|
| Od zera | Własny kod (dziś łatwy z coding agentem) | Pełna kontrola | Wszystko piszemy sami |
| Framework agentowy | Mastra, Agents SDK | Gotowa mechanika (pętla, narzędzia, workflow) | Trudniej o niskopoziomowe dostosowanie |
| Open-source harness | Pi, Goose | Gotowy, sprawdzony harness | Trzeba poznać jego rozszerzenia |

**Przykłady w dokumencie:**

- **Agent wymiany butów** – agent obsługi klienta sklepu (klient Alex, zamówienie 1042, rozmiar 9); pokazuje podział decyzji, structured output, workflow i idempotency (sekcje 4–7, 10–12).
- **Agent bazy wiedzy** – agent w tle, który dba o naszą bazę wiedzy i robi research w zaufanych źródłach; pokazuje prymitywy, narzędzia, kontekst i długie zadania (sekcje 3, 8–9, 13).

**Elementy własnego agenta używane przed swoją sekcją:**

- **Prymityw** – ogólny klocek środowiska agenta (np. zdarzenie, harmonogram, dziennik), z którego agent składa zachowanie – sekcja 3.
- **Guardrail** – reguła w kodzie, której model nie może obejść (np. „wymiana do 30 dni od dostawy”) – sekcja 5.
- **Decision model** – model, który ocenia tekst według naszych kryteriów i zwraca ustrukturyzowaną odpowiedź (np. kategorię) – sekcja 6.
- **Workflow** – kroki zadania i reguły przejść między nimi, z możliwością pauzy – sekcja 11.
- **Durable** – agent, który przetrwa awarię i wznowi pracę od miejsca przerwania – sekcje 12–13.

> Agenty ogólne (Claude, Devin) są świetne, ale nie znają **naszej platformy, naszych reguł i naszego rytmu pracy** – to luka, którą wypełnia własny agent.

---

## 2. Architektura agenta

**Architektura agenta to zestaw decyzji o tym, ile agent może sam, gdzie działa i jak kontaktuje się ze światem – w tym wykładzie wybieramy wariant najtrudniejszy, ale najbardziej wartościowy: agent self-evolving, primitive-based i durable.**

**Pytania projektowe przy architekturze agenta:**

| Obszar | Pytanie | Gdzie w dokumencie |
|---|---|---|
| Autonomia | Ile może agent sam, a jaką rolę ma człowiek? | Sekcje 5, 11 |
| UI | Pełne UI, MCP Apps czy generative UI? | Sekcja 10 |
| Profile | Osobne workspace’y użytkowników czy centralnie? | Sekcja 3 |
| Możliwości | Czy agent potrzebuje komputera, przeglądarki, plików, sandboxa? | Sekcje 3, 8 |
| Integracje i łączność | Jak agent łączy się z zewnętrznymi systemami? | Sekcja 8 |
| Pamięć | Jak wyciągać i odnajdywać wiedzę? | Sekcja 13 |
| Self-evolve | Czy i jak bardzo agent konfiguruje sam siebie? | Sekcje 3, 8 |
| Zarządzanie kontekstem | Jakie wzorce kontekstu stosujemy? | Sekcja 9 |
| Środowisko | Co agent musi wiedzieć o swoim otoczeniu? | Sekcja 9 |
| Cache | Jak osiągnąć ~99% cache hit rate? (**krytyczne!**) | Sekcja 9 |
| Komunikacja | Jak agent prosi o zgodę i raportuje pracę? | Sekcja 10 |
| Bezpieczeństwo | Jak chronić dane i wykrywać nadużycia? | Sekcje 5, 8 |

**Cechy wybranego wariantu architektury agenta:**

- **Self-evolving** – agent sam zmienia swoje skille, dokumenty i harmonogram na podstawie refleksji nad własną pracą.
- **Primitive-based** – zamiast gotowych funkcji agent dostaje ogólne klocki i sam składa z nich zachowanie (sekcja 3).
- **Durable** – działa długo w tle, przetrwa awarię i pauzę (sekcje 12–13).

**Diagram: architektura agenta self-evolving, primitive-based, durable:**

```
User ──zadanie──► ┌─ Harness (to budujemy) ─────────────────────┐
     ◄─prośby o   │  Kontekst · Narzędzia · Uprawnienia · Stan  │
       zgodę,     │        ┌──────────────────────┐             │
       raporty    │        │ Pętla: Think → Act → │             │
                  │        │ Observe   (Model)    │             │
                  │        └──────────┬───────────┘             │
                  └───────────────────┼─────────────────────────┘
                     tworzy/edytuje   │  przez Uprawnienia     ▲ wczytane w kolejnym runie
                                      ▼                        │
                  ┌─ Prymitywy ─────────────────────────────────┐
                  │ Integracje · Wartości · Sekrety · Aplikacje │
                  │ Dokumenty · Paczki                          │
                  └──────┬──────────────────────────────────────┘
                         ▼ jedyne wyjście
                  Systemy zewnętrzne
```

> Projektując agenta, **nie projektujemy funkcji**, tylko odpowiadamy na pytania o autonomię, środowisko i granice – resztę agent zbuduje sam.

---

## 3. Prymitywy środowiska

**Prymitywy środowiska to ogólne klocki, z których agent sam składa potrzebne zachowanie – nasza rola zmienia się z projektowania funkcji na kształtowanie środowiska: interfejsu, reguł i granic.**

**Funkcje aplikacji a środowisko agenta** (przykład: aplikacja do edycji zdjęć):

| | Klasyczna aplikacja | Środowisko agenta |
|---|---|---|
| Co dostarczamy | Gotowy zestaw filtrów i opcji | Interfejs do tworzenia filtrów, narzędzi, paneli i workflow (`filters.create`, `tools.create`, `panels.create`) |
| Kto projektuje funkcję | My, z góry | Agent, pod konkretnego użytkownika |
| Elastyczność | Tylko przewidziane przypadki | Także przypadki, o których nie pomyśleliśmy |
| Nowy problem | – | Co z projektami, które używały filtra, który agent potem zmienił? |

**Elementy środowiska, które kształtujemy:**

- **Interfejs** – operacje, które agent ma do dyspozycji (np. `tools.create`, `panels.create`).
- **Reguły** – czego agent ma się trzymać (np. „zachowuj historię projektu”, „nie psuj istniejących projektów”).
- **Granice** – czego agent nie przekroczy (np. „brak dostępu poza aplikacją”, „nie usuwaj plików użytkownika”).

**Prymitywy agenta bazy wiedzy:**

| Prymityw | Co to jest | Kto zapisuje |
|---|---|---|
| **Event** | Sygnał o aktywności z dowolnego źródła (np. „link zapisany”, „notatka edytowana”) | Harness |
| **Schedule** | Pobudki, które agent ustawia sam sobie | Agent |
| **Document** | Wszystko, co agent napisał dla siebie i dla nas | Agent |
| **Skill** | Powtarzalna praca zapisana do ponownego użycia, także deterministycznie (skrypt) | Agent |
| **Journal** | Wszystko, co agent zrobił; wpisy tylko dopisywane, nigdy edytowane | Harness |
| **Channel** | Jedyna droga agenta do użytkownika | – (agent tylko wysyła) |

**Łączenie prymitywów środowiska:**

- **Event** wyzwala określony **Skill** według swojego typu (np. „link zapisany” → „streść artykuł do notatki”).
- **Schedule** jest powiązany z kategorią **Documents** (np. „co poniedziałek” → aktualizacja notatek researchu).
- Każda akcja zostawia wpis w **Journal**.
- Podczas refleksji agent czyta **Journal** i decyduje: kiedy się obudzić (**Schedule**), co zapisać jako nowy **Skill** i czy coś zasługuje na naszą uwagę (**Channel**).

**Gdzie żyją prymitywy środowiska:**

- **System plików** – harmonogramy, zdarzenia, skrypty, dokumenty i dziennik to pliki; żeby agent swobodnie z nimi pracował, musi pisać kod, więc potrzebuje **sandboxa**.
- **Baza danych** – nie wszystkie prymitywy muszą być plikami; część może żyć w bazie za dedykowanym interfejsem.

> Kilka ogólnych klocków daje zachowanie, którego **nie musieliśmy projektować z góry**, a każdy krok zostaje w środowisku, które ukształtowaliśmy – gdy coś pójdzie źle, **Journal** pokaże, co się stało i dlaczego.

**Ograniczenie prymitywów środowiska i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Swoboda agenta jest niebezpieczna tam, gdzie wynik musi być pewny (polityka sklepu, kwoty, uprawnienia) | **Podział decyzji** (sekcja 4) – to, co musi być pewne, robi kod, a model tylko to, czego kod nie potrafi |

---

## 4. Decyzje agenta

**Decyzje agenta to podział pracy między kod, decision model i LLM według tego, jak bardzo decyzja musi być pewna – zasada: wszystko, co da się zrobić w kodzie, robimy w kodzie.**

**Porównanie wykonawców decyzji agenta:**

| | Kod (sekcja 5) | Decision model (sekcja 6) | LLM (sekcja 7) |
|---|---|---|---|
| Kiedy | Reguły są stałe, wynik da się policzyć | Ocena tekstu według stałego zestawu opcji | Zadanie otwarte: rozmowa, interpretacja, wybór narzędzi |
| Wynik | Zawsze ten sam dla tych samych danych | Opcja + prawdopodobieństwa + confidence | Dowolny tekst lub tool call |
| Pewność | Pełna (deterministyczny) | Mierzalna (confidence, próg) | Brak gwarancji |
| Przykład (agent wymiany) | Kwalifikacja do wymiany, wycena, sprawdzenie właściciela zamówienia | Czy to problem z rozmiarem, wada produktu, czy niejasne? | Rozmowa z klientem, wybór zamiennika z magazynu |

**Podział decyzji agenta na wykonawców:**

- **Kryterium podziału** – jak bardzo decyzja musi być pewna i czy da się ją zapisać jako regułę: najpierw kod, potem decision model, na końcu LLM.
- Każdy kolejny wykonawca łata słabość poprzedniego: kod nie zrozumie swobodnego tekstu → decision model; decision model wybiera tylko z naszych opcji i nie rozmawia → LLM.

> Model może **poprosić** o wymianę, ale to **kod decyduje**, czy wymiana jest dozwolona.

---

## 5. Decyzje agenta - Kod

**Kod w decyzjach agenta to deterministyczna logika, która wymusza reguły (guardrails) i liczy wyniki – model nie może jej obejść, bez względu na to, jak klient sformułuje prośbę.**

**Guardrails w agencie wymiany butów:**

| Guardrail | Jak działa w kodzie | Przed czym chroni |
|---|---|---|
| Tożsamość z sesji | Usługa bierze ID klienta z sesji, a nie od modelu | Model nie wybiera, czyje zamówienie widzi |
| Właściciel zamówienia | `get_order` filtruje po ID klienta **i** ID zamówienia | Dostęp do cudzych zamówień |
| Okno wymiany | Wymiana tylko do 30 dni kalendarzowych od dostawy | Klient przekonał model do wyjątku |
| Final sale | Produkty z wyprzedaży końcowej są wykluczone | j.w. |
| Ilość | Ta sama ilość nie mogła już być wymieniona | Podwójna wymiana tej samej pozycji |

**Obliczenia w kodzie agenta wymiany:**

- **Kwalifikacja** (`check_eligibility`) – zwraca, czy prośba przeszła reguły, a jeśli nie, to **powód**; agent ma wynik, który może wyjaśnić klientowi.
- **Kwalifikacja ≠ zgoda** – przejście reguł nie autoryzuje wymiany, tylko potwierdza, że jest możliwa.
- **Wycena** – liczona z kwoty zapłaconej za oryginał, aktualnej ceny zamiennika i opłaty za wymianę; to propozycja, którą klient musi zaakceptować (sekcja 11).

**Przykład: wycena wymiany w kodzie** (pseudokod):

```ts
function quoteExchange(paid: number, replacementPrice: number, fee: number) {
  const difference = replacementPrice - paid;     // dopłata (+) albo zwrot (−)
  return { difference, fee, total: difference + fee };
}
```

> Wszystko, co da się zrobić w kodzie, **robimy w kodzie** – deterministyczne obliczenie nie potrzebuje modelu, a model ma tylko wyjaśnić kwoty, które dał mu kod.

**Ograniczenie kodu i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Kod nie zrozumie swobodnego opisu („buty uciskają mi palce” vs „podeszwa odkleiła się pierwszego dnia”), a od tego zależy dalsza ścieżka | **Decision model** (sekcja 6) – klasyfikuje opis do jednej z naszych kategorii |

---

## 6. Decyzje agenta - Decision model

**Decision model w decyzjach agenta to model, który ocenia tekst według naszych kryteriów i zwraca ustrukturyzowaną odpowiedź z prawdopodobieństwami – dobry wybór, gdy opcji jest stała lista, a kod potrzebuje jednej z nich, żeby wybrać gałąź.**

**Elementy decision modelu:**

- **State** – tekst do oceny (np. wiadomość klienta).
- **Questions** – pytania z nazwą (np. `issue`) i opisem każdej opcji; opisy są tymi samymi, których używa nasz kod.
- **Prawdopodobieństwa** – szansa każdej opcji, razem 100% (w API 0–1); mogą rozkładać się na kilka opcji.
- **Confidence** – jak mocno prawdopodobieństwa wskazują jedną opcję (w API 0–1); to opis predykcji, **nie gwarancja poprawności**.

**Typy pytań decision modelu:**

| Typ | Co zwraca | Przykład |
|---|---|---|
| Choice | Jedna opcja z listy + prawdopodobieństwa | Rodzaj problemu: rozmiar / wada produktu / niejasne |
| Score | Poziom na naszej skali (pozycja w tablicy od 0, to ocena, a nie procent) | Frustracja klienta: 0 spokojny, 1 sfrustrowany, ale uprzejmy, 2 bardzo zły |
| Tak / nie | Prawdopodobieństwo odpowiedzi „tak” | Czy klient prosi o zwrot pieniędzy? (99% vs 2%) |

**Przykład: pytanie typu choice do decision modelu** (uproszczony kształt requestu):

```json
{
  "state": "Te buty uciskają mi palce.",
  "questions": [{
    "name": "issue",
    "type": "choice",
    "choices": {
      "fit_preference": "Rozmiar, krój lub preferencja – bez zgłoszonej wady",
      "product_problem": "Zgłoszona wada lub uszkodzenie produktu",
      "unclear": "Za mało informacji, żeby ocenić problem"
    }
  }]
}
```

**Przykład: odpowiedź decision modelu na to pytanie** (uproszczony kształt response):

```json
{
  "answers": {
    "issue": {
      "choice": "fit_preference",
      "confidence": 1.0,
      "probabilities": { "fit_preference": 1.0, "product_problem": 0.0, "unclear": 0.0 }
    }
  }
}
```

**Zachowania decision modelu sprawdzone na zestawie testowym:**

| Wiadomość klienta | Wynik | Co sprawdza |
|---|---|---|
| „Te buty uciskają mi palce.” | `fit_preference` (100%) | Codzienne słownictwo – klient nie użył słowa „rozmiar” |
| „Podeszwa odkleiła się pierwszego dnia.” | `product_problem` | Rozpoznanie zgłoszonej wady |
| „Coś jest nie tak z butami.” | `unclear` (rozkład na kilka opcji) | Brak szczegółów → agent dopytuje |
| „Są ciasne, a podeszwa się odkleiła.” | `product_problem` | Nakładające się opisy – opis `fit_preference` wyklucza wadę |

**Użycie odpowiedzi decision modelu w kodzie:**

1. **Walidacja** – sprawdź, czy odpowiedź ma oczekiwaną opcję i poprawne liczby; jeśli nie, zatrzymaj się, zanim agent zadziała na złej odpowiedzi.
2. **Gałąź** – kod wybiera kolejny krok na podstawie opcji i confidence.
3. **Akcja** – kod wykonuje gałąź: propozycja wymiany, przekazanie do zespołu jakości albo pytanie doprecyzowujące.

**Przykład: wybór gałęzi po odpowiedzi decision modelu** (pseudokod):

```ts
const MIN_CONFIDENCE = 0.8;  // próg do ustalenia evalami

function issueBranch(answer) {
  if (answer.confidence < MIN_CONFIDENCE || answer.choice === "unclear") return "clarify";
  if (answer.choice === "product_problem") return "human_review";   // polityka: wada → człowiek
  return "proposal";                                                 // fit_preference → wycena
}
```

**Zasady projektowania pytań do decision modelu:**

- **Opcja „niejasne”** – bez niej model musi wybrać wyjaśnienie, którego klient nie podał.
- **Opisy rozróżniające** – opis opcji ma wykluczać inne (np. „bez zgłoszonej wady”), żeby rozstrzygnąć nakładające się przypadki.
- **Własny zestaw testowy** – przypadki wokół rozróżnień, których agent potrzebuje; przy złej odpowiedzi sprawdź, czy wiadomość ma dość informacji i czy opcje opisują potrzebne rozróżnienie.
- **Próg z evali** – próg confidence (np. 0.8) jest arbitralny, dopóki nie ustalą go evale; **pewna odpowiedź też bywa błędna**.
- **Prawdopodobieństwo zamiast boolean** – w pytaniu tak/nie to kod decyduje, jakie prawdopodobieństwo wystarczy.

> Decision model to **pomocnik od sortowania zamówień**: wkłada każdą prośbę do jednej z naszych przegródek i mówi, jak bardzo jest pewny – ale co zrobić z przegródką, decyduje kod.

**Ograniczenie decision modelu i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Decision model wybiera tylko z naszych opcji – nie poprowadzi rozmowy, nie dopyta klienta i nie wybierze zamiennika z magazynu | **LLM** (sekcja 7) – rozmowa, interpretacja prośby i wybór narzędzi |

---

## 7. Decyzje agenta - LLM

**LLM w decyzjach agenta to model do zadań otwartych – rozmowy, interpretacji prośby i wyboru narzędzi – a o tym, który LLM i od którego dostawcy obsłuży zadanie, decyduje gateway z routingiem modeli.**

**Zadania LLM w agencie wymiany:**

- **Interpretacja prośby** – „większy rozmiar”, „inny kolor”, „pomóż mi wybrać” → zapytanie do magazynu z filtrami (sekcja 8).
- **Wyjaśnienie wyniku** – agent tłumaczy klientowi wycenę i powód odmowy z kwotami i powodami, które dał kod (sekcja 5).
- **Wybór narzędzi** – kolejny krok pętli, w granicach, które ustalił kod.

### Gateway dostawców LLM

**Gateway dostawców LLM to warstwa, przez którą agent woła wszystkie modele – z adapterem dla każdego dostawcy, żeby wszyscy „mówili tym samym językiem”, a dodanie lub usunięcie dostawcy nie było problemem.**

**Diagram: gateway z adapterami dostawców LLM** (przykład: cotygodniowy digest):

```
Sortowanie notatek (łatwe) ──┐                ┌─► Adapter OpenAI    ──► mały model
Pisanie digestu (reszta)  ───┼──► Gateway ────┼─► Adapter Anthropic ──► główny model
Okładka (obraz)           ───┘                └─► Adapter Gemini    ──► model obrazów
```

**Powody, by nie wiązać się z jednym dostawcą LLM:**

- **Vendor lock-in** – łatwiej przejść na model, który jest akurat najlepszy.
- **Wiele modeli naraz** – np. Gemini do obrazów, decision model, Anthropic i OpenAI dla kilku perspektyw.
- **Platformy** – OpenRouter daje jeden dostęp do wielu modeli (ale nie każdą natywną funkcję API dostawcy); dla B2B: Amazon Bedrock, Microsoft Azure.

### Routing modeli LLM

**Routing modeli LLM to kierowanie łatwych zadań do mniejszego, szybszego i tańszego modelu (albo niższego poziomu reasoning), a trudnych do mocniejszego – pierwszy krok to para primary / secondary.**

**Diagram: prosty routing modeli LLM regułą w kodzie:**

```
Zadanie ──► Reguła w kodzie ──┬─ wyszukanie (lookup) ──► secondary (mały, szybki)
                              └─ planowanie          ──► primary (mocny)
```

**Inne routery modeli LLM:**

- Bardziej złożone routery (np. model, który sam wybiera najlepszy model do zadania) bywają przesadą.

### Migracja API LLM

**Migracja API LLM to przejście na nowsze API dostawcy – unikamy warstw, które ją utrudniają, bo stare API odcina nas od nowych modeli i funkcji (np. Chat Completions → Responses w OpenAI).**

**Ograniczenie LLM i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| LLM sam niczego nie zrobi w systemach sklepu ani w workspace – potrzebuje narzędzi, a surowe API bywa dla niego pułapką | **Narzędzia agenta** (sekcja 8) – zaprojektowane pod agenta, z weryfikacją wyniku |

---

## 8. Narzędzia agenta

**Narzędzia agenta to zaprojektowane przez nas akcje (schemat + callback), które opakowują API tak, żeby agent wiedział, jak ich użyć, i nie dostawał fałszywych sukcesów – najważniejsze pytania to: czy narzędzie jest potrzebne i czy agent będzie umiał go użyć.**

**Rodzaje narzędzi agenta** (podział: kto woła narzędzie i kto może je zmienić):

| Rodzaj | Kto woła | Kto może zmienić | Przykłady |
|---|---|---|---|
| Natywne narzędzia agenta | Agent | Tylko my | `core.exec`, `web.search`, `web.fetch`, `channel.send`; w agencie wymiany `get_order`, `check_eligibility` |
| Rozszerzone narzędzia agenta | Agent, przez natywne | Agent | Skill `weekly-digest`, skille-skrypty, narzędzia z `tools.create` |
| Narzędzia harnessu agenta | Tylko harness | Tylko my | `journal.append`, `events.add` |

### Narzędzia agenta a API

**Narzędzia agenta a API to wybór, czy agent woła API bezpośrednio, czy przez narzędzie zaprojektowane pod agenta – bezpośrednio działa tylko wtedy, gdy model zna API z wag albo dokumentacja jest bezbłędna.**

**Pułapki bezpośredniego API dla agenta:**

| Pułapka | Przykład | Rozwiązanie w narzędziu |
|---|---|---|
| **False positive** – agent myśli, że akcja się udała | Serwis muzyczny zwraca `200` dla komendy odtwarzacza, nawet gdy odtwarzacz zawiódł | Narzędzie sprawdza stan odtwarzacza i zwraca prawdziwy wynik |
| **Wymagany przebieg** – akcji nie da się zrobić wprost | Stripe nie pozwala zmienić ceny produktu: trzeba utworzyć nową cenę i dezaktywować starą | Narzędzie wykonuje cały łańcuch akcji |
| **Nieznane API** – brak wiedzy w wagach | Wewnętrzne API firmy | Narzędzie z jasną nazwą, opisem i schematem |

**Zasięg pułapek bezpośredniego API:**

- Pułapki dotyczą każdego narzędzia: natywnego (wbudowanego w harness) i takiego, które agent tworzy sam, np. skilla-skryptu wołającego API przez `core.exec` (podsekcje „Natywne narzędzia agenta” i „Rozszerzone narzędzia agenta” niżej).

### Projekt narzędzi agenta

**Projekt narzędzi agenta to dobór nazwy, opisu, schematu i formatu wyniku tak, żeby wejście było bliskie słowom użytkownika, a wynik dawał agentowi dokładne wartości do kolejnego kroku.**

**Zasady projektu narzędzi agenta** (przykład: narzędzie magazynu w agencie wymiany):

- **Filtry bliskie prośbie** – narzędzie przyjmuje rozmiar i kolor, czyli to, co opisuje klient.
- **Dokładne ID w wyniku** – narzędzie zwraca ID produktów z bazy, żeby agent nie wymyślił ID przy wymianie.
- **Stan, nie tylko katalog** – rozmiar 9: 3 pary, rozmiar 10: brak – oba są w katalogu, ale tylko 9 nadaje się do wymiany.
- **Wynik z powodem** – przy odmowie narzędzie zwraca powód (np. z `check_eligibility`, sekcja 5), który agent wyjaśni.
- **Testy narzędzia** – gdy agent tworzy narzędzia sam, dajemy mu nasze zalecenia i sposób testowania nazw, opisów, schematów i formatu wyniku.

**Przykład: wynik narzędzia magazynu dla agenta wymiany** (tool response):

```json
{
  "product": "Niebieskie sneakersy",
  "options": [
    { "productId": "sku_9_blue",  "size": 9,  "color": "niebieski", "available": 3 },
    { "productId": "sku_10_blue", "size": 10, "color": "niebieski", "available": 0 }
  ]
}
```

### Natywne narzędzia agenta

**Natywne narzędzia agenta to mały zestaw narzędzi wbudowanych w harness – w agencie bazy wiedzy cztery, a resztę możliwości agent osiąga kodem w sandboxie (code mode).**

**Natywne narzędzia agenta bazy wiedzy:**

| Narzędzie | Co robi |
|---|---|
| `core.exec` | Wykonuje kod w sandboxie, w workspace |
| `web.search` | Szuka w sieci, ale tylko w zaufanych źródłach |
| `web.fetch` | Pobiera treść URL-a |
| `channel.send` | Wysyła wiadomość do użytkownika |

**Przykład: uprawnienia w workspace agenta bazy wiedzy:**

```
workspace/
├── documents/        ← odczyt i zapis (agent)
├── skills/           ← odczyt i zapis (agent)
├── schedule.yaml     ← odczyt i zapis (agent)
├── events/           ← tylko odczyt (zapisuje harness)
├── journal.jsonl     ← tylko odczyt (harness + journal.append)
└── config.yaml       ← tylko odczyt (zmienia tylko użytkownik)
```

### Rozszerzone narzędzia agenta

**Rozszerzone narzędzia agenta (augmented tools) to skille i dokumenty, które uczą agenta łączyć natywne narzędzia w konkretną pracę – nie dodają nowych schematów, a agent może je zmieniać.**

**Rozszerzone narzędzia agenta bazy wiedzy:**

- Przykład: skill `weekly-digest` używa `web.search`, `core.exec` i `channel.send`, żeby napisać digest według szablonu użytkownika; agent może zmienić i skill, i szablon.
- **Bez nowych schematów** – nowy skill nie zmienia listy narzędzi w kontekście, więc nie psuje cache (sekcja 9).
- **Dreaming** – harmonogram refleksji, w którym agent porządkuje i poprawia swoje skille i dokumenty; tak agent **uczy się i ewoluuje**.

### Narzędzia harnessu agenta

**Narzędzia harnessu agenta to narzędzia, których używa tylko harness – agent widzi ich efekt, ale fizycznie nie może ich wywołać ani zmienić.**

**Narzędzia harnessu agenta bazy wiedzy:**

- **`journal.append`** – dopisuje wpis do Journal po każdej akcji; dzięki temu Journal jest wiarygodnym śladem, którego agent nie poprawi (sekcja 3).
- **`events.add`** – zapisuje zdarzenia w `events/`; agent ma do nich tylko odczyt.

> Natywne narzędzia to **sprzęt kuchenny** – mało, ale niezawodny; przepisy (skille) szef kuchni może poprawiać, ale piekarnika nie przerobi.

**Ograniczenie narzędzi agenta i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent ma narzędzia, ale nie wie, co się właśnie dzieje w środowisku (nowe zdarzenia, harmonogramy, działające instancje) | **Kontekst agenta** (sekcja 9) – harness dynamicznie pokazuje aktualny stan, nie psując cache |

---

## 9. Kontekst agenta

**Kontekst agenta to to, co harness składa modelowi w każdym kroku – przewaga własnego harnessu polega na tym, że dynamicznie pokazuje, co jest dostępne i co się zmieniło, a nie uczy model, co ma robić; przy tym musi chronić cache hit rate.**

**Pojęcia kontekstu agenta:**

- **Cache hit rate** – odsetek kontekstu obsłużonego z prompt cache; jedna z najważniejszych metryk agenta (cel ~99%), bo każda zmiana początku kontekstu unieważnia cache.
- **Developer message** – wiadomość od harnessu (nie od użytkownika) z informacją o stanie środowiska.
- **Wstrzykiwanie w trakcie tury** – stan zmienia się w trakcie pracy, więc nie wystarczy statyczny `AGENTS.md`; harness dopisuje zmiany na końcu kontekstu, a początek zostaje w cache.

**Elementy kontekstu agenta bazy wiedzy:**

| Element | Co zawiera | Cache |
|---|---|---|
| System prompt | Rola i możliwości (personalizowane), żeby agent nie tracił czasu na eksplorację; notatki, które agent sam utrzymuje i poprawia przez refleksję | Tak |
| Narzędzia | W code mode tylko najważniejsze schematy: `exec`, `search`, `fetch`; reszta przez kod | Tak |
| Początkowy developer message | Aktualny stan systemu przed pierwszą wiadomością | Tak |
| User message | Zwykle wiadomość z harmonogramu wysłana przez harness; agent wie, że nie może dopytać, a do użytkownika dociera tylko przez `channel.send` | Tak |
| Mid-turn developer message | Tylko to, **co się zmieniło**: zdarzenia, harmonogramy, działające instancje | Dopisany na końcu – nie psuje cache |
| Tool hooki | Ogólne, „samosterujące” wskazówki przed i po wywołaniu narzędzia (np. o porządku w workspace) | Dopisane na końcu |

**Przykład: kontekst agenta bazy wiedzy z mid-turn developer message:**

```
[system]     Jesteś kuratorem bazy wiedzy… | Możliwości… | Notatki agenta…   ┐
[tools]      exec · search · fetch                                            │
[developer]  Stan: 2 nowe zdarzenia, harmonogram "digest" pon. 08:00          │ cache
[user]       (z harmonogramu) Przygotuj cotygodniowy digest.                  │
[assistant]  tool call: exec(...)                                             │
[tool]       wynik                                                            ┘
[developer]  Zmiana: nowe zdarzenie "link zapisany"; 1 instancja działa       ← mid-turn
[assistant]  tool call: ...                                                   ← tura trwa
```

**Zasady pracy nad kontekstem agenta:**

- Nie ma uniwersalnych odpowiedzi – iterujemy, aż system spełni oczekiwania.
- **Zacznij prosto** – zbuduj środowisko, w którym agent dochodzi do najlepszej formy przez self-play, i nadzoruj ten proces: modele skłaniają się ku złożonej logice, a my szukamy **najprostszego rozwiązania**.
- Zmiany oceniaj evalami, żeby agent nie zmieniał systemu na ślepo.

> Kontekst to **blat szefa kuchni**: nie dokładamy mu przepisów, tylko na bieżąco kładziemy kartkę „co nowego na sali” – na końcu blatu, żeby nie przestawiać tego, co już stoi.

**Ograniczenie kontekstu agenta i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent zna stan, ale jego odpowiedź musi trafić do człowieka albo do programu (UI), który ją obsłuży | **Wyjście agenta** (sekcja 10) – kanał do użytkownika i structured output dla UI |

---

## 10. Wyjście agenta

**Wyjście agenta to droga od agenta do człowieka i do programu – agent w tle dociera do użytkownika tylko przez kanał, a agent w produkcie zwraca structured output, który UI może obsłużyć (np. przyciski „Potwierdź” / „Anuluj”).**

**Drogi wyjścia agenta:**

| Droga | Dla kogo | Przykład |
|---|---|---|
| **Channel** (`channel.send`) | Człowiek – agent bez własnego UI | Krótka notatka, wiadomość, cotygodniowy digest |
| **Structured output** | Program – UI produktu | Obiekt ze statusem, wiadomością i kwotami dla strony sklepu |

**Projektowanie schematu wyjścia agenta:**

- **Zacznij od UI** – co interfejs musi pokazać i co zrobić dalej (np. poprosić o potwierdzenie czy pokazać paragon).
- **Status** – dozwolone wartości, żeby UI obsłużyło każdy wynik.
- **Message** – tekst dla klienta.
- **Pola pod zadanie** – w agencie wymiany kwoty i ID wymiany; w agencie od terminów np. czas wizyty i ID rezerwacji.
- **Opisy pól** – mówią modelowi, co trafia do pola, skąd je wziąć i kiedy zwrócić `null` – nie tylko typ.
- **Schemat w kodzie** – zwykły plik TypeScript z Zod, eksportowany, żeby kod wywołujący agenta mógł go zaimportować.

**Przykład: schemat wyjścia agenta wymiany** (plik `exchange-schema.ts`, Zod):

```ts
import { z } from "zod";

export const exchangeResponseSchema = z.object({
  status: z.enum(["awaiting_confirmation", "completed", "referred_to_quality", "needs_clarification", "not_eligible"])
    .describe("Wynik prośby o wymianę – mówi UI, co pokazać"),
  message: z.string().describe("Tekst, który pokazujemy klientowi"),
  amountDue: z.number().nullable().describe("Dopłata z wyceny usługi; null, gdy nie ma wyceny"),
  exchangeId: z.string().nullable()
    .describe("ID wymiany z wyniku confirm_exchange; null, dopóki wymiana nie jest zakończona"),
});
```

**Przykład: wywołanie agenta ze schematem wyjścia** (serwer strony sklepu, Mastra):

```ts
const result = await agent.generate(customerMessage, {
  structuredOutput: { schema: exchangeResponseSchema },
});
return result.object;   // { status: "awaiting_confirmation", message: "...", amountDue: 0, exchangeId: null }
```

> Structured output to **wydawka**: talerz zawsze wychodzi w tym samym kształcie, więc kelner (UI) wie, co z nim zrobić.

**Ograniczenie wyjścia agenta i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Status `awaiting_confirmation` nic nie gwarantuje – agent może wywołać kilka narzędzi przed odpowiedzią i dokończyć wymianę bez zgody klienta | **Workflow** (sekcja 11) – kod zatrzymuje proces na propozycji i wznawia go dopiero po decyzji klienta |

---

## 11. Workflow

**Workflow to zdefiniowane w kodzie kroki zadania i reguły przejść między nimi – może się zatrzymać (suspend), zapisać postęp i wznowić (resume) po decyzji człowieka, więc agent nie wykona akcji bez zgody.**

**Cykl życia workflow wymiany:**

1. **Assess** – kwalifikacja (sekcja 5), decision model (sekcja 6), wycena; brak propozycji → wynik wraca do agenta, który go wyjaśnia.
2. **Suspend** – jest propozycja → workflow zapisuje postęp w bazie, powiązany z rozmową; agent pokazuje propozycję i kończy turę.
3. **Resume** – klient odpowiada → harness wczytuje zapisany run i wznawia krok potwierdzenia z decyzją w `resumeData`.
4. **Confirm / decline** – potwierdzenie → usługa próbuje wymiany i zwraca paragon; odmowa → koniec.

**Diagram: workflow wymiany:**

```
assess ──brak propozycji──► wynik dla agenta
   │
   └─propozycja──► confirm ──(brak decyzji)──► suspend ··· czekamy na klienta ···
                      ▲                                          │
                      └──────────── resume (decyzja) ◄───────────┘
                      │
                      ├─ decline ──► koniec
                      └─ confirm ──► wymiana + paragon
```

**Przykład: workflow wymiany** (pseudokod w stylu Mastra):

```ts
const assess = createStep({
  id: "assess",
  execute: async ({ inputData }) => prepareExchangeFlow(inputData),  // kwalifikacja, decision model, propozycja
});

const confirm = createStep({
  id: "confirm",
  execute: async ({ inputData, resumeData, suspend }) => {
    if (!inputData.proposal) return inputData;                        // agent wyjaśni wynik
    if (!resumeData?.decision) return suspend({ proposal: inputData.proposal }); // pauza i zapis
    if (resumeData.decision === "decline") return { status: "cancelled" };
    return completeExchange(inputData.requestId, inputData.proposal); // sekcja 12
  },
});

export const exchangeWorkflow = createWorkflow({ id: "exchange" })
  .then(assess)
  .then(confirm)
  .commit();
```

**Rejestracja workflow:**

- Workflow rejestrujemy w frameworku obok agenta; agent wznawia go narzędziem (np. `confirm_exchange`).

> Workflow to **zamówienie z akceptacją gościa**: kuchnia przygotowuje propozycję, odkłada bloczek i nie rusza dalej, dopóki gość nie powie „tak”.

**Ograniczenie workflow i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Po wznowieniu model może wywołać narzędzie ponownie (źle zrozumiał wynik, uznał kolejną wiadomość za prośbę o powtórkę) | **Niezawodność** (sekcja 12) – idempotency i limity |

---

## 12. Niezawodność

**Niezawodność agenta to zabezpieczenie przed skutkami powtórzeń, ponowień i równoległych zmian – to klasyczna inżynieria oprogramowania (idempotency, limity, kolejki), która nadal obowiązuje, gdy decyzje podejmuje model.**

**Ryzyka niezawodności agenta:**

| Ryzyko | Przyczyna | Rozwiązanie |
|---|---|---|
| **Podwójna akcja** – dwie wymiany zamiast jednej | Model powtórzył tool call | **Idempotency** – ten sam request ID → zapisany paragon, bez drugiej wymiany |
| **Ukryte ponowienia** – koszt i czas rosną poza wiedzą agenta | Narzędzie ma własny retry (np. decision model: 2 ponowienia, timeout 10 s, max 3 próby) | **Limity na dwóch poziomach** – kroki agenta (np. 5) i praca każdego narzędzia |
| **Utrata danych** | Równoległe aktualizacje tych samych dokumentów | Kolejki albo wersjonowanie |
| **Działanie na złej odpowiedzi modelu** | Odpowiedź bez oczekiwanej opcji lub z błędnymi liczbami | Walidacja (sekcja 6) |
| **Fałszywy sukces** | API zwraca `200` mimo błędu | Weryfikacja w narzędziu (sekcja 8) |

**Zasady niezawodności agenta:**

- **Request ID w kodzie** – kod zachowuje ID prośby, zamiast liczyć, że model pamięta, co już zrobił; gdyby każde ponowienie dostało nowe ID, usługa nie rozpoznałaby powtórki.
- **Ponowienia w narzędziu nie liczą się do limitu agenta** – limit kroków agenta ich nie widzi, więc narzędzie potrzebuje własnego limitu.
- **Powtórka kosztuje** – nawet gdy nie zmienia danych, zabiera czas i pieniądze.

**Przykład: idempotentna wymiana** (pseudokod):

```ts
async function completeExchange(requestId: string, proposal: Proposal) {
  const done = await db.exchanges.findByRequestId(requestId);
  if (done) return done.receipt;                 // powtórka → ten sam paragon
  const receipt = await store.exchange(proposal);
  await db.exchanges.save({ requestId, receipt });
  return receipt;
}
```

> Idempotency to **numer bloczka**: kuchnia, która dostanie ten sam bloczek drugi raz, nie gotuje drugiego dania, tylko pokazuje, że już je wydała.

**Ograniczenie niezawodności i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Zabezpieczenia działają w jednym przebiegu, a agent w tle pracuje tygodniami: musi pamiętać poprzednie runy, dostosować się do nas i przetrwać awarię | **Długie zadania** (sekcja 13) – pamięć między runami, refleksja i durable execution |

---

## 13. Długie zadania

**Długie zadania to praca agenta rozłożona na wiele uruchomień w tle (dni, tygodnie) – agent musi pamiętać poprzednie runy, dostosowywać się do naszej aktywności i wznawiać pracę po awarii lub pauzie.**

**Pętla agenta bazy wiedzy w długim zadaniu:**

1. **Obserwuj** – zdarzenia (np. „aktywność: dużo pracy”, „e-mail: otwarty”, „wiadomość: przeczytana”) i dokumenty.
2. **Reflektuj** – przeczytaj Journal: co zadziałało, co użytkownik wykorzystał, a co zignorował.
3. **Działaj** – research w zaufanych źródłach, zapis wniosków w dokumentach, wiadomość przez kanał.
4. **Zaplanuj** – ustaw kolejną pobudkę w harmonogramie: rzadziej w pracowitym tygodniu, częściej i głębiej, gdy eksplorujemy.

**Mechanizmy długich zadań:**

- **Pamięć między runami** – Journal (co zrobił) + Documents (wnioski zapisane w ustrukturyzowany sposób); agent filtruje wpisy dziennika, żeby obserwować i reflektować nad poprzednimi przebiegami (np. skan aktywności w X czy Raindrop).
- **Zdarzenia jako feedback** – na ich podstawie agent zmienia zachowanie albo przerywa część akcji.
- **Proaktywność bez sztywnego harmonogramu** – agent sam decyduje, co robi, jak często i jak „głośno”.
- **Kontrola** – każda zmiana jest zapisana w bazie wiedzy i da się ją cofnąć, więc praca w tle nie oznacza utraty kontroli.
- **Durable execution** – logika w stylu `pi-durable`: wznowienie po prawie każdej awarii i pauza na dowolnie długo.
- **Watchery i cykliczne pobudki** – koncepcje w stylu `pi-until`.

> Agent w tle to **kuchnia pracująca na wiele zmian**: każda zmiana czyta zeszyt poprzedniej (Journal), zapisuje swoje wnioski i sama ustala, kiedy przyjdzie następna.

**Wartość budowy agenta:**

- Nawet jeśli nowe modele lub harnessy szybko zastąpią naszego agenta, doświadczenie z jego budowy zostaje i przyda się przy bardziej zaawansowanych systemach.

---

## 14. Wnioski

**Najważniejsze wnioski z sekcji:**

| Sekcja | Wniosek |
|---|---|
| 1. Własny agent | **Własny harness** budujemy, gdy agent potrzebuje **danych całej platformy, naszych reguł albo pracy w tle** – harness użytkownika tego nie da. |
| 2. Architektura agenta | Architektura agenta to **decyzje o autonomii, środowisku i granicach**, a nie lista funkcji. |
| 3. Prymitywy środowiska | Zamiast projektować funkcje, **kształtujemy środowisko** z kilku **prymitywów**, z których agent sam składa zachowanie, a **Journal** pokazuje każdy krok. |
| 4. Decyzje agenta | **Wszystko, co da się zrobić w kodzie, robimy w kodzie** – model tylko tam, gdzie kod nie wystarczy. |
| 5. Decyzje agenta - Kod | **Guardrails** i obliczenia w kodzie działają **bez względu na to, co powie model**. |
| 6. Decyzje agenta - Decision model | Decision model daje **opcję z prawdopodobieństwami**, ale **gałąź i próg wybiera kod**, a próg ustalają **evale**. |
| 7. Decyzje agenta - LLM | LLM prowadzi **rozmowę i wybiera narzędzia**, a **gateway z adapterami i routing** pozwalają zmieniać modele bez przebudowy agenta. |
| 8. Narzędzia agenta | Dobre narzędzie **opakowuje API**, chroni przed **fałszywym sukcesem** i zwraca **dokładne wartości** do kolejnego kroku. |
| 9. Kontekst agenta | Harness pokazuje **co się zmieniło** przez **mid-turn developer message**, dopisany na końcu, żeby chronić **cache hit rate**. |
| 10. Wyjście agenta | **Structured output** zaczyna się od **potrzeb UI**, a opisy pól mówią modelowi, **co i skąd** wpisać. |
| 11. Workflow | **Workflow z suspend/resume** sprawia, że akcja czeka na **zgodę człowieka** w kodzie, a nie w prompcie. |
| 12. Niezawodność | **Idempotency** i **limity na dwóch poziomach** to klasyczna inżynieria, która **nadal obowiązuje** przy agentach. |
| 13. Długie zadania | Agent w tle pamięta przez **Journal i Documents**, dostosowuje się przez **refleksję** i przetrwa awarię dzięki **durable execution**. |
| Całość | Specjalizowany agent łączy **logikę deterministyczną i niedeterministyczną** – i dlatego bywa **bardziej użyteczny niż agent ogólny**. |

---

## 15. Pytania

**Typowe pytania z interview i krótkie odpowiedzi:**

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Własny agent | Po co budować własnego agenta, skoro są Claude czy Devin? | Bo harness użytkownika nie ma danych całej platformy, naszych reguł ani pracy w tle |
| 1. Własny agent | Jak można zbudować własnego agenta? | Od zera, na frameworku (Mastra, Agents SDK) albo na open-source harnessie (Pi, Goose) |
| 1. Własny agent | Jaka jest wada frameworków agentowych? | Mogą odciąć nas od niskopoziomowego dostosowania |
| 2. Architektura agenta | Jakie pytania zadać przy projektowaniu architektury agenta? | O autonomię, UI, profile, możliwości, integracje, pamięć, self-evolve, kontekst, cache, komunikację i bezpieczeństwo |
| 2. Architektura agenta | Co znaczy agent self-evolving, primitive-based, durable? | Sam się konfiguruje, składa zachowanie z ogólnych klocków i przetrwa awarię oraz długą pracę w tle |
| 3. Prymitywy środowiska | Czym jest prymityw środowiska agenta? | Ogólnym klockiem (np. Event, Schedule, Journal), z którego agent składa zachowanie |
| 3. Prymitywy środowiska | Jak zmienia się rola programisty przy agentach? | Z projektowania funkcji na kształtowanie środowiska: interfejsu, reguł i granic |
| 3. Prymitywy środowiska | Dlaczego Journal jest tylko do dopisywania? | Żeby był wiarygodnym śladem, co agent zrobił i dlaczego |
| 3. Prymitywy środowiska | Dlaczego agent z prymitywami w plikach potrzebuje sandboxa? | Bo pracuje z plikami, pisząc kod |
| 4. Decyzje agenta | Jak dzielić decyzje między kod a modele? | Co da się zrobić w kodzie – kod; stała lista opcji – decision model; reszta – LLM |
| 5. Decyzje agenta - Kod | Czym jest guardrail? | Regułą w kodzie, której model nie obejdzie, np. okno 30 dni na wymianę |
| 5. Decyzje agenta - Kod | Dlaczego ID klienta bierzemy z sesji, a nie od modelu? | Żeby model nie decydował, czyje dane widzi |
| 5. Decyzje agenta - Kod | Czy kwalifikacja oznacza zgodę na wymianę? | Nie – tylko potwierdza, że wymiana jest możliwa; zgodę daje klient |
| 6. Decyzje agenta - Decision model | Czym jest decision model? | Modelem, który ocenia tekst według naszych kryteriów i zwraca opcję z prawdopodobieństwami |
| 6. Decyzje agenta - Decision model | Jakie typy pytań obsługuje decision model? | Choice (kategoria), score (poziom na skali), tak/nie (prawdopodobieństwo „tak”) |
| 6. Decyzje agenta - Decision model | Czy wysokie confidence oznacza poprawną odpowiedź? | Nie – to opis predykcji, a pewna odpowiedź też bywa błędna |
| 6. Decyzje agenta - Decision model | Po co opcja „niejasne”? | Żeby model nie musiał wybierać wyjaśnienia, którego klient nie podał |
| 6. Decyzje agenta - Decision model | Jak ustalić próg confidence? | Evalami na własnym zestawie testowym |
| 7. Decyzje agenta - LLM | Po co gateway z adapterami dostawców? | Żeby wszyscy dostawcy mówili tym samym językiem, a ich zmiana nie była problemem |
| 7. Decyzje agenta - LLM | Czym jest routing modeli? | Kierowaniem łatwych zadań do tańszego modelu, a trudnych do mocniejszego (primary / secondary) |
| 7. Decyzje agenta - LLM | Jaka jest wada OpenRouter? | Nie każda natywna funkcja API dostawcy jest tam dostępna |
| 8. Narzędzia agenta | Dlaczego agent nie powinien zawsze wołać API bezpośrednio? | API bywa źle zaprojektowane: fałszywe sukcesy, wymagane przebiegi, nieznane endpointy |
| 8. Narzędzia agenta | Czym jest false positive w narzędziu? | Agent myśli, że akcja się udała, bo API zwróciło `200` mimo błędu |
| 8. Narzędzia agenta | Dlaczego narzędzie powinno zwracać ID z bazy? | Żeby agent użył dokładnych wartości, a nie je wymyślił |
| 8. Narzędzia agenta | Jakie są rodzaje narzędzi agenta? | Natywne (woła agent, zmieniamy my), rozszerzone (skille, które zmienia agent) i narzędzia harnessu (woła tylko harness) |
| 8. Narzędzia agenta | Czym są augmented tools? | Skillami i dokumentami, które uczą agenta łączyć natywne narzędzia; agent może je zmieniać |
| 9. Kontekst agenta | Dlaczego cache hit rate jest krytyczny? | Bo decyduje o koszcie i szybkości każdego kroku agenta |
| 9. Kontekst agenta | Czym jest mid-turn developer message? | Wiadomością harnessu w trakcie tury z tym, co się zmieniło, dopisaną na końcu, żeby nie psuć cache |
| 9. Kontekst agenta | Dlaczego statyczny `AGENTS.md` nie wystarczy? | Bo stan środowiska zmienia się w trakcie tury |
| 10. Wyjście agenta | Od czego zacząć projekt schematu wyjścia? | Od tego, co UI musi pokazać i zrobić dalej |
| 10. Wyjście agenta | Co powinny zawierać opisy pól schematu? | Znaczenie pola, skąd wziąć wartość i kiedy zwrócić `null` |
| 10. Wyjście agenta | Jak agent w tle kontaktuje się z użytkownikiem? | Tylko przez kanał (`channel.send`), bo nie może dopytać |
| 11. Workflow | Czym jest workflow? | Krokami zadania i regułami przejść, zdefiniowanymi w kodzie |
| 11. Workflow | Jak workflow czeka na decyzję klienta? | `suspend` zapisuje postęp, a `resume` wznawia krok z decyzją w `resumeData` |
| 11. Workflow | Dlaczego nie wystarczy, że czat czeka na kolejną wiadomość? | Bo agent może wywołać kilka narzędzi przed odpowiedzią |
| 12. Niezawodność | Czym jest idempotency? | Właściwością, dzięki której powtórzony request nie wywołuje drugiego skutku |
| 12. Niezawodność | Kto pilnuje request ID? | Kod, a nie model |
| 12. Niezawodność | Czy ponowienia w narzędziu liczą się do limitu kroków agenta? | Nie – dlatego narzędzie potrzebuje własnego limitu |
| 12. Niezawodność | Jak chronić się przed równoległymi aktualizacjami? | Kolejki albo wersjonowanie |
| 13. Długie zadania | Jak agent pamięta poprzednie runy? | Przez Journal i wnioski zapisane w dokumentach |
| 13. Długie zadania | Skąd agent wie, że ma się dostosować? | Ze zdarzeń o naszej aktywności i z refleksji nad Journalem |
| 13. Długie zadania | Czym jest durable execution? | Wznawianiem pracy po awarii lub pauzie od miejsca przerwania |
