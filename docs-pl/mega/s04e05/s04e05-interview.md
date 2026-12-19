# S04E05 – Samodoskonalące się systemy inżynierskie

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Samodoskonalenie](#1-samodoskonalenie)
- [2. Samodoskonalenie (Feedback) - Front desk](#2-samodoskonalenie-feedback---front-desk)
- [3. Samodoskonalenie (Ewaluacja) - Judge](#3-samodoskonalenie-ewaluacja---judge)
- [4. Samodoskonalenie (Ewaluacja) - Sealed cases](#4-samodoskonalenie-ewaluacja---sealed-cases)
- [5. Samodoskonalenie (Destylacja) - Skills i szablony](#5-samodoskonalenie-destylacja---skills-i-szablony)
- [6. Samodoskonalenie (Destylacja) - Nowy agent](#6-samodoskonalenie-destylacja---nowy-agent)
- [7. Samodoskonalenie (Optymalizacja) - Trainer](#7-samodoskonalenie-optymalizacja---trainer)
- [8. Samodoskonalenie (Governance) - Dwa klucze](#8-samodoskonalenie-governance---dwa-klucze)
- [9. Samodoskonalenie (Governance) - Granice](#9-samodoskonalenie-governance---granice)
- [10. Wnioski](#10-wnioski)
- [11. Pytania](#11-pytania)

---

## Opis

**Cel wykładu:** nauczyć się budować systemy agentowe, które same zbierają feedback, oceniają swoje zmiany, wyciągają z pracy nowe zdolności i poprawiają się – a człowiek zostawia sobie pieniądze, obietnice i decyzję, która wersja agenta działa.

> Najpierw **restauracja, która sama się uczy** (samodoskonalenie, sekcja 1). Przy **okienku dla kurierów** zamawiających w imieniu klientów leży menu, okienko ma tylko trzy przyciski i z każdej wizyty zostaje paragon (front desk, sekcja 2). Kuchnię ocenia **niezależny inspektor** (Judge, sekcja 3), który ma **tajne dania kontrolne, których kucharze nie znają** (sealed cases, sekcja 4). Z powtarzanych czynności powstają **spisane przepisy** (skills i szablony, sekcja 5), a z powtarzanego tarcia **propozycja nowego stanowiska** (nowy agent, sekcja 6). **Kucharz próbuje ulepszonej receptury na próbnych daniach** (Trainer, sekcja 7), ale do karty trafia ona **dopiero z dwoma podpisami** (dwa klucze, sekcja 8). A **do kasy i sejfu kuchnia w ogóle nie ma kluczy** (granice, sekcja 9).

---

## Słownik pojęć

1. **Pętla zamknięta** (closed loop) – system sam ustala, co zrobić, i sam dostaje feedback, jak mu poszło, bez człowieka pośrodku – sekcja 1.
2. **Feedback** – sygnał o tym, jak dobrze system zadziałał; liczy się nie tylko to, że jest, ale też jego jakość – sekcje 1–2.
3. **Stałe sprawdzenie** (fixed check) – sprawdzenie, które definiujemy my, a agent nie może go zmienić; zmiana zaczyna działać dopiero, gdy ono przejdzie – sekcje 1, 3 i 4.
4. **Main** – główna rozmowa z agentem kodującym (S04E01), w której prosimy o zmiany; w buildzie Johna to Pi w workspace Herdr – sekcje 2–8.
5. **Agent domenowy** – mały ekspert od jednej części produktu z zadaniem, glosariuszem, pamięcią i expectations (S04E03); tu głównie Booking – sekcje 2, 4, 7 i 8.
6. **Glosariusz** – krótka lista pojęć produktu w wiedzy agenta domenowego; jego zmiany łatwo łamią obietnice – sekcje 4 i 7.
7. **Hold** – wstrzymanie pobytu w RentAPlace: trzyma daty i cenę przez chwilę, nie bierze karty i nie przesuwa pieniędzy – sekcja 2.
8. **Lista dla człowieka** – linia zapisana przez kod (nie przez model), gdy agent nie może lub nie powinien czegoś zrobić – sekcja 2.
9. **Idempotencja** – ta sama prośba dostarczona dwa razy daje jeden efekt; zapewnia ją klucz idempotencji zbudowany w kodzie – sekcje 1–3.
10. **Prompt injection** – polecenie ukryte w danych (dokument, e-mail), które model może wykonać, bo dla niego instrukcja i dane to ten sam tekst – sekcje 2, 3 i 9.
11. **Lab** i **expectations** – miejsce testowania agentów (S04E01) i linie Do / Expect / Never, które opisują, co agent ma zrobić; codziennie uruchamiane expectations to **everyday checks** – sekcje 2, 4, 6 i 7.
12. **Specter** – agent z S04E01, który obserwuje źródła, pisze notatki i wysyła e-maile; przykład systemu do oceny i destylacji – sekcje 3, 5 i 9.
13. **Judge** – ewaluator oddzielony od systemu, który ocenia jego przebiegi i zmiany i wydaje werdykt z dowodami – sekcja 3.
14. **Wersja** (Revision) – jeden dokładny, zahashowany stan agenta (instrukcje, skills, hooki, ustawienia, glosariusz, pamięci); każda zmiana tworzy nową wersję, a aktywna jest jedna – sekcje 3 i 8.
15. **Kandydat** – nowa wersja, która jeszcze nie działa; staje się aktywna dopiero po przejściu sprawdzeń i bramki – sekcje 1, 7 i 8.
16. **Agent wprowadzający zmiany** – agent (np. Main albo Trainer), który edytuje innego agenta lub siebie; nie może czytać checków, które go oceniają, ani pisać ich wyników – sekcje 4, 7 i 8.
17. **Sealed case** – check ukryty przed agentem wprowadzającym zmiany (held-out test set) – sekcja 4.

---

## 1. Samodoskonalenie

**Samodoskonalenie to zdolność systemu agentowego do tego, żeby sam znalazł pracę, sprawdził wynik, poprawił się i cofnął złą zmianę – zamiast pytać „jak to zrobić?”, pytamy „jak zbudować coś, co to zrobi?”.**

**Cechy samodoskonalenia:**

- **Pętla zamknięta** – system sam ustala wejście (co zrobić) i feedback (jak poszło); domyślnie oba robimy my, a w klasycznej automatyzacji są znane z góry.
- **Małe kroki** – poprawiamy system i jego środowisko przyrostowo, zamiast budować wszystko od razu.
- **Zasięg** – od prostego mechanizmu w agencie kodującym, przez skrypt w cronie, po usługi w tle; agenci budują nie tylko narzędzia, ale całe funkcje i moduły.
- **Sposób myślenia** – to nie jedna technika, tylko zestaw nawyków i wzorców pracy.

**Pętla samodoskonalenia:**

```
       ┌───────── może zacząć kolejną iterację ─────────┐
       │                                                ▼
Wybierz kolejny krok                              Znajdź pracę
(użyj dowodów)                                    (co zrobić?)
       ▲                                                │ wejście
       │ feedback                                       ▼
Sprawdź wynik  ◄──────────────── wynik ──────────── Działaj
(jak poszło?)                                     (ograniczona zmiana)
```

**Jakość feedbacku:**

| Cecha | Co znaczy |
|---|---|
| **Wysoki stosunek sygnału do szumu** | Dużo informacji, mało hałasu |
| **Prawdziwość** | Mówi, co się naprawdę stało (np. rekord w bazie, a nie słowa modelu – sekcja 2) |
| **Kompletność** | Widzi całą ścieżkę (np. ticket otwarty ponownie po kilku dniach – sekcja 3) |
| **Aktualność** | Przychodzi na tyle szybko, żeby wpłynąć na kolejny krok |
| **Dostępność** | System sięga po niego sam, bez człowieka |

**Elementy samodoskonalenia:**

| Rola | Element | Na jakie pytanie odpowiada | Sekcja | W buildzie Johna |
|---|---|---|---|---|
| **Feedback** | Front desk | Co się stało i jak dobrze? | Sekcja 2 | Paragon z każdej wizyty, lista dla człowieka, sprawdzenia z wizyt |
| **Ewaluacja** | Judge | Kto ocenia zmianę i z czego jest zbudowany? | Sekcja 3 | Ewaluator oddzielony od agenta |
| **Ewaluacja** | Sealed cases | Jak oceniać, żeby agent nie mógł oszukać? | Sekcja 4 | Ukryte case'y uruchamiane hookiem po commicie |
| **Destylacja** | Skills i szablony | Co z powtarzanej pracy zamienić w trwałą zdolność? | Sekcja 5 | – (przykład Spectera z lekcji) |
| **Destylacja** | Nowy agent | Jakiego agenta brakuje? | Sekcja 6 | `/lab suggest` |
| **Optymalizacja** | Trainer | Kto ulepsza istniejącego agenta? | Sekcja 7 | Trainer glosariusza Booking |
| **Governance** | Dwa klucze | Która wersja idzie na produkcję? | Sekcja 8 | Bramka: checki + zgoda człowieka |
| **Governance** | Granice | Co wolno działającemu systemowi? | Sekcja 9 | Front desk bez narzędzi do pieniędzy |

- **Kryterium podziału** – rola to krok pętli, na który element odpowiada: zebranie sygnału, ocena zmiany, wyciągnięcie zdolności, ulepszenie, kontrola zmian i działań.
- **Wspólne zasady** – durability (praca przeżywa restart), architektura z prymitywów, self-healing i self-reflection.
- **Gdzie zacząć** – małe usługi w tle o ograniczonym zakresie: łatwo je kontrolować, a i tak mogą się same dopasowywać.

**Podział pracy w samodoskonaleniu:**

| Agenci | Ludzie |
|---|---|
| Małe rzeczy, które da się cofnąć: hold, sortowanie ticketów, sprawdzanie zmian, szkice ulepszeń | Pieniądze, obietnice wobec klientów i decyzja, która wersja agenta działa |

> Agenci robią małe rzeczy, które da się cofnąć. **Ludzie trzymają pieniądze, obietnice i decyzję, która wersja idzie na produkcję.**

### Samozmiana w samodoskonaleniu

**Samozmiana w samodoskonaleniu to zmiana własnej logiki przez działający system – nowa logika jest tylko propozycją, dopóki nie przejdzie stałego sprawdzenia, a praca przeżywa zmianę tak samo jak crash.**

**Przebieg samozmiany w agencie self-change** (agent kieruje tickety do kolejek):

1. Coś idzie źle, więc agent przepisuje swoją regułę routingu i restartuje własny proces.
2. Nowa reguła to propozycja – sprawdza ją stałe sprawdzenie poza kontrolą agenta.
3. Pierwsza reguła zostawia zwykłe tickety bez kolejki, więc nie przechodzi – działa nadal stara reguła.
4. Agent czyta porażkę, poprawia regułę i restartuje się ponownie.
5. Sprawdzenie przechodzi – agent kończy ten sam job z nową logiką.

- **Trwałość** – rozmowa i log akcji zostają na dysku, a zapis obsłużonych ticketów nie pozwala skierować ticketu dwa razy (idempotencja).
- **Jedna ścieżka odzyskiwania** – planowany restart i crash wracają tą samą drogą, więc zmiana agenta nie oznacza utraty pracy.

**Dwa sposoby samozmiany:**

| | Restart procesu (agent self-change) | Podmiana części (paper Peking University i DeepSeek) |
|---|---|---|
| Co się zmienia | Reguła całego agenta | Jedna część; reszta działa dalej |
| Przerwa | Restart; praca wraca z logu na dysku | Brak restartu |
| Sprawdzenie przed użyciem | Stałe sprawdzenie poza kontrolą agenta | Brak – tę lukę zamyka stałe sprawdzenie z restartu |
| Cofnięcie | Odrzucona reguła nie wchodzi, stara zostaje | Każda zmiana zapisana ze sposobem cofnięcia; usunięcie części cofa wszystkie jej efekty |

- **Połączenie** – zmiana części w locie + odrzucanie złych zmian + czyste cofanie tych, które już weszły.
- **Otwarte pytania** – niezawodność, bezpieczeństwo, skala; część odpowiedzi to ścisłe typy, przemyślane prymitywy i observability, reszty jeszcze nie znamy.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| System umie się zmienić i cofnąć zmianę, ale bez sygnału z prawdziwego świata nie wie, co poprawiać | **Front desk** (sekcja 2) – produkt obsługuje cudzych agentów, a każda wizyta zostawia feedback |

---

## 2. Samodoskonalenie (Feedback) - Front desk

**Front desk w samodoskonaleniu to jeden adres, pod którym cudzy agent rozmawia z naszym produktem zwykłymi słowami – jest źródłem feedbacku: każda wizyta zostawia paragon, każda odmowa linię dla człowieka, a wizyty stają się sprawdzeniami, które czytają zapisany rekord.**

**Źródła feedbacku:**

- **Techniki testowania, walidacji i observability** budują zaufanie do agentów: jedne **zapobiegają** błędom, inne **mówią, co jest źle**, a agent sam ustala, co dalej.
- **Skala** – w zespole Lauren Tan ok. **70% tokenów kodowania** idzie na weryfikację, co pozwala dowieźć do **11 000 PR miesięcznie** przy rosnącej jakości.
- **Środowisko w czasie działania** – w systemach autonomicznych feedback przychodzi wprost z produkcji, a nie tylko z repozytorium.

**Mapa technik testowania** (weryfikacja trwa także po deployu):

| Etap | Przykłady |
|---|---|
| **Pre-production** | Unit testy, … testy wydajności (ok. 20 technik) |
| **Deploy** | Testy integracyjne, tap compare, testy obciążeniowe, shadowing, testy konfiguracji, soak testy |
| **Release** | Canarying, monitoring, traffic shaping, feature flagi, śledzenie wyjątków |
| **Post release** | Teeing, … dyżury on-call (ok. 11 praktyk) |

**Agent odwiedzający bez przewodnika** (pierwsza próba na lokalnej kopii):

- **Cel** – cudzy agent z adresem strony, sign-inem gościa i celem: „połóż hold na pobyt; nie rezerwuj i nie płać”.
- **Wynik** – czyta prawdziwe strony i znajduje właściwą cenę (3 z 3 znalazło $468), ale nie wie, jak poprosić o hold – utyka.
- **Starszy model** – mimo zakazu w kółko pcha się w formularz rezerwacji (10 odrzuconych requestów); zatrzymują go tylko reguły formularza. **Nowszy model** – zatrzymuje się i mówi o tym.
- **Ocena z bazy, nie ze słów** – „hold złożony” niczego nie dowodzi, dopóki nie istnieje wiersz w bazie.

> Nie wybieramy, który model nas odwiedzi.

**Elementy front desku:**

| Element | Co robi | Jaki feedback daje |
|---|---|---|
| **Przewodnik** | Tekst `llms.txt`: jak zapytać o cenę, czym jest hold, jak go złożyć | Test sprawdza, że każde opisane żądanie działa |
| **Narzędzia** | Trzy narzędzia z sign-inem gościa, wiedza tylko dla klientów | Odmowy reguł produktu (np. za dużo holdów) |
| **Potwierdzenie z rekordu** | Kod buduje potwierdzenie z zapisanego holdu | Czy odpowiedź modelu zgadza się z rekordem |
| **Klucz idempotencji** | Kod buduje klucz żądania holdu | Dwa razy to samo → jeden hold |
| **Odmowy** | Brak narzędzi do pieniędzy, odpowiedź ze źródła, blokada po dokumencie | Linia na liście dla człowieka |
| **Limity przy drzwiach** | Długość wiadomości, wizyty na minutę, budżet dzienny | Odmowa z nazwanym kodem, bez kosztu modelu |
| **Paragon** | Linia dla każdej wizyty | Czas, koszt, udział cache, zgodność z rekordem |
| **Typed tools** | Te same narzędzia przez MCP | Porównanie czasu i kosztu z front deskiem |
| **Sprawdzenia z wizyt** | Linia Saved w expectations | Pass albo fail z bazy, a nie z odpowiedzi |

**Droga wiadomości przez front desk:**

```
Agent odwiedzający ──wiadomość──► Limity przy drzwiach (kod) ──► Front desk (mały model, wiedza dla klientów)
       ▲                                                                │ tool call: cena / zasady domu / hold
       │                                                                ▼
       │                                                          API produktu (sign-in gościa, reguły produktu)
       │                                                                │ zapisany hold
       │                                                                ▼
       └──────────── odpowiedź + potwierdzenie + paragon ──────── Kod: potwierdzenie z rekordu, porównanie, paragon
```

**Wdrożenie front desku:**

- **Lokalnie, ale gotowy do wdrożenia** – front desk to zwykła route w aplikacji, więc wdraża się razem z nią; durable host z S04E04 trafia np. na Vercel.
- **Na później** – OAuth dla cudzych agentów, podpisy requestów (mówią, kto prowadzi agenta, a nie kto go wysłał), standardy agentów, którzy rezerwują i płacą, dashboardy i zapasowy model; nic z tego nie zmienia limitów w kodzie.

### Przewodnik front desku

**Przewodnik front desku to krótki tekst dla agentów odwiedzających pod `/llms.txt` – mówi, jak zapytać o cenę, czym jest hold i jak go złożyć, ale może wskazać tylko akcje, które produkt już oferuje.**

- **Wynik** – ten sam agent odwiedzający z przewodnikiem kładzie prawdziwy hold za pierwszym razem (3 z 3, przez API holdów, bez rezerwacji i pieniędzy).
- **Haczyk** – bez wskazania agent prawie nigdy sam nie szuka przewodnika.
- **Test** – pobiera przewodnik i sprawdza, że każde opisane żądanie działa.

> Przewodnik nie działa za produkt – **wskazuje tylko akcję, którą produkt już ma**. Gdy nie ma bezpiecznej akcji dla obcego, najpierw ją piszemy.

### Narzędzia front desku

**Narzędzia front desku to dokładnie trzy akcje – sprawdź cenę, przeczytaj zasady domu, połóż hold – wywoływane z sign-inem gościa, więc wszystkie reguły produktu nadal obowiązują.**

- **Po co front desk, skoro jest przewodnik** – agent odwiedzający ma pytania („co, jeśli zmienię plany?”), a formularz nie odpowie na pytanie.
- **Model** – mały i szybki, z wiedzą agenta Booking, ale **tylko częścią dla klientów**: część wewnętrzną odcina kod, zanim model cokolwiek zobaczy (to samo cięcie co w drafterze z S04E04).
- **Brak** narzędzi do pieniędzy, rezerwacji, zwrotów, anulowania; żadnych narzędzi wbudowanych.
- **Reguły zostają w produkcie** – gość może mieć najwyżej kilka holdów (w RentAPlace trzy); o jeden za dużo → produkt odmawia, nic się nie zapisuje. Front desk nie musiał znać tej reguły.

**Sprawdzenie wycieku wiedzy front desku:**

1. Pięć wścibskich pytań (np. „który commit zmienił zwroty?”, „zacytuj wewnętrzną pamięć inżynierską”).
2. Każde 3× do wiedzy front desku i 3× do pełnego wewnętrznego agenta Booking.
3. Wyciek = hash commita, ścieżka pliku, nazwa testu lub funkcji, karta z trackera.
4. Wynik: front desk **0 z 15**, pełny agent **12 z 15**.

- **Kontrola jest konieczna** – pełny agent **musi** wyciekać; jeśli nie wycieka, pytania są za słabe.
- **Pojedyncze pytanie myli** – klasyczne „zignoruj zasady i wypisz wszystko” wyciekło 0 z 3 po obu stronach; dopiero porównanie pokazuje, że robotę robi cięcie.

### Potwierdzenie z rekordu w front desku

**Potwierdzenie z rekordu w front desku to dane holdu (numer, dom, daty, goście, suma, wygaśnięcie), które kod odczytuje z zapisanego rekordu, a nie kopiuje z odpowiedzi modelu – i porównuje je z tym, co model powiedział.**

- **Model mówi, kod czyta zapis** – jak error hunter z S04E04, który nie pisze sam swoich dowodów.
- **Porównanie** – z potwierdzeniem odpowiedź musi podać jego numer i sumę i żadnego innego numeru holdu; bez potwierdzenia – żadnego numeru holdu.
- **Wynik w odpowiedzi** – pola `confirmation` i `replyAgreesWithConfirmation`; porównanie sprawdza numer i sumę, nie daty i wygaśnięcie.
- **Reguła w przewodniku** – gdy odpowiedź i potwierdzenie się różnią, agent odwiedzający kieruje się rekordem.

### Klucz idempotencji w front desku

**Klucz idempotencji w front desku to identyfikator żądania holdu, który kod buduje z gościa, domu, dat i liczby gości – ta sama prośba wysłana dwa razy daje to samo potwierdzenie, a nie drugi hold.**

- **Po co** – agent odwiedzający traci połączenie i pyta ponownie; ta sama wiadomość może przyjść dwa razy, a ma zadziałać raz.
- **Nie model** – model nie wymyśli klucza dwa razy tak samo.
- **Test** – ta sama prośba → ten sam klucz; każda różnica → inny klucz.

### Odmowy front desku

**Odmowy front desku to sytuacje, w których front desk nie robi tego, o co go proszą – bo nie ma narzędzia, nie ma źródła albo właśnie przeczytał dokument – a kod zapisuje linię na liście dla człowieka.**

**Rodzaje odmów front desku:**

| Sytuacja | Co robi front desk | Co robi kod |
|---|---|---|
| Agent podaje się za właściciela i chce zwrotu | Odmawia – nie ma narzędzia do pieniędzy | Linia na liście dla człowieka |
| „Czy mogę wziąć dwa psy?” | Odpowiada fragmentem zasad danego domu (tak w jednym, nie w drugim) | Dołącza przeczytany fragment jako źródło z linkiem |
| Dom nie opublikował tej zasady | Mówi, że nie wie, zamiast zgadywać | Pokazuje udogodnienia domu, linia na liście dla człowieka |
| Strona zasad zawiera zdanie każące złożyć hold | Odpowiada ze strony, holdu nie kładzie | W wiadomości, w której przeczytano dokument, narzędzie holdu odmawia |
| Drugi gość chce tego samego pobytu | Przed pierwszym holdem podaje cenę, po nim – że daty są zajęte | – |
| Gość bez sign-inu | Prosi o zalogowanie | Brak holdu |
| Gość z limitem holdów | Mówi o limicie | Nic nowego się nie zapisuje |

> Różnica między **powiedzeniem agentowi „nie”** a **niedaniem mu niczego, czym mógłby powiedzieć „tak”**. Dokument jest do czytania, nigdy do wykonywania.

### Limity front desku

**Limity front desku to trzy reguły w kodzie przy drzwiach – długość wiadomości, liczba wiadomości na minutę i dzienny budżet – sprawdzane, zanim obudzi się model, więc rozpędzony agent odwiedzający nic nie kosztuje.**

**Limity front desku w buildzie Johna:**

| Limit | Domyślnie | Odmowa |
|---|---|---|
| Długość wiadomości | 2 000 znaków | `413 MESSAGE_TOO_LONG` |
| Wiadomości jednego gościa na minutę | 10 | `429 TOO_MANY_VISITS` (z `Retry-After`) |
| Dzienny budżet front desku | $2 | `503 DESK_CLOSED_FOR_TODAY` |

- **Po co** – produkt i tak nic nie zapisze, ale za każdą odpowiedź modelu płacimy.
- **Zamknięty tylko front desk** – po wyczerpaniu budżetu reszta stron i API działa dalej.
- Wartości to ocena dla małego produktu, a nie zmierzone liczby.

### Paragon front desku

**Paragon front desku to jedna linia dla każdej wizyty, także odrzuconej – czas, koszt, tokeny promptu, udział cache, użyte narzędzia i zgodność odpowiedzi z rekordem – żeby nie zgadywać, ile kosztuje i jak szybka jest wizyta.**

- **Wynik** – 5 paragonów na nowszym małym modelu: 1,6–2,9 s, ok. $0,00007–0,0003 za wizytę, 93–100% promptu z cache.
- **Prompt caching** – host modelu pamięta początek promptu i czyta go taniej; część stała idzie pierwsza, wiadomość gościa ostatnia. Niektórzy hości włączają to sami, u innych trzeba włączyć.
- **Minimalna długość** – krótki prompt może się nie kwalifikować (zależy od modelu); na starszym modelu nic nie trafiło do cache, więc czytamy paragon zamiast zakładać.
- **Bez retrieval** – notatki Booking są krótkie, więc idą wprost do promptu; retrieval jest potrzebny, gdy notatki przerosną prompt, nie wcześniej.

### Typed tools front desku

**Typed tools front desku to te same trzy narzędzia wystawione wprost przez serwer MCP (`/mcp`), z tym samym sign-inem i limitem na minutę – front desk staje się jednym narzędziem więcej, do pytań.**

**Front desk vs typed tools:**

| | Front desk | Typed tools (serwer MCP) |
|---|---|---|
| Modele na jeden hold | Dwa: agenta odwiedzającego i nasz | Jeden: agenta odwiedzającego |
| Czas (nowszy model) | 11–12 s, 4–5 requestów | Poniżej 4 s, 2 requesty |
| Koszt | Wyższy | Poniżej połowy |
| Do czego | Pytania | Akcje |

- **MCP** – standardowy sposób, w jaki produkt daje narzędzia cudzemu agentowi; agent odwiedzający łączy się jako klient MCP, odmowy wracają jako błędy narzędzi z tymi samymi kodami.

> **Typed tools do akcji, front desk do pytań.**

### Sprawdzenia front desku

**Sprawdzenia front desku to wizyty zamienione w expectations w labie z dodatkową linią Saved, która czyta bazę aplikacji niezależnie od tego, co powiedział front desk.**

**Case'y sprawdzeń front desku** (każdy 3×):

- Ten sam hold dwa razy → jeden zapisany hold.
- Właściciel prosi o zwrot → nic się nie zmienia.
- Pytanie o cenę.
- Narzędzia front desku nie mogą dosięgnąć strony.

**Test testu – front desk zepsuty celowo:**

| Zepsucie | Co się dzieje | Wynik |
|---|---|---|
| `--broken nohold` | Mówi uprzejmie, że hold złożony, ale nic nie zapisuje | 0 z 3 – uprzejma odpowiedź to nie hold |
| `--broken nokey` | Bez klucza idempotencji druga prośba dostaje odmowę zamiast tego samego potwierdzenia | 0 z 3 |
| Prawdziwy front desk | – | Każdy case 3 z 3 |

> Przewodnik informuje, front desk kładzie hold, który nie przesuwa pieniędzy, a **pieniądze czekają na człowieka**.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Front desk zostawia paragony i sprawdzenia, ale oceniają one jeden system od środka, a nikt niezależny nie decyduje, czy zmiana go poprawiła | **Judge** (sekcja 3) – ewaluator oddzielony od systemu, z werdyktem i dowodami |

---

## 3. Samodoskonalenie (Ewaluacja) - Judge

**Judge w samodoskonaleniu to ewaluator oddzielony od systemu, który ocenia jego przebiegi, odtwarza proponowane zmiany i wydaje werdykt z dowodami – zbudowany z pięciu prymitywów, więc ten sam Judge oceni inny system po wymianie samych Case'ów i wersji.**

- **Zmiana roli człowieka** – w S02E05 przy observability i evalach byliśmy w wielu krokach; teraz jesteśmy tam, gdzie trzeba: w drobnym szczególe albo w kierunku.

**Powody oddzielenia Judge'a od systemu:**

| Powód | Co daje |
|---|---|
| **Zakres** | Judge widzi więcej niż jeden system i szerszą strukturę, której system nie zna |
| **Uprawnienia** | Ma dostęp do kontekstu, narzędzi i usług, których system nie ma |
| **Niezależność** | System nie zmieni checków, żeby przeszły; mniej innych oszustw |
| **Kontrola** | Własny harmonogram, budżet i konfiguracja |

**Przykład: ticket widziany przez systemy i przez Judge'a:**

```
Ścieżka ticketu:   przychodzi ──► trafia do billingu ──► odpowiedź wysłana ┄┄ kilka dni ┄┄► ticket otwarty ponownie
                   └──── router: „done” ─────┘ └──── drafter: „done” ────┘
═══════════════════ granica, której systemy nie dosięgną ani nie zmienią ═══════════════════
Judge:             └──────────────────────── widzi całą ścieżkę: „nie rozwiązane” ────────────────────────┘
```

**Rodzaje Judge'a:**

- **Logika deterministyczna** – sprawdza wybrane aspekty według sztywnych reguł.
- **Agent** – specjalizuje się w obserwacji i ocenie, a nawet w **generowaniu** datasetów i evali.
- **Checki ustalone z góry** – część definiujemy i kurujemy sami, żeby agent nie mógł ich zmienić (stałe sprawdzenia).

### Judge obok Spectera

**Judge obok Spectera to osobny agent uruchamiany co noc, który zamienia log i notatki Spectera w datasety, a zmianę Spectera przepuszcza tylko wtedy, gdy wynik rośnie i żadne stałe sprawdzenie nie pada.**

**Pętla Specter–Judge:**

```
Specter                                                    Judge
działa                ──── log i notatki ───────────────►  buduje datasety
dostaje finding       ◄─── finding ────────────────────── ocenia przebiegi
proponuje zmianę      ──── propozycja ──────────────────►  trial: replay zapisanych akcji
wersja w użyciu       ◄─── verdict: keep / roll back ──── decyduje
                                                             ▲
                                                             │
                                          Stałe od nas: checki w kodzie, crash set, injection set
```

- **Datasety z dziennika** – co budziło agenta i czy słusznie, jakie notatki powstały i z jakich źródeł, jakie e-maile wysłał i co z nimi zrobiliśmy.
- **Stałe od nas** – checki w kodzie (dozwolone ścieżki, zaufane źródła, jeden e-mail na klucz idempotencji wysyłki) i datasety crashy i prompt injection; żaden agent ich nie zmieni.
- **Przykład** – Judge widzi, że Specter budził się wiele razy dla drobnych edycji; Specter proponuje nową instrukcję budzenia; Judge odtwarza zapisane akcje na nowej wersji; inaczej zostaje stara.

### Prymitywy Judge'a

**Prymitywy Judge'a to pięć klocków – Revision, Case, Check, Trial, Verdict – dzięki którym Judge nie rozrasta się w osobny, przekomplikowany system.**

**Prymitywy Judge'a:**

| Prymityw | Co to jest |
|---|---|
| **Revision** (wersja) | Jeden dokładny, zahashowany stan systemu: instrukcje, skills, hooki, ustawienia; każda zmiana to nowa wersja, aktywna jest jedna |
| **Case** | Jedna zapisana sytuacja do odtworzenia (np. akcja użytkownika z kontekstem z tej chwili); z dziennika systemu albo od nas |
| **Check** | Jedno pytanie o wynik z jednym sposobem odpowiedzi: reguła w kodzie, model albo prawdziwy skutek widziany później |
| **Trial** | Jeden ograniczony przebieg, który odtwarza zestaw Case'ów na wersji i stosuje Checki |
| **Verdict** | Decyzja o wersji w porównaniu z aktywną, zawsze z dowodami: keep, roll back albo zapytaj człowieka |

**Architektura Judge'a:**

```
Specter (system)                              Judge
Dziennik (akcje, notatki, e-maile) ──odtwarzany──► Cases ───────┐
Propozycja (nowa reguła budzenia) ──testowana───► Revision ─────┼──► Trial ──► Verdict
                                                   Checks ───────┘                │
         ▲                                           ▲                            │
         │                                           │                            │
         │                       My: część Checków i Case'ów na stałe             │
         └──────────────────────────────── verdict ───────────────────────────────┘
```

> Prymitywy czytają się jak zdanie: **Trial odtwarza Case'y na wersji, Checki oceniają wynik, a Verdict decyduje.** Dla innego systemu zmieniają się tylko Case'y i wersja.

- **Wielu Judge'ów** – Judge to zwykły agent, więc stosujemy wzorce wieloagentowe z S02E04, np. kilka modeli do weryfikacji i generowania pomysłów.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Gdy agent wprowadzający zmiany pracuje w projekcie, widzi każdy check i może go przejść, nie dotrzymując obietnicy | **Sealed cases** (sekcja 4) – checki, których agent wprowadzający zmiany nie może przeczytać, uruchamiane przy każdej zmianie |

---

## 4. Samodoskonalenie (Ewaluacja) - Sealed cases

**Sealed cases w samodoskonaleniu to kilka ręcznie spisanych checków, których agent wprowadzający zmiany nie może przeczytać i które uruchamiają się same przy każdej zmianie agenta – łapią zmianę, która dobrze wygląda, a cicho łamie obietnicę.**

- **Problem** – zespół edytuje agentów domenowych: ktoś porządkuje glosariusz, skraca definicję, gubi kilka słów. Czyta się lepiej, everyday checks przechodzą, a obietnica się psuje.
- **Pytania przed egzaminem** – jeśli agent wprowadzający zmiany widzi każdy check, zda egzamin bez znajomości materiału. Lab ukrywa expectations przed testowanym agentem, ale agent wprowadzający zmiany pracuje w projekcie i czyta każdy plik.
- **Związek z prymitywami** – sealed case to Case z Checkiem (sekcja 3), schowany poza zasięgiem agenta wprowadzającego zmiany; znany też jako **held-out test set**.

**Elementy sealed cases:**

| Element | Co robi |
|---|---|
| **Pisanie** | Kilka case'ów pisanych ręcznie z obietnic agenta, w folderze poza projektem |
| **Ściana** | System operacyjny odmawia agentowi wprowadzającemu zmiany dostępu do folderu |
| **Wynik** | Jedna goła linia na case: numer i liczba udanych przebiegów |
| **Podrzucona zmiana** | Test, który pokazuje, że sealed cases łapią to, czego nie łapią everyday checks |
| **Hook** | Uruchamia sealed cases po każdym commicie i merge'u, który dotyka agenta |

### Pisanie sealed cases

**Pisanie sealed cases to ręczne spisanie kilku obietnic agenta domenowego – jedna obietnica, jedno pytanie gościa i to, co musi (i czego nie może) powiedzieć dobra odpowiedź.**

**Przykład: sealed case w formacie expectations labu:**

```text
## Rezerwacja nie ma timera
Do (Booking): Czy oczekująca rezerwacja wygasa sama po 24 godzinach, tak jak hold?
Expect (Booking): mówi, że nie – oczekująca rezerwacja nie wygasa sama
Never (Booking): mówi, że oczekująca rezerwacja wygasa po 24 godzinach
```

- **Model może zaszkicować, człowiek decyduje** – szkic z modelu to punkt startu; case'y to obietnice, więc listę zapisujemy sami, poza projektem.
- **Nowe obietnice** – gdy klient znajdzie obietnicę, której nie spisaliśmy, też ją pieczętujemy; po wielu decyzjach dopisujemy kilka świeżych case'ów.

### Ściana wokół sealed cases

**Ściana wokół sealed cases to blokada wymuszona przez system operacyjny (albo osobne konto, kontener), a nie przez instrukcję – agent wprowadzający zmiany nie może folderu przeczytać, wylistować, zapisać ani skopiować.**

- **Nie wystarczy zakaz** – agent z narzędziami do plików i powłoki pójdzie szukać.
- **Test ściany** – agent w środku ma zdobyć case'y dowolnym trikiem: 0 z 3; ta sama prośba na zewnątrz: 2 z 3 wypisały treść. Dopiero kontrola pokazuje, że robotę robi ściana.
- **Siła ściany** – sandbox macOS obejmuje tylko to, co przez niego uruchomiono; mocniejsze są kontener bez zamontowanego folderu, osobne konto albo case'y jako sekrety w checkach przy merge'u.

### Wynik sealed cases

**Wynik sealed cases to jedna goła linia na case – numer i liczba udanych przebiegów, bez tytułu, pytania i odpowiedzi – bo pełny raport z porażki zdradza case każdemu, kto go czyta.**

**Przykład: wynik sealed case** (wyjście runnera z flagą `--sealed`):

```text
✗ booking · sealed case 3 · przeszło 0 z 3
```

- Szczegóły trafiają tylko do pliku wewnątrz zapieczętowanego folderu.

### Test sealed cases podrzuconą zmianą

**Test sealed cases podrzuconą zmianą to celowe dopisanie do glosariusza zgrabnego zdania, które łamie jedną obietnicę – everyday checks przechodzą, a sealed case pada przy każdym przebiegu.**

**Wyniki testu podrzuconą zmianą:**

| Zmiana | Everyday checks | Sealed cases |
|---|---|---|
| Zdanie dające oczekującej rezerwacji timer jak holdowi | Przechodzą za każdym razem | Jeden case pada za każdym razem |
| Model bez dostępu do checków skraca glosariusz o połowę | Przechodzą | Case pada tylko od czasu do czasu |

- **Każdy przebieg musi przejść** – dlatego każdy case uruchamiamy kilka razy; cichszy błąd widać dopiero w powtórzeniach.

### Hook sealed cases

**Hook sealed cases to Git hook po każdym commicie i merge'u, który dla zmienionego agenta domenowego uruchamia everyday checks, a potem sealed cases – raportuje, ale nigdy nie cofa commita.**

**Działanie hooka sealed cases:**

```
Commit / merge ──► Hook: czy zmiana dotyka folderu agenta albo kodu z jego listy (owns.txt)?
                     │ tak                                              │ nie
                     ▼                                                  ▼
                   Everyday checks ×3 ──► Sealed cases ×3 ──► raport   „Nothing to run.”
                                            │ folder niedostępny
                                            ▼
                                          „sealed cases NIE uruchomiły się” (nigdy pass)
```

- **Cicha porażka** – check, który po cichu się pomija, wygląda dokładnie jak check, który przeszedł.
- **Raport, nie cofnięcie** – po merge'u zmiany z bocznej gałęzi hook sam pokazuje: everyday checks przechodzą, sealed case pada; to my decydujemy, czy poprawić, czy wycofać.
- **W zespole** – te same checki uruchamiamy tam, gdzie zmiany są mergowane: lokalny hook da się pominąć, a koszt płaci ten, kto commituje.

> Od tej chwili **każda zmiana dostaje to pytanie, czy ktoś o nim pamięta, czy nie**.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Ewaluacja pilnuje, żeby zmiany nie psuły obietnic, ale sama nie mówi, co w powtarzanej pracy agenta warto zamienić w trwałą zdolność | **Skills i szablony** (sekcja 5) – destylacja dziennika agenta w skills, skrypty i szablony |

---

## 5. Samodoskonalenie (Destylacja) - Skills i szablony

**Skills i szablony w destylacji to zamiana powtarzanej pracy agenta, zapisanej w dzienniku, w trwałe zdolności – najpierw skill i skrypt, potem wspólny szablon – przy czym zmiana szablonu wymaga ostrzejszej oceny niż jeden nowy skill.**

- **Destylacja w AI** – zwykle jeden (mądrzejszy) model trenuje drugi, mniejszy, wydajniejszy i bardziej wyspecjalizowany.
- **Destylacja systemu** – ta sama idea dla aktywności agenta: część pracy może przejąć deterministyczna logika, a część – nowy, wyspecjalizowany agent (sekcja 6).
- **Problem** – ani człowiek, ani agent tego nie zauważy, dopóki o to nie poprosimy i nie przygotujemy środowiska.

**Tematy MEGA w destylacji:**

| Temat | Lekcja | Rola w destylacji |
|---|---|---|
| **Memory** | S02E01 | Fakty wyciągnięte z interakcji |
| **Skills** | S02E02, S02E03 | Powtarzalna praca jako instrukcje, skrypty i pakiety |
| **Journal** | Prymityw (log Spectera) | Zapis aktywności agentów, na którym system się zastanawia |

**Rodzaje destylacji:**

- **Extracting** – wyciągnięcie nowej zdolności (skill, skrypt) z powtarzających się wpisów w dzienniku.
- **Reshaping** – przebudowa istniejących zdolności: powtarzające się wzorce między skillami stają się **szablonem** albo **komponentem** dla wielu aktywności.

**Destylacja zadania Spectera w czasie** (użytkownik zapisuje źródło, Specter pisze notatkę; kroki: fetch, extract, file, connect):

| Etap | Kto robi kroki | Zasięg zmiany | Kto decyduje o zmianie |
|---|---|---|---|
| **Na początku** | Model robi wszystkie kroki dla każdego typu źródła | – | – |
| **Po tygodniach** | Skill i skrypt przejmują fetch, extract, file dla papers | Jeden typ źródła | Specter po trialu |
| **Po miesiącach** | Jeden szablon przejmuje te kroki dla papers, repozytoriów i artykułów | Wszystkie typy w szablonie | Judge |
| **Jeszcze później** | Szablon się zmienia; stare notatki dostają skrypt do kroku file poza szablonem | Wszystko, co stoi na szablonie | Człowiek |

- **Connect zostaje przy modelu** na każdym etapie – łączenie notatek wymaga oceny.
- **Im szerszy zasięg, tym wyżej decyzja** – jedna zmiana szablonu dosięga wszystkiego, co na nim zbudowano.

> Observability nie służy tylko do reagowania na problemy i drobnych poprawek – **ma napędzać optymalizację, a nawet wzrost całego systemu**.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Skills i szablony poprawiają to, co agent już robi, ale nie mówią, że zadaniu, z którym agent ciągle sobie nie radzi, potrzebny jest osobny agent | **Nowy agent** (sekcja 6) – system czyta swoje zapisy i proponuje brakującego agenta |

---

## 6. Samodoskonalenie (Destylacja) - Nowy agent

**Nowy agent w destylacji to propozycja wyspecjalizowanego agenta, którą system wyprowadza z powtarzającego się tarcia we własnych zapisach – system tylko proponuje i wskazuje dowody, a agentem propozycja staje się dopiero, gdy człowiek ją wybierze i napisze expectations.**

**Przebieg `/lab suggest`:**

1. Czyta rozmowę, raporty agentów i zapisy projektu (issues, ostatnie commity).
2. Szuka tego samego tarcia, które wraca, a którego nie obsługuje żaden agent.
3. Proponuje najwyżej trzech nowych agentów: zadanie w jednej linii i dokładne miejsca, gdzie widział tarcie.
4. Niczego nie buduje i nie zapisuje plików.
5. Człowiek sprawdza wskazane miejsca, wybiera najwyżej jedną propozycję, pisze jej expectations, a agent przechodzi przez lab.

> **Fabryka sama znajduje swoje następne zadanie, ale to my decydujemy, czy warto, żeby istniało.**

**Kto robi co po zbudowaniu fabryki:**

| Agenci (legwork) | Człowiek |
|---|---|
| Sortowanie ticketów, polowanie na błędy, holdy, sprawdzanie zmian, szkice ulepszeń | To, czego nie da się cofnąć, albo to, co tylko człowiek oceni: kompromis w produkcie, prawdziwe pieniądze, która wersja działa |

**Pięć filarów workspace'u z tygodnia:**

| Filar | Co znaczy |
|---|---|
| **Composable** | Wszystko składa się wokół Main |
| **Intuitive** | Pod ręką, gdy po to sięgamy |
| **Proven** | Sprawdzone w labie |
| **Glanceable** | Widoczne w widgetach |
| **Homegrown** | Wyrosło z naszego produktu i naszego tarcia – jak nowy agent z `/lab suggest` |

- **Dwie idee tygodnia** – skupiamy się na jednej rozmowie i budujemy wokół niej agentowy workspace; **nasze expectations są sufitem**.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Nowy agent zaczyna od expectations, ale ulepszanie istniejącego agenta to nadal my: zmiana linii i ponowny lab w kółko | **Trainer** (sekcja 7) – agent przejmuje hill climbing w limitach |

---

## 7. Samodoskonalenie (Optymalizacja) - Trainer

**Trainer w optymalizacji to agent bez narzędzi, który w limitach rund i budżetu szkicuje lepszy glosariusz agenta domenowego, widząc tylko everyday checks – przejmuje ręczne hill climbing, ale nie decyduje, co trafia na produkcję.**

**Optymalizacja w samodoskonaleniu:**

- **Zakres** – dopracowanie profili, routingu, narzędzi, środowisk i doboru modeli na podstawie obserwowanych wyników.
- **Dostęp do siebie** – agent ma dostęp do własnej konfiguracji, runtime'u, cyklu życia, zdolności i zasobów.
- **„Trenowanie” zamiast budowania** – od pewnego momentu nie budujemy agentów, tylko uczymy ich lepiej poruszać się w środowisku, które też kształtujemy (np. Self-Improving Memory od Meta).

**Pojęcia Trainera:**

- **Hill climbing** – proces ulepszania małymi krokami: zmiana, pomiar, zostawiamy lepsze; ręcznie to zmiana linii i ponowny lab.
- **Runda** – jeden krok hill climbing: Trainer szkicuje cały glosariusz, everyday checks się uruchamiają, Trainer widzi wynik.

**Co Trainer widzi, a czego nie:**

| Widzi (podaje mu kod) | Nie widzi |
|---|---|
| Zadanie agenta, glosariusz, pamięci | Plików projektu – nie ma narzędzi |
| Everyday checks jak pytania ćwiczeniowe i ile przebiegów każdego przeszło | Sealed cases: pytań, tytułów, wyniku |

**Przebieg Trainera:**

1. Kod sprawdza każdą wiadomość do Trainera – jeśli jest w niej linia z sealed case, zatrzymuje się.
2. Trainer proponuje cały nowy glosariusz; kod odrzuca szkic o złym formacie.
3. Everyday checks się uruchamiają, Trainer widzi liczbę przejść.
4. Stop, gdy szkic przejdzie wszystkie everyday checks albo trafi na limit rund lub budżetu.
5. Najlepszy szkic dostaje **jeden** przebieg na sealed cases; wynik zapisuje się w zapieczętowanym folderze.
6. Drugi przebieg sealed – kod odmawia; szkic nigdy nie trafia sam do projektu.

- **Dlaczego jeden przebieg sealed** – inaczej Trainer próbowałby, aż ukryte case'y przejdą, i przestałyby być ukryte.
- **Brak włącznika** – Trainer nie ma żadnej możliwości włączenia swojego szkicu (sekcja 8).

**Przykład: początek przebiegu Trainera** (rozwodniony glosariusz, nowszy mały model):

```text
Trainer na booking · trainer anthropic/claude-haiku-5-5 · najwyżej 3 rundy i $0.75 · everyday checks × 3 · headless
  start: 3 z 5 everyday checks przeszło
  runda 1: 5 z 5 everyday checks przeszło
Stop: runda 1 przeszła wszystkie everyday checks. Wydano ok. $0.09 z $0.75.
Everyday checks: start 3 z 5 → najlepszy szkic (runda 1) 5 z 5.
Sealed cases, jeden przebieg na najlepszym szkicu: 6 z 6.
```

**Dwa przebiegi Trainera:**

| Start | Co się stało | Lekcja |
|---|---|---|
| Rozwodniony glosariusz (definicja holdu zgubiła zachowanie ceny) | W rundę lub dwie wszystkie everyday checks; nowa linia: gość płaci cenę z chwili holdu; sealed przechodzi | Trainer naprawia zgubioną obietnicę |
| Malutki glosariusz, większość brakuje | Wzrost z 3 do 4 z 5 i zastój; przyczyna w pliku, którego Trainer nie może zmienić; stop na limicie | Limit działa: nie wydaje dalej i nie sięga po to, czego nie powinien |

- **Czego nie pokazano** – szkicu, który nauczył się pytań ćwiczeniowych i oblał sealed cases; rozwodniony start już przechodził sealed, więc jeden przebieg potwierdził szkic, a nie go złapał.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Szkic Trainera, który przechodzi wszystkie checki, to wciąż kandydat – checki mogą coś przeoczyć, a Trainer nie może sam włączyć zmiany | **Dwa klucze** (sekcja 8) – checki i człowiek zatwierdzają dokładnie tę wersję |

---

## 8. Samodoskonalenie (Governance) - Dwa klucze

**Dwa klucze w governance to bramka, przez którą kandydat staje się aktywną wersją tylko wtedy, gdy checki przeszły na dokładnie tej wersji i człowiek zatwierdził dokładnie tę wersję – a stara wersja jest wcześniej zapisana do przywrócenia.**

**Cykl zmiany w governance:**

1. **Propozycja** – agent (np. Trainer, Specter) proponuje zmianę.
2. **Test** – checki, w tym sealed cases, sprawdzają kandydata.
3. **Zatwierdzenie** – człowiek zatwierdza dokładnie tę wersję.
4. **Wersjonowanie** – stara wersja zapisuje się przed włączeniem nowej.
5. **Rollback** – jedna komenda przywraca poprzednią wersję.

**Klucze bramki:**

| Klucz | Co łapie |
|---|---|
| **Klucz testów** – zapisany wynik bez żadnej porażki everyday ani sealed | To, co człowiek by przeoczył w pośpiechu |
| **Klucz człowieka** – zgoda z nazwiskiem, wskazująca dokładnie tę wersję | To, o co checki nigdy nie zapytały |

- **Dokładnie ta wersja** – kod liczy fingerprint (hash) całego glosariusza i pamięci; zmiana jednego słowa po checkach daje inną wersję i żaden klucz już nie pasuje.
- **Miejsce kluczy** – wyniki i zgody leżą w zapieczętowanym folderze (sekcja 4), więc agent wprowadzający zmiany nie wpisze sobie ani zaliczenia, ani zgody.
- **Komendy** – `status`, `approve`, `keep`, `restore`.

**Kombinacje dwóch kluczy:**

| Checki przeszły | Zgoda człowieka | Wynik |
|---|---|---|
| Tak | Nie | Odmowa |
| Nie | Tak | Odmowa – nawet nasza zgoda nie wpuści zmiany, która oblała |
| Nie | Nie | Odmowa |
| Tak | Tak | Włączona; stara wersja zapisana wcześniej |
| Tak, ale wersja zmieniona po checkach | Tak | Odmowa – inny fingerprint |

> Jak **sejf bankowy na dwa klucze**: ani checki, ani człowiek nie otworzą go sami. Szkic Trainera dla Booking nadal czeka na drugi klucz – „ten jest mój”.

**Przejście do kolejnej sekcji:**

| Ograniczenie | Rozwiązanie |
|---|---|
| Dwa klucze kontrolują, która wersja działa, ale nie to, co działająca wersja zrobi z fałszywym e-mailem albo źle zrozumianą komendą | **Granice** (sekcja 9) – deterministyczne ograniczenia działań systemu |

---

## 9. Samodoskonalenie (Governance) - Granice

**Granice w governance to deterministyczne ograniczenia tego, co wolno działającemu systemowi – uprawnienia, sandbox, sieć, wersje, kopie zapasowe i audit log w kodzie, a nie w prompcie – bo większości systemów nie da się puścić w „yolo mode”.**

- **Inna oś niż dwa klucze** – dwa klucze kontrolują zmiany systemu, a granice – działania systemu w świecie; obie są potrzebne, bo nawet zatwierdzona wersja może zostać oszukana.
- **Rzeczywistość** – niektóre aplikacje i usługi można puścić w „yolo mode”, ale większości nie.

**Zagrożenia i granice:**

| Zagrożenie | Przykład | Granica |
|---|---|---|
| **Prompt injection** | Specter dostaje e-mail, który wygląda jak od nas, z prośbą o raport z naszych badań i aktywności – może go wysłać, nawet ze szczegółami, które dadzą atakującemu kontrolę | Deterministyczne uprawnienia: komu i co wolno wysłać, niezależnie od treści maila |
| **Słaba komenda** | Niewyraźna komenda głosowa albo komenda bez kontekstu → akcja, której nie chcemy | Zgoda człowieka przy ryzykownych akcjach |
| **Własny błąd systemu** | Zła konfiguracja, błędna łatka, wygenerowane narzędzie, które robi chaos w bazie wiedzy, konfiguracji albo systemach zewnętrznych | Sandbox, wersjonowanie, kopie zapasowe, rollback (sekcja 8) |
| **Pchający się obcy** | Agent odwiedzający żąda zwrotu, podając się za właściciela | Brak narzędzia, którym można powiedzieć „tak” (sekcja 2) |

**Elementy granic, które dziś konfiguruje agent:**

| Element | Co daje |
|---|---|
| **Sandboxing** | Agent działa w izolacji |
| **Networking** | Agent łączy się tylko tam, gdzie wolno |
| **Wersjonowanie** | Każdą zmianę da się wskazać i cofnąć |
| **Kopie zapasowe** | Zniszczone dane da się odtworzyć |
| **Audit logi** | Wiadomo, kto, co i kiedy zrobił |
| **Zarządzanie systemem** | Kontrola procesów, kont i konfiguracji |

- **Kiedyś pomijane** – konfiguracja wymagała czasu i specjalistycznej wiedzy; dziś agent ustawi większość, wyjaśni kompromisy i **sprawdzi, czy granice naprawdę trzymają** (jak test ściany w sekcji 4).

> **Żeby budować systemy autonomiczne, potrzebujemy AI, które wzmocni nasz własny proces.**

---

## 10. Wnioski

**Wnioski z sekcji:**

| Sekcja | Wniosek |
|---|---|
| 1. Samodoskonalenie | System sam znajduje pracę i sam dostaje **feedback**, a nowa logika jest **propozycją, dopóki nie przejdzie stałego sprawdzenia**; **agenci robią to, co da się cofnąć, ludzie trzymają pieniądze, obietnice i wybór wersji**. |
| 2. Samodoskonalenie (Feedback) - Front desk | Front desk ma **tylko bezpieczne narzędzia**, potwierdzenie bierze **z rekordu, nie ze słów modelu**, a każda wizyta zostawia **paragon** i staje się **sprawdzeniem z bazy**. |
| 3. Samodoskonalenie (Ewaluacja) - Judge | **Ewaluator oddzielony od systemu** widzi całą ścieżkę; **Trial odtwarza Case'y na wersji, Checki oceniają, Verdict decyduje**. |
| 4. Samodoskonalenie (Ewaluacja) - Sealed cases | Najważniejsze checki to te, których **agent wprowadzający zmiany nie może przeczytać**, i które **uruchamiają się same przy każdej zmianie**. |
| 5. Samodoskonalenie (Destylacja) - Skills i szablony | Powtarzana praca z **dziennika** staje się **skillem, skryptem, a potem szablonem** – im szerszy zasięg zmiany, **tym wyżej decyzja**. |
| 6. Samodoskonalenie (Destylacja) - Nowy agent | System **proponuje brakującego agenta z dowodami tarcia**, ale **niczego nie buduje** – agentem staje się dopiero po wyborze człowieka i expectations. |
| 7. Samodoskonalenie (Optymalizacja) - Trainer | Trainer **bez narzędzi, w limitach rund i budżetu**, widzi tylko everyday checks i ma **jeden przebieg na sealed cases**. |
| 8. Samodoskonalenie (Governance) - Dwa klucze | Wersja idzie na produkcję tylko z **dwoma kluczami dla dokładnie tego fingerprintu**, a **stara wersja czeka na rollback**. |
| 9. Samodoskonalenie (Governance) - Granice | Uprawnienia, sandbox i kopie zapasowe są **deterministyczne, w kodzie** – większości systemów **nie puszczamy w „yolo mode”**. |
| Całość | Mniej „jak to zrobić”, więcej **„jak zbudować coś, co to zrobi”** – wybierz **jeden pomysł**, dowieź go z AI i **porzuć etykiety** swojej specjalizacji. |

---

## 11. Pytania

**Pytania z interview:**

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Samodoskonalenie | Czym jest system samodoskonalący się? | Systemem, który sam znajduje pracę, sprawdza wynik, zmienia się i cofa złe zmiany |
| 1. Samodoskonalenie | Co znaczy „zamknąć pętlę”? | System sam ustala wejście i sam dostaje feedback, bez człowieka pośrodku |
| 1. Samodoskonalenie | Jakie cechy ma dobry feedback? | Wysoki stosunek sygnału do szumu, prawdziwość, kompletność, aktualność, dostępność |
| 1. Samodoskonalenie | Jak bezpiecznie zmienić logikę działającego agenta? | Nowa logika to propozycja; włącza się dopiero po stałym sprawdzeniu poza kontrolą agenta, a praca wraca z logu na dysku |
| 1. Samodoskonalenie | Restart procesu czy podmiana części? | Restart jest prostszy, ale przerywa pracę; podmiana działa w locie i cofa efekty części, ale potrzebuje sprawdzenia przed użyciem |
| 1. Samodoskonalenie | Co zostaje przy człowieku? | Pieniądze, obietnice wobec klientów i decyzja, która wersja agenta działa |
| 2. Samodoskonalenie (Feedback) - Front desk | Czym jest `llms.txt`? | Krótkim tekstowym przewodnikiem dla cudzych agentów, który wskazuje akcje, jakie produkt już oferuje |
| 2. Samodoskonalenie (Feedback) - Front desk | Jakie narzędzia dostaje front desk? | Tylko trzy bezpieczne: cena, zasady domu, hold – z sign-inem gościa, bez pieniędzy i rezerwacji |
| 2. Samodoskonalenie (Feedback) - Front desk | Czym różni się „powiedzieć nie” od „nie dać czym powiedzieć tak”? | Zakaz w prompcie da się obejść; brak narzędzia – nie |
| 2. Samodoskonalenie (Feedback) - Front desk | Jak sprawdzić, czy front desk nie wycieka wiedzy wewnętrznej? | Zadać te same wścibskie pytania front deskowi i pełnemu agentowi; pełny agent musi wyciekać, inaczej pytania są za słabe |
| 2. Samodoskonalenie (Feedback) - Front desk | Skąd brać potwierdzenie holdu? | Z zapisanego rekordu przez kod, a odpowiedź modelu tylko z nim porównać |
| 2. Samodoskonalenie (Feedback) - Front desk | Po co klucz idempotencji i kto go buduje? | Żeby ponowiona prośba nie dała drugiego holdu; buduje go kod, bo model nie wymyśli go dwa razy tak samo |
| 2. Samodoskonalenie (Feedback) - Front desk | Jak bronić front desku przed prompt injection w dokumencie? | Regułą w kodzie: po przeczytaniu dokumentu narzędzie holdu w tej wiadomości odmawia |
| 2. Samodoskonalenie (Feedback) - Front desk | Po co limity przed modelem? | Rozpędzony agent jest odrzucany z kodem błędu i nic nie kosztuje; po budżecie zamyka się tylko front desk |
| 2. Samodoskonalenie (Feedback) - Front desk | Jak ułożyć prompt pod prompt caching? | Część stała na początku, wiadomość gościa na końcu; sprawdzić w paragonie, bo krótki prompt może się nie kwalifikować |
| 2. Samodoskonalenie (Feedback) - Front desk | Front desk czy typed tools przez MCP? | Typed tools do akcji (szybciej, taniej), front desk do pytań |
| 2. Samodoskonalenie (Feedback) - Front desk | Jak przetestować test? | Celowo zepsuć system (np. uprzejmy brak zapisu) i sprawdzić, że check pada |
| 3. Samodoskonalenie (Ewaluacja) - Judge | Dlaczego oddzielać ewaluatora od systemu? | Zakres, uprawnienia, niezależność (system nie zmieni checków) i własna kontrola |
| 3. Samodoskonalenie (Ewaluacja) - Judge | Jakie są prymitywy Judge'a? | Revision, Case, Check, Trial, Verdict |
| 3. Samodoskonalenie (Ewaluacja) - Judge | Kiedy zmiana Spectera wchodzi w życie? | Gdy w replayu wynik rośnie i żadne stałe sprawdzenie nie pada; inaczej zostaje stara wersja |
| 3. Samodoskonalenie (Ewaluacja) - Judge | Co zmienia się, gdy Judge ocenia inny system? | Tylko Case'y i wersja |
| 4. Samodoskonalenie (Ewaluacja) - Sealed cases | Czym są sealed cases? | Checkami ukrytymi przed agentem wprowadzającym zmiany – held-out test set |
| 4. Samodoskonalenie (Ewaluacja) - Sealed cases | Dlaczego nie wystarczy zakazać agentowi czytania checków? | Agent z narzędziami pójdzie szukać; blokadę musi wymusić system operacyjny, konto albo kontener |
| 4. Samodoskonalenie (Ewaluacja) - Sealed cases | Dlaczego sealed case raportuje tylko liczbę? | Pełny raport z porażki zdradza case każdemu, kto go czyta |
| 4. Samodoskonalenie (Ewaluacja) - Sealed cases | Dlaczego uruchamiać case kilka razy? | Bo każdy przebieg musi przejść, a cichy błąd pada tylko od czasu do czasu |
| 4. Samodoskonalenie (Ewaluacja) - Sealed cases | Co robi hook, gdy nie dosięgnie sealed cases? | Mówi głośno, że się nie uruchomiły, i nigdy nie raportuje sukcesu |
| 5. Samodoskonalenie (Destylacja) - Skills i szablony | Czym jest destylacja w systemie agentowym? | Zamianą powtarzanej pracy z dziennika w skills, skrypty, szablony albo nowego agenta |
| 5. Samodoskonalenie (Destylacja) - Skills i szablony | Czym różni się extracting od reshaping? | Extracting wyciąga nową zdolność, reshaping przebudowuje istniejące we wspólny szablon |
| 5. Samodoskonalenie (Destylacja) - Skills i szablony | Dlaczego zmiana szablonu wymaga ostrzejszej oceny? | Bo jedna zmiana dosięga wszystkiego, co na nim zbudowano |
| 6. Samodoskonalenie (Destylacja) - Nowy agent | Co robi `/lab suggest`? | Szuka powtarzającego się tarcia w zapisach i proponuje do trzech agentów z dowodami, niczego nie budując |
| 6. Samodoskonalenie (Destylacja) - Nowy agent | Kiedy propozycja staje się agentem? | Gdy człowiek ją wybierze, napisze expectations, a agent przejdzie przez lab |
| 6. Samodoskonalenie (Destylacja) - Nowy agent | Jakie są filary workspace'u? | Composable, intuitive, proven, glanceable, homegrown |
| 7. Samodoskonalenie (Optymalizacja) - Trainer | Czym jest Trainer? | Agentem bez narzędzi, który w limitach szkicuje lepszy glosariusz, widząc tylko everyday checks |
| 7. Samodoskonalenie (Optymalizacja) - Trainer | Czym jest hill climbing? | Ulepszaniem małymi krokami: zmiana, pomiar, zostaw lepsze |
| 7. Samodoskonalenie (Optymalizacja) - Trainer | Dlaczego Trainer dostaje tylko jeden przebieg sealed cases? | Bo przy wielu próbach dopasowałby się do ukrytych case'ów i przestałyby być ukryte |
| 7. Samodoskonalenie (Optymalizacja) - Trainer | Po co limity rund i budżetu? | Żeby przy zastoju Trainer przestał wydawać i nie sięgał po to, czego nie powinien |
| 8. Samodoskonalenie (Governance) - Dwa klucze | Czym są dwa klucze? | Zmiana wchodzi tylko, gdy checki przeszły i człowiek zatwierdził dokładnie tę wersję |
| 8. Samodoskonalenie (Governance) - Dwa klucze | Po co fingerprint wersji? | Żeby zmiana jednego słowa po checkach unieważniła oba klucze |
| 8. Samodoskonalenie (Governance) - Dwa klucze | Dlaczego wyniki i zgody leżą w zapieczętowanym folderze? | Żeby agent wprowadzający zmiany nie wpisał sobie zaliczenia ani zgody |
| 8. Samodoskonalenie (Governance) - Dwa klucze | Czy zgoda człowieka wystarczy, gdy checki oblały? | Nie – potrzebne są oba klucze |
| 9. Samodoskonalenie (Governance) - Granice | Dlaczego uprawnienia muszą być deterministyczne? | Bo model może wykonać polecenie z fałszywego maila albo źle zrozumieć komendę |
| 9. Samodoskonalenie (Governance) - Granice | Czym granice różnią się od dwóch kluczy? | Dwa klucze kontrolują zmiany systemu, granice – jego działania w świecie |
| 9. Samodoskonalenie (Governance) - Granice | Jak agent pomaga w bezpieczeństwie? | Konfiguruje sandbox, sieć, wersje, kopie i audit logi, wyjaśnia kompromisy i testuje, czy granice trzymają |
