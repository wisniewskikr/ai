# S02E03 – Możliwości agenta: personalizacja, MCP i skills

## Spis treści

- [Opis](#opis)
- [1. Personalizacja harnessu](#1-personalizacja-harnessu)
- [2. MCP](#2-mcp)
- [3. Możliwości MCP](#3-możliwości-mcp)
- [4. Możliwości MCP (Model) - Tools](#4-możliwości-mcp-model---tools)
- [5. Możliwości MCP (Model) - Resources](#5-możliwości-mcp-model---resources)
- [6. Możliwości MCP (Użytkownik) - Elicitation](#6-możliwości-mcp-użytkownik---elicitation)
- [7. Możliwości MCP (Użytkownik) - Apps](#7-możliwości-mcp-użytkownik---apps)
- [8. Projekt serwera MCP](#8-projekt-serwera-mcp)
- [9. Wdrożenie serwera MCP](#9-wdrożenie-serwera-mcp)
- [10. Skills](#10-skills)
- [11. Skills i narzędzia](#11-skills-i-narzędzia)
- [12. Wnioski](#12-wnioski)
- [13. Pytania](#13-pytania)

---

## Opis

**Cel wykładu:** nauczyć się dawać agentowi nowe możliwości – ogólne instrukcje, serwery MCP i skills – tak, żeby zwiększały szansę na dobry wynik, ale nie ograniczały agenta.

> Agent to **fachowiec**. Najpierw dajemy mu **zasady pracy** zamiast instrukcji krok po kroku (personalizacja, sekcja 1), potem **standardowe złącze**, do którego podłączy narzędzia wielu producentów (MCP i jego możliwości, sekcje 2–7), potem budujemy **własne elektronarzędzie** na to złącze i dostarczamy je tam, gdzie fachowiec pracuje (projekt i wdrożenie serwera MCP, sekcje 8–9), na końcu dokładamy **instrukcję obsługi**, po którą sięga dopiero wtedy, gdy jej potrzebuje (skills i ich połączenie z narzędziami, sekcje 10–11).

---

## 1. Personalizacja harnessu

**Personalizacja harnessu to dopasowanie instrukcji, narzędzi i skilli tak, żeby zwiększyć szansę, że agent zachowa się tak, jak potrzebujemy – bez ograniczania go: dajemy zasady zamiast procedur i stale poprawiamy (albo usuwamy) ustawienia.**

**Elementy personalizacji harnessu:**

- **Custom instructions** – stałe instrukcje dla agenta wczytywane na starcie (np. `AGENTS.md`).
- **Hooki** – deterministyczna logika uruchamiana przy zdarzeniach harnessu (np. przed commitem, po tool callu); może przypomnieć agentowi instrukcję albo go zablokować.
- **Narzędzia** – możliwości działania w świecie; z zewnętrznych usług i urządzeń dostarcza je zwykle MCP – sekcje 2–9.
- **Skills** – procedury i wiedza wczytywane na żądanie – sekcje 10–11.
- **Rozszerzenia i sandbox** – modyfikacje harnessu i środowiska, w którym agent pracuje.

**Trzy sposoby pilnowania jakości kodu przed commitem:**

| | Sztywna reguła w `AGENTS.md` | Hook (np. Husky) | Ogólna instrukcja + hooki wspierające |
|---|---|---|---|
| Przykład | „Zawsze uruchamiaj `pnpm lint` i `pnpm test` przed commitem.” | Hook pre-commit zawsze uruchamia lint i wszystkie testy | „Weryfikuj zmiany proporcjonalnie do ich wpływu. Napisz, co uruchomiłeś.” |
| Pewność | Brak – agent może się rozproszyć | Wysoka – agent jest blokowany | Agent sam dobiera sprawdzenie do zmiany; hooki zabezpieczają to, co krytyczne |
| Koszt | Pełny lint i testy przy każdym commicie | Jak obok – a do tego agent albo człowiek może wyłączyć hook, bo spowalnia pracę | Tylko testy, których dotyczy zmiana |
| Ryzyko | Zignorowana reguła | Obejście albo wyłączenie hooka | Trzeba ufać ocenie agenta – dlatego hooki wspierają, a nie blokują |

**Zasady dobrych instrukcji dla agenta:**

| Zasada | Na czym polega |
|---|---|
| **Zasady zamiast procedur** | Zamiast mówić agentowi, co ma zrobić, dajemy mu zasady i ufamy, że model dobrze je zastosuje |
| **Powód za zasadą** | Agent, który zna powód zasady, lepiej się do niej dopasuje, a nawet świadomie ją pominie, gdy da to lepszy wynik |
| **Dynamiczne granice** | Harness wstrzykuje informację o kliencie – agent inaczej działa w aplikacji mobilnej, a inaczej uruchomiony z harmonogramu (np. agent ambient nie pyta o potwierdzenie) |
| **Zachowanie domyślne** | Zmiana domyślnego zachowania modelu wymaga instrukcji – i to powtarzanej w trakcie interakcji hookami, bo sam system prompt nie wystarcza |
| **Preferencje** | Model nie zna naszych preferencji ani kontekstu pracy – przekazujemy je, ale zostawiamy agentowi przestrzeń na najlepszą drogę |
| **Rozszerzalność** | Pytamy: jak zachowają się nasze zasady, gdy skills wprowadzą nowe zachowania? |

**Rdzeń agenta a profil użytkownika:**

- **Core instructions** – rdzeń agenta; musi być bardziej ogólny niż reszta, bo rozszerzają go profile użytkowników, zasoby i skills.
- **Personalizacja profilu użytkownika** – rozszerza rdzeń, ale nie powinna go nadpisywać.
- **Brak nadpisywania** – technicznie nie da się „nadpisać” instrukcji: system prompt ma w teorii wyższy priorytet niż wiadomości developera i użytkownika, ale w praktyce model nie zawsze to respektuje.
- **Generalizacja narzędzi** – ta sama zasada dotyczy narzędzi: rozszerzamy je skillami tak, żeby agent używał ich po naszemu (sekcja 11).

**Cykl przeglądu personalizacji harnessu:**

1. Modele i harness się poprawiają.
2. Przegląd według harmonogramu sprawdza ustawienia harnessu.
3. **Popraw** – użyj nowych możliwości modelu i harnessu.
4. **Usuń** – ustawienia, których agent już nie potrzebuje.
5. Zaktualizowana konfiguracja czeka na kolejny przegląd.

> Personalizacja to **zwiększanie szansy**, a nie gwarancja – jak wskazówki dla doświadczonego fachowca: mówimy, na czym nam zależy i dlaczego, a nie którą ręką ma trzymać młotek.

**Ograniczenie personalizacji harnessu i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Instrukcje sterują zachowaniem, ale nie dają nowych możliwości – agent nie zadziała w usłudze ani na urządzeniu, do którego nie ma dostępu, a narzędzie zdefiniowane w jednej aplikacji trzeba powielać w każdej kolejnej | **MCP** (sekcja 2) – jeden standard, przez który każda zgodna aplikacja odkrywa i wywołuje te same możliwości |

---

## 2. MCP

**MCP (Model Context Protocol) to standard połączenia agenta (harnessu) z zewnętrznymi aplikacjami, usługami i urządzeniami – serwer MCP wystawia możliwości raz, a każda zgodna aplikacja je odkrywa i wywołuje, bez kopiowania kodu.**

**Role w MCP:**

| Rola | Co to jest | Przykład |
|---|---|---|
| **Host** | Harness agenta | Claude, Codex, Goose, nasza aplikacja |
| **Klient MCP** | Komponent w hoście, który obsługuje połączenie z dokładnie jednym serwerem MCP | Klient MCP `orders` w naszym agencie sklepu |
| **Serwer MCP** | Lokalny albo zdalny proces, który wystawia narzędzia i zasoby | Serwer zamówień sklepu, kalendarz, światła |

**Diagram: host z dwoma klientami MCP:**

```
┌─ Host (harness) ──────────┐
│  Agent                    │
│  Klient MCP ──────────────┼──► Serwer MCP kalendarza ──► usługa kalendarza
│  Klient MCP ──────────────┼──► Serwer MCP świateł    ──► urządzenie
└───────────────────────────┘
```

**Transporty MCP:**

| | STDIO | Streamable HTTP |
|---|---|---|
| Gdzie działa serwer MCP | Lokalny proces, zwykle na maszynie hosta | Pod adresem (np. `http://127.0.0.1:3000/mcp`, po wdrożeniu HTTPS) |
| Kto może się połączyć | Tylko host na tej maszynie | Każdy klient MCP, który zna adres |

**Wspólny kod klienta MCP:**

- Reszta kodu klienta MCP – połączenie, lista narzędzi, wywołanie – jest taka sama dla obu transportów.

**Przepływ wywołania narzędzia MCP:**

1. Klient MCP pyta serwer MCP o narzędzia (`tools/list`) i dostaje nazwy, opisy i schematy.
2. Harness pokazuje je modelowi – pełne schematy albo częściej skrót: nazwa i opis.
3. Model wybiera narzędzie i generuje argumenty (tool call).
4. Harness prosi serwer MCP o wykonanie callbacku (`tools/call`).
5. Serwer MCP zwraca wynik, a harness wkłada go do kontekstu modelu.

**Narzędzia MCP a narzędzia natywne:**

- To ta sama mechanika co przy narzędziach natywnych – różnica: **schemat pochodzi z serwera MCP** i to **serwer MCP wykonuje callback**.
- **Model nie wie o MCP** – widzi zwykłe narzędzia.

### MCP a CLI

**MCP a CLI to wybór, czy agent dostaje możliwość przez protokół, czy przez program w terminalu – CLI wygrywa lokalnie, dla jednego użytkownika, a MCP przy zdalnym dostępie, wielu aplikacjach i wielu użytkownikach.**

**Porównanie MCP i CLI:**

| | CLI | MCP |
|---|---|---|
| Gdzie najlepiej | Lokalne procesy, jeden użytkownik | Zdalne usługi, wiele aplikacji i użytkowników |
| Koszt kontekstu | Niski – jedno narzędzie `bash` | Dawniej wysoki: harness wkładał schematy wszystkich narzędzi z góry (jeden serwer MCP to nawet 50–90 narzędzi), a każdy wynik trafiał do kontekstu w całości; dziś code mode – model doczytuje tylko potrzebne funkcje i pisze program, który woła narzędzia i zwraca tylko wybrane wyniki (sekcja 4) – obsłuży nawet tysiące |
| Autoryzacja | Zalogowany program na maszynie użytkownika | Wsparcie w protokole (np. OAuth) |
| Co wystawia | Komendy | Narzędzia, zasoby i więcej (sekcja 3) |

> MCP to **standardowe złącze**: narzędzie zbudowane raz pasuje do każdego zgodnego hosta.

**Ograniczenie MCP i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, jak host łączy się z serwerem MCP, ale nie wiemy, co poza narzędziami serwer MCP może mu dać | **Możliwości MCP** (sekcja 3) – przegląd wszystkiego, co wystawia serwer MCP |

---

## 3. Możliwości MCP

**Możliwości MCP to rodzaje elementów, które serwer MCP wystawia hostowi – jeden serwer MCP może dostarczać wiele z nich naraz, a dzielimy je według odbiorcy: model (działa, czyta, korzysta z procedur) albo użytkownik (odpowiada na pytanie, widzi interfejs).**

**Porównanie możliwości MCP:**

| Rola | Możliwość | Co daje | Kto używa | Przykład (sklep) |
|---|---|---|---|---|
| Model | **Tools** (sekcja 4) | Akcje do wykonania | Model – tool callem | `get_order` |
| Model | **Resources** (sekcja 5) | Informacje do przeczytania po URI | Model – przez narzędzia harnessu | Polityka zwrotów |
| Model | **Skills** (sekcje 10–11) | Procedury użycia narzędzi | Model – wczytuje, gdy pasują do zadania | Procedura brakującego produktu |
| Użytkownik | **Elicitation** (sekcja 6) | Formularz z pytaniem serwera MCP, rysowany przez host | Użytkownik – odpowiada | Potwierdzenie wymiany |
| Użytkownik | **Apps** (sekcja 7) | Własny interfejs serwera MCP wyświetlany w hoście | Użytkownik – klika | Podgląd wymiany z brandingiem sklepu |

**Kryterium podziału możliwości MCP:**

- **Model** dostaje akcje, wiedzę i procedury; **użytkownik** dostaje pytanie albo interfejs, a jego odpowiedź wraca do serwera MCP **bez udziału modelu**.
- **Deklaracja przy połączeniu** – serwer MCP deklaruje, które możliwości obsługuje (np. tools i resources), a klient MCP – które obsługuje sam (np. elicitation); serwer MCP sklepu daje wszystkie z tabeli.

**Inne możliwości MCP:**

- **Prompts** – gotowe szablony poleceń, które wywołuje użytkownik (np. jako slash command).
- **Sampling** – serwer MCP prosi hosta o wywołanie LLM.
- **Autoryzacja** – protokół upraszcza logowanie do usług.
- **Kierunki rozwoju** – bezstanowe serwery MCP (stateless), skills over MCP (sekcja 11), zdarzenia (events, draft).
- **Wsparcie zależy od klienta MCP** – nie każdy host obsługuje wszystkie możliwości.

---

## 4. Możliwości MCP (Model) - Tools

**Tools w MCP to akcje, które serwer MCP wystawia z nazwą, opisem i schematami wejścia i wyjścia – inne aplikacje odkrywają je bez znajomości naszego kodu, więc opis musi być zrozumiały sam w sobie.**

**Pojęcia narzędzi MCP:**

- **Odkrywanie** (`tools/list`) – klient MCP pyta serwer MCP o narzędzia i dostaje nazwę, opis, schemat wejścia i (opcjonalnie) wyjścia.
- **Prefiks serwera** – harness łączy nazwę serwera MCP z nazwą narzędzia (np. `orders_get_order`, `spotify__play`, `integrations.spotify.play()`), dlatego nazwa serwera MCP powinna być unikalna.
- **Opis samodzielny** – mówi, co narzędzie zwraca, czyje dane i kiedy go użyć; sama nazwa `get_order` tego nie powie, a inna aplikacja nie zna naszego system promptu.
- **Schemat wejścia** – co podać (numer zamówienia); **schemat wyjścia** – znalezione zamówienie albo jawne „nie znaleziono”.
- **Dwie rejestracje** – serwer MCP wystawia narzędzie, a agent rejestruje odkryte narzędzie obok swoich; potrzebne są obie.
- **Reguły zostają w usłudze** – narzędzie serwera MCP woła istniejącą usługę; opis informuje o ograniczeniu (tylko zamówienia klienta), a usługa je wymusza – przeniesienie narzędzia za MCP tego nie zmienia.

**Przykład: serwer MCP zamówień** (pseudokod):

```ts
const ordersServer = new MCPServer({
  id: "orders",
  name: "Zamówienia sklepu",
  version: "1.0.0",
  tools: { get_order: getOrderTool },   // istniejące narzędzie, bez zmian w logice usługi
});
```

**Przykład: narzędzie `get_order` w odpowiedzi `tools/list`:**

```json
{
  "name": "get_order",
  "description": "Zwraca zamówienie zalogowanego klienta po numerze. Używaj, gdy klient pyta o status, zawartość lub dostawę swojego zamówienia. Nie zwraca zamówień innych klientów.",
  "inputSchema": {
    "type": "object",
    "properties": { "orderId": { "type": "string", "description": "Numer zamówienia, np. 1042" } },
    "required": ["orderId"]
  },
  "outputSchema": {
    "type": "object",
    "properties": { "status": { "enum": ["found", "not_found"] }, "order": { "type": "object" } }
  }
}
```

**Przykład: agent odkrywa narzędzia serwera MCP i rejestruje je obok swoich** (pseudokod):

```ts
const mcp = new MCPClient({ servers: { orders: { url: "http://localhost:4111/mcp" } } });
const discovered = await mcp.listTools();              // { orders_get_order: ... }
const agent = new Agent({ tools: { ...localTools, ...discovered } });
```

**Droga wywołania narzędzia MCP przy szukaniu błędu:**

1. Model wybiera narzędzie (`orders_get_order`).
2. Klient MCP wywołuje serwer MCP.
3. Serwer MCP uruchamia usługę zamówień.
4. Wynik wraca do agenta – gdy coś zawodzi, ta kolejność mówi, które połączenie sprawdzić.

### Code mode dla narzędzi MCP

**Code mode dla narzędzi MCP to inny sposób koordynowania wywołań: model pisze program, który woła te same narzędzia w sandboxie i zwraca do kontekstu tylko wybrane wyniki – MCP nadal łączy z serwerem MCP, zmienia się tylko przetwarzanie wyników.**

**Przykład zadania dla code mode:**

- Klient chce kurtkę przeciwdeszczową w rozmiarze L i plecak, które są dostępne i razem kosztują mniej niż 150 USD; katalog ma setki produktów, a pasujących par jest ponad 1 700.

**Przykład: program napisany przez model w code mode** (pseudokod):

```ts
const jackets = (await products.search({ query: "kurtka przeciwdeszczowa" }))
  .flatMap(p => p.variants).filter(v => v.size === "L" && v.inStock);
const backpacks = (await products.search({ query: "plecak" }))
  .flatMap(p => p.variants).filter(v => v.inStock);

const pairs = jackets.flatMap(j => backpacks.map(b => ({ j, b, total: j.price + b.price })))
  .filter(p => p.total < 150);

return pairs.sort((a, b) => a.total - b.total).slice(0, 3);   // do modelu trafiają tylko 3 pary
```

**Wyniki: bezpośrednie tool calle a code mode** (to samo zadanie, po 3 przebiegi):

| | Bezpośrednie tool calle | Code mode |
|---|---|---|
| Wariantów produktów w kontekście | 720 | 4 |
| Tokeny na request (średnio) | ~51 500 | ~2 100 (z instrukcjami i kodem) – ok. 96% mniej |
| Czas odpowiedzi | ~20,5 s | ~5,6 s – ok. 72% mniej |
| Poprawne odpowiedzi | 1 z 3 | 3 z 3 |

**Elementy code mode dla narzędzi MCP:**

- **`execute_code`** – jedyne narzędzie, które model wywołuje tool callem; argumentem jest program.
- **Stub** – funkcja w sandboxie, którą harness generuje ze schematu z `tools/list`; sama nic nie robi, tylko przekazuje wywołanie do harnessu.
- **Bridge** – jedyny kanał wyjścia z sandboxa; przez niego harness odbiera wywołanie stuba i wykonuje `tools/call` na serwerze MCP.
- **Uwierzytelnienie w harnessie** – połączenia MCP i tokeny zostają w harnessie, więc kod modelu ich nie widzi; harness może też sprawdzić każde wywołanie.

**Przykład: stub wstrzyknięty do sandboxa** (pseudokod):

```ts
// sandbox nie wie, co robi search – tylko przekazuje wywołanie dalej
const products = {
  search: (input) => bridge.call("products", "search", input),
};
```

**Diagram: jedno wywołanie `products.search` w code mode:**

```
Model ──execute_code(kod)──► Harness ──uruchamia──► Sandbox
                                                    │ products.search({ query })
                             Harness ◄──bridge──────┘   (stub)
                             │ tools/call
                             ▼
                             Serwer MCP ──► usługa produktów
                             │ wynik (setki wariantów)
                             Harness ──bridge─────► Sandbox
                                                    │ filter, sort, slice(0, 3)
Model ◄──tylko 3 pary─────── Harness ◄──return──────┘
```

**Odkrywanie narzędzi w code mode:**

| | Wygenerowane instrukcje | Odkrywanie na żądanie |
|---|---|---|
| Na starcie w kontekście | Sygnatury wszystkich funkcji (np. deklaracje TypeScript) – krótsze niż schematy JSON | Lista serwerów MCP albo narzędzie do szukania funkcji |
| Szczegóły funkcji | Model ma je od razu | Model przegląda pliki funkcji (np. `servers/products/search.ts`) albo szuka po opisie i czyta tylko potrzebne |
| Skala | Dziesiątki narzędzi | Nawet tysiące – w kontekście są tylko doczytane funkcje |

**Wdrożenie code mode dla narzędzi MCP:**

- **Rejestracja** – funkcja code mode frameworka (np. w Mastra) dostaje narzędzia i zwraca **narzędzie wykonujące kod** oraz **wygenerowane instrukcje** (jak pisać program i wołać funkcje); rejestrujemy oba w agencie.
- **Sandbox** – program działa bez dostępu do systemu plików i sieci.
- **Nie tylko MCP** – code mode działa też z narzędziami spoza MCP.
- **Kiedy** – gdy model musiałby czytać i porównywać dużo wyników pośrednich; prosty lookup zamówienia obsłużą bezpośrednie wywołania.
- **Sprawdzaj wynik** – kod, który się wykonał, nie gwarantuje poprawnej odpowiedzi; testuj oba podejścia na własnym zadaniu: poprawność, tokeny i czas.

> Model nie musi czytać każdego rekordu – wystarczy, że **napisze program, który przeczyta je za niego**.

**Ograniczenie tools w MCP i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Narzędzia wykonują akcje, ale informacje referencyjne (polityka zwrotów, tabela rozmiarów) nie są akcją, a wkładanie ich do system promptu kosztuje przy każdym requeście | **Resources** (sekcja 5) – informacje do przeczytania wtedy, gdy są potrzebne |

---

## 5. Możliwości MCP (Model) - Resources

**Resources w MCP to informacje, które klient MCP może przeczytać po URI – serwer MCP je publikuje, ale do kontekstu trafiają dopiero wtedy, gdy agent ich potrzebuje.**

**Elementy resource MCP:**

- **URI** – identyfikuje zasób (np. `policy://returns`).
- **Nazwa i typ treści** – czytelna nazwa i typ MIME (np. `text/markdown`).
- **`resources/list`** – opisuje dostępne zasoby; **`resources/read`** – zwraca treść dla podanego URI.
- **Handler** – zwraca treść zasobu na podstawie URI.

**Narzędzia agenta do resources MCP:**

| Narzędzie | Co robi |
|---|---|
| `list_mcp_resources` | Pyta wszystkie skonfigurowane serwery MCP (nie tylko nasz) o zasoby; zwraca nazwy i URI pogrupowane po serwerach MCP |
| `read_mcp_resource` | Przyjmuje nazwę serwera MCP i URI z listy, a potem czyta zasób przez klienta MCP |

**Publikacja resources MCP a kontekst:**

- Opublikowanie zasobu **nie wkłada go do kontekstu** – agent potrzebuje tych narzędzi, żeby go znaleźć i przeczytać.

**Przebieg: agent odpowiada na pytanie o politykę zwrotów:**

1. Klient pyta: „Jaka jest wasza polityka zwrotów?”.
2. Model nie ma narzędzia z tą informacją, ale ma narzędzie do odkrywania zasobów → `list_mcp_resources`.
3. Wynik: lista zasobów ze wszystkich serwerów MCP, pogrupowana po serwerach MCP – w sumie dwa, w tym `policy://returns`.
4. Model woła `read_mcp_resource` z nazwą serwera MCP i URI z wyniku.
5. Model odpowiada na podstawie treści polityki.

**Źródło prawdy dla resources MCP:**

- Tekst polityki serwer MCP buduje z tych samych reguł, których używa sprawdzanie kwalifikacji do zwrotu – wyjaśnienie nie rozjedzie się z regułami.
- Zanim napiszesz handler, ustal, gdzie żyje informacja autorytatywna – nie twórz kolejnej kopii do utrzymania.

### Pliki jako alternatywa dla resources MCP

**Pliki jako alternatywa dla resources MCP to folder dokumentów udostępniony agentowi bezpośrednio w jego workspace – wybieramy pliki, dajemy narzędzia do szukania i czytania i decydujemy, czy agent może je zmieniać.**

**Konfiguracja plików agenta** (przykład: instrukcje pielęgnacji produktów):

- **Workspace** – lokalny system plików z bazową ścieżką do folderu z dokumentami; dołączenie go do agenta daje agentowi narzędzia plikowe.
- **Tylko odczyt** – do instrukcji pielęgnacji czytanie wystarczy, więc blokujemy zmiany.
- **Opis kolekcji** – instrukcje systemu plików mówią, co zawierają dokumenty; nie wymieniamy każdego pliku, więc nowe pliki agent znajdzie tymi samymi narzędziami.
- **Wdrożenie** – pliki leżą na maszynie agenta, więc trzeba je dołączyć albo zamontować w jego środowisku.
- **Kontrola dostępu** – w każdym frameworku sprawdź, jak naprawdę wymusza dostęp do plików.

**Zasada dostarczania kontekstu agentowi:**

1. Opisz dostępne informacje.
2. Daj narzędzia do ich odkrywania i czytania.
3. Wczytuj treść dopiero wtedy, gdy jest potrzebna.

**Sandbox a dostęp tylko do odczytu:**

| | Sandbox z pełnym dostępem | Dostęp tylko do odczytu |
|---|---|---|
| Co agent może | System plików i wykonywanie kodu | Czytać dokumenty w ograniczonym środowisku |
| Zaleta | Zaawansowane zarządzanie kontekstem – kodem i terminalem sięga do historii sesji, wyników narzędzi i artefaktów | Prostsze i bezpieczniejsze |
| Kiedy | Agent ogólny, długie zadania | Wąskie zadanie, np. odpowiedzi z instrukcji pielęgnacji |

> Zasób to **książka na półce**, a nie kartka na biurku – agent wie, że jest, i bierze ją, gdy jej potrzebuje.

**Ograniczenie resources w MCP i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Model ma akcje i wiedzę, ale niektóre decyzje należą do klienta (np. potwierdzenie wymiany), a klient może rozmawiać z innym agentem niż nasz | **Elicitation** (sekcja 6) – serwer MCP prosi klienta MCP o zebranie odpowiedzi od użytkownika |

---

## 6. Możliwości MCP (Użytkownik) - Elicitation

**Elicitation w MCP to prośba serwera MCP do klienta MCP o zebranie odpowiedzi od użytkownika – serwer MCP definiuje pytanie i dozwolone odpowiedzi, a host (np. Goose) rysuje formularz, a jego klient MCP odsyła decyzję bez udziału modelu.**

**Przebieg: potwierdzenie wymiany w Goose:**

1. Klient sklepu używa Goose (open-source agent ogólny) podłączonego do serwera MCP sklepu.
2. Goose woła `get_order`, potem `get_inventory`, potem `exchange_with_confirmation`.
3. Serwer MCP uruchamia workflow wymiany (kwalifikacja, propozycja) aż do kroku potwierdzenia.
4. Serwer MCP wysyła zapisaną propozycję i oczekiwany kształt odpowiedzi (`elicitation/create`); Goose pokazuje formularz.
5. Klient sklepu wybiera „Odrzuć” → odpowiedź wraca do serwera MCP; workflow zapisuje wybór bez tworzenia wymiany i bez zmiany stanu magazynu.

**Podział odpowiedzialności przy elicitation:**

| Kto | Za co odpowiada |
|---|---|
| Serwer MCP | Pytanie i dozwolone odpowiedzi (potwierdź / odrzuć) |
| Host (np. Goose) | Wygląd formularza i czas oczekiwania na odpowiedź; jego klient MCP odbiera prośbę i odsyła odpowiedź |
| Workflow i baza | Kwalifikacja, propozycja, decyzja o wykonaniu wymiany i zapisany stan procesu |

**Połączenie elicitation z workflow:**

- **Schemat potwierdzenia** – ten sam co w workflow (confirm / decline); mówi klientowi MCP, jakiej odpowiedzi potrzebujemy.
- **ID runu w wiadomości** – schemat zawieszenia (suspend) trzyma ID runu workflow w wiadomości formularza, żeby odpowiedź kontynuowała tę samą wymianę.
- **Resume** – odpowiedź przychodzi jako resume data i wznawia zapisany workflow w kroku potwierdzenia.
- **Ponowne użycie** – serwer MCP dostaje istniejące narzędzia (magazyn, wymiana z potwierdzeniem), a nie nową logikę.

**Przykład: prośba elicitation o potwierdzenie wymiany** (uproszczony kształt):

```json
{
  "method": "elicitation/create",
  "params": {
    "message": "Wymiana: kurtka M → L, dopłata 0 USD. Potwierdzasz? (run: wf_123)",
    "requestedSchema": {
      "type": "object",
      "properties": { "decision": { "type": "string", "enum": ["confirm", "decline"] } },
      "required": ["decision"]
    }
  }
}
```

> Serwer MCP pisze pytanie, host podaje formularz, a **decyzję podejmuje człowiek, nie model**.

**Ograniczenie elicitation i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Formularz rysuje host – pytanie i proste pola; nie pokażemy zdjęć produktów, szczegółów wymiany ani brandingu sklepu | **Apps** (sekcja 7) – serwer MCP dostarcza własny interfejs, który host wyświetla |

---

## 7. Możliwości MCP (Użytkownik) - Apps

**Apps w MCP (MCP Apps) to interfejs HTML, który serwer MCP dostarcza razem z wynikiem narzędzia, a zgodny host wyświetla w sandboxie – z naszym układem, kontrolkami i brandingiem, połączony z tym samym workflow.**

**Structured output a MCP Apps:**

- **Structured output** – agent zwraca dane, a **nasza strona** buduje wokół nich interfejs.
- **MCP Apps** – klient sklepu może używać **innej aplikacji agentowej**; wtedy interfejs dostarcza nasz serwer MCP.

**Mechanizm MCP Apps:**

1. Metadane narzędzia `preview_exchange` wskazują zasób z URI zaczynającym się od `ui://`.
2. Ten URI jest zarejestrowany na tym samym serwerze MCP razem z plikiem HTML.
3. Klient MCP czyta zasób, a host wyświetla go w ramce sandboxa; plik zawiera cały kod interfejsu, więc nie pobiera skryptów ani obrazów z innych stron.
4. Handler w interfejsie dostaje wynik narzędzia (kwoty, szczegóły produktów) i renderuje propozycję.
5. Kliknięcie przycisku woła narzędzie `decide_exchange` z decyzją i podpisaną referencją do zapisanej propozycji – decyzję daje kliknięcie, nie model.
6. Serwer MCP weryfikuje referencję i wznawia workflow, który sprawdza wymianę przed jej wykonaniem.

**Przykład: metadane narzędzia wskazujące interfejs MCP App** (uproszczony kształt):

```json
{
  "name": "preview_exchange",
  "description": "Pokazuje klientowi propozycję wymiany do akceptacji.",
  "_meta": { "ui": { "resourceUri": "ui://store/exchange-preview" } }
}
```

**Porównanie elicitation i MCP Apps:**

| | Elicitation (sekcja 6) | Apps |
|---|---|---|
| Kto rysuje interfejs | Host | Serwer MCP – HTML w sandboxie hosta |
| Co pokażemy | Pytanie i pola formularza | Własny układ, zdjęcia, branding, kontrolki |
| Kiedy | Formularz hosta wystarczy do zebrania odpowiedzi | Interakcja potrzebuje naszego układu lub kontrolek |
| Połączenie z workflow | Odpowiedź wraca jako resume data | Kliknięcie woła narzędzie, które wznawia workflow |

> Structured output daje dane **naszej stronie**, a MCP Apps dają nasz interfejs **w cudzym agencie**.

**Ograniczenie MCP Apps i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Znamy możliwości MCP, ale nie wiemy, co i w jakim kształcie wystawić – serwer MCP, który mapuje całe API, zapycha kontekst i zostawia agentowi filtrowanie, paginację i łączenie wyników | **Projekt serwera MCP** (sekcja 8) – wybór akcji i kształtu narzędzi pod agenta |

---

## 8. Projekt serwera MCP

**Projekt serwera MCP to decyzja, jakie możliwości wystawić (narzędzia, zasoby, skille, interfejsy) i w jakim kształcie – nie mapujemy 100% API ani usługi, tylko projektujemy je tak, żeby interakcja była łatwa dla agenta; najlepiej zacząć od serwera MCP „dla zabawy”.**

**Proces projektowania serwera MCP:**

1. **Typ** – dla lokalnych procesów lepsze jest CLI niż MCP (sekcja 2).
2. **Zakres** – nie mapuj 100% API; ustal początkowy kształt na podstawie przypadków użycia, które AI może wygenerować (np. jako plik HTML lub MDX), i dobierz do nich możliwości MCP: akcja → tools (sekcja 4), wiedza → resources (sekcja 5), decyzja człowieka → elicitation albo Apps (sekcje 6–7), procedura → skills (sekcje 10–11).
3. **Pierwsza wersja** – jak najszczuplejsza, żeby szybko iterować nad rdzeniem; resztę agent dopisze według istniejących wzorców (np. z szablonu serwera MCP).
4. **Iteracje** – evale w popularnych harnessach: jak zmiany logiki i kształtu narzędzi wpływają na zachowanie agenta; najlepiej automatycznie.
5. **Wdrożenie** – sekcja 9.

**Nasza rola w budowie serwera MCP:**

- Agent zbuduje i wdroży cały serwer MCP z dokumentacji usługi – naszą rolą jest ułatwić mu to (szablon), uczynić bardziej niezawodnym i **dopasować do naszych potrzeb** (np. kilka serwerów MCP, skills rozszerzające narzędzia).

### Serwer MCP dla zabawy

**Serwer MCP dla zabawy to serwer MCP budowany dla siebie (np. do Spotify), który staje się częścią codzienności – nie musi zwiększać produktywności, ale uczy problemów z prawdziwych wdrożeń.**

**Możliwości agenta z serwerem MCP Spotify:**

| Możliwość | Kontekst, który dokłada agent | Przykład |
|---|---|---|
| Personalizacja | Pamięć | Preferencje powiązane z porą, miejscem i osobami; playlisty i kolejki |
| Zaawansowane wyszukiwanie | Wiedza modelu i web search | Muzyka z mglistego opisu, np. soundtrack z filmu czy gry |
| Automatyzacja | Urządzenia, kalendarz, lokalizacja | Agent sam dopasowuje muzykę do sytuacji |

**Lekcje z serwera MCP Spotify:**

| Problem | Przykład | Lekcja |
|---|---|---|
| Łączność | Awarie usługi | Informuj agenta o błędach, żeby znalazł rozwiązanie albo poprosił o pomoc |
| API | Losowe wyniki wyszukiwania; zablokowane odtwarzanie przy głośniku Sonos | Spodziewaj się porażek bez sygnału błędu |
| Transkrypcja | Sterowanie głosem w różnych miejscach i warunkach | Poznaj prawdziwe warunki użytkowników |
| Nieoczywiste przypadki | Zmiana muzyki w trybie „nie przeszkadzać”; przypomnienie utworu po miejscu i czasie | Myśl poza podstawowymi komendami – w stronę agentów ambient |
| Niespodzianki | Playlisty, o których byśmy nie pomyśleli | Kształtuj środowisko agenta, żeby lepiej rozumiał nasz kontekst |

### Kształt narzędzi serwera MCP

**Kształt narzędzi serwera MCP to sposób, w jaki narzędzie ukrywa trudne części API – filtrowanie, paginację i doczytywanie szczegółów – i zwraca agentowi gotowy wynik z podpowiedzią kolejnego kroku.**

**Zakres kształtu narzędzi serwera MCP:**

- **Najczęstszy przypadek** – serwer MCP opakowuje API (np. Spotify), dlatego przykłady niżej dotyczą API.
- **Inne źródła** – serwer MCP może też opakować bazę, CLI albo urządzenie, a nawet nie opakowywać niczego: sam dostarcza wiedzę, procedury i logikę (resources, skills, warstwa możliwości – sekcje 5, 9, 11).

**Przykład: trzy endpointy Spotify API zastąpione jednym narzędziem MCP:**

```
GET /v1/search               ┐
GET /v1/me/tracks/contains   ├──► search({ query: "soundtrack Interstellar", limit: 2 })
GET /v1/me/player/devices    ┘
```

**Przykład: wynik narzędzia `search`** (tool response; strzałki wskazują zasady kształtu z listy niżej):

```
{
  "tracks": [                                  ◄── wynik wzbogacony: "saved" z /v1/me/tracks/contains
    { "name": "Cornfield Chase", "uri": "spotify:track:abc", "saved": true },
    { "name": "No Time for Caution", "uri": "spotify:track:def", "saved": false }
  ],
  "activeDevice": "Głośnik w salonie",         ◄── wynik wzbogacony: z /v1/me/player/devices
  "nextCursor": "c2",                          ◄── kursor
  "hints": [                                   ◄── podpowiedzi
    "Odtwórz utwór: play({ uri })",
    "Więcej wyników: search z cursor",
    "Inna akcja: api({ method, path, body })"  ◄── ogólne narzędzie api
  ]
}
```

**Zasady kształtu narzędzi serwera MCP:**

- **Wynik wzbogacony** – zamiast kilku wywołań (wyszukanie, „czy zapisane”, urządzenia) jedno narzędzie zwraca wszystko.
- **Kursor** – paginacja w jednym polu wyniku.
- **Podpowiedzi** – wynik mówi, jakie narzędzie wywołać dalej.
- **Ogólne narzędzie `api`** – furtka do akcji, których nie wystawiliśmy osobno.
- **Unikalna nazwa serwera MCP** – harness łączy ją z nazwą narzędzia (`spotify__play`).
- **Instrukcje serwera MCP** – wiele harnessów je ignoruje albo przycina, ale warto krótko opisać, jak skutecznie używać serwera MCP.

> Agent nie potrzebuje całego API – potrzebuje **kilku dobrze ukształtowanych narzędzi**.

**Ograniczenie projektu serwera MCP i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Serwer MCP na `localhost` działa tylko dla aplikacji na naszej maszynie – inny zespół ani agent klienta się z nim nie połączy | **Wdrożenie serwera MCP** (sekcja 9) – serwer MCP pod adresem HTTPS |

---

## 9. Wdrożenie serwera MCP

**Wdrożenie serwera MCP to wystawienie go pod adresem HTTPS, z którym łączy się każdy klient MCP – w naszym agencie, w aplikacji innego zespołu i w agencie klienta sklepu – bez kopiowania serwera MCP i bez przenoszenia danych.**

**Diagram: wdrożony serwer MCP sklepu:**

```
Nasz agent sklepu           ┐
Aplikacja innego zespołu    ├──HTTPS──► Serwer MCP ──► Usługa zamówień ──► Baza zamówień
Agent klienta (np. Goose)   ┘
```

**Zasady wdrożenia serwera MCP:**

- **Jeden adres** – każdy klient MCP konfiguruje ten sam endpoint i odkrywa te same narzędzia, bez własnej kopii serwera MCP.
- **Dane zostają na miejscu** – serwer MCP woła istniejące usługi; nie przenosimy danych do serwera MCP.
- **Tożsamość z uwierzytelnienia** – we wdrożeniu dla klientów sklepu serwer MCP ustala tożsamość klienta sklepu ze zweryfikowanego kontekstu uwierzytelnienia (nie od modelu) i wymusza, które zamówienia klient widzi.
- **Hosting** – najprościej Cloudflare Workers; albo własny VPS z subdomeną.
- **Dostęp dla agentów** – agenci muszą wiedzieć, jak dostać się do instancji, czytać logi i monitorować problemy.
- **Harness w chmurze** – warto przenieść część agentów z lokalnego harnessu do chmury, żeby działały cały czas.

**Wiele serwerów MCP:**

- **Globalna mapa** – kontekst, dzięki któremu coding agenci znają wszystkie nasze serwery MCP, zarządzają nimi i oceniają zmiany.
- **Użycie wewnętrzne** – serwery MCP dzielą integracje i wiedzę między agentami w firmie.
- **Warstwa możliwości** (capability layer) – serwer MCP wystawia narzędzia do prymitywów (pamięć, integracje, logika deterministyczna), które podróżują z użytkownikiem między jego harnessami.

> Wdrożony serwer MCP to **jedno złącze dla wszystkich**: nasz agent, inny zespół i agent klienta używają tych samych możliwości, a reguły nadal wymuszają nasze usługi.

**Ograniczenie wdrożenia serwera MCP i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Dostępne narzędzia nie gwarantują, że model użyje ich tak, jak chcemy (np. sprawdzi tracking dostarczonego plecaka i uzna, że kurtka też dotarła) | **Skills** (sekcja 10) – procedura, która uczy agenta zadania po naszemu |

---

## 10. Skills

**Skills to zestawy instrukcji, które uczą agenta konkretnego zadania – kroków i ich kolejności – i wczytują się dopiero, gdy pasują do zadania; to wyjątek od „zasad zamiast procedur” (sekcja 1), bo procedura jest specyficzna dla naszego przypadku i model sam jej nie wymyśli.**

**Pojęcia skills:**

- **Procedura** – kroki specyficzne dla naszego przypadku; model musi się o nich dowiedzieć.
- **Description jako trigger** – po nazwie i przede wszystkim opisie model decyduje, czy wczytać skill; porównuje opis z intencją klienta.
- **References** – pliki pomocnicze w folderze skilla, czytane tylko wtedy, gdy wymaga tego gałąź procedury.
- **Progressive disclosure** – wczytywanie skilla warstwami (tabela niżej).
- **Agent Skills** – otwarty standard: jak harness odkrywa pliki skilli, jak podaje modelowi ich opisy i jak daje sposób ich czytania.
- **Miejsce skilla** – zwykle pliki w harnessie (projekt, użytkownik, plugin); może go też wystawić serwer MCP (sekcja 11).

**Warstwy progressive disclosure w skills:**

| Warstwa | Co trafia do kontekstu | Kiedy |
|---|---|---|
| 1 | Nazwa i opis każdego włączonego skilla | Na starcie sesji, tak jak narzędzia |
| 2 | Pełna treść `SKILL.md` | Gdy zadanie pasuje do opisu |
| 3 | Plik z `references/` | Gdy gałąź procedury tego wymaga |

**Przykład: folder skilla brakującego produktu:**

```
missing-item/
├── SKILL.md
└── references/
    └── missing-delivery.md
```

**Przykład: skill brakującego produktu** (plik `missing-item/SKILL.md`):

```markdown
---
name: missing-item
description: Użyj, gdy klient pisze, że czegoś brakuje w paczce, nie dostał części zamówienia albo prosi o dosłanie produktu.
---

1. Zweryfikuj zamówienie (`get_order`) i ustal brakujący produkt.
2. Dopasuj SKU brakującego produktu do jego przesyłki (`get_shipments`).
   Produkty z jednego zamówienia mogą iść osobno – status innej przesyłki
   nic nie mówi o brakującym produkcie.
3. Sprawdź tracking tej przesyłki (`track_shipment`):
   - brak numeru trackingu → sprawdź status realizacji w magazynie
   - w drodze → wyjaśnij klientowi status i zakończ
   - doręczona, a klient zgłasza brak → przeczytaj `references/missing-delivery.md`
     i sprawdź istniejące zgłoszenia (`get_support_cases`)
```

### Pisanie skills

**Dobrze napisany skill to taki, który wczytuje się przy właściwych prośbach i prowadzi agenta przez kroki, w których najłatwiej o błąd – a rzadkie szczegóły trzyma poza głównym plikiem.**

**Zasady pisania skills:**

- **Opis językiem klienta** – „brakuje w paczce”, „dośli”, a nie „dochodzenie w sprawie brakującej pozycji”, bo klient tak nie mówi.
- **Nazwy narzędzi w krokach** – jedna rzecz mniej, którą model musi odgadnąć.
- **Kroki z ryzykiem błędu** – np. dopasowanie SKU do przesyłki: model może by na to wpadł, ale nie za każdym razem.
- **Rozgałęzienia** – procedura mówi, co zrobić w każdym stanie i kiedy się zatrzymać.
- **Rzadkie gałęzie w references** – inaczej trafiałyby do kontekstu przy każdym wczytaniu skilla.

### Testowanie skills

**Testowanie skills to sprawdzenie, czy skill wczytuje się wtedy, kiedy powinien, i czy poprawia wynik – na wielu przebiegach, bo jeden udany run nic nie gwarantuje.**

**Kroki testowania skills:**

1. **Wczytywanie** – różne sformułowania zadania (skill powinien się wczytać) i niepowiązane prośby (nie powinien).
2. **Wykonanie** – czy agent trzyma się procedury, używa narzędzi i references, gdy trzeba, i poprawnie kończy zadanie.
3. **Przypadki brzegowe** – brak informacji i błędy narzędzi: czy agent prosi o pomoc albo się zatrzymuje.
4. **Z i bez skilla** – czy rośnie trafność, maleje liczba zbędnych kroków i rośnie powtarzalność.
5. **Powtórzenia** – te same testy wiele razy.

> Skill to **instrukcja obsługi w szufladzie**: agent widzi jej tytuł, otwiera ją dopiero przy pasującym zadaniu i czyta tylko potrzebny rozdział.

**Ograniczenie skills i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Gdy narzędzie pochodzi z serwera MCP, a skill leży w plikach harnessu, są od siebie oderwane – agent może nie wiedzieć, że do narzędzia jest procedura, a każdy harness zwykle potrzebuje własnej kopii skilla | **Skills i narzędzia** (sekcja 11) – skille na serwerze MCP, powiązane z jego narzędziami |

---

## 11. Skills i narzędzia

**Skills i narzędzia to łączenie procedur z narzędziami, których dotyczą – serwer MCP wystawia oba, opisy wskazują się nawzajem, a router skills składają je w workflow; to wciąż delikatne sterowanie, a nie przymus używania ich razem.**

**Sposoby łączenia skills i narzędzi:**

| Sposób | Jak działa | Przykład |
|---|---|---|
| **Skills i narzędzia na serwerze MCP** | Rozszerzenie skills dla MCP: serwer MCP publikuje skille jako resources, a harness pokazuje modelowi ich nazwy i opisy | Serwer sklepu z narzędziami przesyłek i skillem brakującego produktu |
| **Odnośniki między skills i narzędziami** | Opis narzędzia mówi, że może działać ze skillem, a skill – z jakim narzędziem | Generowanie obrazów i skille stylów |
| **Router skills dla skills i narzędzi** | Skill, który wybiera i łączy inne skille w workflow | Zwiastun w stylu pixel art z retro soundtrackiem |

### Skills i narzędzia na serwerze MCP

**Skills i narzędzia na serwerze MCP to rozszerzenie skills dla MCP (skills over MCP), w którym serwer MCP wystawia narzędzia razem ze skillami – procedury podróżują z serwerem MCP do każdego harnessu, a agent odkrywa je i wczytuje, gdy ich potrzebuje.**

**Diagram: narzędzie i skill na jednym serwerze MCP:**

```
┌─ Harness ─────────────┐
│  Agent                │
│    │ tool call        │
│  Klient MCP           │
└────┼──────────────────┘
     ▼
┌─ Serwer MCP ─────────────────────────────────────────────┐
│  Narzędzie  ◄── prowadzi użycie ──  Skill                │
│                                     (niewczytany, dopóki │
│                                      nie jest potrzebny) │
└──────────────────────────────────────────────────────────┘
```

### Odnośniki między skills i narzędziami

**Odnośniki między skills i narzędziami to wzajemne wskazania w opisach – narzędzie mówi, że może działać ze skillem, a skill, z jakim narzędziem działa – żeby agent znalazł drugą część bez względu na to, od której zaczął.**

**Przykład: opis narzędzia generowania obrazów** (narzędzie serwera MCP, oparte na Replicate):

```json
{
  "name": "generate_image",
  "description": "Generuje obraz z opisu. Może działać ze skillem stylu (concept-art, pixel-art, realistic-photo, cartoon), ale nie musi."
}
```

**Przykład: metadane skilla stylu** (początek pliku `pixel-art/SKILL.md`):

```markdown
---
name: pixel-art
description: Styl pixel art. Używaj z narzędziem generate_image albo samodzielnie, np. do opisu stylu w prompcie.
---
```

**Swoboda przy odnośnikach między skills i narzędziami:**

- **Odnośnik ≠ obowiązek** – instrukcje pozwalają użyć narzędzia bez skilla i skilla bez narzędzia.

### Router skills dla skills i narzędzi

**Router skills dla skills i narzędzi to skille, które wybierają i łączą inne skille w workflow – np. dla narzędzi obrazu, wideo i audio na jednym serwerze MCP.**

**Diagram: router skill na serwerze MCP** (prośba: „Zrób zwiastun w stylu pixel art z retro soundtrackiem”):

```
Agent ──► Router skill ──► Pixel art ──► Animacja ──► Retro
  ┆                          │             │           │
  ┆                     generate_image  generate_video  generate_audio
  └┄┄ może pominąć router i wywołać narzędzie wprost
```

**Przykład: router skill zwiastunu** (plik `trailer-router/SKILL.md`):

```markdown
---
name: trailer-router
description: Użyj, gdy użytkownik prosi o zwiastun, trailer albo krótki film z obrazem i dźwiękiem w wybranym stylu.
---

1. Ustal styl obrazu i dźwięku z prośby; jeśli brakuje stylu, zapytaj.
2. Obraz: wczytaj skill stylu (np. `pixel-art`) i wygeneruj klatki kluczowe (`generate_image`).
3. Wideo: wczytaj skill `animation` i złóż klatki w animację (`generate_video`).
4. Audio: wczytaj skill stylu muzyki (np. `retro`) i wygeneruj ścieżkę (`generate_audio`).
5. Pomiń kroki, których prośba nie wymaga (np. zwiastun bez muzyki).
```

**Workflow z router skills:**

- Skille linkują do siebie, więc złożone workflow są dostępne bezpośrednio przez MCP.

> Agent ma **czysty, ogólny rdzeń** (sekcja 1), a specjalizują go **narzędzia MCP i skills** – dajemy możliwości i procedury, a nie instrukcję każdego ruchu.

---

## 12. Wnioski

**Najważniejsze wnioski z sekcji:**

| Sekcja | Wniosek |
|---|---|
| 1. Personalizacja harnessu | Personalizacja **zwiększa szansę**, a nie gwarantuje wynik – dajemy **zasady z powodami zamiast procedur**, a ustawienia regularnie **poprawiamy albo usuwamy**. |
| 2. MCP | MCP to **standard**, w którym **serwer MCP wystawia możliwości raz**, a każdy zgodny host je **odkrywa i wywołuje** – model widzi zwykłe narzędzia. |
| 2. MCP | **CLI lokalnie**, dla jednego użytkownika; **MCP zdalnie**, dla wielu aplikacji i użytkowników. |
| 3. Możliwości MCP | MCP to **nie tylko narzędzia** – daje też **zasoby, skills, formularze i interfejsy**, ale **wsparcie zależy od klienta MCP**. |
| 4. Możliwości MCP (Model) - Tools | Opis narzędzia MCP musi być **zrozumiały bez naszego kodu**, a **code mode** zmniejsza tokeny i czas, gdy model musiałby porównywać **dużo wyników pośrednich**. |
| 5. Możliwości MCP (Model) - Resources | Opublikowany zasób **nie trafia sam do kontekstu** – agent potrzebuje **narzędzi do listowania i czytania**, a treść powinna pochodzić z **jednego źródła prawdy**. |
| 6. Możliwości MCP (Użytkownik) - Elicitation | **Elicitation** pozwala serwerowi MCP zebrać **decyzję człowieka** przez cudzego klienta MCP i **wznowić workflow** bez udziału modelu. |
| 7. Możliwości MCP (Użytkownik) - Apps | **MCP Apps** dają **nasz interfejs w cudzym agencie** – kliknięcie woła narzędzie zamiast modelu. |
| 8. Projekt serwera MCP | **Nie mapujemy całego API** – dobieramy **możliwości MCP do przypadków użycia**, projektujemy **kilka narzędzi o dobrym kształcie** i zaczynamy od **serwera dla zabawy**. |
| 9. Wdrożenie serwera MCP | Wdrożony serwer MCP to **jeden adres dla wszystkich klientów MCP**, **dane zostają w usługach**, a **tożsamość** pochodzi z uwierzytelnienia, nie od modelu. |
| 10. Skills | Skill to **procedura wczytywana warstwami** (progressive disclosure), a **opis działa jak trigger** napisany językiem klienta. |
| 11. Skills i narzędzia | Skills na **serwerze MCP**, z **odnośnikami do narzędzi** i **routerami**, podróżują z narzędziami do każdego harnessu. |
| Całość | Dobry agent ma **ogólny rdzeń**, a specjalizują go **narzędzia MCP i skills** – **generalizacja** to jedna z najważniejszych umiejętności przy budowie agentów. |

---

## 13. Pytania

**Typowe pytania z interview i krótkie odpowiedzi:**

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Personalizacja harnessu | Czym jest personalizacja harnessu? | Dopasowaniem instrukcji, narzędzi i skilli, które zwiększa szansę na pożądane zachowanie agenta, nie ograniczając go |
| 1. Personalizacja harnessu | Dlaczego „zawsze uruchamiaj lint i testy przed commitem” to słaba reguła? | Agent może ją zignorować, a pełne sprawdzenie przy każdym commicie jest wolne – lepiej „weryfikuj proporcjonalnie do wpływu” i hooki wspierające |
| 1. Personalizacja harnessu | Po co podawać powód zasady? | Agent lepiej się do niej dopasuje albo świadomie ją pominie, gdy to da lepszy wynik |
| 1. Personalizacja harnessu | Czym różnią się core instructions od profilu użytkownika? | Rdzeń jest ogólny i rozszerzany przez profile, zasoby i skills; profil go rozszerza, ale nie nadpisuje |
| 1. Personalizacja harnessu | Czy system prompt zawsze wygrywa z wiadomością użytkownika? | Nie – w teorii ma wyższy priorytet, ale model nie zawsze to respektuje |
| 1. Personalizacja harnessu | Dlaczego personalizację trzeba przeglądać regularnie? | Modele i harnessy się poprawiają, więc część ustawień można ulepszyć, a część usunąć |
| 2. MCP | Czym jest MCP? | Standardem łączenia agenta z zewnętrznymi usługami i urządzeniami: serwer MCP wystawia możliwości, klient MCP je odkrywa i wywołuje |
| 2. MCP | Czym różnią się host, klient i serwer MCP? | Host to harness, klient MCP obsługuje połączenie z jednym serwerem MCP, serwer MCP wystawia narzędzia i zasoby |
| 2. MCP | Jakie są transporty MCP? | STDIO dla lokalnych procesów i Streamable HTTP dla serwerów MCP pod adresem |
| 2. MCP | Kiedy CLI, a kiedy MCP? | CLI lokalnie dla jednego użytkownika, MCP zdalnie dla wielu aplikacji i użytkowników |
| 2. MCP | Dlaczego MCP uchodził za gorszy od CLI? | Harnessy wkładały wszystkie narzędzia serwera MCP do kontekstu z góry; dziś pomaga code mode |
| 3. Możliwości MCP | Co poza narzędziami wystawia serwer MCP? | Resources, prompts, sampling, elicitation, MCP Apps i skills (rozszerzenie) |
| 3. Możliwości MCP | Czy jeden serwer MCP może dawać tools, resources i elicitation naraz? | Tak – serwer MCP deklaruje przy połączeniu, które możliwości obsługuje, a klient MCP, które obsługuje sam |
| 3. Możliwości MCP | Czy każdy klient MCP obsługuje wszystkie możliwości MCP? | Nie – wsparcie zależy od klienta MCP |
| 4. Możliwości MCP (Model) - Tools | Dlaczego opis narzędzia MCP jest ważniejszy niż opis narzędzia lokalnego? | Inna aplikacja odkrywa narzędzie bez znajomości naszego kodu i instrukcji agenta |
| 4. Możliwości MCP (Model) - Tools | Skąd prefiks w nazwie narzędzia MCP (np. `orders_get_order`)? | Harness łączy nazwę serwera MCP z nazwą narzędzia, więc nazwa serwera MCP powinna być unikalna |
| 4. Możliwości MCP (Model) - Tools | Czy przeniesienie narzędzia za MCP zmienia reguły dostępu? | Nie – reguły nadal wymusza usługa, którą woła serwer MCP |
| 4. Możliwości MCP (Model) - Tools | Kiedy warto użyć code mode? | Gdy model musiałby czytać i porównywać dużo wyników pośrednich; prosty lookup obsłużą bezpośrednie wywołania |
| 4. Możliwości MCP (Model) - Tools | Ile może dać code mode? | W przykładzie ok. 96% mniej tokenów, ok. 72% krócej i 3/3 poprawnych odpowiedzi zamiast 1/3 |
| 4. Możliwości MCP (Model) - Tools | Skąd sandbox w code mode ma narzędzia MCP? | Harness wstrzykuje stuby wygenerowane ze schematów; wywołanie stuba wraca przez bridge do harnessu, który woła serwer MCP |
| 4. Możliwości MCP (Model) - Tools | Jak model odkrywa narzędzia w code mode? | Z wygenerowanych instrukcji z sygnaturami funkcji albo na żądanie – przegląda lub wyszukuje tylko potrzebne funkcje |
| 5. Możliwości MCP (Model) - Resources | Czym jest resource w MCP? | Informacją, którą klient MCP czyta po URI, np. polityką zwrotów |
| 5. Możliwości MCP (Model) - Resources | Czy opublikowany resource trafia do kontekstu? | Nie – agent potrzebuje narzędzi do listowania i czytania zasobów |
| 5. Możliwości MCP (Model) - Resources | Skąd brać treść resource? | Z jednego źródła prawdy, np. z tych samych reguł, których używa kod |
| 5. Możliwości MCP (Model) - Resources | Jak udostępnić agentowi pliki bez MCP? | Workspace z folderem, narzędziami plikowymi, opisem kolekcji i trybem tylko do odczytu |
| 6. Możliwości MCP (Użytkownik) - Elicitation | Czym jest elicitation? | Prośbą serwera MCP do klienta MCP o zebranie odpowiedzi od użytkownika przez formularz |
| 6. Możliwości MCP (Użytkownik) - Elicitation | Kto decyduje o wyglądzie formularza elicitation? | Host (np. Goose); serwer MCP definiuje tylko pytanie i dozwolone odpowiedzi |
| 6. Możliwości MCP (Użytkownik) - Elicitation | Jak elicitation łączy się z workflow? | ID runu jedzie w wiadomości formularza, a odpowiedź wraca jako resume data |
| 7. Możliwości MCP (Użytkownik) - Apps | Czym są MCP Apps? | Interfejsem HTML z serwera MCP, który host wyświetla w sandboxie razem z wynikiem narzędzia |
| 7. Możliwości MCP (Użytkownik) - Apps | Elicitation czy MCP Apps? | Elicitation, gdy formularz hosta wystarczy; Apps, gdy potrzebny jest własny układ lub kontrolki |
| 7. Możliwości MCP (Użytkownik) - Apps | Kto podejmuje decyzję po kliknięciu w MCP App? | Użytkownik – kliknięcie woła narzędzie, a serwer MCP weryfikuje referencję i wznawia workflow |
| 8. Projekt serwera MCP | Czy serwer MCP powinien pokrywać całe API? | Nie – agent nie potrzebuje większości funkcji; wybieramy akcje i ich kształt |
| 8. Projekt serwera MCP | Czy serwer MCP musi być pośrednikiem do API? | Nie – może opakować bazę, CLI albo urządzenie, a także sam dostarczać wiedzę i procedury (resources, skills) |
| 8. Projekt serwera MCP | Co jest najtrudniejsze w kształtowaniu narzędzi MCP? | Filtrowanie, paginacja i doczytywanie szczegółów rekordów |
| 8. Projekt serwera MCP | Po co podpowiedzi w wyniku narzędzia? | Żeby agent wiedział, jakie narzędzie wywołać dalej |
| 8. Projekt serwera MCP | Po co budować serwer MCP dla zabawy? | Uczy prawdziwych problemów: awarii, cichych błędów API, transkrypcji i nieoczywistych przypadków |
| 9. Wdrożenie serwera MCP | Jak udostępnić serwer MCP innemu zespołowi? | Wdrożyć pod adresem HTTPS, który każdy klient konfiguruje u siebie |
| 9. Wdrożenie serwera MCP | Czy dane trzeba przenieść do serwera MCP? | Nie – serwer MCP woła istniejące usługi i bazy |
| 9. Wdrożenie serwera MCP | Skąd serwer MCP zna tożsamość klienta sklepu? | Ze zweryfikowanego kontekstu uwierzytelnienia, a nie od modelu |
| 9. Wdrożenie serwera MCP | Gdzie hostować serwer MCP? | Najprościej Cloudflare Workers; albo VPS z subdomeną |
| 10. Skills | Czym jest skill? | Zestawem instrukcji, które uczą agenta konkretnego zadania, wczytywanym, gdy pasuje do zadania |
| 10. Skills | Czym jest progressive disclosure? | Wczytywaniem warstwami: nazwa i opis, potem `SKILL.md`, potem references, gdy gałąź tego wymaga |
| 10. Skills | Dlaczego opis skilla jest tak ważny? | Działa jak trigger – model porównuje go z intencją użytkownika |
| 10. Skills | Po co katalog `references`? | Żeby rzadkie szczegóły nie trafiały do kontekstu przy każdym wczytaniu skilla |
| 10. Skills | Jak testować skill? | Czy wczytuje się przy właściwych prośbach, czy agent trzyma się procedury, przypadki brzegowe, z i bez skilla, wiele razy |
| 10. Skills | Skoro zasady są lepsze od procedur, po co skills z krokami? | Procedury specyficzne dla naszego przypadku model musi poznać, bo sam ich nie wymyśli |
| 11. Skills i narzędzia | Czym są skills over MCP? | Rozszerzeniem MCP, w którym serwer MCP publikuje skille jako resources obok narzędzi |
| 11. Skills i narzędzia | Jak powiązać narzędzie ze skillem? | Opis narzędzia wskazuje skill, a skill narzędzie – ale żadne nie wymusza drugiego |
| 11. Skills i narzędzia | Czym jest router skill? | Skillem, który wybiera i łączy inne skille w workflow |
