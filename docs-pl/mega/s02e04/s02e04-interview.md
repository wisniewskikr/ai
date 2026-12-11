# S02E04 – Współpraca wielu agentów: architektury, A2A i orkiestracja

## Spis treści

- [Opis](#opis)
- [1. Multi-agent](#1-multi-agent)
- [2. Architektury multi-agent](#2-architektury-multi-agent)
- [3. Architektury multi-agent - Pojedynczy agent](#3-architektury-multi-agent---pojedynczy-agent)
- [4. Architektury multi-agent - Subagenty](#4-architektury-multi-agent---subagenty)
- [5. Architektury multi-agent - Hierarchia](#5-architektury-multi-agent---hierarchia)
- [6. Architektury multi-agent - Zespół](#6-architektury-multi-agent---zespół)
- [7. Architektury multi-agent - Rój](#7-architektury-multi-agent---rój)
- [8. Delegowanie](#8-delegowanie)
- [9. Agent2Agent](#9-agent2agent)
- [10. Agent2Agent - Odkrywanie](#10-agent2agent---odkrywanie)
- [11. Agent2Agent - Zadania](#11-agent2agent---zadania)
- [12. Agent2Agent - Klient](#12-agent2agent---klient)
- [13. Agent2Agent - Serwer](#13-agent2agent---serwer)
- [14. Współpraca agentów](#14-współpraca-agentów)
- [15. Niezawodność agentów](#15-niezawodność-agentów)
- [16. Orkiestracja](#16-orkiestracja)
- [17. Autonomia w orkiestracji](#17-autonomia-w-orkiestracji)
- [18. Zależności w orkiestracji](#18-zależności-w-orkiestracji)
- [19. Wnioski](#19-wnioski)
- [20. Pytania](#20-pytania)

---

## Opis

**Cel wykładu:** nauczyć się dzielić pracę między wielu agentów – własnych i cudzych – tak, żeby każdy miał właściwy kontekst, możliwości i uprawnienia, a cały proces był niezawodny i pod kontrolą.

> Agent to **pracownik**. Najpierw układamy **zespół w jednej firmie** – kto komu podlega i jak przekazuje zlecenia (architektury i delegowanie, sekcje 1–8), potem **współpracujemy z innymi firmami** przez wizytówki i zlecenia, bez zaglądania do ich biur (A2A, sekcje 9–13), potem spisujemy **regulamin biura** – porządek, nadzór i reakcję na błędy (współpraca i niezawodność, sekcje 14–15), na końcu budujemy **linię produkcyjną** dla całego procesu biznesowego (orkiestracja, sekcje 16–18).

---

## 1. Multi-agent

**System multi-agent to system, w którym wielu agentów (albo wiele instancji jednego agenta) dzieli się pracą, komunikuje się i korzysta ze wspólnych zasobów – dla każdego agenta osobno ustalamy kontekst, zakres, możliwości i uprawnienia.**

**Pojęcia systemu multi-agent:**

- **Instancja** – jedno uruchomienie agenta z własnym kontekstem; kilka instancji tego samego agenta to już system multi-agent (sekcja 3).
- **Subagent** – krótko żyjący agent, któremu rodzic przekazuje zadanie i który wraca z wynikiem (sekcja 4).
- **Worker** – osobna, interaktywna instancja, która żyje sama, wysyła zdarzenia do rodzica i jest przez niego sterowana (sekcja 4).
- **Handoff** – moment przekazania zadania innemu agentowi razem z potrzebnym kontekstem; jeden krok delegowania (sekcje 4, 8).
- **Delegowanie** – decyzja i kontrakt, które obudowują handoff: czy oddać zadanie, komu, z jakim kontekstem i co ma wrócić (sekcja 8).
- **Lead agent / koordynator** – agent, który uruchamia innych, dzieli pracę i zbiera wyniki (sekcje 4–5).
- **Agent2Agent (A2A)** – protokół komunikacji między niezależnymi agentami, także cudzymi (sekcje 9–13).
- **Orkiestracja** – sterowanie całym procesem: kolejność kroków, zależności, równoległość, udział człowieka (sekcje 16–18).

**Powody budowania systemu multi-agent:**

| Powód | Na czym polega | Czy straci znaczenie z lepszymi modelami? |
|---|---|---|
| **Ograniczenia modelu** | Osobny kontekst na część zadania – model skupia się na swoim celu (context window, instruction following) | Częściowo – lepszy model potrzebuje tego mniej |
| **Efektywność** | Równoległość daje szybkość i różnorodność eksploracji | Nie – lepsze modele zyskują na niej jeszcze bardziej |
| **Specjalizacja i izolacja** | Każdy agent ma tylko swoje narzędzia, uprawnienia i kontekst | Nie – to kwestia kontroli |
| **Współpraca z cudzymi agentami** | Agent innej firmy wystawia część możliwości, a resztę chroni | Nie |

**Kontekst systemów multi-agent:**

- Pomysł nie jest nowy – to distributed artificial intelligence z lat 70. i 80.; od ok. połowy 2026 LLM-y dobrze radzą sobie z komunikacją i handoffami między agentami.
- Najwięcej daje równoległość połączona ze środowiskiem, w którym agenci **empirycznie sprawdzają wynik** (testy, uruchomienie, zewnętrzne usługi).
- Skala: setki, a nawet tysiące agentów naraz – dlatego liczą się niezawodność, koszt i szybkość całej floty.

**Przykład: research w dwóch falach** (role agentów przykładowe):

```
Lead agent ──pytanie──────────► Fala 1: agent techniczny ↔ agent kosztów ↔ agent ryzyka   (porównują wyniki)
    │      ◄──wyniki───────────
    │
    │      ──głębsze pytanie──► Fala 2: agent kosztów ↔ agent techniczny                  (głębszy research)
    │      ◄──wyniki───────────
    ▼
 Raport
```

**Sterowanie researchem:**

- Lead agent dynamicznie uruchamia i zamyka każdego agenta: po fali 1 sam decyduje, kto i z jakim pytaniem idzie do fali 2, a na końcu składa raport.

> Przy jednym agencie zarządzamy jednym kontekstem; przy wielu – także **kontekstem całego workflow**, przez który agenci się komunikują.

**Ograniczenie systemu multi-agent i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, po co wielu agentów, ale nie wiemy, jak ich połączyć – kto steruje pracą i którędy agenci się komunikują | **Architektury multi-agent** (sekcja 2) – sposoby połączenia agentów |

---

## 2. Architektury multi-agent

**Architektury multi-agent to sposoby połączenia agentów, które różnią się tym, kto steruje pracą – od braku sterowania (instancje jednego agenta), przez rodzica i hierarchię, po zespół i rój, w którym agenci sami decydują, kto pracuje.**

**Porównanie architektur multi-agent:**

| Architektura | Kto steruje pracą | Jak agenci się komunikują | Kiedy |
|---|---|---|---|
| **Pojedynczy agent** (sekcja 3) | Nikt – instancje uruchamia np. harmonogram | Przez wspólne zasoby (pliki) | Cykliczne zadania jednego agenta |
| **Subagenty** (sekcja 4) | Rodzic | Handoff i wynik; worker – zdarzenia | Odciążenie głównego wątku |
| **Hierarchia** (sekcja 5) | Lider i koordynatorzy | Po drzewie; koordynatorzy także między sobą | Duże zadania z podzadaniami |
| **Zespół** (sekcja 6) | Wspólny cel; lider opcjonalny | Bezpośrednio i przez wspólną przestrzeń roboczą | Agenci z rolami nad jednym celem |
| **Rój** (sekcja 7) | Sama grupa, w ustalonych granicach | Bezpośrednio | Rzadko na produkcji |

**Uwagi do architektur multi-agent:**

- **Kryterium kolejności** – ile sterowania oddajemy agentom; każda kolejna architektura łata słabość poprzedniej.
- Subagent to technicznie **mechanizm, a nie wzorzec** – ale z niego budujemy hierarchię.
- Architektury można łączyć i składać **dynamicznie** (np. lead agent sam tworzy hierarchię).

---

## 3. Architektury multi-agent - Pojedynczy agent

**Pojedynczy agent jako architektura multi-agent to jeden agent uruchomiony w kilku instancjach, które dzielą te same zasoby i możliwości – nikt nimi nie steruje, więc instancje mogą sobie przeszkadzać.**

**Pojęcia pojedynczego agenta:**

- **Instancje** – osobne uruchomienia (np. z harmonogramu), każda z własnym kontekstem, ale ze wspólnymi plikami.
- **Konflikt** – jedna instancja czyta dane, które druga właśnie zmienia (nieaktualny odczyt, nadpisanie).

**Przykład: dwie instancje jednego agenta na harmonogramie** (godziny przykładowe):

```
              06:00   06:30   07:00   07:30   08:00
Instancja 1   ├──── research ─────────┤ → nowy research w plikach
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Instancja 2                   ├──── brief ────┤
                              ▲
                              └ czyta wspólne pliki – jeszcze stary research
```

**Ograniczenie pojedynczego agenta i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Instancje pracują obok siebie i nikt nie ustala, kto co robi i kiedy | **Subagenty** (sekcja 4) – rodzic przekazuje zadanie i czeka na wynik |

---

## 4. Architektury multi-agent - Subagenty

**Subagenty jako architektura multi-agent to mechanizm delegowania: rodzic przekazuje konkretne zadanie (handoff) osobnemu, krótko żyjącemu agentowi, który wraca z wynikiem – rodzic steruje, a jego kontekst zostaje czysty.**

**Pojęcia subagentów:**

- **Handoff** – moment, w którym rodzic przekazuje subagentowi zadanie razem z potrzebnym kontekstem; oddanie wyniku to osobny krok po wykonaniu zadania.
- **Czekanie i wznowienie** – zależnie od implementacji subagent może zapytać rodzica o kontekst lub zgodę, poczekać i dokończyć zadanie.
- **Implementacja** – jest w większości harnessów, ale każdy robi to inaczej.

**Przykład: subagent pyta rodzica o kontekst** (wartości przykładowe):

```
Rodzic   → Subagent: {"task": "Przygotuj odpowiedź o opóźnieniu projektu"}
Subagent → Rodzic:   {"status": "waiting", "question": "Jaka jest nowa data?"}
Rodzic   → Subagent: {"answer": "24 października"}
Subagent → Rodzic:   {"status": "done", "result": "Szanowni Państwo, … 24 października."}
```

**Porównanie subagenta i workera:**

| | Subagent | Worker |
|---|---|---|
| Czas życia | Krótki – do oddania wyniku | Długi – żyje sam |
| Komunikacja z rodzicem | Wynik (czasem pytanie i wznowienie) | Zdarzenia wysyłane do rodzica |
| Sterowanie | Rodzic czeka na wynik | Rodzic steruje działającą instancją |

**Ograniczenie subagentów i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Jeden rodzic steruje wszystkimi subagentami – przy dużym zadaniu jego kontekst i uwaga stają się wąskim gardłem | **Hierarchia** (sekcja 5) – koordynatorzy zarządzają swoimi wykonawcami |

---

## 5. Architektury multi-agent - Hierarchia

**Hierarchia jako architektura multi-agent to subagenty ułożone w drzewo: lider zarządza koordynatorami, a każdy koordynator swoimi wykonawcami w swoim zakresie – liderzy i koordynatorzy mogą składać to drzewo dynamicznie.**

**Role w hierarchii:**

- **Lider** – stoi na szczycie, dzieli pracę między koordynatorów.
- **Koordynator** – zarządza wykonawcami w swoim zakresie i współpracuje z sąsiednimi koordynatorami.
- **Wykonawca** – wykonuje zadanie; to subagent albo worker (sekcja 4) – hierarchia ustala rolę, a nie rodzaj instancji; może być predefiniowany (gotowa rola).
- **Zagnieżdżenie** – drzewo może mieć wiele poziomów.

**Diagram: hierarchia z dwoma poziomami** (liczby przykładowe):

```
                      Lider
        ┌───────────────┼───────────────┐
  Koordynator A ◄──► Koordynator B ◄──► Koordynator C
   ├ Wykonawca        ├ Wykonawca        ├ Wykonawca
   └ Wykonawca        └ Wykonawca        └ Wykonawca
```

**Ograniczenie hierarchii i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Komunikacja idzie po krawędziach drzewa – wykonawca z jednej gałęzi rozmawia z wykonawcą z innej tylko przez koordynatorów | **Zespół** (sekcja 6) – agenci rozmawiają bezpośrednio i przez wspólną przestrzeń roboczą |

---

## 6. Architektury multi-agent - Zespół

**Zespół jako architektura multi-agent to agenci z określonymi rolami, którzy dążą do wspólnego celu przez wspólną przestrzeń roboczą i rozmawiają ze sobą bezpośrednio – koordynator ani lider nie są potrzebni, choć mogą istnieć.**

**Pojęcia zespołu:**

- **Wspólna przestrzeń robocza** – miejsce z celem zespołu, z którego każdy agent czyta i do którego pisze.
- **Komunikacja każdy z każdym** – bez pośrednika.

**Diagram: zespół trzech agentów:**

```
          Wspólna przestrzeń robocza (cel zespołu)
             ▲ ▼           ▲ ▼           ▲ ▼
          Agent A ◄────► Agent B ◄────► Agent C
             ▲                             ▲
             └─────────────────────────────┘
```

**Ograniczenie zespołu i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Role i podział pracy są ustalone z góry – zespół nie dobiera wykonawców do bieżącego zadania | **Rój** (sekcja 7) – grupa sama decyduje, kto wykona zadanie |

---

## 7. Architektury multi-agent - Rój

**Rój (swarm) jako architektura multi-agent to grupa agentów, która w ustalonych granicach (role, reguły, uprawnienia, zakres, cel) sama decyduje, kto wykona zadanie – nie ma lead agenta, który steruje przepływem.**

**Cechy roju:**

- **Granice** – ustalamy my; w ich ramach o podziale pracy decydują agenci.
- **Dojrzałość** – rzadko spotykany na produkcji; może zyskać, gdy modele się poprawią.
- **Koszt** – najmniej kontroli nad tym, kto i jak pracuje.

**Diagram: rój wybiera wykonawców:**

```
┌─ Rój: role · reguły · uprawnienia · zakres · cel ───┐
│   A ─── B ─── C                                      │
│    \    │    /                                       │
│     D ───── E          grupa wybiera B i D ──────────┼──► zadanie
└──────────────────────────────────────────────────────┘
```

**Ograniczenie roju i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Rój sam wybiera wykonawcę, ale nie ustala, co wykonawca ma dostać i co oddać – a od tego zależy wynik w każdej architekturze | **Delegowanie** (sekcja 8) – kontrakt przekazania zadania |

---

## 8. Delegowanie

**Delegowanie to decyzja i kontrakt, które obudowują handoff: czy oddać zadanie, komu, z jakim kontekstem i co ma wrócić – zadanie zaczyna się od pracy, w której agent potrzebuje pomocy, a nie od architektury.**

**Pojęcia delegowania:**

- **Handoff a delegowanie** – handoff to sam moment przekazania zadania z kontekstem (sekcja 4); delegowanie obejmuje też decyzję przed nim (kryteria poniżej) i ustalenia po nim (wynik, własność, postęp i porażki).

**Kryteria delegowania zadania subagentowi** (przykład: ocena, czy buty pasują do preferencji klienta):

| Kryterium | Pytanie | Przykład |
|---|---|---|
| **Konkretne zadanie** | Czy zadanie ma jasny punkt końca? | Ocena jednego produktu względem preferencji |
| **Wycinek kontekstu** | Czy wystarczy część kontekstu? | Dane produktu i preferencje – bez rozmowy o zgubionej przesyłce |
| **Potrzeba rozumowania** | Czy wystarczy funkcja, czy trzeba modelu? | Interpretacja opisów i kompromisów → model |
| **Niezależność** | Czy części można robić równolegle? | Ocena jednego buta nie zależy od drugiego → równolegle, krócej czeka klient |
| **Znane użycie wyniku** | Czy wiemy, co zrobimy z wynikiem? | Agent sklepu porównuje oceny i rekomenduje parę |

**Elementy kontraktu delegowania:**

- **Kontekst** – tylko to, czego wykonawca potrzebuje: dynamiczny kontekst od rodzica i stałe instrukcje zależne od roli albo od bieżącego stanu systemu.
- **Instrukcje roli** – co jest zadaniem, a co nie (np. „rozmiar, cenę i termin sprawdził już kod”); odróżnij wymaganie od preferencji, wyjaśnij kompromisy, wskaż brakujące informacje.
- **Wynik** – structured output ze schematem, żeby aplikacja mogła go użyć i porównać.
- **Własność** – kto odpowiada za zadanie i za wynik; za to, co pokazujemy klientowi, odpowiadamy my.
- **Postęp i porażki** – status zadania, raport i ścieżka odzyskania, gdy coś pójdzie źle.
- **Kto uruchamia** – model wybiera narzędzie, a kod startuje subagentów równolegle; model nie musi wiedzieć, kiedy ich wywołać.
- **Wybór wykonawcy** – podejście i model dobieramy testem: decision model (szybkie wywołanie modelu zwracające samą decyzję) był szybszy, ale skupiony LLM trafniejszy (≈ 3 s dłużej); model głównego agenta wypadł gorzej niż mocniejszy.

**Przykład: schemat wyniku subagenta oceniającego produkt** (pseudokod, Zod):

```ts
const assessment = z.object({
  whyItFits: z.string(),          // dlaczego produkt pasuje
  tradeOffs: z.array(z.string()), // kompromisy
  unknowns: z.array(z.string()),  // czego nie dało się ustalić
  suitable: z.boolean()           // czy się nadaje
})
```

**Przykład: kod uruchamia subagentów równolegle** (pseudokod):

```ts
const results = await Promise.all(products.map(async product => ({
  productId: product.id,                       // wynik powiązany z produktem
  assessment: await fitAgent.generate(
    { product, preferences },                  // jeden produkt + preferencje, bez reszty rozmowy
    { structuredOutput: assessment }
  )
})))
```

> Delegowanie to zlecenie dla podwykonawcy: **powiedz, co ma zrobić, daj tylko potrzebne materiały i ustal, w jakiej formie odda wynik**.

**Ograniczenie delegowania i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Kontrakt działa, gdy wykonawca jest nasz – agent innej firmy nie pokaże wnętrza, nie podzieli wątku, a my nawet nie wiemy, że istnieje | **Agent2Agent** (sekcja 9) – protokół odkrywania i komunikacji niezależnych agentów |

---

## 9. Agent2Agent

**Agent2Agent (A2A) to protokół, przez który niezależni agenci – także należący do innych firm – odkrywają się i przekazują sobie zadania bez dzielenia się wnętrzem (narzędziami, pamięcią, wątkami).**

> A2A to klient-serwer w pojedynczej rozmowie, ale nie w całym systemie: **każda rozmowa ma klienta A2A i serwer A2A, ale żaden agent nie jest „tylko klientem A2A” ani „tylko serwerem A2A”**. To jak firmy, które zlecają sobie nawzajem pracę: przy każdym zleceniu jest zleceniodawca i zleceniobiorca, a ta sama firma raz zleca, a raz przyjmuje zlecenie.

**Założenia A2A:**

- **Powody, by nie dzielić wnętrza** – zarządzanie kontekstem, specjalizacja, polityki firmy i to, że drugi agent **nie należy do nas**.
- **Cel** – wystawić część możliwości innym, a resztę chronić (np. mój osobisty agent umówi spotkanie, ale nie pokaże kalendarza).

**Przykład: agenci umawiają spotkanie bez granic:**

```
Twój agent: Co potrafisz?
Mój agent:  Poczta, pliki, inteligentny zamek, kalendarz.                         ← ujawnia wszystkie zasoby
Twój agent: Czy Twój użytkownik może spotkać się w piątek?
Mój agent:  [calendar.list("Friday")] Dentysta o 9:00, rozmowa o pracę w Acme o 14:00.
            Wolny po 16:00.                                                       ← ujawnia prywatne dane
Twój agent: To piątek o 16:00.
```

**Dodatkowe ryzyko:**

- W tej konfiguracji mój agent wykonałby też prośbę „usuń wpisy z kalendarza”.

**Granice A2A, które usuwają te problemy:**

- **Agent card** pokazuje tylko wystawione skills, a nie zasoby (sekcja 10).
- **Instrukcje agenta** ograniczają, co agent zdradza w odpowiedzi, np. „wolny po 16:00” (sekcja 13).
- **Uprawnienia w kodzie** blokują akcje spoza wystawionego zakresu, np. usuwanie wpisów (sekcja 14).

**Role w A2A:**

| Rola | Co robi | Przykład |
|---|---|---|
| **Klient A2A** | Odkrywa zdalnego agenta, wysyła mu wiadomości, odbiera wyniki | Agent sklepu |
| **Serwer A2A** | Publikuje agent card, przyjmuje zadania i sam decyduje, jak je wykonać | Agent dochodzeń firmy kurierskiej |

**Łączenie ról A2A:**

- Ta sama aplikacja może być jednocześnie klientem A2A i serwerem A2A.

**Porównanie MCP i A2A:**

| | MCP | A2A |
|---|---|---|
| Co łączy | Agenta z narzędziami i danymi | Agenta z agentem |
| Kto prowadzi przepływ | Nasz agent – sam składa wyniki narzędzi | Zdalny agent – sam dobiera kroki i narzędzia |
| Co przekazujemy | Wywołanie narzędzia z argumentami | Cel i ograniczenia zadania |
| Przykład (dostawca butów) | Serwery MCP magazynu i dostaw – nasz agent szuka i łączy wyniki | Agent sourcingu – „rozmiar 9, w budżecie, przed terminem” → gotowe oferty |

**Relacja MCP i A2A:**

- Protokoły **nie konkurują**: MCP rozszerza jednego agenta, A2A łączy agentów; A2A jest na razie mniej popularny niż MCP.

**Etapy pracy z A2A:**

| Etap | Pytanie |
|---|---|
| **Odkrywanie** (sekcja 10) | Jaki agent istnieje, co przyjmuje i jak się z nim połączyć? |
| **Zadania** (sekcja 11) | Jak wysłać wiadomość i prowadzić zadanie przez kilka wiadomości? |
| **Klient** (sekcja 12) | Jak nasz agent deleguje pracę do cudzego? |
| **Serwer** (sekcja 13) | Jak wystawić naszego agenta innym? |

**Ograniczenie A2A i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Żeby zdalny agent cokolwiek zrobił, musimy wiedzieć, że istnieje, co przyjmuje i gdzie się z nim połączyć | **Odkrywanie** (sekcja 10) – katalog AI i agent card pod stałym adresem |

---

## 10. Agent2Agent - Odkrywanie

**Odkrywanie w A2A to znalezienie agenta i jego możliwości bez znajomości jego wnętrza – firma publikuje katalog AI i agent card pod umówionym adresem `/.well-known/`.**

**Pojęcia odkrywania w A2A:**

- **Well-known URI** (RFC 8615) – umówiona ścieżka na stronie firmy, więc aplikacja wie, gdzie szukać.
- **AI Catalog** – wschodzący standard: plik w `/.well-known/` z listą serwerów MCP, skilli, agentów, a nawet innych katalogów firmy.
- **Agent card** – wizytówka agenta (`/.well-known/agent-card.json`): nazwa, opis, wersja, interfejsy z endpointem, capabilities, tryby wejścia i wyjścia, skills, metadane dostawcy.
- **Skills w agent card** – rodzaje pracy, którą agent przyjmuje; to **nie** są agent skills (pliki `SKILL.md`) – wspólna jest tylko nazwa.
- **Karta z ograniczonym dostępem** – kartę można pokazać tylko autoryzowanym klientom A2A.
- **Czego nie ma w karcie** – narzędzi, pamięci, modelu, frameworka i szczegółów implementacji.
- **Odkrywanie robi program** – klient A2A czyta katalog i kartę, a nie człowiek przeglądający JSON.

**Przykład: zawartość katalogu AI dostawcy butów** (uproszczona):

```
Katalog AI dostawcy (/.well-known/)
├── Serwer MCP: inventory   – stan magazynu
├── Serwer MCP: delivery    – opcje dostawy
└── Agent:      sourcing    – dobiera produkty → agent card
```

**Przykład: agent card agenta dochodzeń firmy kurierskiej** (`https://shipping.example.com/.well-known/agent-card.json`, wartości przykładowe):

```json
{
  "name": "Delivery Investigation Agent",
  "description": "Wyjaśnia problemy z doręczeniem przesyłek",
  "version": "1.0.0",
  "supportedInterfaces": [
    { "url": "https://shipping.example.com/a2a", "protocolBinding": "JSONRPC", "protocolVersion": "1.0" }
  ],
  "capabilities": { "streaming": true, "pushNotifications": false },
  "defaultInputModes": ["text/plain"],
  "defaultOutputModes": ["text/plain"],
  "skills": [
    {
      "id": "delivery-investigation",
      "name": "Dochodzenie w sprawie doręczenia",
      "description": "Ustala, co stało się z przesyłką oznaczoną jako doręczona"
    }
  ]
}
```

**Ograniczenie odkrywania i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, z kim i gdzie się połączyć, ale nie wiemy, jak wysłać pracę, której zdalny agent nie skończy w jednej odpowiedzi | **Zadania** (sekcja 11) – wiadomości i zadania ze stanem |

---

## 11. Agent2Agent - Zadania

**Zadania w A2A to jednostki pracy po stronie serwera A2A, każda z własnym ID i stanem – wiadomości je rozpoczynają i kontynuują, a stan mówi klientowi A2A, co zrobić dalej.**

### Wiadomość A2A

**Wiadomość A2A to koperta JSON-RPC wysyłana przez HTTP(S), która musi nieść cały potrzebny kontekst – agenci nie dzielą wątków.**

**Elementy wiadomości A2A:**

- **Koperta** – pola `jsonrpc`, `id`, `method` (np. `SendMessage`), `params`.
- **Message** – `messageId`, `role`, `parts` (tekst, dane strukturalne, referencje do plików); opcjonalnie `contextId`, `taskId`, `metadata`, `extensions`.
- **Dosłowna treść** – odpowiedź klienta przekazujemy tak, jak ją napisał, a nie przeredagowaną przez model (np. „nie wiem” ma dotrzeć jako niepewność).

**Przykład: pierwsza wiadomość agenta sklepu do agenta kurierskiego** (wartości przykładowe):

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "SendMessage",
  "params": {
    "message": {
      "messageId": "msg-1",
      "role": "ROLE_USER",
      "parts": [
        { "text": "Przesyłka oznaczona jako doręczona do recepcji, klient jej nie dostał." },
        { "data": { "trackingNumber": "PL123456", "orderId": "ord-77" } }
      ]
    }
  }
}
```

### Zadanie A2A

**Zadanie A2A to praca, którą serwer A2A prowadzi przez wiele wiadomości – `taskId` wskazuje zadanie, `contextId` rozmowę, a stan mówi, czy agent pracuje, czeka czy skończył.**

**Stany zadania A2A:**

| Stan | Znaczenie | Co robi klient A2A |
|---|---|---|
| `TASK_STATE_SUBMITTED`, `TASK_STATE_WORKING` | Zadanie przyjęte, agent pracuje | Czeka albo odbiera postęp |
| `TASK_STATE_INPUT_REQUIRED` | Przerwane – agent potrzebuje odpowiedzi | Pyta użytkownika i odsyła odpowiedź z tym samym `taskId` |
| `TASK_STATE_AUTH_REQUIRED` | Przerwane – potrzebne uwierzytelnienie | Dostarcza uprawnienia |
| `TASK_STATE_COMPLETED` | Koniec – wynik w artefakcie | Czyta artefakt |
| `TASK_STATE_FAILED`, `TASK_STATE_CANCELED`, `TASK_STATE_REJECTED` | Koniec bez wyniku | Obsługuje porażkę |

**Przebieg zadania z pytaniem zwrotnym:**

1. Agent A (sklep) odkrywa kartę agenta B (kurier) i poznaje jego możliwości (sekcja 10).
2. Agent A wysyła wiadomość ze wszystkim, co wie o sprawie.
3. Agentowi B brakuje szczegółu – zatrzymuje zadanie w stanie `TASK_STATE_INPUT_REQUIRED` i zadaje pytanie.
4. Agent A wysyła odpowiedź z tym samym `taskId` i `contextId`.
5. Agent B kończy zadanie i zwraca wynik w artefakcie.

**Przykład: odpowiedź agenta kurierskiego z pytaniem** (wartości przykładowe):

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "task": {
      "id": "task-abc123",
      "contextId": "ctx-1",
      "status": {
        "state": "TASK_STATE_INPUT_REQUIRED",
        "message": { "role": "ROLE_AGENT", "parts": [{ "text": "Czy pod adresem klienta jest recepcja?" }] }
      }
    }
  }
}
```

**Przykład: odpowiedź klienta w tym samym zadaniu** (wartości przykładowe):

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "SendMessage",
  "params": {
    "message": {
      "messageId": "msg-2",
      "role": "ROLE_USER",
      "taskId": "task-abc123",
      "contextId": "ctx-1",
      "parts": [{ "text": "Nie, pod moim adresem nie ma recepcji." }]
    }
  }
}
```

**Tryby odbioru wyniku zadania A2A:**

| Tryb | Jak działa | Kiedy |
|---|---|---|
| **Polling** | Klient A2A co jakiś czas pyta o stan zadania | Proste integracje |
| **Server-sent events** | Serwer A2A strumieniuje zdarzenia przez otwarte połączenie | Gdy liczy się szybka reakcja |
| **Push notifications** | Serwer A2A sam wysyła powiadomienie na adres klienta A2A | Długie zadania, bez stałego połączenia |

### Współbieżność w A2A

**Współbieżność w A2A to obsługa wielu zadań i odbiorców naraz – protokół nie rozwiązuje jej w całości, ale daje pomysły warte przeniesienia do własnych systemów.**

**Mechanizmy współbieżności w A2A:**

- **Multitasking** – agent prowadzi wiele niezależnych zadań naraz, każde z własnym ID i stanem.
- **Multiple streams** – wielu klientów A2A subskrybuje wyniki tego samego zadania; zdarzenia trafiają do wszystkich w tej samej kolejności, a zamknięcie jednego strumienia nie wpływa na inne.
- **Zarządzanie ID zadań** – ID generuje serwer A2A, a nie klient A2A, żeby uniknąć kolizji.

**Ograniczenie zadań A2A i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Protokół opisuje wiadomości i zadania, ale nie mówi, jak włączyć zdalnego agenta w pracę naszego agenta i w rozmowę z klientem | **Klient A2A** (sekcja 12) – narzędzia, które obudowują protokół |

---

## 12. Agent2Agent - Klient

**Klient A2A to część naszej aplikacji, która odkrywa zdalnego agenta, wysyła mu zadanie i przechowuje jego stan – model widzi go jako zwykłe narzędzia, a protokół obsługuje kod.**

**Kroki delegowania przez klienta A2A** (przykład: zgubione buty na wesele):

1. Klient A2A pobiera agent card firmy kurierskiej i sprawdza, czy agent oferuje potrzebny skill (sekcja 10).
2. Agent sklepu woła narzędzie dochodzenia, a ono wysyła `SendMessage` z opisem sprawy.
3. Agent kurierski sam prowadzi dochodzenie – własnymi dowodami i narzędziami.
4. Aplikacja zapisuje stan zadania, `taskId`, `contextId` oraz pytanie lub ustalenia.
5. Przy `TASK_STATE_INPUT_REQUIRED` agent sklepu zadaje pytanie klientowi, a narzędzie odpowiedzi wysyła **dosłowną** odpowiedź klienta z zapisanymi ID.
6. Po `TASK_STATE_COMPLETED` agent sklepu decyduje, co dalej (np. buty nie zdążą na wesele → szuka innej pary przez agenta sourcingu dostawcy).

**Narzędzia agenta sklepu obudowujące klienta A2A:**

| Narzędzie | Co robi |
|---|---|
| `investigate_missing_delivery` | Rozpoczyna dochodzenie u agenta kurierskiego |
| `get_resolution` | Czyta zapisany stan dochodzenia dla bieżącej rozmowy |
| Narzędzie odpowiedzi | Sprawdza, że dochodzenie czeka na odpowiedź, i wysyła ostatnią wiadomość klienta z zapisanymi ID |
| Narzędzie sourcingu | Wysyła wymagania klienta (rozmiar, budżet, termin) do agenta dostawcy i zwraca oferty |

**Sprawdzenie wyniku cudzego agenta:**

| Co sprawdzamy | Kto sprawdza | Dlaczego |
|---|---|---|
| Rozmiar, cena w budżecie, dostawa przed terminem | Kod | Proste porównania – odpowiedź tak lub nie |
| Dopasowanie do preferencji (czarne, eleganckie, z amortyzacją) | Model – subagenci równolegle (sekcja 8) | Opisy produktów używają innych słów, trzeba interpretacji |

**Zasada odbioru:**

- Nie znamy logiki ani kontroli cudzego agenta, a odpowiadamy za to, co pokazujemy klientowi – sprawdzamy wynik sami (due diligence).

> Cudzy agent to podwykonawca z innej firmy: **zlecamy pracę, ale odbiór robimy sami**.

**Ograniczenie klienta A2A i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Nasz agent deleguje do cudzych, ale inni agenci (np. asystent zakupowy klienta) nie mogą delegować do naszego | **Serwer A2A** (sekcja 13) – wystawienie naszego agenta jako usługi |

---

## 13. Agent2Agent - Serwer

**Serwer A2A to bramka przed naszym agentem, która publikuje agent card i przyjmuje zadania od innych agentów – z zewnątrz widać tylko skills z karty, a nie narzędzia i dane agenta.**

**Elementy serwera A2A** (oficjalne SDK A2A):

- **Konfiguracja usługi** – nazwa, capabilities, endpoint; identyfikator skilla (np. `customer-service`) staje się `id` skilla w karcie, a opis z konfiguracji – jego opisem.
- **Executor** – przekazuje wiadomość do naszego agenta (np. `generate`) i oddaje jego odpowiedź.
- **Request handler i transport JSON-RPC** – obsługują protokół A2A wokół pracy agenta.
- **Task storage** – przechowuje zadania i ich stan.
- **Odpowiedź** – strumień zdarzeń albo odpowiedź JSON, zależnie od żądania.

**Diagram: asystent zakupowy klienta deleguje do agenta sklepu:**

```
Klient ↔ Asystent zakupowy ──A2A──► Serwer A2A sklepu ──► Agent sklepu ──A2A──► agenci kuriera i dostawcy
         (klient A2A)                                          │
                                                               └──► serwery MCP, narzędzia
```

**Przebieg delegowania do serwera A2A sklepu:**

- Asystent zakupowy prowadzi własną rozmowę z klientem i może współpracować z wieloma sklepami.
- Przekazuje **dosłowną** wiadomość klienta i zapisuje `taskId` oraz `contextId` sklepu w swoim wątku – kolejna odpowiedź klienta kontynuuje to samo zadanie.
- Granice: karta pokazuje tylko to, co chcemy wystawić, a instrukcje i uprawnienia agenta decydują, co zdradzi w odpowiedzi (np. „wolny po 16:00” zamiast listy spotkań z sekcji 9).

**Ograniczenie serwera A2A i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci – nasi i cudzy – działają razem, ale przy wielu agentach na wspólnych zasobach zadania nachodzą na siebie, a agenci się gubią | **Współpraca agentów** (sekcja 14) – struktura, kontrakty i managerowie |

---

## 14. Współpraca agentów

**Współpraca agentów to zasady, dzięki którym wielu agentów pracuje na wspólnych zasobach bez konfliktów – prosta struktura, wspólne kontrakty i managerowie zasobów.**

**Źródło problemu:**

- Agenci pracują tak szybko, że nawet proste działania nachodzą na siebie – gubią się w tym i ludzie, i agenci.

**Zasady współpracy agentów:**

| Zasada | Na czym polega | Na jaki problem |
|---|---|---|
| **Struktura** | Prosta, agentic-first; uprawnienia w kodzie | Agenci gubią się w złożonej strukturze; agent obchodzi uprawnienia |
| **Kontrakty** | Jednolite formaty dokumentów, folderów, wiadomości, raportów i logów | Brak deterministycznego wyszukiwania i walidacji |
| **Zarządzanie** | Managerowie zarządzają zasobami i narzędziami | Konflikty przy bezpośrednim dostępie wielu agentów |

### Struktura współpracy agentów

**Struktura współpracy agentów to układ przestrzeni roboczej – możliwie prosty i agentic-first, z uprawnieniami pilnowanymi przez deterministyczny kod, a nie przez samych agentów.**

**Zasady struktury współpracy agentów:**

- **Agentic-first** – ludzie coraz częściej czytają treści przez agentów; warto zdecydować, czy człowiek w ogóle zajrzy do oryginału.
- **Uprawnienia w kodzie** – bezpieczeństwo i dostęp obsługuje struktura (kod), a nie instrukcja dla agenta.

**Diagram: dostęp do przestrzeni roboczej przez bramkę uprawnień:**

```
Ludzie ──► Agenci ──► [Uprawnienia – kod] ──► workspace/
   │                          ▲               ├── documents/
   └ ─ ─ ─ ─ rzadko ─ ─ ─ ─ ─ ┘               ├── knowledge/
                                              └── skills/
```

### Kontrakty współpracy agentów

**Kontrakty współpracy agentów to jednolite formaty dokumentów, folderów, wiadomości, raportów i logów (na wzór A2A) – dzięki nim można deterministycznie wyszukiwać, walidować i sprawdzać stan systemu.**

**Elementy kontraktów współpracy agentów:**

- **Rodzaje kontraktów** – wiadomość (koperta JSON), folder (stałe drzewo), dokument (frontmatter); wszystkie łączy np. ID zadania.
- **Co dają** – deterministyczne wyszukiwanie, walidatory, health checki.
- **Bazy grafowe** – warto je rozważyć, gdy powiązań między elementami jest dużo.

**Przykład: frontmatter dokumentu zgodny z kontraktem** (wartości przykładowe):

```yaml
---
task_id: t-42
owner: agent-research
status: in-progress
updated: 2026-12-10
---
```

### Zarządzanie współpracą agentów

**Zarządzanie współpracą agentów to oddanie zasobów i narzędzi pod opiekę agentów-managerów – agenci proszą managera zamiast sięgać po zasoby bezpośrednio.**

**Role w zarządzaniu współpracą agentów:**

- **Manager** – rozumie szeroki i wąski kontekst projektu, prowadzi kolejkę próśb i reguły, rozwiązuje konflikty z innymi managerami.
- **Człowiek** – włącza się do managerów tylko w razie potrzeby.

**Diagram: managerowie zasobów i narzędzi:**

```
                Globalny kontekst projektu
                           ▼
Agent A ◄──► ┌─ Managerowie ──────────────────────┐
Agent B ◄──► │ Manager zasobów ◄─rozwiązuje─►      │ ──► Zasoby
Agent C ◄──► │ Manager narzędzi    konflikty       │ ──► Narzędzia
             └────────────────────────────────────┘
                           ▲
                   Człowiek (gdy trzeba)
```

**Ograniczenie współpracy agentów i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Porządek zmniejsza konflikty, ale agenci nadal się mylą i utykają, a błąd jednego przechodzi na kolejnych | **Niezawodność agentów** (sekcja 15) – wykrywanie i naprawa błędów |

---

## 15. Niezawodność agentów

**Niezawodność agentów to zdolność systemu do wykrycia i naprawy błędów, które w systemie multi-agent rozchodzą się z agenta na agenta – system musi widzieć własne działanie i umieć się naprawić.**

**Źródło problemu:**

- **Propagacja błędów** – każdy krok, który korzysta z błędnego wyniku, też jest błędny – chyba że agent go wykryje i odzyska.

**Przykład: błąd agenta A rozchodzi się po systemie:**

```
Agent A:     ●──✗──●──●                      ← błąd i kolejne kroki na złym wyniku
Agent B:           └──► ●──●                 ← handoff od A – błąd idzie dalej
Agent C:           └──► ● odzyskuje ──● ──●  ← wykrył błąd, dalej poprawnie
Lead agent:                          ✗       ← wynik końcowy skażony przez A i B
```

**Mechanizmy niezawodności agentów:**

| Mechanizm | Na czym polega | Na jaki problem |
|---|---|---|
| **Self-healing** | System obserwuje siebie i naprawia błędy | Błędy, które rozchodzą się po systemie |
| **Śledzenie aktywności** | Kontekstowe ślady całej interakcji agentów | Niedeterministycznej logiki nie da się zdebugować z samego kodu |
| **Heartbeat** | Okresowe sprawdzanie aktywności agentów | Nie wiadomo, czy agent pracuje, czeka czy utknął |

### Self-healing agentów

**Self-healing agentów to zdolność systemu do obserwowania własnego działania i naprawiania się – może zająć nawet 40–60% całej pracy systemu.**

**Pętla self-healing:**

1. System obserwuje własne zachowanie.
2. Czyta logi i dane o aktywności.
3. Sięga do niemal wszystkich zasobów.
4. W niektórych przypadkach zmienia własną logikę i wraca do pracy.

**Cel self-healing:**

- Główny wysiłek to budowa mechanik, dzięki którym agenci rozwijają system niemal autonomicznie, ale w sposób, któremu można zaufać.

### Śledzenie aktywności agentów

**Śledzenie aktywności agentów to observability wbudowana w system tak, żeby każde zdarzenie miało kontekst – wtedy da się prześledzić całą interakcję wszystkich agentów (np. Axiom, PostHog).**

**Porównanie logów samodzielnych i kontekstowych:**

| | Logi samodzielne | Ślady kontekstowe (trace) |
|---|---|---|
| Kolejność | Wymieszana | Drzewo: rodzic → dzieci |
| Powiązania | Brak | Każdy krok w ramach kroku rodzica |
| Znalezienie przyczyny błędu | Zgadywanie | Ścieżka od błędu do agenta, który go zlecił |

**Przykład: ślad kontekstowy jednej interakcji** (wartości przykładowe):

```
trace 7f3a
└── Agent A
    ├── tool_call
    └── Agent B
        ├── llm_response
        └── Agent C
            └── error      ← widać, kto zlecił krok, który zawiódł
```

### Heartbeat agentów

**Heartbeat agentów to okresowe sprawdzanie aktywności agentów – w długich zadaniach odróżnia agenta, który pracuje, od tego, który czeka, i od tego, który utknął.**

**Stany agenta wykrywane przez heartbeat:**

| Stan | Co widać | Reakcja |
|---|---|---|
| **Pracuje** | Aktywność między sprawdzeniami | Brak |
| **Czeka** | Cisza po prośbie o odpowiedź lub zasób | Brak – czeka na coś |
| **Utknął** | Cisza po błędzie lub ślepej uliczce | Reakcja: restart, pomoc, eskalacja |

**Uwagi do heartbeatu:**

- Ciche końce „czeka” i „utknął” wyglądają podobnie – dlatego heartbeat musi znać stan agenta, a nie tylko brak aktywności.
- **Test przyszłości** – pytaj: co stanie się z systemem, gdy modele i harnessy się poprawią? Część mechanik dobudujesz do istniejącego harnessu (serwery MCP, personalizacja), zamiast budować rozwiązania problemów, które wkrótce znikną.

**Ograniczenie niezawodności agentów i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci współpracują i się naprawiają, ale nikt nie prowadzi całego wieloetapowego procesu biznesowego do przewidywalnego wyniku | **Orkiestracja** (sekcja 16) – prowadzenie procesu na prymitywach |

---

## 16. Orkiestracja

**Orkiestracja to prowadzenie agentów przez cały proces biznesowy tak, żeby wynik był przewidywalny – budujemy uogólnione prymitywy zamiast systemu pod jeden proces.**

**Przykład: kroki publikacji filmu na YouTube:**

- montaż nagrań, czyszczenie i mastering dźwięku,
- napisy i tłumaczenia,
- tytuł, opis, tagi, rozdziały,
- kilka miniatur do iteracji,
- prawa autorskie, licencje muzyki, oznaczenia sponsorów,
- ekrany końcowe, playlisty, Shorts,
- posty w social media i newsletter,
- harmonogram publikacji, przypięty komentarz,
- po publikacji: komentarze i statystyki → poprawki tytułu i miniatury.

**Pojęcia orkiestracji:**

- **Problem** – szansa, że wszystko pójdzie dobrze **przy każdym filmie**, jest niska: kroki zależą od naszej strategii, preferencji i procedur, a prawie każdy ma przypadki brzegowe dla agenta albo człowieka.
- **Ciągłe ulepszanie** – lekcje z przeszłości muszą zmieniać bieżące zachowanie systemu.
- **Prymitywy** – uogólnione klocki (np. etapy produce, package, verify, distribute, release, learn i możliwości: wideo, audio, obraz, tekst, konta, analityka), z których system składa proces, zmienia go albo obsługuje inny proces (podcast, artykuł, newsletter).
- **Playbook** – strategia, preferencje i procedury, które sterują etapami; etap learn go aktualizuje.

**Diagram: agenci publikacji na prymitywach:**

```
   YouTube   Podcast   Artykuł   Newsletter          Druk
      └─────────┴─────┬───┴───────────┘                │
                      ▼                                ✗ brak możliwości
┌─ Agenci publikacji ───────────────────────────────────────────┐
│ Możliwości: wideo · audio · obraz · tekst · konta · analityka │
│                                                               │
│ produce → package → verify → distribute → release → learn ──┐ │
│    ●         ●        ●           ●          ●        ●     │ │
│    └─────────┴────────┴─────┬─────┴──────────┴────────┘     │ │
│                             ▲ steruje etapami   aktualizuje │ │
│       Playbook: strategia · preferencje · procedury ◄───────┘ │
└───────────────────────────────────────────────────────┬───────┘
                                                        ┆ przypadki brzegowe
                                                    Człowiek

● – agent odpowiedzialny za etap
```

**Porównanie klasycznej automatyzacji i agentów:**

| | Klasyczna automatyzacja | Agenci |
|---|---|---|
| Elastyczność | Niska – tylko zaprogramowana ścieżka | Wysoka – dopasowanie do sytuacji |
| Kontrola | Pełna | Mniejsza |
| Zmiana procesu | Zmiana kodu | Te same prymitywy, inny przebieg |

> Z AI zyskujemy **elastyczność kosztem kontroli** – celem nie jest „system do publikacji filmów”, tylko **klocki**, z których system sam złoży bieżący proces.

**Ograniczenie orkiestracji i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci dają elastyczność kosztem kontroli, a w procesie biznesowym kontrola bywa kluczowa (np. publiczny komentarz w naszym imieniu) | **Autonomia w orkiestracji** (sekcja 17) – podział kroków między agenta, człowieka i kod |

---

## 17. Autonomia w orkiestracji

**Autonomia w orkiestracji to decyzja, który krok procesu agent robi sam, który z akceptacją człowieka, a który przejmuje kod – gdy potrzebujemy 100% pewności, nie polegamy na LLM.**

**Lekcje o autonomii w orkiestracji:**

1. Gdy potrzebujemy **100% pewności**, nie polegamy na LLM (choć udało się już rozwiązać zadanie z milionem kroków bez błędu).
2. **Nie każdy krok wymaga pewności** – szukamy równowagi między logiką agentową a deterministycznym kodem.

**Przykład: poziomy autonomii kroków publikacji i sklepu:**

| Krok | Kto | Jak |
|---|---|---|
| Montaż wideo | Agent | Z serwerem MCP programu do montażu (np. DaVinci) |
| Miniatury | Agent | Generowanie obrazów (np. Replicate, własne narzędzie) |
| Tytuł, opis | Agent + człowiek | Agent iteruje, człowiek akceptuje |
| Publiczny komentarz | Zablokowany kodem | Agent fizycznie nie może go wysłać bez akceptacji |
| Statystyki | Agent w tle | Autonomicznie; człowiek dostaje powiadomienie tylko w razie potrzeby |
| Rozmiar, cena, termin oferty | Kod | Deterministyczne porównania (sekcja 12) |
| Rezerwacja butów | Agent + klient | Agent przygotowuje propozycję z warunkami (para, kwota, termin), a rezerwacja idzie dopiero po osobnym „tak” klienta |

**Źródło blokad:**

- Poziom autonomii zależy od biznesu; blokady wynikają często z decyzji biznesowych, a nie z technologii.

> Agent jest jak nowy pracownik z pełnomocnictwem: **sam robi to, co da się poprawić, a podpis pod tym, czego cofnąć się nie da, zostaje przy człowieku albo w kodzie**.

**Ograniczenie autonomii w orkiestracji i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy, kto robi który krok, ale kroki zależą od siebie, część musi czekać na akceptację, a część długo działa w tle | **Zależności w orkiestracji** (sekcja 18) – DAG, blokady i trwałe wykonanie |

---

## 18. Zależności w orkiestracji

**Zależności w orkiestracji to reguły, które kroki idą równolegle, które czekają na inne, a które są zablokowane do spełnienia warunku – można je zapisać jako DAG i uruchamiać trwale (durable), bo proces trwa długo i częściowo działa w tle.**

**Pojęcia zależności w orkiestracji:**

- **DAG (directed acyclic graph)** – graf kroków bez cykli: krawędź mówi, który krok czeka na który; kroki bez wspólnej krawędzi mogą iść równolegle.
- **Kto pilnuje zależności** – agent albo kod; kod, gdy reguła musi być pewna.
- **Blokada** – krok czeka na warunek (np. komentarz czeka na akceptację człowieka, a po akceptacji nie da się go edytować bez kolejnej).
- **Praca w tle** – część kroków działa bez bezpośredniego nadzoru (np. śledzenie statystyk).
- **Durability** – długi proces musi przetrwać awarię: durable execution (np. pi-durable) albo agenci, którzy wznawiają pracę po crashu.
- **Code mode** – powtarzalne kroki agent zamienia w kod, a AI wraca tylko wtedy, gdy logika musi się zmienić.
- **Kontekst przy starcie agenta** – dynamiczny kontekst od rodzica i stałe instrukcje zależne od roli albo stanu systemu (sekcja 8).

**Diagram: zależności kroków publikacji filmu:**

```
          produce         package               release             learn
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Człowiek                    akceptacja ─┐               komentarz   powiadomienie
                                ▲       │                                 ▲
                                │   [blokada]                             ┆
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄═══✗═══ kod ┄┄┄┄┄┆┄┄┄┄┄┄┄
Agent     montaż ─► napisy ─► tytuł     │                   ▲             ┆
                                        ▼                   │             ┆
                                      [join] ─► publikacja ─┘             ┆
                                        ▲           │                     ┆
                          miniatury ────┘           │                     ┆
                              ▲                     │                     ┆
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┆┄┄┄┄┄┄┄
Tło                           │                     ▼                     ┆
                              └─── poprawki ◄── statystyki ┄┄ gdy trzeba ┄┘
```

> Proces to **rozkład jazdy**: DAG mówi, który pociąg czeka na który, blokada to czerwony semafor, a durability sprawia, że po awarii pociąg rusza ze stacji, na której stanął, a nie z początku trasy.

---

## 19. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Multi-agent | Wielu agentów to nie tylko obejście **ograniczeń modelu**, ale też **równoległość, specjalizacja i izolacja** – każdy agent ma własny kontekst, możliwości i uprawnienia. |
| 2. Architektury multi-agent | Architektury różnią się tym, **ile sterowania oddajemy agentom** – od instancji bez sterowania po rój. |
| 3. Architektury multi-agent - Pojedynczy agent | Nawet **kilka instancji jednego agenta** to system multi-agent – z **konfliktami na wspólnych zasobach**. |
| 4. Architektury multi-agent - Subagenty | Subagent dostaje zadanie przez **handoff** i pracuje w osobnym kontekście, a do rodzica wraca **tylko wynik**. |
| 5. Architektury multi-agent - Hierarchia | **Koordynatorzy** zdejmują z lidera ciężar zarządzania wszystkimi wykonawcami. |
| 6. Architektury multi-agent - Zespół | Zespół rozmawia **bezpośrednio** przez **wspólną przestrzeń roboczą**, bez obowiązkowego lidera. |
| 7. Architektury multi-agent - Rój | W roju **grupa sama wybiera wykonawcę** w granicach, które ustalamy my – najmniej kontroli. |
| 8. Delegowanie | Dobre delegowanie to **kontrakt** wokół handoffu: tylko potrzebny kontekst, jasne instrukcje i **wynik w schemacie**; podejście dobieramy **testem**. |
| 9. Agent2Agent | **MCP rozszerza agenta, A2A łączy agentów** – zdalny agent przyjmuje cel i sam dobiera kroki, nie pokazując wnętrza. |
| 10. Agent2Agent - Odkrywanie | Agenta znajdujemy przez **katalog AI** i **agent card** w `/.well-known/`; skills w karcie to **nie** agent skills. |
| 11. Agent2Agent - Zadania | Agenci **nie dzielą wątków**, więc wiadomość niesie cały kontekst, a **`taskId` i stan** prowadzą zadanie przez wiele wiadomości. |
| 12. Agent2Agent - Klient | Protokół obsługuje **kod w narzędziach**, a wynik cudzego agenta **sprawdzamy sami**. |
| 13. Agent2Agent - Serwer | **Serwer A2A** wystawia naszego agenta jako usługę – na zewnątrz widać **tylko skills z karty**. |
| 14. Współpraca agentów | **Prosta struktura, kontrakty i managerowie** zapobiegają konfliktom; **uprawnienia pilnuje kod**. |
| 15. Niezawodność agentów | **Błędy rozchodzą się po agentach** – potrzebne są **self-healing** (nawet 40–60% pracy), **kontekstowe ślady** i **heartbeat**. |
| 16. Orkiestracja | Budujemy **prymitywy**, a nie system pod jeden proces – AI daje **elastyczność kosztem kontroli**. |
| 17. Autonomia w orkiestracji | Gdy potrzeba **100% pewności, decyduje kod albo człowiek**, a nie LLM. |
| 18. Zależności w orkiestracji | **DAG, blokady i durability** pozwalają prowadzić długi proces równolegle, w tle i odpornie na awarie. |
| Całość | Zacznij od **pracy, w której agent potrzebuje pomocy**, zdecyduj, **kto ją wykona**, daj mu **potrzebne informacje** i powiedz jasno, **co ma oddać**. |

---

## 20. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Multi-agent | Po co budować system multi-agent? | Dla osobnych kontekstów, równoległości, specjalizacji i izolacji uprawnień oraz współpracy z cudzymi agentami |
| 1. Multi-agent | Czy lepsze modele uczynią systemy multi-agent zbędnymi? | Nie – zmniejszą potrzebę obchodzenia ograniczeń, ale równoległość i kontrola zostają |
| 1. Multi-agent | Co trzeba zdefiniować dla każdego agenta? | Kontekst, zakres, możliwości i uprawnienia |
| 2. Architektury multi-agent | Jakie są architektury multi-agent? | Instancje jednego agenta, subagenty, hierarchia, zespół i rój – różnią się tym, kto steruje pracą |
| 3. Architektury multi-agent - Pojedynczy agent | Czy jeden agent może tworzyć system multi-agent? | Tak – kilka jego instancji na wspólnych zasobach, z typowymi konfliktami |
| 4. Architektury multi-agent - Subagenty | Czym jest handoff? | Momentem przekazania konkretnego zadania z kontekstem osobnemu agentowi; wynik wraca do rodzica w osobnym kroku |
| 4. Architektury multi-agent - Subagenty | Czym worker różni się od subagenta? | Worker żyje sam, wysyła zdarzenia do rodzica i jest przez niego sterowany; subagent krótko żyje i oddaje wynik |
| 5. Architektury multi-agent - Hierarchia | Po co koordynatorzy w hierarchii? | Zarządzają wykonawcami w swoim zakresie, więc lider nie jest wąskim gardłem |
| 6. Architektury multi-agent - Zespół | Czym zespół różni się od hierarchii? | Agenci rozmawiają bezpośrednio przez wspólną przestrzeń, a lider jest opcjonalny |
| 7. Architektury multi-agent - Rój | Czym jest rój agentów? | Grupą, która w ustalonych granicach sama decyduje, kto wykona zadanie, bez lead agenta |
| 8. Delegowanie | Czym różni się delegowanie od handoffu? | Handoff to sam moment przekazania zadania z kontekstem, a delegowanie to decyzja i kontrakt wokół niego: czy, komu, co przekazać i co ma wrócić |
| 8. Delegowanie | Kiedy oddać zadanie subagentowi? | Gdy ma jasny koniec, wystarcza mu część kontekstu, wymaga rozumowania, jest niezależne i wiemy, jak użyć wyniku |
| 8. Delegowanie | Dlaczego subagent zwraca structured output? | Żeby aplikacja dostała spójne pola, które da się porównać i użyć w kodzie |
| 8. Delegowanie | Kto powinien uruchamiać subagentów równolegle? | Kod – model wybiera narzędzie, a kod startuje subagentów |
| 8. Delegowanie | Jak wybrać między decision modelem a subagentem LLM? | Testem: porównać trafność i czas na prawdziwym zadaniu |
| 9. Agent2Agent | Czym różni się MCP od A2A? | MCP daje agentowi narzędzia i dane, A2A pozwala delegować całe zadanie innemu agentowi |
| 9. Agent2Agent | Dlaczego agenci nie dzielą wnętrza? | Przez zarządzanie kontekstem, specjalizację, polityki i to, że drugi agent może nie należeć do nas |
| 9. Agent2Agent | Jakie role są w A2A? | Klient A2A wysyła zadania, serwer A2A je przyjmuje; jedna aplikacja może pełnić obie |
| 10. Agent2Agent - Odkrywanie | Czym jest agent card? | Wizytówką agenta w `/.well-known/agent-card.json`: nazwa, opis, wersja, endpoint, capabilities, skills |
| 10. Agent2Agent - Odkrywanie | Czym jest AI Catalog? | Plikiem w `/.well-known/`, w którym firma wymienia swoje serwery MCP, skills, agentów i katalogi |
| 10. Agent2Agent - Odkrywanie | Czy skills w agent card to agent skills? | Nie – to rodzaje pracy, którą agent przyjmuje; wspólna jest tylko nazwa |
| 11. Agent2Agent - Zadania | Jak wygląda wiadomość A2A? | Koperta JSON-RPC (`jsonrpc`, `id`, `method`, `params`) z message: `messageId`, `role`, `parts` |
| 11. Agent2Agent - Zadania | Co oznacza `TASK_STATE_INPUT_REQUIRED`? | Zadanie jest wstrzymane – klient A2A musi odesłać odpowiedź z tym samym `taskId` |
| 11. Agent2Agent - Zadania | Jak klient A2A odbiera wyniki? | Polling, server-sent events albo push notifications – zależnie od potrzeb szybkości i trwałości |
| 11. Agent2Agent - Zadania | Dlaczego ID zadania generuje serwer A2A? | Żeby uniknąć kolizji ID |
| 12. Agent2Agent - Klient | Jak model korzysta z A2A? | Przez zwykłe narzędzia – protokół, zapis `taskId` i `contextId` obsługuje kod |
| 12. Agent2Agent - Klient | Dlaczego przekazywać dosłowną odpowiedź klienta? | Żeby zdalny agent dostał prawdziwą treść, np. niepewność, a nie wersję przeredagowaną przez model |
| 12. Agent2Agent - Klient | Czy ufać wynikom cudzego agenta? | Nie – proste warunki sprawdza kod, a dopasowanie model; odpowiadamy za to, co pokazujemy klientowi |
| 13. Agent2Agent - Serwer | Jak wystawić agenta przez A2A? | Postawić serwer A2A: konfiguracja i agent card, executor, request handler z transportem JSON-RPC i task storage |
| 13. Agent2Agent - Serwer | Co widzi inny agent, gdy łączy się z naszym? | Tylko agent card ze skills i odpowiedzi – bez narzędzi, danych i wątków |
| 14. Współpraca agentów | Kto powinien pilnować uprawnień w systemie multi-agent? | Deterministyczny kod w strukturze, a nie sami agenci |
| 14. Współpraca agentów | Po co kontrakty dokumentów i wiadomości? | Dają deterministyczne wyszukiwanie, walidatory i health checki |
| 14. Współpraca agentów | Po co agenci-managerowie? | Zarządzają zasobami i rozwiązują konflikty, więc agenci nie sięgają po zasoby bezpośrednio |
| 15. Niezawodność agentów | Czym jest propagacja błędów? | Każdy krok korzystający z błędnego wyniku też jest błędny, aż ktoś błąd wykryje |
| 15. Niezawodność agentów | Ile pracy może zająć self-healing? | Nawet 40–60% całej pracy systemu |
| 15. Niezawodność agentów | Dlaczego observability jest krytyczna w systemach agentowych? | Niedeterministycznej logiki nie zdebugujesz z kodu – potrzebne są kontekstowe ślady całej interakcji |
| 15. Niezawodność agentów | Po co heartbeat? | Żeby odróżnić agenta, który pracuje, czeka albo utknął, i reagować tylko na utknięcie |
| 16. Orkiestracja | Czym są prymitywy w orkiestracji? | Uogólnionymi klockami, z których system składa i zmienia proces, także inny niż pierwotny |
| 16. Orkiestracja | Co zyskujemy i tracimy z agentami zamiast klasycznej automatyzacji? | Zyskujemy elastyczność, tracimy część kontroli |
| 17. Autonomia w orkiestracji | Kiedy nie polegać na LLM? | Gdy krok wymaga 100% pewności – wtedy kod albo akceptacja człowieka |
| 17. Autonomia w orkiestracji | Jak zablokować agentowi ryzykowną akcję? | Fizycznie, w kodzie – np. publikacja dopiero po akceptacji człowieka |
| 18. Zależności w orkiestracji | Po co DAG w orkiestracji? | Opisuje, które kroki czekają na inne, a które mogą iść równolegle |
| 18. Zależności w orkiestracji | Dlaczego długi proces agentowy potrzebuje durability? | Działa długo i w tle, więc musi przetrwać awarię i wznowić pracę od miejsca przerwania |
| 18. Zależności w orkiestracji | Kiedy agent powinien zamienić krok w kod? | Gdy krok jest powtarzalny i nie wymaga AI, dopóki logika się nie zmienia |
