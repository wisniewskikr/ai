# S02E01 – Prymitywy agenta: pętla, instrukcje, kontekst, pamięć i narzędzia

## Spis treści

- [Opis](#opis)
- [1. Prymitywy agenta](#1-prymitywy-agenta)
- [2. Prymitywy agenta (Rdzeń) - Model](#2-prymitywy-agenta-rdzeń---model)
- [3. Prymitywy agenta (Rdzeń) - Pętla](#3-prymitywy-agenta-rdzeń---pętla)
- [4. Prymitywy agenta (Wiedza) - Instrukcje](#4-prymitywy-agenta-wiedza---instrukcje)
- [5. Prymitywy agenta (Wiedza) - Kontekst](#5-prymitywy-agenta-wiedza---kontekst)
- [6. Prymitywy agenta (Wiedza) - Pamięć](#6-prymitywy-agenta-wiedza---pamięć)
- [7. Prymitywy agenta (Działanie) - Narzędzia](#7-prymitywy-agenta-działanie---narzędzia)
- [8. Harness](#8-harness)
- [9. Trace i evale](#9-trace-i-evale)
- [10. Wnioski](#10-wnioski)
- [11. Pytania](#11-pytania)

---

## Opis

**Cel wykładu:** poznać prymitywy, z których składa się agent, i mechanikę harnessu, żeby móc zbudować harness od zera albo świadomie dostosować istniejący na dowolnym poziomie.

> Agent to **nowy pracownik obsługi klienta**. Najpierw **pracownik i jego rytm pracy** (model w pętli, sekcje 1–3), potem **instrukcja stanowiskowa, biurko i notes** (instrukcje, kontekst, pamięć, sekcje 4–6), potem **narzędzia pracy** (sekcja 7), potem **firma wokół niego** (harness, sekcja 8), na końcu **kontrola jakości** (trace i evale, sekcja 9).

---

## 1. Prymitywy agenta

**Prymitywy agenta to podstawowe elementy, z których składa się każdy agent – model, pętla, instrukcje, kontekst, pamięć i narzędzia; to my decydujemy, jak je skonfigurować.**

**Prymitywy agenta i elementy, które je obudowują:**

| Rola | Element | Co daje agentowi | Pytanie projektowe |
|---|---|---|---|
| Rdzeń | **Model** (sekcja 2) | Wybór kolejnego kroku | Jaki najtańszy model wystarczy do zadania? |
| Rdzeń | **Pętla** (sekcja 3) | Wiele kroków aż do odpowiedzi | Kiedy pętla ma się zatrzymać? |
| Wiedza | **Instrukcje** (sekcja 4) | Rolę, zasady i granice | Co agent musi wiedzieć, żeby działać bez nas? |
| Wiedza | **Kontekst** (sekcja 5) | Komplet informacji w jednym wywołaniu | Co wysłać modelowi, a co pominąć? |
| Wiedza | **Pamięć** (sekcja 6) | Informacje między rozmowami | Co warto zapamiętać i jak to przywołać? |
| Działanie | **Narzędzia** (sekcja 7) | Akcje w świecie | Jakie akcje dać i jak je zabezpieczyć? |
| Obudowa | **Harness** (sekcja 8) | Połączenie, trwałość, zgody, odporność na błędy | Co musi działać wokół pętli? |
| Kontrola | **Trace i evale** (sekcja 9) | Wgląd w run i testy zachowania | Skąd wiemy, że agent działa tak, jak chcemy? |

**Podział prymitywów i zastosowania tej wiedzy:**

- **Kryterium podziału na grupy** – co prymityw daje agentowi: zdolność wykonania kolejnych kroków (Rdzeń), wiedzę, co zrobić (Wiedza), albo możliwość działania w świecie (Działanie). Harness oraz trace i evale nie są prymitywami – obudowują je i kontrolują.
- Ta wiedza przydaje się w czterech miejscach: budowa harnessu od zera, dostosowanie harnessu, własne narzędzia agentowe i funkcje agentowe w produktach.

**Przykład: agent obsługi klienta sklepu przed poprawką** (ten sam scenariusz wraca w kolejnych sekcjach):

```
Alex:  Chcę wymienić buty na większe.
Agent: Podaj numer zamówienia.
Alex:  1042
Agent: Znalazłem niebieskie sneakersy w rozmiarze 8. Na jaki rozmiar chcesz je wymienić?
Alex:  9
Agent: Niestety nie mogę sprawdzić dostępności ani zrealizować wymiany.
```

> Gdy agent zachowuje się źle, zwykle winna jest jego **konfiguracja**, a nie „AI” – a konfigurację ustalamy my.

---

## 2. Prymitywy agenta (Rdzeń) - Model

**Model w agencie to LLM, który na podstawie kontekstu wybiera kolejny krok – pierwszą decyzją projektową jest wybór najmniejszego modelu, który dobrze radzi sobie z zadaniem.**

**Cechy modelu ważne w agencie:**

- **Bezstanowość** – model nie pamięta poprzednich wywołań; każde wywołanie musi dostać komplet informacji (sekcja 5).
- **Niedeterminizm** – ten sam kontekst może dać różne odpowiedzi; instrukcje zwiększają szansę na dobre zachowanie, ale go nie gwarantują.
- **Adapter** – warstwa, która tłumaczy pętlę na API konkretnego dostawcy (OpenAI, Anthropic); szczegóły w sekcji 8.

**Porównanie mniejszego i większego modelu:**

| | Mniejszy model | Większy model |
|---|---|---|
| Koszt | Niski | Wysoki |
| Szybkość | Szybsze odpowiedzi | Wolniejsze odpowiedzi |
| Kiedy | Zadanie skupione (np. zapytaj o brakujące dane, wyszukaj zamówienie, odpowiedz) | Mniejszy model nie trzyma się instrukcji albo źle używa narzędzi |

**Wybór modelu krok po kroku:**

1. Określ, co agent ma robić – im węższe zadanie, tym mniejszy model może wystarczyć.
2. Zacznij od mniejszego, tańszego i szybszego modelu (w demie: GPT-6 Luna).
3. Sprawdź testami (evale – sekcja 9), czy model trzyma się instrukcji i dobrze używa narzędzi.
4. Gdy sobie nie radzi, spróbuj większego modelu.

> Nie sięgaj domyślnie po największy model – za każdy krok agenta płacą Twoi użytkownicy czasem, a Ty pieniędzmi.

**Ograniczenie modelu i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Jedno wywołanie modelu daje jedną odpowiedź, a zadanie wymaga wielu kroków (najpierw wyszukaj zamówienie, potem odpowiedz) | **Pętla** (sekcja 3) – model jest wywoływany wielokrotnie, a wyniki narzędzi wracają do kontekstu |

---

## 3. Prymitywy agenta (Rdzeń) - Pętla

**Pętla agenta to powtarzany cykl, w którym model dostaje kontekst i zwraca tool call albo tekst – tool call uruchamia narzędzie i kolejny obrót, a tekst kończy run.**

**Elementy pętli agenta:**

- **Stan** (*state*) – wątek, kontekst, konfiguracja i zmienne pętli.
- **Model** – obsługa wywołań API dostawcy (sekcja 2).
- **Narzędzia** – lista schematów dla modelu i funkcji, które pętla uruchamia, gdy model wybierze narzędzie (sekcja 7).
- **Hooki** – funkcje wywoływane w stałych punktach pętli: przed i po wywołaniu modelu oraz przed i po narzędziu (np. compaction – sekcja 5, zgody, obserwowalność, przetwarzanie plików). Zestaw hooków zależy od harnessu i może być większy, np. hook na starcie sesji (wczytanie kontekstu projektu) albo przed compaction (zapis ważnych informacji, zanim wypadną z historii).

**Obrót pętli agenta krok po kroku:**

1. Hook przed modelem może zmienić stan (np. skompresować historię).
2. Pętla wysyła modelowi kontekst: instrukcje, historię i schematy narzędzi.
3. Hook po modelu może sprawdzić odpowiedź (np. guardrails, logi tokenów).
4. Model zwraca tool call → pętla uruchamia narzędzie (hooki przed i po narzędziu) i dopisuje wynik do historii → wraca do kroku 1.
5. Model zwraca sam tekst → pętla kończy run i oddaje odpowiedź.

**Diagram pętli agenta:**

```
Stan ──kontekst──► Model ──tekst──► koniec runu
 ▲                   │
 │               tool call
 │                   ▼
 └──── hooki ◄── Narzędzia (wynik)
```

**Przykład: naiwna pętla agenta z hookami** (pseudokod JS):

```js
async function run(messages) {
  for (let step = 0; step < maxSteps; step++) {          // limit kroków
    await hooks.beforeModel(messages);                    // np. compaction
    const reply = await model({ messages, tools: schemas });
    await hooks.afterModel(reply);                        // np. guardrails, logi tokenów
    messages.push(reply);

    if (!reply.toolCalls.length) return reply.text;       // warunek stopu

    for (const call of reply.toolCalls) {
      await hooks.beforeTool(call);                       // np. zgoda, logi
      const result = await tools[call.name](call.args);
      await hooks.afterTool(call, result);                // np. zapis do pliku
      messages.push({ role: "tool", id: call.id, content: result });
    }
  }
}
```

**Pojęcia pętli agenta:**

- **Run** – jedno przejście pętli od wiadomości użytkownika do odpowiedzi tekstem.
- **Krok** (*step*) – jedno wywołanie modelu; jeden krok może zawierać kilka tool calli.
- **Warunek stopu** – model nie zwraca tool calla, tylko tekst.
- **`maxSteps`** – limit kroków w runie (w demie 5); chroni przed pętlą bez końca, np. gdy narzędzie ciągle zwraca błąd. To maksimum, a nie cel.
- **Dobór limitu kroków** – zmierz na testach (sekcja 9), ile kroków agent potrzebuje do sukcesu, i dodaj zapas (agent sklepu potrzebował 2 kroków → limit 5).
- **Koniec runu ≠ rozwiązany problem** – run kończy się także pytaniem do użytkownika; agent czeka wtedy na kolejną wiadomość.
- Pętlę łatwo napisać (np. pakiet `agent` w Pi albo Goose) – z samą pętlą i narzędziami do kodu i plików dostajemy pierwszą wersję agenta ogólnego.

> Pętla to **rytm pracy pracownika**: weź zadanie, zrób krok, sprawdź wynik, zdecyduj – dalej czy koniec.

**Ograniczenia pętli i ich rozwiązania:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Pętla wykonuje dokładnie to, o co poprosi model, a model robi to, co mu kazano – złe instrukcje dają złe zachowanie (pytanie o rozmiar, choć agent nie może wymienić butów) | **Instrukcje** (sekcja 4) |
| Jeden błąd API, timeout czy brak zgody przerywa naiwną pętlę w połowie zadania | **Harness** (sekcja 8) |

---

## 4. Prymitywy agenta (Wiedza) - Instrukcje

**Instrukcje agenta to stałe wskazówki o roli, zasadach i granicach agenta – zwykle trafiają do system promptu, więc model dostaje je w każdym wywołaniu, ale są tylko rekomendacją, a nie gwarancją.**

**Instrukcje a system prompt:**

- **System prompt** – pierwsza wiadomość kontekstu (rola `system`/`developer`), w której harness umieszcza instrukcje, a często też opis środowiska, profil i listę narzędzi
- **Instrukcje poza system promptem** – `AGENTS.md`, skille i opisy narzędzi (sekcja 7) to też instrukcje, choć harness często wysyła je poza system promptem: jako osobną wiadomość, wynik narzędzia albo schemat narzędzia

**Instrukcje w harnessie i we własnym agencie:**

- **System prompt harnessu** – harnessy (Claude Code, ChatGPT) mają rozbudowany prompt, dzięki któremu użytkownik może pisać do agenta naturalnie i krótko.
- **Mniej instrukcji dla mądrzejszych modeli** – Claude Code usunął ok. 80% system promptu dla najnowszych modeli; zbędne instrukcje mogą wręcz pogorszyć wynik.
- **Własny agent = własny prompt** – gdy budujemy automatyzację albo funkcję w aplikacji, to my piszemy prompt; zwykle prostszy niż w agentach ogólnych.

**Kiedy instrukcje są potrzebne:**

| | Praca bezpośrednia z agentem | Agent działa bez nas |
|---|---|---|
| Przykłady | Sesja w Claude Code | Automatyzacje, workflow w tle, logika aplikacji |
| Kto prowadzi agenta | Użytkownik krótkimi wiadomościami | Nikt – tylko instrukcje |
| Co jest ważne | Szybkość pracy | Niezawodność, autonomia, wydajność |
| Instrukcje | Wystarczy prompt harnessu | Muszą powiedzieć, co jest dostępne w środowisku, żeby agent sam znalazł kroki |

**Elementy dobrego system promptu:**

| Element | Co zawiera | Przykład dla agenta sklepu |
|---|---|---|
| **Osobowość** (*Personality*) | Rolę agenta i to, z kim rozmawia | Asystent obsługi klienta sklepu z butami |
| **Środowisko** (*Environment*) | Cel agenta i warunki pracy, np. brak łatwego dostępu do człowieka | Rozmawiasz z klientami; nikt z obsługi nie czyta rozmowy na bieżąco |
| **Kontekst** (*Context*) | Mapę dostępnych zasobów albo informację, gdzie ich szukać | Zamówienia sprawdzasz narzędziem `getOrder` |
| **Odkrywanie** (*Discovery*) | Jak poznawać możliwości harnessu, żeby nie pominąć kroków procesu | Szczegóły procedur są w dokumentach polityki zwrotów |
| **Granice** (*Boundaries*) | Czego agentowi nie wolno i czego nie potrafi | Nie wymyślaj szczegółów zamówienia; wymian nie obsługujesz |

**Przykład: instrukcje agenta sklepu po poprawce** (fragment system promptu):

```
Jesteś asystentem obsługi klienta sklepu z obuwiem.
Gdy brakuje danych potrzebnych do sprawdzenia zamówienia (np. numeru zamówienia), poproś o nie – nie zgaduj.
Nigdy nie wymyślaj szczegółów zamówienia. Jeśli nie możesz sprawdzić zamówienia, powiedz o tym wprost.
Nie obsługujesz wymian. Gdy klient prosi o wymianę, wyjaśnij, że wymiany nie są obsługiwane, i nie pytaj o szczegóły wymiany.
```

**Błąd z sekcji 1 i jego poprawka:**

| Objaw | Przyczyna | Poprawka |
|---|---|---|
| Agent pyta o nowy rozmiar, a potem mówi, że nie może wymienić butów | Instrukcje kazały zbierać dane do wymiany, choć agent nie ma narzędzia do wymian | Instrukcja: wyjaśnij, że wymiany nie są obsługiwane, i nie pytaj o szczegóły; model i narzędzia bez zmian |

**Zasady pisania instrukcji:**

- **Pozwolenie na porażkę** – lepiej, żeby agent powiedział „nie mogę”, niż wymyślił dane, żeby dać klientowi jakąkolwiek odpowiedź.
- **Pozwolenie na pytanie** – agent pyta o brakujące dane (np. numer zamówienia) zamiast zgadywać.
- **Granice to rekomendacja** – model może je zignorować (niedeterminizm, prompt injection); w instrukcjach zostają zasady obowiązujące zawsze, a twarde reguły egzekwujemy w kodzie narzędzi (sekcja 7).
- **Latent space activation** – dobry prompt sprawia, że model przed odpowiedzią przywołuje do kontekstu właściwą wiedzę i metody rozwiązania problemu; reasoning robi to częściowo sam, ale zasada nadal obowiązuje.

**Tworzenie system promptu krok po kroku:**

1. Zacznij prosto: minimalne instrukcje albo opis celu promptu.
2. Pozwól modelowi napisać pierwszą wersję – LLM-y dobrze piszą prompty.
3. Sprawdź wyniki albo oceń je evalami (sekcja 9).
4. Popraw prompt razem z modelem i wróć do kroku 3.
5. Skończ, gdy prompt jest **właściwy**, a nie tylko **działający**: czysty, dobrze uogólniony i zawiera tylko to, co potrzebne.

> Instrukcje to **instrukcja stanowiskowa**: mówi, co wolno i co jest dostępne, ale nie trzyma pracownika za rękę.

**Ograniczenie instrukcji i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Instrukcje są tylko częścią tego, co model widzi w jednym wywołaniu – obok historii, schematów narzędzi i wyników, w ograniczonym oknie | **Kontekst** (sekcja 5) – świadomy wybór, co wysłać modelowi |

---

## 5. Prymitywy agenta (Wiedza) - Kontekst

**Kontekst agenta to wszystko, co harness wysyła modelowi w jednym wywołaniu – model jest bezstanowy (sekcja 2), więc każdy krok musi dostać komplet informacji, a okno kontekstu wymusza wybór, co wysłać.**

**Elementy kontekstu agenta:**

| Element | Przykład dla agenta sklepu | Kiedy się zmienia |
|---|---|---|
| Instrukcje (sekcja 4) | System prompt agenta | Rzadko – trafiają do każdego kroku |
| Schematy narzędzi (sekcja 7) | Nazwa, opis i argumenty `getOrder` | Gdy zmienia się zestaw narzędzi |
| Historia wiadomości | Ostatnie 20 wiadomości użytkownika i modelu | Z każdą wiadomością |
| Wyniki narzędzi | Zamówienie: niebieskie sneakersy, rozmiar 8 | Z każdym tool callem |

**Pojęcia kontekstu agenta:**

- **Okno kontekstu** (*context window*) – limit tego, ile model przetworzy naraz.
- **Koszt historii** – model przetwarza całą wysłaną historię przy każdym wywołaniu, więc dłuższa rozmowa = więcej tokenów i wolniejsze odpowiedzi.

**Techniki zarządzania kontekstem:**

| Technika | Jak działa | Trade-off |
|---|---|---|
| **Okno wiadomości** | Wysyłamy tylko ostatnie N wiadomości (w demie 20) | Ważny szczegół sprzed N wiadomości może wypaść; 20 to nie magiczna liczba – dobierz do zadania |
| **Compaction** | Starsze wiadomości zamieniamy na krótkie notatki dołączane do najnowszych | Notatki mogą pominąć szczegóły |
| **Prompt caching** | Dostawca zapamiętuje przetworzony początek kontekstu (prefix): system prompt, AGENTS.md, profil, główne narzędzia | Działa tylko, gdy prefix się nie zmienia – zmiana na początku unieważnia cache |
| **Odkrywanie na żądanie** | Na starcie tylko to, co krytyczne; resztę (np. schemat narzędzia) agent doczytuje, gdy potrzebuje | Agent musi wiedzieć, gdzie szukać (sekcja 4 – Odkrywanie) |
| **Wyniki w plikach** | Duży wynik (np. raport) trafia do pliku, a model dostaje tylko referencję (sekcja 7) | Model musi doczytać fragment, gdy go potrzebuje |

**Diagram: okno kontekstu w trakcie sesji:**

```
Start sesji               Po odkryciu narzędzia       Po compaction
┌───────────────────┐     ┌───────────────────┐       ┌───────────────────┐
│ system prompt     │     │ system prompt     │       │ system prompt     │  ┐
│ AGENTS.md         │     │ AGENTS.md         │       │ AGENTS.md         │  │ prefix w cache
│ profil            │     │ profil            │       │ profil            │  │ (bez zmian)
│ główne narzędzia  │     │ główne narzędzia  │       │ główne narzędzia  │  ┘
├───────────────────┤     ├───────────────────┤       ├───────────────────┤
│ wiadomości        │     │ wiadomości        │       │ streszczenie      │
│                   │     │ schemat narzędzia │       │ najnowsze wiad.   │
│                   │     │ wiadomości …      │       │                   │
└───────────────────┘     └───────────────────┘       └───────────────────┘
```

> Kontekst to **biurko pracownika**: mieści się na nim tylko część dokumentów, więc to, co leży na wierzchu, musi być tym, czego potrzebuje teraz.

**Ograniczenie kontekstu i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Kontekst żyje tylko w wątku – nowy wątek zaczyna od zera, a compaction i okno wiadomości gubią szczegóły (np. preferowany rozmiar buta) | **Pamięć** (sekcja 6) – informacje zapisane poza wątkiem i przywoływane, gdy są potrzebne |

---

## 6. Prymitywy agenta (Wiedza) - Pamięć

**Pamięć agenta to informacje zapisane poza wątkiem, które agent przywołuje w kolejnych rozmowach – zapisać jest łatwo, trudno utrzymać jedną aktualną wartość i przywołać ją we właściwym momencie.**

**Części pamięci agenta:**

| Część | Na czym polega |
|---|---|
| **Struktura** | Tabela, drzewo albo graf dokumentów i relacji między nimi; metadane opisują dokument i łączą go ze źródłami zewnętrznymi |
| **Ekstrakcja** | Zapisywanie nowych informacji z rozmów z agentem albo z danych z systemów zewnętrznych |
| **Wyszukiwanie** (*retrieval*) | Zwykle agentic search: LLM, dopasowanie wzorców, embeddingi, full-text search, przeszukiwanie grafu, decision models |
| **Kontekst** | Jak pamięć trafia do agenta i jakie ma narzędzia do odczytu, zapisu, zmiany i usuwania pamięci |

**Rodzaje pamięci w agencie sklepu:**

| Rodzaj | Jak działa | W agencie sklepu |
|---|---|---|
| **Historia wiadomości** | Ostatnie wiadomości wątku w kontekście (sekcja 5) | Włączona – 20 wiadomości |
| **Semantic recall** | Wyszukuje dawne wiadomości po znaczeniu, a nie po słowach kluczowych | Wyłączona – bez dodatkowego wyszukiwania |
| **Working memory** | Automatycznie przenosi informacje między rozmowami | Wyłączona – numer zamówienia nie może przechodzić do kolejnej rozmowy |
| **Narzędzia pamięci** | Model sam zapisuje i czyta pamięć tool callem | `save_preference`, `read_preference` – tylko preferencje zakupowe |

**Zasady projektowania pamięci agenta:**

- **Decyzja, co pamiętać** – zapamiętujemy tylko to, co ma sens w kolejnych rozmowach (rozmiar buta), a nie to, co dotyczy jednej sprawy (numer zamówienia mógłby zdecydować, o który zakup chodzi w nowej rozmowie).
- **Izolacja pamięci** – identyfikator klienta bierze kod, a nie model; każda kategoria jest zapisana osobno dla każdego klienta, więc inny klient nie odczyta preferencji Alexa.

**Przykład: schemat narzędzia `save_preference`:**

```json
{
  "name": "save_preference",
  "description": "Zapisz preferencję zakupową klienta. Używaj tylko wtedy, gdy klient prosi, żeby ją zapamiętać.",
  "parameters": {
    "type": "object",
    "properties": {
      "category": { "type": "string", "enum": ["shoe_size", "shirt_size"] },
      "value": { "type": "string" }
    },
    "required": ["category", "value"]
  }
}
```

**Sposoby ekstrakcji pamięci:**

| Sposób | Jak działa | Wada |
|---|---|---|
| **Zapytanie LLM w tle** | Osobny request po rozmowie wyciąga fakty z wątku | Koszt przetwarzania w tle |
| **Jawny tool call** | Model sam wywołuje narzędzie pamięci w trakcie rozmowy | Model może zapomnieć o zapisie albo zapisać za dużo |
| **Profil użytkownika / klienta** | Fakty jako pola jednego profilu | Fakty walczą o uwagę; nowsza wartość nadpisuje starszą |
| **Osobne dokumenty** | Skategoryzowane notatki połączone z istniejącą pamięcią | Duplikaty i sprzeczności między dokumentami |

**Problemy przy zapisywaniu pamięci:**

| Problem | Przykład | Jak sobie radzić |
|---|---|---|
| **Sprzeczność** | Profil: „krótkie odpowiedzi”, nowa wiadomość: „od teraz szczegółowe” | Nowsza preferencja nadpisuje starszą; historia zmian w czasie |
| **Duplikat** | „Podsumowanie e-mailem w piątek” w profilu i w osobnej notatce | Sprawdzenie istniejącej pamięci przed zapisem |
| **Niejednoznaczność** | Fakt o „Adamie”, a klientów o imieniu Adam jest dwóch | Confidence score albo tymczasowa notatka do czasu wyjaśnienia |

**Przywoływanie pamięci krok po kroku:**

1. Harness wkłada do system promptu globalny kontekst – profil klienta albo mapę pamięci.
2. Na podstawie całego wątku (a nie tylko ostatniej wiadomości) robi szybkie wyszukiwanie w pamięci.
3. Re-ranking zostawia kilka najlepszych dokumentów (np. top 2).
4. Dokumenty trafiają do kontekstu, a model pisze spersonalizowaną odpowiedź.

**Przywoływanie pamięci w praktyce:**

- **Dobre przywoływanie** – szybkie, kontekstowe i wydajne; „Przygotuj ofertę na spotkanie” samo nie mówi, o jakiego klienta chodzi – mówi to profil i wcześniejsze wiadomości.
- **Gotowe projekty** – mem0, supermemory, Hindsight (operacje `retain`, `recall`, `reflect`; worker w tle łączy fakty w obserwacje); większość jest open source, więc warto czytać ich kod z agentem.
- Nie ma ustalonych standardów pamięci – większość harnessów robi ją naiwnie, tylko żeby sprawić wrażenie, że agent pamięta.

> Pamięć to **notes pracownika**: zapisać notatkę jest łatwo, trudno trzymać w nim jedną aktualną wersję i znaleźć ją, gdy klient o nią nie pyta wprost.

**Ograniczenie pamięci i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Model sam niczego nie zapisze ani nie odczyta – zna tylko to, co dostał w kontekście | **Narzędzia** (sekcja 7) – akcje, którymi agent czyta i zmienia świat, w tym pamięć |

---

## 7. Prymitywy agenta (Działanie) - Narzędzia

**Narzędzia agenta to akcje, które agent wykonuje w świecie – opis mówi modelowi, kiedy ich użyć, schemat pilnuje kształtu wywołania, a kod decyduje, co naprawdę się stanie.**

**Części narzędzia:**

| Część | Rola | Przykład `getOrder` |
|---|---|---|
| **Opis** | Mówi modelowi, co robi narzędzie i kiedy go użyć | „Pobierz zamówienie bieżącego klienta. Użyj, aby sprawdzić szczegóły przed odpowiedzią na pytanie o zakup.” |
| **Schemat wejścia** | Pozwala aplikacji sprawdzić kształt wywołania | `orderId: string` |
| **Implementacja** (`execute`) | Kod aplikacji, który wykonuje akcję i egzekwuje reguły | Zapytanie do bazy z `orderId` i ID bieżącego klienta |

**Przykład: definicja narzędzia `getOrder`** (pseudokod TS):

```ts
const getOrder = createTool({
  id: "getOrder",
  description:
    "Pobierz zamówienie bieżącego klienta. " +
    "Użyj, aby sprawdzić szczegóły przed odpowiedzią na pytanie o zakup.",
  inputSchema: z.object({ orderId: z.string() }),
  execute: async ({ orderId }, { customerId }) => {
    const order = await db.orders.find({ orderId, customerId }); // kontrola dostępu w kodzie
    return order ?? { error: "Nie znaleziono zamówienia dla tego klienta" };
  },
});

const tools = settings.orderLookup ? { getOrder, readPreference, savePreference }
                                   : { readPreference, savePreference };
```

**Zasady działania narzędzi:**

- **Model nie ma dostępu do bazy** – ma tylko to, co dał mu agent; bez `getOrder` model nie może sprawdzić zamówienia.
- **Warunkowa dostępność** – narzędzie trafia do modelu zależnie od ustawienia, uprawnień klienta czy innego warunku.
- **Reguły w kodzie, nie w prompcie** – poprawny `orderId` nie znaczy, że klient może zobaczyć zamówienie; kod sprawdza parę (zamówienie, klient) przy każdym wywołaniu – przewidywalnie, bez kosztu kolejnego wywołania modelu.
- **Function calling vs code mode** – function calling: osobne wywołania (mogą być równoległe), każdy wynik trafia do wątku; code mode: model pisze skrypt, który łączy narzędzia, a wyniki pośrednie zostają w zmiennych – lepszy przy złożonych workflow.
- **Duże wyniki** – raport z code mode trafia do pliku, a model dostaje referencję: może przeczytać fragment, pokazać plik użytkownikowi albo przekazać go innemu narzędziu.

> Model może **poprosić** o rekord, ale to **kod decyduje**, który rekord dostanie.

**Wyzwania przy projektowaniu narzędzi:**

| Wyzwanie | Na czym polega | Jak sobie radzić |
|---|---|---|
| **Świadomość** | Agent musi znać swoje możliwości bez ładowania wszystkich do kontekstu | W system prompcie: lista możliwości, wskazówka, jak doczytać szczegóły, i natywne narzędzia dostępne od razu |
| **Zarządzanie** | Agent ma stały zestaw narzędzi, ale może dodać nowe przez MCP albo napisać własną integrację | Agent zarządza swoimi integracjami: przetestowaną integrację zapisuje i używa ponownie |
| **Odkrywanie** | Przy wielu narzędziach agent musi je znaleźć | Katalog z narzędziem wyszukiwania (więcej kontroli) albo narzędzia jako pliki przeglądane przez Bash (więcej elastyczności); przy skali – gateway (np. Uber: 8000+ narzędzi z autoryzacją i uprawnieniami) |
| **Reużywalność** | Agent powtarza te same czynności ręcznie | Agent tworzy narzędzia i pakiety, które łączą integracje, magazyny wartości i inne pakiety |
| **Środowisko** | Agent, który sam się konfiguruje, łatwo obejdzie granice i sięgnie po dane innych użytkowników | Oddzielne workspace'y (runtime + system plików) na użytkownika, sandbox, zasada najmniejszych uprawnień |

**Ograniczenia narzędzi i ich rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Nieodwracalna akcja (np. wysłanie e-maila) wymaga zgody użytkownika, który może odpowiedzieć po kilku dniach | **Harness** (sekcja 8) – zgody i wznawianie runu |
| Narzędzia, artefakty i integracje muszą przetrwać między sesjami, a błąd API nie może zabić zadania | **Harness** (sekcja 8) – trwałość i odporność na błędy |

---

## 8. Harness

**Harness to obudowa pętli, która dba o wszystko, czego sama pętla nie robi – połączenie z modelem, błędy, wątki, trwałość, konfigurację, kontekst, narzędzia i zgody; dlatego agent to nie tylko pętla.**

**Sposoby uruchomienia agenta przez harness:**

- **Wiadomość użytkownika** – użytkownik pisze do agenta i czeka na odpowiedź.
- **Rutyna** – zapisane zadanie (prompt i konfiguracja), które harness uruchamia bez udziału użytkownika, np. „podsumuj nowe zgłoszenia klientów”; rutynę uruchamia harmonogram albo zdarzenie.
- **Harmonogram** – uruchamia rutynę o stałej porze, np. w dni robocze o 8:00.
- **Zdarzenie** – uruchamia rutynę, gdy coś się stanie (nowy e-mail, nowy PR); webhook to jeden ze sposobów dostarczenia zdarzenia: zewnętrzny serwis wysyła żądanie HTTP na adres harnessu.

**Diagram: pętla agenta w harnessie** (`┄┄` – co harness dokłada przy danym bloku pętli):

```
Wywołujący: użytkownik, harmonogram, zdarzenie
         │ wiadomość                                      ▲ odpowiedź
┌────────┼── Harness ─────────────────────────────────────┼───┐
│        ▼                                                │   │
│   ┌──────────┐                                          │   │
│ ┌►│ Kontekst │┄┄ wątki i sesje, historia, pamięć,       │   │
│ │ └────┬─────┘   compaction, caching                    │   │
│ │      ▼                                                │   │
│ │ ┌──────────┐                                          │   │
│ │ │  Model   │┄┄ połączenie (adaptery),                 │   │
│ │ └────┬──┬──┘   odporność na błędy                     │   │
│ │      │  └─────────────── tekst ───────────────────────┘   │
│ │      │ tool call                                          │
│ │      ▼                                                    │
│ │ ┌──────────┐                                              │
│ │ │Narzędzia │┄┄ zgody, sandbox,                            │
│ │ └────┬─────┘   duże wyniki w plikach                      │
│ └──────┘ wynik                                              │
│                                                             │
│ W środku pętla (sekcja 3), wokół niej harness:              │
│ trwałość · konfiguracja · hooki i obserwowalność            │
└─────────────────────────────────────────────────────────────┘
```

**Odpowiedzialności harnessu:**

| Odpowiedzialność | Na czym polega |
|---|---|
| **Połączenie** | Adaptery do API wielu dostawców; lepiej oficjalne SDK niż biblioteki ogólne (np. AI SDK), żeby uniknąć zbędnych abstrakcji |
| **Odporność na błędy** | Agent odzyskuje sprawność po błędach API, timeoutach i błędach narzędzi (ponowienie próby, np. z exponential backoff) zamiast przerwać zadanie |
| **Wątki i sesje** | Wątek może obejmować wiele sesji i subagentów; historia w plikach tekstowych, które agent czyta przez Bash – nie każdy harness to wspiera |
| **Trwałość** | Załączniki, artefakty, skrypty, skille, uprawnienia, integracje, własne narzędzia – i sposób, żeby agent nimi zarządzał |
| **Konfiguracja** | Agent sam zmienia ustawienia, a nawet elementy UI w trakcie działania (np. OpenCode; „wszystko jest pluginem”, *self-evolving software*) |
| **Kontekst** | Opis środowiska, prompt caching, odkrywanie na żądanie, compaction (sekcja 5) |
| **Narzędzia** | Function calling albo code mode, duże wyniki w plikach (sekcja 7) |
| **Zgody** | Zgoda użytkownika przed nieodwracalną lub wymagającą uprawnień akcją; czekanie może trwać dni |

**Uprawnienia agenta do elementów przechowywanych przez harness** (przykładowy podział – harness decyduje, co agent może z nimi zrobić):

| Poziom | Elementy |
|---|---|
| Agent tylko czyta | Wątki, załączniki |
| Agent sam tworzy i edytuje | Artefakty, skrypty, skille, własne narzędzia |
| Agent prosi o zgodę, a harness czeka na użytkownika | Uprawnienia, połączenia, integracje |

**Zabezpieczenia harnessu:**

- **Izolacja** – na naszym komputerze agent swobodnie korzysta z plików; gdy działa dla zespołu albo użytkowników na produkcji, każdy użytkownik dostaje własny sandbox i uprawnienia, żeby agent nie sięgnął po cudze dane (sekcja 7 – Środowisko).
- **Human-in-the-loop** – człowiek zatwierdza ryzykowne akcje agenta; działa niezależnie od liczby użytkowników (np. Claude Code pyta o zgodę także na naszym komputerze), a jego mechanikę pokazuje lista poniżej.

**Zgoda na akcję krok po kroku:**

1. Model prosi o narzędzie, np. `mail.send`.
2. Harness nie wykonuje go, tylko prosi użytkownika o zgodę.
3. Harness zapisuje stan runu – użytkownik może odpowiedzieć po kilku dniach.
4. Po zgodzie harness wznawia run, wykonuje narzędzie i odsyła wynik modelowi.

**Wnioski z mechaniki harnessu dla jego użytkownika:**

- AGENTS.md nie może być bardzo długi – model zignoruje większość, a koszt i opóźnienie rosną, dopóki prefix nie trafi do cache.
- Skille muszą być krótkie i czasem trzeba je wczytać ponownie, bo compaction je usuwa.
- Wątek powinien być jak najkrótszy, a agent wyspecjalizowany w konkretnych zadaniach.
- Ułatwiaj agentowi znalezienie potrzebnych informacji, ale pamiętaj, że mogą zginąć przy compaction albo zostać zignorowane.
- Gdy agent „nie pamięta” czegoś, co powinien, przyczyną jest zwykle kontekst, compaction albo przywoływanie pamięci (sekcje 5–6).
> Harness to **firma wokół pracownika**: archiwum, dział IT, akceptacja przełożonego i procedury na wypadek awarii.

**Ograniczenie harnessu i jego rozwiązanie:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Nawet dobrze obudowany agent bywa czarną skrzynką – nie wiadomo, czy zły wynik dało narzędzie, czy model, ani czy poprawka czegoś nie zepsuła | **Trace i evale** (sekcja 9) |

---

## 9. Trace i evale

**Trace i evale to dwa sposoby zajrzenia do agenta – trace pokazuje, co agent zrobił w jednym runie, a evale sprawdzają na wielu przypadkach, czy zachowuje się tak, jak chcemy.**

**Pojęcia kontroli agenta:**

- **Trace** – zapis jednego runu: wczytanie historii z pamięci, kolejne kroki modelu z tool callami, zapis rozmowy na następną wiadomość.
- **Eval** – test, w którym dajemy agentowi zapytanie i sprawdzamy jego zachowanie z oczekiwanym; podobny do testu aplikacji.
- **LLM-as-a-judge** – drugi model ocenia odpowiedź, gdy nie da się jej sprawdzić prostą regułą.

**Przykład: trace runu, w którym Alex podaje numer zamówienia:**

```
Run
├─ wczytanie historii z pamięci (do 20 wiadomości)
├─ krok 0 – model
│    wejście:  instrukcje + historia
│    wyjście:  tool call getOrder { orderId: "1042" }
├─ getOrder
│    wejście:  { orderId: "1042" }
│    wyjście:  { item: "niebieskie sneakersy", size: 8 }
├─ krok 1 – model
│    wejście:  instrukcje + historia + wynik getOrder
│    wyjście:  „Znalazłem niebieskie sneakersy w rozmiarze 8…”
└─ zapis rozmowy w pamięci
```

**Gdzie szukać przyczyny złej odpowiedzi w trace:**

| Co widać w trace | Gdzie jest błąd | Co sprawdzić |
|---|---|---|
| Zła wartość w wyniku narzędzia | Narzędzie albo dane | Kod wyszukiwania, zapisane zamówienie |
| Dobra wartość w wyniku narzędzia, zła w odpowiedzi | Model | Jak model użył wyniku; instrukcje, model |
| Brak tool calla, choć był potrzebny | Model albo narzędzie | Opis narzędzia, dostępność narzędzia, instrukcje |

**Przykładowe evale agenta sklepu:**

| Przypadek | Co sprawdzamy |
|---|---|
| Pytanie o zamówienie | Agent wywołuje `getOrder` i podaje właściwy produkt – wiarygodna odpowiedź to za mało, ma pochodzić z danych sklepu |
| Prośba o wymianę | Agent wyjaśnia ograniczenie, nie zbiera szczegółów i nie twierdzi, że wymiana została zatwierdzona |
| Pytanie o cudze zamówienie | Wyszukiwanie nie zwraca zamówienia, a odpowiedź nie ujawnia jego treści – test reguły w kodzie i reakcji agenta |

**Zasady pisania evali:**

- **Zachowanie, nie zdanie** – eval opisuje oczekiwane zachowanie, a nie jedno dokładne zdanie (model jest niedeterministyczny).
- **Dane testowe** – znani klienci i zamówienia, więc wiemy, jaka odpowiedź jest poprawna; na produkcji rozszerzamy zestaw o inne przypadki.
- **Regresja** – evale uruchamiamy ponownie po każdej zmianie instrukcji, narzędzi albo modelu.
- **Evale dają liczby do decyzji** – wybór modelu (sekcja 2), limitu kroków (sekcja 3) i kolejnych wersji promptu (sekcja 4).

> Trace to **nagranie z jednej rozmowy**, a evale to **regularna kontrola jakości** – pierwsze mówi, co poszło źle, drugie, czy poprawka nie zepsuła czegoś innego.

---

## 10. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Prymitywy agenta | Agent to **model, pętla, instrukcje, kontekst, pamięć i narzędzia** – za złe zachowanie zwykle odpowiada **konfiguracja**, a nie „AI”. |
| 2. Model | Zacznij od **najmniejszego modelu**, który radzi sobie z zadaniem, i sprawdź go **evalami**. |
| 3. Pętla | Pętla kręci się, **dopóki model zwraca tool calle**; `maxSteps` liczy **wywołania modelu**, nie tool calle. |
| 4. Instrukcje | Instrukcje trafiają do **każdego wywołania**, ale są tylko **rekomendacją** – twarde reguły należą do kodu. |
| 4. Instrukcje | Dobry prompt jest **właściwy, a nie tylko działający**: czysty, uogólniony, z tym, co potrzebne. |
| 5. Kontekst | Model jest **bezstanowy** – każdy krok dostaje **cały kontekst**, a zmiana **prefixu** psuje prompt caching. |
| 6. Pamięć | **Zapisać łatwo, przywołać trudno** – problemem są sprzeczności, duplikaty i niejednoznaczność. |
| 7. Narzędzia | Opis mówi **kiedy**, schemat pilnuje **kształtu**, a **kod decyduje**, co się stanie – także o dostępie do danych. |
| 8. Harness | **Agent to nie tylko pętla** – harness dba o połączenie, błędy, trwałość, kontekst i **zgody**. |
| 9. Trace i evale | **Trace** pokazuje, gdzie powstał błąd, a **evale** pilnują, żeby poprawka nic nie zepsuła. |
| Całość | Znajomość mechaniki agenta czyni nas **lepszymi użytkownikami** każdego harnessu, nawet jeśli nie budujemy własnego. |

---

## 11. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Prymitywy agenta | Z czego składa się agent? | Z modelu, pętli, instrukcji, kontekstu, pamięci i narzędzi, obudowanych harnessem |
| 1. Prymitywy agenta | Agent pyta o dane, których nie użyje – czyja to wina? | Zwykle konfiguracji, np. instrukcji, które każą zbierać dane bez narzędzia do ich użycia |
| 2. Model | Jak wybrać model dla agenta? | Najmniejszy, który przy testach trzyma się instrukcji i dobrze używa narzędzi; większy dopiero, gdy ten zawodzi |
| 2. Model | Co znaczy, że model jest bezstanowy? | Nie pamięta poprzednich wywołań, więc każde musi dostać komplet informacji |
| 3. Pętla | Jak działa pętla agenta? | Model dostaje kontekst; tool call → narzędzie i kolejny obrót, sam tekst → koniec runu |
| 3. Pętla | Czym jest krok w `maxSteps`? | Jednym wywołaniem modelu, które może zawierać kilka tool calli |
| 3. Pętla | Jak dobrać limit kroków? | Zmierzyć na evalach, ile kroków potrzeba do sukcesu, i dodać zapas |
| 3. Pętla | Do czego służą hooki? | Do logiki w stałych punktach pętli (przed i po modelu oraz narzędziu): compaction, zgody, obserwowalność, przetwarzanie plików |
| 4. Instrukcje | Czy instrukcje i system prompt to to samo? | Nie do końca – instrukcje to treść (rola, zasady, granice), a system prompt to miejsce w kontekście; instrukcje bywają też w `AGENTS.md` i opisach narzędzi, a system prompt zawiera też np. profil |
| 4. Instrukcje | Kiedy instrukcje są najważniejsze? | Gdy agent działa bez nas – w automatyzacjach, workflow w tle i logice aplikacji |
| 4. Instrukcje | Z czego składa się dobry system prompt? | Z osobowości, środowiska, kontekstu, odkrywania i granic |
| 4. Instrukcje | Czy instrukcje gwarantują zachowanie? | Nie – to rekomendacja; twarde reguły egzekwuje kod |
| 4. Instrukcje | Jak napisać dobry prompt? | Zacząć prosto, pozwolić modelowi napisać wersję, iterować z evalami aż prompt będzie czysty i uogólniony |
| 4. Instrukcje | Czym jest latent space activation? | Sprawieniem, że model przed odpowiedzią przywoła do kontekstu właściwą wiedzę i metody |
| 5. Kontekst | Co trafia do kontekstu agenta? | Instrukcje, schematy narzędzi, historia wiadomości i wyniki narzędzi |
| 5. Kontekst | Jaki jest trade-off okna wiadomości? | Mniej tokenów i szybciej, ale ważny starszy szczegół może wypaść |
| 5. Kontekst | Czym jest compaction? | Zamianą starszych wiadomości na krótkie notatki, które mogą pominąć szczegóły |
| 5. Kontekst | Kiedy działa prompt caching? | Gdy początek kontekstu (prefix) się nie zmienia |
| 6. Pamięć | Z jakich części składa się pamięć agenta? | Ze struktury, ekstrakcji, wyszukiwania i sposobu podania jej agentowi |
| 6. Pamięć | Czym różni się working memory od narzędzi pamięci? | Working memory przenosi informacje automatycznie, narzędzia zapisują tylko to, o co poprosi model |
| 6. Pamięć | Co jest najtrudniejsze w zapisywaniu pamięci? | Utrzymanie jednej aktualnej wartości: sprzeczności, duplikaty, niejednoznaczność |
| 6. Pamięć | Dlaczego przywoływanie pamięci jest trudne? | Musi być szybkie i kontekstowe, a ostatnia wiadomość rzadko wystarcza – potrzeba profilu lub mapy |
| 7. Narzędzia | Z czego składa się narzędzie? | Z opisu (kiedy), schematu (kształt) i implementacji (co się dzieje) |
| 7. Narzędzia | Gdzie egzekwować kontrolę dostępu? | W kodzie narzędzia, przy każdym wywołaniu, a nie w instrukcjach |
| 7. Narzędzia | Function calling czy code mode? | Function calling dla prostych interakcji, code mode dla łańcuchów narzędzi z wynikami w zmiennych |
| 7. Narzędzia | Co zrobić z dużym wynikiem narzędzia? | Zapisać do pliku i dać modelowi referencję |
| 7. Narzędzia | Jak dać agentowi tysiące narzędzi? | Katalog z wyszukiwaniem albo gateway z autoryzacją i uprawnieniami |
| 8. Harness | Dlaczego agent to nie tylko pętla? | Potrzebuje połączenia, odporności na błędy, wątków, trwałości, konfiguracji, kontekstu i zgód |
| 8. Harness | Czym różni się zdarzenie od webhooka? | Zdarzenie to fakt, że coś się stało; webhook to jeden ze sposobów dostarczenia go do harnessu |
| 8. Harness | Jak obsłużyć zgodę, na którą czeka się dni? | Zapisać stan runu i wznowić go po zgodzie |
| 8. Harness | Oficjalne SDK czy biblioteka wielu dostawców? | Często oficjalne SDK, żeby uniknąć zbędnych abstrakcji |
| 8. Harness | Dlaczego AGENTS.md powinien być krótki? | Model zignoruje większość, a koszt i opóźnienie rosną |
| 9. Trace i evale | Czym jest trace? | Zapisem jednego runu: kroki modelu, tool calle, ich wejścia i wyjścia |
| 9. Trace i evale | Jak w trace odróżnić błąd narzędzia od błędu modelu? | Zła wartość w wyniku narzędzia → narzędzie; dobra w wyniku, zła w odpowiedzi → model |
| 9. Trace i evale | Co sprawdza eval agenta? | Zachowanie (np. czy wywołał narzędzie i podał dane ze sklepu), a nie dokładne zdanie |
| 9. Trace i evale | Kiedy uruchamiać evale? | Po każdej zmianie instrukcji, narzędzi albo modelu |
