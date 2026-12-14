# S03E01 – Inżynieria produktu: od outputu do outcome

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Zmiana roli](#1-zmiana-roli)
- [2. Inżynieria produktu](#2-inżynieria-produktu)
- [3. Uwaga](#3-uwaga)
- [4. Output i outcome](#4-output-i-outcome)
- [5. Prymitywy](#5-prymitywy)
- [6. Inwarianty](#6-inwarianty)
- [7. Ownership](#7-ownership)
- [8. Osąd](#8-osąd)
- [9. Osąd - Eksploracja](#9-osąd---eksploracja)
- [10. Osąd - Narzędzia decyzyjne](#10-osąd---narzędzia-decyzyjne)
- [11. Osąd - Review and Recommend](#11-osąd---review-and-recommend)
- [12. Osąd - Delegowanie decyzji](#12-osąd---delegowanie-decyzji)
- [13. Dźwignia](#13-dźwignia)
- [14. Dźwignia - Fundamenty](#14-dźwignia---fundamenty)
- [15. Dźwignia - System zaufania](#15-dźwignia---system-zaufania)
- [16. Przejście](#16-przejście)
- [17. Wnioski](#17-wnioski)
- [18. Pytania](#18-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, na czym polega praca inżyniera, gdy kod piszą agenci – przejść od mierzenia outputu (kod, tickety) do odpowiedzialności za outcome (czy użytkownik może zrobić to, czego potrzebuje).

> Inżynier to **kierowca auta z autopilotem**. **Autopilot przejmuje kierownicę** (agenci piszą kod, sekcje 1–2), więc liczy się **cel podróży**, a nie liczba skrętów (uwaga i outcome, sekcje 3–4). Zamiast osobnego auta na każdą trasę kierowca ma **jedno auto, które jedzie wszędzie**, i **przepisy, których autopilot nie łamie** (prymitywy i inwarianty, sekcje 5–6). Za podróż nadal **odpowiada kierowca** (ownership, sekcja 7) i to on **wybiera trasę na nieznanej mapie** (osąd, sekcje 8–12). Żeby oddać autopilotowi więcej, **przygotowuje mapy, czujniki i hamulce** (dźwignia, sekcje 13–15), a **przesiada się stopniowo** (przejście, sekcja 16).

---

## Słownik pojęć

1. **Agent** – LLM z narzędziami w pętli; tu: wykonawca, który pisze kod i bierze tickety.
2. **Output** – to, co wytworzono: linie kodu, zamknięte tickety, dodane funkcje – sekcja 4.
3. **Outcome** – efekt dla użytkownika: czy może teraz zrobić to, czego potrzebuje – sekcja 4.
4. **Velocity** – tempo ewolucji produktu: ile razy pętla produktu przejdzie od sygnału do wdrożenia i nauki; nie liczba linii kodu ani story pointów – sekcja 1.
5. **Adaptability** – zdolność produktu do zmiany kierunku (dodania, wycięcia albo połączenia funkcji), gdy przychodzą nowe sygnały; zależy głównie od architektury (prymitywy, sekcja 5) – sekcja 1.
6. **Ticket taker** – osoba (albo agent), która bierze ticket, implementuje go i przechodzi do następnego – sekcja 2.
7. **Inżynier produktu** (product engineer, PE) – inżynier, który decyduje, co produkt musi robić, żeby rozwiązać problem użytkownika, i odpowiada za efekt – sekcja 2.
8. **Product manager** (PM) – osoba, która decyduje, który problem rozwiązać i dlaczego – sekcja 2.
9. **Uwaga** – ograniczony zasób użytkownika i inżyniera, którego nie da się wygenerować – sekcja 3.
10. **Job to be done** – praca, do której użytkownik „zatrudnia” produkt albo funkcję – sekcja 4.
11. **Prymityw** (agentic primitive) – ogólny klocek architektury, który jednym mechanizmem obsługuje całą klasę funkcji – sekcja 5.
12. **Inwariant** – zasada, która zawsze musi być prawdziwa w codebase (np. „brak logiki specyficznej dla dostawcy”) – sekcja 6.
13. **ADR** (Architectural Decision Record) – krótki zapis decyzji architektonicznej z uzasadnieniem, trzymany w repozytorium – sekcja 6.
14. **Ownership** – odpowiedzialność za to, co trafia na produkcję, także za kod napisany przez agentów – sekcja 7.
15. **Unknown unknowns** – niewiadome, o których nie wiemy, że ich nie znamy – sekcja 9.
16. **One-way door / two-way door** – decyzja, z której trudno się wycofać / którą łatwo odwrócić – sekcja 11.
17. **Feature flag** – przełącznik, który włącza lub wyłącza funkcję bez nowego wdrożenia; używany przy ownership (sekcja 7), w Review and Recommend (sekcja 11) i w fazie contain (sekcja 15).
18. **Blast radius** – zasięg szkód, które wyrządzi błąd, gdy trafi na produkcję – sekcja 15.

---

## 1. Zmiana roli

**Zmiana roli to przesunięcie pracy inżyniera z pisania kodu na decyzje o produkcie – gdy agenci potrafią wygenerować prawie każdą funkcję, przewagę daje to, czego nie da się wygenerować.**

- Załóżmy, że agenci przejmują **cały proces developmentu**: jakość, edge case'y, wydajność, architekturę, nawet „smak”.
- Funkcję da się wtedy skopiować w jeden dzień – ale **nie da się skopiować całego produktu**.
- Różnica względem „starej” inżynierii produktu: **velocity** i **adaptability** muszą być wyższe niż kiedykolwiek, i to w każdym obszarze produktu, nie tylko w kodzie.

**Źródła przewagi, gdy kod jest tani:**

| Źródło przewagi | Dlaczego klon go nie ma |
|---|---|
| **Decyzja, co budować** | Klon zgaduje kolejną funkcję; my wybieramy ją na podstawie sygnałów od użytkowników |
| **Jakość wyniku** | Poprzeczkę ustala ktoś, kto rozumie użytkownika, a nie generator kodu |
| **Tempo ewolucji** | Liczy się, ile razy pętla produktu się obróciła, a nie ile funkcji jest dziś |
| **Prawdziwe dane** | Powstają z użycia produktu (np. 1,2 mln spotkań) |
| **Użytkownicy i klienci** | Nawet jeśli ktoś zbuduje tę samą funkcję w dzień, nie dostanie tego dnia naszych klientów |
| **Reputacja** | Buduje się latami (np. 3 lata i ocena 4,8) |

**Pętla produktu: konkurent kopiuje gotową funkcję, ale nie pętlę, która ją wytworzyła** (przykład: aplikacja do notatek ze spotkań):

```
Sygnał ──► Decyzja ──► Poprzeczka jakości ──► Budowa z agentami ──► Wdrożenie i nauka
  ▲                                                  │                       │
  │                                                  │ kopiuje tylko to      │ rośnie
  │                                                  ▼                       ▼
  │                                           Klon z jednego dnia   Użytkownicy, klienci, dane, reputacja
  │                                                                          │
  └──────────────────────────────────── zasila ──────────────────────────────┘
```

### Zmiana roli a agenci jako pośrednik

**Zmiana roli a agenci jako pośrednik to sytuacja, w której użytkownik korzysta z aplikacji przez agenta, a nie bezpośrednio – więc oprogramowanie nadal jest potrzebne, tylko jego klientem coraz częściej jest agent.**

**Agenci jako pośrednik w praktyce:**

- Przykład: prośba „Wytnij 30 sekund z wczorajszego demo i wyślij do Acme z fakturą” → agent wykonuje 6 wywołań (Gmail, Google Search, ffmpeg, skrypt pisany w locie, Stripe, Resend), a użytkownik widzi jedną odpowiedź.
- Każdy będzie miał **floty agentów**, a nie jednego – zapotrzebowanie na oprogramowanie raczej wzrośnie.

**Co agent pisze sam, a co musi wywołać:**

| Strefa | Przykład | Dlaczego |
|---|---|---|
| **Agent pisze sam** | Skrypt do zmiany nazwy i kompresji pliku (12 linii, usuwany po użyciu) | Łatwo wygenerować |
| **Szybciej wywołać** | ffmpeg | 20+ lat pracy nad kodekami |
| **Jedyna droga to wywołać** | Google Search, Stripe, Resend, Gmail | Indeks sieci, licencje i połączenia z bankami, reputacja nadawcy, Twoja skrzynka |

> Pytanie nie brzmi już „**czy ticket jest zamknięty?**”, tylko „**czy użytkownik może teraz zrobić to, czego potrzebuje?**” – to przejście od outputu do outcome (sekcja 4).

---

## 2. Inżynieria produktu

**Inżynieria produktu (product engineering) to decydowanie, co produkt musi robić, żeby rozwiązać problem użytkownika, i zrobienie tego dobrze, we właściwym momencie – agenci biorą tickety, a człowiek odpowiada za to, co powinno powstać.**

- To nie zmiana stanowiska ani „wszyscy zostają PM-ami” – to zmiana sposobu myślenia, pracy i podejmowania decyzji.
- Inżynier produktu dużo ściślej współpracuje z product managerem niż dawniej.

### Inżynieria produktu a ticket taker

**Inżynieria produktu a ticket taker to dwa sposoby pracy: ticket taker zaczyna od ticketu i kończy, gdy go zamknie, a inżynier produktu zaczyna od problemu użytkownika i kończy, gdy użytkownik może wykonać swoją pracę – pracę ticket takera coraz lepiej wykonuje agent.**

**Ticket taker a inżynier produktu:**

| | Ticket taker | Inżynier produktu |
|---|---|---|
| Punkt wyjścia | Ticket | Outcome, którego potrzebuje użytkownik (job to be done) |
| Kiedy koniec | Ticket zamknięty | Praca użytkownika wykonana – czy ludzie faktycznie używają funkcji? |
| Rola agentów | Agent pisze kod z Jiry, człowiek robi commit i push | Agenci zbierają kontekst do decyzji; człowiek buduje system, żeby więcej czasu zostało na decyzje |
| 2:00 w nocy | Liczy, że zadzwonią do kogoś innego | Czuje ownership i zabezpiecza system, żeby telefonu nie było (sekcja 7) |
| Uwaga użytkownika | Nie myśli o niej | Projektuje funkcje, które wymagają mniej uwagi (sekcja 3) |

### Inżynieria produktu a product manager

**Inżynieria produktu a product manager to podział decyzji: PM decyduje, który problem rozwiązać i dlaczego, a inżynier produktu – co produkt musi zrobić, żeby go rozwiązać.**

- Obie role zostają – zmienia się zakres wspólnych decyzji, więc współpraca jest ściślejsza niż dawniej.
- PM z AI może sam zbudować funkcję, ale to nie on ma dyżur, gdy funkcja padnie na produkcji – za konsekwencje techniczne odpowiada inżynier produktu (sekcja 7).

**Kto za co odpowiada** (poziomy przykładowe):

| Obszar | Product manager | Inżynier produktu |
|---|---|---|
| Klienci i użytkownicy | Wysoko | Średnio |
| Który problem rozwiązać | Wysoko | Nisko |
| **Wartość biznesowa** | Wspólnie | Wspólnie |
| **Zakres** (scope) | Wspólnie | Wspólnie |
| **Wpływ na użytkownika** | Wspólnie | Wspólnie |
| **Założenia i kompromisy** | Wspólnie | Wspólnie |
| Co produkt musi robić | Nisko | Wysoko |
| Edge case'y, architektura, zależności | Nisko | Wysoko |
| Wpływ operacyjny | Nisko | Wysoko |

> PM jest bliżej **problemu** (dlaczego), inżynier produktu bliżej **rozwiązania** (co produkt musi robić), a pośrodku leży **wspólny obszar decyzji**.

### Decyzje inżynierii produktu

**Decyzje inżynierii produktu to decyzje o tym, co użytkownik może zrobić – mają konsekwencje techniczne, więc najlepiej podejmuje je ktoś, kto rozumie technologię pod spodem.**

**Rodzaje decyzji produktowych z przykładami:**

| Rodzaj decyzji | Przykład | Efekt |
|---|---|---|
| **Zmienić, co użytkownik może zrobić** | Gmail (2004): tyle miejsca, że nie trzeba usuwać maili, i wyszukiwanie zamiast sortowania | Użytkownik niczego nie wyrzuca i wszystko znajduje |
| **Wyciąć, co nie powinno istnieć** | Instagram: z aplikacji do check-inów (Burbn) zostało tylko dzielenie się zdjęciami | Jedna funkcja, której ludzie naprawdę używali |
| **Powiedzieć „nie”** | WhatsApp: bez gier i reklam, tylko wiadomości | Prosty produkt wygrał |
| **Zbudować prymityw** | Platforma WWW: otwarty fundament zamiast zamkniętego narzędzia jednej firmy | Wszyscy na nim budują (sekcja 5) |

**Pytania, które inżynier produktu zadaje w każdym obszarze produktu:**

- Czy ta funkcja powinna istnieć?
- Czy to jest jeszcze potrzebne?
- Jak można połączyć te funkcje?
- Co daje użytkownikom najwięcej wartości?
- Dlaczego użytkownicy odchodzą (churn)?

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci mogą zbudować wszystko, więc kusi, żeby budować każdy pomysł | **Uwaga** (sekcja 3) – użytkownik nie przyjmie każdej funkcji |

---

## 3. Uwaga

**Uwaga to ograniczony zasób – użytkownika i nasz – którego nie da się wygenerować: output agentów jest prawie darmowy, a uwaga nie, więc trzeba ją wydawać tylko tam, gdzie praca jest tego warta.**

- Nawet jeśli agent wytworzy ogromny output (np. na dotowanych kredytach), **nie przekłada się to na uwagę użytkowników**.
- Gra słów na „Attention Is All You Need”: uwaga (i zaufanie) naprawdę jest wszystkim, czego potrzebujemy.
- Dobra funkcja **wymaga mniej uwagi** użytkownika, a nie więcej – przewiduje jego potrzeby.

**Dwa rodzaje uwagi:**

| | Uwaga użytkownika | Uwaga inżyniera |
|---|---|---|
| Na co się ją wydaje | Na funkcje produktu | Na zadania w procesie budowy |
| Ryzyko | Za dużo funkcji → produkt męczy i rozprasza | Uwaga zjedzona przez rutynę → brak czasu na ważne decyzje |
| Co robić | Wprowadzać do produktu tylko to, co warte uwagi | **Wymieniać compute na uwagę**: oddać agentom (np. w pętlach) to, co zjada uwagę, a samemu skupić się na decyzjach o dużej dźwigni (sekcja 13) |

> **Output jest prawie darmowy, uwaga nie.**

| Ograniczenie | Rozwiązanie |
|---|---|
| Skoro output nic nie kosztuje, liczenie outputu nie mówi, czy praca była warta uwagi | **Mierzyć outcome** (sekcja 4) |

---

## 4. Output i outcome

**Output i outcome to dwie miary pracy: output to wytworzony kod i zamknięte tickety, a outcome to to, czy użytkownik może teraz wykonać swoją pracę – inżynier produktu mierzy outcome.**

- **Job to be done** – praca, do której użytkownik „zatrudnił” produkt; żeby mierzyć outcome, trzeba ją rozumieć.
- Najgorsza metryka: **procent kodu wygenerowanego przez AI** – i ogólnie liczba napisanych linii.
- Liczy się, czy **wartość jest większa niż koszt** jej wytworzenia; AI potrafi ten koszt drastycznie obniżyć.

**Output a outcome:**

| | Output | Outcome |
|---|---|---|
| Przykład miary | Linie kodu, zamknięte tickety, % kodu z AI | Czy użytkownik robi to, czego potrzebuje; czy używa funkcji |
| Łatwość pomiaru | Łatwa – liczby | Trudniejsza – trzeba rozumieć job to be done |
| Da się oszukać? | Tak – agent wygeneruje miliony linii i zamknie setki ticketów | Trudno – albo praca użytkownika jest wykonana, albo nie |
| Pytanie | Czy ticket jest zamknięty? | Czy użytkownik może teraz zrobić to, czego potrzebuje? |
| Kto to dziś robi | Agent | Inżynier produktu |

> „Budowanie rzeczy dobrze, co inżynierowie lubią najbardziej, **zależy od tego, czy budujemy właściwą rzecz**”. Zespoły, które nie budują właściwej rzeczy, odchodzą pierwsze przy zwolnieniach – przed AI i tym bardziej po nim.

> Praca na outcome jest jak **auto z self-driving**: zamiast wydawać polecenia na każdym skręcie, mówisz „Lotnisko, proszę” i ufasz systemowi, który na to zaufanie zapracował (sekcja 15). Im mniej przejmujesz kierownicę, tym więcej uwagi zostaje na cel.

**Przykład: ticket „logowanie przez Discorda”:**

| | Praca na output | Praca na outcome |
|---|---|---|
| Co robimy | Implementujemy logowanie przez Discorda | Rozmawiamy z PM i użytkownikami: Discord to jedna z wielu metod logowania, a szerzej – jedno z wielu źródeł danych |
| Co powstaje | Kolejny osobny kod dla jednego dostawcy | Ogólny system, w którym nowy dostawca to **dane w produkcji**, a nie osobny kod |
| Następny dostawca | Kolejna implementacja | Wpis w konfiguracji |

| Ograniczenie | Rozwiązanie |
|---|---|
| Każda prośba o integrację dokłada osobny kod i spowalnia architekturę | **Prymityw** (sekcja 5) – jeden ogólny mechanizm dla całej klasy funkcji |

---

## 5. Prymitywy

**Prymitywy to ogólne klocki architektury, które jednym mechanizmem obsługują całą klasę funkcji – zamiast zbudować funkcję, o którą poproszono, rozszerzają możliwości produktu i zostawiają architekturę lekką.**

- Dobry prymityw to nie tylko problem inżynierski – wymaga **głębokiego zrozumienia domeny, produktu i użytkowników**.
- Prymityw nie przychodzi sam: wymaga **dodatkowego wysiłku** i szukania kontekstu w biznesie, u użytkowników i we własnym researchu (ownership, sekcja 7).

**Przykład: prymityw `Subscriptions` w agencie** (jeden mechanizm obsługuje maile, komunikatory, review PR, alerty i harmonogramy):

```
E-mail do bota       ──┐
Wzmianka na Slacku   ──┤
Review PR            ──┼──► Subscriptions ─────wake(event)─────► Agent
Alert PagerDuty      ──┤    (uprawnienia, routing do agenta,      │
Dni robocze, 9:00    ──┘     deduplikacja, filtr szumu, budzenie) │
                                  ▲                               │
                                  └──────subscribe(trigger)───────┘
```

- `Subscriptions` obsłuży **wszystko, co da się subskrybować** i co wysyła sygnał budzenia – nie tylko komunikatory.
- Nowe subskrypcje są tak proste, że **agent dodaje je sam w trakcie działania**.

**Prośba „zintegruj aplikację z e-mailem i kalendarzem” – dwie drogi** (wartości przykładowe):

| | Gateway i adaptery (output) | Prymityw `Subscriptions` (outcome) |
|---|---|---|
| Tydzień 1 | 2 adaptery, 3 dni | 2 triggery, 4 dni |
| Miesiąc 2 | 4 adaptery, 5 dni | 4 triggery, 1 dzień |
| Miesiąc 4 | 6 adapterów, 8 dni | 6 triggerów, 0 dni – ostatnie źródła agent dodał sam |
| Razem | 6 adapterów do utrzymania, 16 dni | 1 prymityw, 5 dni |
| Architektura | Rośnie z każdą integracją | Zostaje lekka i elastyczna |
| Pułapka | Działa, ale zamyka drogę do innych kompozycji | Wymaga więcej kontekstu na starcie |

> Gateway z adapterami to **output** – działa, ale dociąża architekturę. Prymityw to **outcome** – rozszerza możliwości produktu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Kolejny agent nie zna decyzji o prymitywie i dopisuje kod dla jednego dostawcy (np. „Strava hub”) | **Inwarianty** (sekcja 6) – decyzja zapisana w ADR i w kodzie |

---

## 6. Inwarianty

**Inwarianty to zasady, które zawsze muszą być prawdziwe w codebase – zapisane w ADR i wymuszone w kodzie, żeby każdy kolejny agent sam trafił na decyzję i jej nie złamał.**

- **ADR** – krótki dokument w repozytorium: decyzja, uzasadnienie, konsekwencje.
- Inwariant to część pracy inżyniera produktu: **czego nie wpuszczamy do codebase**, żeby nie wrócił przy następnym tickecie.

**Jak powstaje inwariant (przykład ADR 54):**

1. Inżynier zauważa, że agent buduje „Strava hub” i „Meta hub” – osobny kod dla każdego dostawcy webhooków.
2. Uznaje, że to łamie zasadę produktu, i zapisuje ją jako ADR.
3. Zmienia kod tak, żeby webhooki działały przez jeden ogólny mechanizm (generic subscription challenge).
4. Następny agent, który chce dodać „Discord hub”, trafia na ADR i wybiera ogólną drogę.

**Przykład: ADR z inwariantem** (uproszczony, plik ADR w repozytorium):

```
# ADR 54: Brak logiki specyficznej dla dostawcy

Decyzja: webhooki uwierzytelniają się przez jeden ogólny mechanizm
(subscription challenge), a nie przez osobne huby dostawców.

Inwariant: kod platformy nie zawiera logiki specyficznej dla dostawcy
(żadnego „Strava hub”, „Meta hub”, „GitHub hub”).

Konsekwencja: nowy dostawca to konfiguracja, a nie nowy moduł.
```

> Inwariant to **przepis drogowy dla autopilota** – agent nie musi pamiętać decyzji, bo trafi na nią w dokumentacji i w kodzie.

| Ograniczenie | Rozwiązanie |
|---|---|
| Inwarianty pilnują kodu, ale gdy coś i tak padnie na produkcji, ktoś musi za to odpowiadać | **Ownership** (sekcja 7) |

---

## 7. Ownership

**Ownership to odpowiedzialność za to, co trafia na produkcję, także za kod napisany przez agentów – agent może obudzić się o 2:00 w nocy, ale nie jest właścicielem.**

- Agent podpięty do PagerDuty zacznie badać incydent, zanim się obudzisz – ale **odpowiedzialność zostaje u Ciebie**.
- „Nie piszę żadnego kodu, który wdrażam, ale czuję za niego ownership. Jeśli padnie – to moja wina.”
- Product manager z AI może sam zbudować funkcję, ale **to nie on ma dyżur**, gdy funkcja padnie na produkcji – kto commituje na produkcję, ten odpowiada za kod.
- Ownership, accountability i odpowiedzialność to to, co **człowiek wnosi** w świecie agentów – bez nich inżynier nie różni się od agenta biorącego tickety.

**Obszary ownership:**

| Obszar | Pytanie |
|---|---|
| **Zakres** (scope) | Co wchodzi w tę zmianę, a co nie? |
| **Wpływ na użytkownika** | Co zmieni się dla ludzi, którzy z tego korzystają? |
| **Wartość biznesowa** | Czy to przynosi wartość firmie? |
| **Konsekwencje techniczne** | Co to zrobi z architekturą, zależnościami i operacjami? |

**Co ownership zmienia w sposobie wdrażania:**

- **Feature flagi** – nowa funkcja da się wyłączyć bez wdrożenia.
- **Disaster recovery** – plan przywrócenia działania; sprawdzamy go dwa razy.
- **Review, walidacja i weryfikacja** – zanim kod trafi na produkcję (sekcja 15).

> **Świadomość, że to Ty odpowiadasz, zmienia sposób, w jaki wdrażasz.**

| Ograniczenie | Rozwiązanie |
|---|---|
| Odpowiadam za decyzje także w obszarach, których nie znam (biznes, nowa technologia, niskopoziomowe szczegóły) | **Osąd** (sekcja 8) – eksplorować niewiadome i podejmować decyzje z pomocą agentów |

---

## 8. Osąd

**Osąd (judgment) to decydowanie, co zrobić dalej, żeby odkryć jak najwięcej niewiadomych, mądrze użyć zasobów i uczyć się z tego, co już zrobiono – a nie trafienie za pierwszym razem.**

- AI zmieniło reguły: dane da się przetwarzać w sposób niemożliwy 3 lata temu, a funkcje, wokół których kiedyś budowano całe produkty, każdy dziś wygeneruje.
- Wiedza i doświadczenie inżyniera nadal się przydają – ale trzeba pracować **szerzej** (biznes, produkt) i **głębiej** (niskie poziomy, nieznane technologie).
- Wiedza bazowa modelu i sam codebase **nie wystarczą** do decyzji produktowych – brakuje im kontekstu, dlatego potrzebny jest system wiedzy (baza wiedzy z decyzjami, danymi i kontekstem biznesu).

**Kroki osądu** (kryterium podziału: etap decyzji):

| Krok | Na jakie pytanie odpowiada | Przykłady |
|---|---|---|
| **Eksploracja** (sekcja 9) | Czego w ogóle nie wiemy? | Unknown unknowns, mapa myśli, wireframe, PoC |
| **Narzędzia decyzyjne** (sekcja 10) | Która opcja daje najwięcej przy naszych zasobach? | Feasibility matrix, macierz Eisenhowera, drzewo decyzyjne, pre-mortem |
| **Review and Recommend** (sekcja 11) | Jakie mamy opcje i którą poleca agent? | Skill z opcjami, wysiłkiem, typem drzwi i rekomendacją |
| **Delegowanie decyzji** (sekcja 12) | Kto podejmuje decyzję – agent czy człowiek? | Decyzje implementacyjne vs produktowe |

---

## 9. Osąd - Eksploracja

**Eksploracja w osądzie to szukanie niewiadomych w nowym temacie, zwłaszcza unknown unknowns – LLM nie tylko odpowiada na pytania, ale podsuwa pytania, których nie umielibyśmy zadać.**

**Macierz wiedzy:**

| | Wiemy | Nie wiemy |
|---|---|---|
| **Jesteśmy świadomi** | Known knowns | Known unknowns |
| **Nie jesteśmy świadomi** | Unknown knowns | **Unknown unknowns** |

**Narzędzia eksploracji z agentem:**

- **Skill do unknown unknowns** – agent podsuwa pytania, o których nie wiedzieliśmy, że chcemy je zadać.
- **Krótka pętla feedbacku** – skill każe agentowi prowadzić nas krótkimi wiadomościami zamiast ściany tekstu.
- **Mapa myśli** – szeroki obraz tematu z możliwością zejścia w szczegóły; gałęzie zbadane i niezbadane.
- **Wireframe i PoC** – interaktywne artefakty, które pokazują pomysł zamiast go opisywać.
- Tak samo można iterować nad strukturą bazy danych, prymitywami (sekcja 5) i wszystkim, co warto zobaczyć z lotu ptaka.

**Przykład: mapa myśli tematu „Tryb offline”** (★ = gałąź z mocnym sygnałem):

```
Tryb offline
├── Konflikty ★ – równoległe edycje → PoC
├── Status synchronizacji ★ – co widzi użytkownik → wireframe
├── Kolejka zmian
├── Pamięć lokalna (+2 niezbadane)
└── Uprawnienia offline (+3 niezbadane)
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiemy już, czego nie wiemy, ale mamy kilka opcji i ograniczone zasoby | **Narzędzia decyzyjne** (sekcja 10) – porównanie opcji |

---

## 10. Osąd - Narzędzia decyzyjne

**Narzędzia decyzyjne w osądzie to znane techniki porównywania opcji – agenci wypełniają je na podstawie systemu wiedzy, żeby człowiek albo agent wybrał opcję pasującą do zasobów i szerszego kontekstu.**

- Kilku agentów z **różnymi modelami** pracuje razem (np. w T3 Code, Devin, Cursor albo Herdr) nad jednym dokumentem `.html`, który pokazuje dostępne opcje.

**Narzędzia decyzyjne:**

| Narzędzie | Co pokazuje |
|---|---|
| **Feasibility matrix** | Opcje według wartości, złożoności i ryzyka |
| **Macierz Eisenhowera** | Co pilne, a co ważne |
| **Drzewo decyzyjne** | Kolejne rozgałęzienia decyzji i ich skutki |
| **Pre-mortem** | Zakładamy, że projekt upadł, i szukamy przyczyn, zanim zaczniemy |

**Przykład: feasibility matrix dla prośby „zintegruj aplikację z e-mailem i kalendarzem”** (wartości przykładowe):

| Opcja | Wartość | Złożoność | Ryzyko |
|---|---|---|---|
| 1–3. Integracja e-maila, kalendarza, review PR | Niska | Niska | – |
| 4. Gateway i adaptery | Trochę wyższa | Średnia | Wysokie |
| 5. **Prymityw `Subscriptions`** | Wysoka | Wysoka | Średnie |
| 6. Nowe źródło jako subskrypcja | Wysoka | Niska – stoi na opcji 5 | Niskie |

| Ograniczenie | Rozwiązanie |
|---|---|
| Narzędzie porównuje opcje, ale ktoś musi je wymyślić, zebrać kontekst i coś polecić | **Review and Recommend** (sekcja 11) |

---

## 11. Osąd - Review and Recommend

**Review and Recommend to skill, w którym agent zbiera kontekst, wypisuje ponumerowane opcje z wysiłkiem i typem drzwi, poleca jedną i mówi, jaka byłaby idealna poprawka – a ostateczną decyzję zostawia człowiekowi.**

- **One-way door** – decyzja trudna do odwrócenia (np. zmiana modelu danych, z której wszyscy już korzystają – trzeba migrować).
- **Two-way door** – decyzja łatwa do cofnięcia (np. zmiana tekstu instrukcji na stronie głównej).
- **Rekomendacja** – opcja, którą agent poleca przy obecnym stanie świata.
- **Idealna poprawka** (right fix) – opcja docelowo najlepsza, gdyby nie liczyć ryzyka, wysiłku i trudności z wycofaniem się.

**Kroki skilla Review and Recommend:**

1. Agent zbiera kontekst: Sentry, dane z produkcji i użycia, issues, kod, historia git.
2. Wypisuje ponumerowane opcje.
3. Przy każdej podaje wysiłek: łatwy, średni, trudny (nie „3 tygodnie” – agenci źle szacują czas).
4. Przy każdej podaje typ: one-way door czy two-way door.
5. Poleca jedną opcję.
6. Mówi, jaka byłaby idealna poprawka.
7. Gdy rekomendacja różni się od idealnej poprawki – wyjaśnia dlaczego (np. „to idealna poprawka, ale one-way door – to Twoja decyzja”).
8. Czeka na decyzję człowieka – a człowiek czasem dostrzega opcję, której agent nie podał.
9. Po „Go” agent buduje.

**Przykład: rozmowa z agentem o tym, gdzie uruchamiać kod agentów:**

```
Ja: Każde uruchomienie kodu agenta idzie na nasze serwery. Kosztuje ok. 1/5 centa
    i dodaje round trip do każdego wywołania. Chcę przenieść więcej pracy na maszynę
    użytkownika, ale sekrety mają zostać w chmurze. Gdzie powinien działać kod?

Agent:
1. Tylko wykonanie w chmurze – łatwe. Każdy run to round trip i trudny debug.
2. Mock lane – kod lokalnie na fałszywych usługach. Szybkie, ale kłamie o produkcji.
3. Lokalny izolat + capability proxy w chmurze – obliczenia u użytkownika,
   sekrety i IO w chmurze za proxy. Trudne, blisko one-way door.
4. Pełna lokalna kopia platformy – nie rób tego: druga kopia platformy do synchronizacji.
5. Opcja 3 za bramką – agenci jej używają dopiero po teście parity.

Rekomendacja: 5. Idealna poprawka: 3.
```

- Decyzja człowieka: **opcja 3 bez bramki, ale za feature flagą** – dziś to główny sposób korzystania z produktu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent zwykle poleca dobrze, więc kusi, żeby oddać mu wszystkie decyzje | **Delegowanie decyzji** (sekcja 12) – które decyzje oddać, a które zostawić |

---

## 12. Osąd - Delegowanie decyzji

**Delegowanie decyzji w osądzie to wybór, które decyzje oddajemy agentom, a które zostają u nas – oddajemy decyzje implementacyjne, a zostawiamy produktowe i długoterminową wizję architektury.**

- Branża zawsze delegowała decyzje: tech lead przepuszcza PR napisany inaczej, niż sam by to zrobił; architekt nie zna każdego systemu w szczegółach.
- To, że nie rozumiemy wszystkiego pod maską, **nie znaczy, że oddajemy najważniejsze decyzje**.
- Agenci dobrze sygnalizują, kiedy potrzebna jest decyzja produktowa, architektoniczna albo gdy zmiana to one-way door (sekcja 11).

**Co delegujemy, a czego nie:**

| Delegujemy agentom | Zostawiamy sobie |
|---|---|
| Decyzje implementacyjne (jak napisać kod, jak zrobić zmianę) | Decyzje produktowe (co powinno powstać, co wyciąć) |
| Zbieranie kontekstu i przygotowanie opcji | Wybór opcji, zwłaszcza one-way door |
| Rekomendację | Długoterminową wizję architektury i produktu |

> Firma, która mówi „tak” wszystkiemu, co poleci AI, nie ma wizji produktu – **wizja produktu jest nasza** (albo zespołu).

| Ograniczenie | Rozwiązanie |
|---|---|
| Żeby oddawać agentom coraz więcej, trzeba im ufać i dać im kontekst | **Dźwignia** (sekcja 13) |

---

## 13. Dźwignia

**Dźwignia (leverage) to przesuwanie dzisiejszej pracy na agentów, żeby wejść piętro wyżej po drabinie abstrakcji – ale szybkość nic nie daje, jeśli budujemy złą rzecz.**

- „Agent zabierze mi pracę” → „Proszę, weź ją” – to, co agenci robią dziś, robiłem sam kilka miesięcy temu.
- Cel: przesunąć dzisiejszą pracę na agentów w sposób **niezawodny i bezpieczny**, żeby uwaga (sekcja 3) poszła na decyzje.
- Prymitywy, ownership, architektura, zarządzanie kontekstem i równolegli agenci dają ogromne tempo – ale tempo w złym kierunku też jest możliwe.
- Kod łatwo usunąć, ale tego, co trafiło do użytkowników, łatwo nie cofniemy – w grę wchodzi **ich zaufanie**.

> „Najlepsi projektanci i programiści to nie ci z największymi umiejętnościami (…), tylko ci, którzy potrafią ustalić, **co po prostu nie ma znaczenia**” – *Getting Real*, 2006.

**Dwa warunki dźwigni** (kryterium podziału: budować właściwą rzecz vs budować ją dobrze, sekcja 4):

| Warunek | Na jakie pytanie odpowiada | Co obejmuje |
|---|---|---|
| **Fundamenty** (sekcja 14) | Czy agenci budują właściwą rzecz? | Telemetria, feedback, kontekst biznesowy, środowisko agenta, labs, beta channel |
| **System zaufania** (sekcja 15) | Czy agenci budują ją dobrze i bezpiecznie? | Quality in, catch, contain |

---

## 14. Dźwignia - Fundamenty

**Fundamenty dźwigni to źródła kontekstu i środowisko, dzięki którym agenci budują właściwą rzecz bez prowadzenia za rękę – zarówno od strony inżynierii, jak i szerokiej perspektywy produktu.**

**Fundamenty i ich rola:**

| Fundament | Co daje |
|---|---|
| **Telemetria** | Trudno poprawiać to, czego nie mierzymy – agenci dostają szczegóły o aktywności użytkowników |
| **Feedback użytkowników** | Bezpośredni kontakt (support, rozmowy, spotkania); bug reporty, prośby o funkcje, transkrypcje rozmów z tymi, którzy nie zostali klientami |
| **Kontekst biznesowy** | Cele, kierunek, wyzwania i wiedza o rynku – potrzebne do kształtu prymitywów |
| **Analityka produktu** | Wiedza PM o profilach użytkowników, podobnych produktach i całym produkcie |
| **Środowisko agenta** | Agent sam weryfikuje swoją pracę, na zdalnych maszynach albo w chmurze – bez tego o autonomii nie ma co myśleć |
| **Labs** | Proste środowisko (np. HTML i CSS) wbudowane w aplikację, w którym z agentami szybko testujemy pomysły i dzielimy się nimi |
| **Beta channel** | Wersja beta albo nightly, w której funkcje częściej przychodzą i odchodzą – przydatna w fazie skalowania |

- Systemy, zasoby i narzędzia, które już mamy, trzeba przygotować na **większe tempo** i na **agentów, którzy będą ich używać w imieniu użytkowników** (agenci jako pośrednik, sekcja 1).

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci wiedzą, co budować, ale mogą zbudować to źle i wypuścić błąd na produkcję | **System zaufania** (sekcja 15) |

---

## 15. Dźwignia - System zaufania

**System zaufania to trzy kolejne fazy – quality in, catch i contain – dzięki którym autonomicznym agentom można ufać jak autu z self-driving: dobry kod na wejściu, wyłapanie złego przed produkcją i ograniczenie skutków tego, co przejdzie.**

- **Feature flag** – przełącznik funkcji bez wdrożenia; pozwala testować i wyłączyć zmianę.
- **Blast radius** – zasięg szkód błędu na produkcji (awaria, utrata danych); faza contain go zmniejsza.

**Fazy systemu zaufania:**

| Faza | Pytanie | Przykłady |
|---|---|---|
| **Quality in** | Jak sprawić, żeby agenci od początku pisali dobry kod? | Prymitywy (sekcja 5), inwarianty w ADR (sekcja 6), kontekst z fundamentów (sekcja 14) |
| **Catch** | Jak wyłapać zły kod, zanim trafi na produkcję? | Review, walidacja, weryfikacja, testy w środowisku agenta |
| **Contain** | Jak ograniczyć szkody, gdy błąd przejdzie? | Feature flagi, małe blast radius, disaster recovery |

**System zaufania jako kolejne bariery:**

```
Agent ──kod──► Quality in ──► Catch ──► Produkcja ──► Contain
               (dobry kod     (review,               (feature flagi,
                na wejściu)    weryfikacja)            blast radius)
```

- Gdy system zaufania działa, można podpiąć źródła danych (telemetria, feedback, alerty) i codebase **sam się stale poprawia**, a agenci zgłaszają, kiedy potrzebna jest decyzja produktowa albo one-way door (sekcja 12).
- Bez tych faz kończy się na **slopie na produkcji**.

> Jak w self-driving (sekcja 4): **zaufanie trzeba zbudować**, zanim przestaniemy przejmować kierownicę.

| Ograniczenie | Rozwiązanie |
|---|---|
| Większość produktów i codebase'ów nie jest jeszcze gotowa na autonomiczny development | **Przejście** (sekcja 16) – stopniowa zmiana, a nie przełączenie |

---

## 16. Przejście

**Przejście na inżynierię produktu to stopniowa zmiana sposobu myślenia i pracy, a nie zmiana stanowiska czy przepisanie produktu od zera – większość codebase'ów i produktów nie jest jeszcze gotowa na autonomiczny development.**

**Sygnały, że przejście działa:**

| Obszar | Co się zmienia |
|---|---|
| **Produkt** | Lepiej pasuje do potrzeb użytkowników i szybciej się dostosowuje; jakość pilnowana także w marketingu i customer success |
| **Użytkownicy** | Widzą, że produkt rozwija się szybciej i jest bardziej konfigurowalny – zwłaszcza gdy ich agenci mogą z nim pracować |
| **Codebase** | Mniej złożony dzięki uogólnieniu i usuwaniu funkcji; agenci przejmują prawie każdy proces, bo mogą weryfikować swoją pracę |
| **Biznes** | Więcej narzędzi do zdobywania klientów i większa wartość życiowa (LTV) obecnych – zdrowszy cash flow |

- Zależnie od produktu warto rozważyć **odważne decyzje** w roadmapie, w skrajnym przypadku nową wersję systemu.
- Częściej: plan, który przesuwa produkt w stronę ery agentów **stopniowo, a potem nagle** – i tam jest prawdziwa dźwignia.
- Nawet jeśli organizacja nie jest gotowa, warto już teraz patrzeć na swoją pracę szerzej.

> **Autonomiczny development to nie koniec naszej pracy, tylko kolejny rozdział.**

---

## 17. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Zmiana roli | Gdy kod jest tani, przewagę dają **decyzje, jakość, tempo ewolucji, dane, użytkownicy i reputacja** – tego klon nie skopiuje. |
| 2. Inżynieria produktu | **Agenci biorą tickety**, a inżynier produktu decyduje, **co produkt musi robić**, żeby rozwiązać problem użytkownika. |
| 3. Uwaga | **Output jest prawie darmowy, uwaga nie** – wydajemy ją tylko na to, co warte uwagi. |
| 4. Output i outcome | Mierzymy **outcome**, nie output – budowanie rzeczy dobrze **zależy od tego, czy budujemy właściwą rzecz**. |
| 5. Prymitywy | **Prymityw** rozszerza możliwości produktu jednym mechanizmem, a **gateway z adapterami** tylko dociąża architekturę. |
| 6. Inwarianty | **Inwariant w ADR i w kodzie** sprawia, że kolejny agent sam trafi na decyzję i jej nie złamie. |
| 7. Ownership | **Agent może się obudzić o 2:00, ale nie jest właścicielem** – odpowiedzialność za produkcję zostaje u człowieka. |
| 8. Osąd | Dobry osąd to **wybór następnego kroku**, który odkrywa najwięcej niewiadomych, a nie trafienie za pierwszym razem. |
| 9. Osąd - Eksploracja | LLM podsuwa **pytania, których nie umielibyśmy zadać** – tak odkrywamy unknown unknowns. |
| 10. Osąd - Narzędzia decyzyjne | **Feasibility matrix** i inne narzędzia porównują opcje według **wartości, złożoności i ryzyka**. |
| 11. Osąd - Review and Recommend | Agent podaje **opcje, wysiłek, typ drzwi, rekomendację i idealną poprawkę**, a **decyzję zostawia człowiekowi**. |
| 12. Osąd - Delegowanie decyzji | Delegujemy **decyzje implementacyjne**, a zostawiamy sobie **produktowe i wizję architektury**. |
| 13. Dźwignia | **Dźwignia** to przesuwanie dzisiejszej pracy na agentów – ale **tempo w złym kierunku** nic nie daje. |
| 14. Dźwignia - Fundamenty | **Telemetria, feedback, kontekst biznesowy i środowisko agenta** pozwalają agentom budować **właściwą rzecz**. |
| 15. Dźwignia - System zaufania | **Quality in, catch, contain** – trzy fazy, które budują zaufanie do autonomicznych agentów. |
| 16. Przejście | Przejście jest **stopniowe, a potem nagłe** – autonomiczny development to **kolejny rozdział**, nie koniec pracy. |
| Całość | Inżynier przestaje być **ticket takerem** i staje się **właścicielem outcome** – kod piszą agenci, decyzje zostają u człowieka. |

---

## 18. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Zmiana roli | Co daje przewagę, gdy agenci wygenerują każdą funkcję? | Decyzja, co budować, jakość, tempo ewolucji oraz prawdziwe dane, użytkownicy, klienci i reputacja |
| 1. Zmiana roli | Dlaczego oprogramowanie będzie potrzebne w świecie agentów? | Agenci stają się pośrednikiem i wywołują usługi, których nie da się wygenerować (np. Stripe, Google Search) |
| 1. Zmiana roli | Jakie pytanie zastępuje „czy ticket jest zamknięty?” | „Czy użytkownik może teraz zrobić to, czego potrzebuje?” |
| 2. Inżynieria produktu | Czym jest inżynieria produktu? | Decydowaniem, co produkt musi robić, żeby rozwiązać problem użytkownika, i zrobieniem tego dobrze, we właściwym momencie |
| 2. Inżynieria produktu | Czym różni się inżynier produktu od ticket takera? | Zaczyna od outcome, a nie od ticketu, i kończy, gdy praca użytkownika jest wykonana, a nie gdy ticket jest zamknięty |
| 2. Inżynieria produktu | Czym różni się PE od PM? | PM decyduje, który problem rozwiązać i dlaczego; PE – co produkt musi zrobić, żeby go rozwiązać |
| 2. Inżynieria produktu | Czy inżynier produktu zastąpi PM? | Nie – PM decyduje, który problem rozwiązać, a PE, jak produkt ma go rozwiązać; role współpracują ściślej niż dawniej |
| 2. Inżynieria produktu | Podaj przykład decyzji produktowej z konsekwencjami technicznymi | Instagram wyciął wszystko poza dzieleniem się zdjęciami; Gmail dał tyle miejsca, że nie trzeba usuwać maili |
| 3. Uwaga | Dlaczego nie budować każdego pomysłu, skoro agenci to umożliwiają? | Uwaga użytkownika jest ograniczona – output jest prawie darmowy, uwaga nie |
| 3. Uwaga | Co znaczy „wymieniać compute na uwagę”? | Oddać agentom zadania, które zjadają naszą uwagę, żeby skupić ją na ważnych decyzjach |
| 4. Output i outcome | Dlaczego liczba linii kodu to zła metryka? | Łatwo ją oszukać – agent wygeneruje miliony linii, a to nie mówi nic o wartości dla użytkownika |
| 4. Output i outcome | Czym jest job to be done? | Pracą, do której użytkownik „zatrudnia” produkt lub funkcję |
| 4. Output i outcome | Jak potraktować ticket „logowanie przez Discorda” z myślą o outcome? | Zrozumieć, że to jedna z wielu metod, i zbudować ogólny system, w którym dostawca to dane, a nie kod |
| 5. Prymitywy | Czym jest prymityw? | Ogólnym klockiem architektury, który jednym mechanizmem obsługuje całą klasę funkcji (np. `Subscriptions`) |
| 5. Prymitywy | Dlaczego gateway z adapterami to pułapka? | Działa, ale każda integracja dociąża architekturę i zamyka drogę do innych kompozycji |
| 5. Prymitywy | Co obsługuje prymityw `Subscriptions`? | Wszystko, co da się subskrybować: maile, komunikatory, review PR, alerty, harmonogramy – nawet dodawane przez agenta w trakcie działania |
| 6. Inwarianty | Czym jest ADR? | Krótkim zapisem decyzji architektonicznej z uzasadnieniem i konsekwencjami, trzymanym w repozytorium |
| 6. Inwarianty | Po co zapisywać inwarianty, gdy kod piszą agenci? | Żeby kolejny agent trafił na decyzję w dokumentacji i kodzie i jej nie złamał |
| 7. Ownership | Kto odpowiada za kod napisany przez agenta? | Człowiek, który go wdraża – agent może się obudzić o 2:00, ale nie jest właścicielem |
| 7. Ownership | Jak ownership zmienia sposób wdrażania? | Dodajemy feature flagi, plan disaster recovery, review i weryfikację |
| 8. Osąd | Czym jest dobry osąd? | Wyborem następnego kroku, który odkrywa najwięcej niewiadomych przy rozsądnym użyciu zasobów |
| 8. Osąd | Dlaczego wiedza modelu i codebase nie wystarczą do decyzji produktowych? | Brakuje im kontekstu biznesu i użytkowników – potrzebny jest system wiedzy |
| 9. Osąd - Eksploracja | Czym są unknown unknowns? | Niewiadomymi, o których nie wiemy, że ich nie znamy |
| 9. Osąd - Eksploracja | Jak agent pomaga eksplorować nowy temat? | Podsuwa pytania, prowadzi krótkimi wiadomościami, tworzy mapy myśli, wireframe'y i PoC |
| 10. Osąd - Narzędzia decyzyjne | Co pokazuje feasibility matrix? | Opcje według wartości, złożoności i ryzyka |
| 10. Osąd - Narzędzia decyzyjne | Czym jest pre-mortem? | Założeniem, że projekt upadł, i szukaniem przyczyn, zanim zaczniemy |
| 11. Osąd - Review and Recommend | Co robi skill Review and Recommend? | Zbiera kontekst, wypisuje opcje z wysiłkiem i typem drzwi, poleca jedną i podaje idealną poprawkę |
| 11. Osąd - Review and Recommend | Czym różni się one-way door od two-way door? | Z one-way door trudno się wycofać (np. zmiana modelu danych), two-way door łatwo cofnąć (np. zmiana tekstu) |
| 11. Osąd - Review and Recommend | Po co agentowi pytanie o „idealną poprawkę”? | Pokazuje różnicę między tym, co bezpieczne teraz, a tym, co idealne – i dlaczego się różnią |
| 12. Osąd - Delegowanie decyzji | Jakie decyzje oddajemy agentom? | Implementacyjne; produktowe i wizję architektury zostawiamy sobie |
| 12. Osąd - Delegowanie decyzji | Czy to, że nie rozumiemy całego kodu, to problem? | Nie – branża zawsze delegowała szczegóły; ważne, żeby nie oddawać najważniejszych decyzji |
| 13. Dźwignia | Czym jest dźwignia w pracy z agentami? | Przesuwaniem dzisiejszej pracy na agentów, żeby wejść piętro wyżej po drabinie abstrakcji |
| 13. Dźwignia | Dlaczego tempo nie wystarczy? | Można szybko jechać w złym kierunku, a tego, co trafiło do użytkowników, nie cofniemy łatwo – w grę wchodzi zaufanie |
| 14. Dźwignia - Fundamenty | Jakie fundamenty dają agentom kontekst do budowania właściwej rzeczy? | Telemetria, feedback użytkowników, kontekst biznesowy, analityka produktu, środowisko agenta, labs, beta channel |
| 14. Dźwignia - Fundamenty | Czym są labs? | Prostym środowiskiem w aplikacji do szybkiego testowania pomysłów z agentami i dzielenia się nimi |
| 15. Dźwignia - System zaufania | Jakie są fazy systemu zaufania? | Quality in (dobry kod na wejściu), catch (wyłapanie przed produkcją), contain (ograniczenie skutków) |
| 15. Dźwignia - System zaufania | Czym jest blast radius? | Zasięgiem szkód, które wyrządzi błąd na produkcji |
| 16. Przejście | Czy inżynieria produktu wymaga przepisania produktu? | Nie – to stopniowa zmiana myślenia i pracy; czasem warto rozważyć odważne decyzje w roadmapie |
| 16. Przejście | Po czym poznać, że przejście działa? | Produkt szybciej się dostosowuje, użytkownicy to widzą, codebase się upraszcza, a biznes zyskuje klientów |
