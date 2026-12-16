# S03E04 – Weryfikacja wyników produktu

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Weryfikacja wyników produktu](#1-weryfikacja-wyników-produktu)
- [2. Akceptacja](#2-akceptacja)
- [3. Agentic lab](#3-agentic-lab)
- [4. Utrzymanie agentic labu](#4-utrzymanie-agentic-labu)
- [5. System diff](#5-system-diff)
- [6. Review](#6-review)
- [7. Quality gates](#7-quality-gates)
- [8. Blast radius](#8-blast-radius)
- [9. Blast radius - Feature flagi](#9-blast-radius---feature-flagi)
- [10. Blast radius - Obserwacja wdrożenia](#10-blast-radius---obserwacja-wdrożenia)
- [11. Blast radius - Disaster recovery](#11-blast-radius---disaster-recovery)
- [12. Wnioski](#12-wnioski)
- [13. Pytania](#13-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, jak zbudować wokół agentów proces, który sprawdza, czy zbudowali to, czego potrzebujemy, i ogranicza skutki błędów na produkcji – żeby zaufanie do agentów rosło przed skalowaniem i autonomią, a nie po nich.

> Agenci to **szybka ekipa budowlana**, która chętnie zbuduje nie to, co trzeba (sekcja 1). Najpierw ustalamy **protokół odbioru**: jakie dowody dla jakiej pracy (akceptacja, sekcja 2). Ekipa dostaje **dom pokazowy**, w którym sama sprawdza swoją pracę i który regularnie remontuje (agentic lab, sekcje 3–4). Inwestor dostaje **rzut zmian** zamiast spaceru po każdym pokoju (system diff, sekcja 5), budowę oglądają **inspektorzy branżowi** (review, sekcja 6), a odbiór blokują **twarde normy** (quality gates, sekcja 7). Na koniec dom dostaje **wyłączniki**, **kierownika, który sprawdza oddany dom i dzwoni z raportem**, i **sprawdzone ubezpieczenie**, bo usterka i tak kiedyś się zdarzy (blast radius, sekcje 8–11).

---

## Słownik pojęć

1. **Porozumienie** (agreement) – uzgodnienie z agentem przed pracą: zakres, outcome, granice i dowód (S03E02) – sekcja 2.
2. **Dowód** (evidence) – materiał, którym agent pokazuje, że praca jest zrobiona; ma być zebrany z prawdziwego buildu, a nie wygenerowany – sekcje 2–3.
3. **Prymityw** – ogólny klocek systemu (UI, backend, model danych), z którego agent składa zmiany (S03E02) – sekcja 2.
4. **One-way door / two-way door** – zmiana, którą drogo albo nie da się odwrócić (dane, pieniądze, publiczne API) / którą łatwo odwrócić – sekcje 2 i 9.
5. **Agentic lab** – zestaw narzędzi zbudowanych tylko dla agentów, którymi agent uruchamia aplikację, używa jej jak użytkownik i zbiera dowody – sekcja 3.
6. **Rutyna** (routine) – zadanie agenta w tle, uruchamiane harmonogramem, wywołaniem API albo zdarzeniem (np. z GitHuba) – sekcja 4.
7. **Mapa funkcji** (feature map) – krótkie dokumenty o funkcjach produktu: rola, jak dotrzeć, jak zweryfikować, o czym pamiętać (S03E03) – sekcja 5.
8. **System diff** – dokument, który pokazuje, co zmiana zmienia w systemie, z najlepszym stosunkiem sygnału do szumu – sekcja 5.
9. **Reviewer AI** – agent inny niż autor zmiany, który ją recenzuje; jako dowód w akceptacji (sekcja 2) i w review (sekcja 6).
10. **Kontrola deterministyczna** – sprawdzenie wykonywane kodem, które za każdym razem daje ten sam wynik (testy, lintery, własne skrypty).
11. **Quality gate** – twarda reguła, która blokuje zmianę, dopóki nie jest spełniona; zwykle kontrola deterministyczna – sekcja 7.
12. **Blast radius** – zasięg szkód błędu, który przeszedł wszystkie bramki i trafił na produkcję – sekcja 8.
13. **Feature flaga** – przełącznik, który włącza zmianę tylko wybranym użytkownikom i wyłącza ją bez redeployu – sekcja 9.
14. **Health endpoint** – adres na produkcji, który zwraca stan aplikacji, w tym wdrożony commit – sekcja 10.
15. **Disaster recovery** – przetestowany proces odtwarzania danych z backupów po awarii – sekcja 11.

---

## 1. Weryfikacja wyników produktu

**Weryfikacja wyników produktu to proces, który przed produkcją sprawdza, czy agenci zbudowali to, czego potrzebujemy, a po wdrożeniu ogranicza skutki błędów – zaufanie budujemy przed skalowaniem i autonomią, nawet kosztem tempa.**

**Dlaczego weryfikacja jest potrzebna:**

- **Agenci chętnie i szybko budują nie to, co trzeba** – odchodzą od wymagań, kończą za wcześnie albo za późno.
- Często takie zachowanie **nie jest błędem samym w sobie** – po prostu nie pasuje do naszych oczekiwań i procesów produktu.
- Dobra weryfikacja pozwala oddać agentom nawet **najbardziej krytyczne części systemu** i refaktoryzacje, których bez AI nikt by nie ruszył – ze względu na złożoność i ryzyko.

**Elementy weryfikacji wyników produktu:**

| Faza | Element | Pytanie |
|---|---|---|
| Przed produkcją | **Akceptacja** (sekcja 2) | Jakich dowodów potrzebujemy, żeby przyjąć skończoną pracę? |
| Przed produkcją | **Agentic lab** (sekcja 3) | Czym agent zbiera dowody z działającej aplikacji? |
| Przed produkcją | **Utrzymanie agentic labu** (sekcja 4) | Jak sprawić, żeby lab nadążał za produktem? |
| Przed produkcją | **System diff** (sekcja 5) | Jak nadążyć za zmianami agentów i podejmować decyzje? |
| Przed produkcją | **Review** (sekcja 6) | Kto dba o kod, skoro już w niego nie patrzymy? |
| Przed produkcją | **Quality gates** (sekcja 7) | Czego nie zostawiamy osądowi agenta? |
| Po produkcji | **Blast radius** (sekcje 8–11) | Jak ograniczyć szkody błędu, który przeszedł wszystkie bramki? |

**Zasady weryfikacji wyników produktu:**

- **Tylko dla agentów** – wiele elementów (notatki, artefakty, dowody, narzędzia, a nawet całe moduły) budujemy wyłącznie dla agentów; to nie zawsze oczywiste.
- **Agenci budują, my mówimy co** – agenci zbudują wszystko, ale musimy pomóc im ustalić, czego potrzebuje nasz produkt, stack i poziom autonomii.
- **Zaczynamy od kilku elementów** – lepiej kilka dobrze zbudowanych niż wszystko naraz; od razu widać, czy bramka daje wartość.

> Zwiększamy **szansę** na dobry wynik, a nie dajemy **gwarancji**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent zgłasza, że zadania z porozumienia są skończone, ale to nie znaczy, że praca naprawdę została wykonana | **Akceptacja** (sekcja 2) – dowody dobrane do ryzyka i rodzaju zmiany |

---

## 2. Akceptacja

**Akceptacja to decyzja, czy skończona praca naprawdę spełnia porozumienie – „gotowe” w raporcie agenta to nie dowód, więc dowody dobieramy do ryzyka i rodzaju zmiany i zbieramy je z prawdziwego buildu.**

- **Agent może oszukać** – wygenerować dowód zamiast go zebrać (np. „zrzut ekranu” bez uruchomienia aplikacji).
- Akceptacja łączy **zasady** (agent dobiera dowody do zmiany) i **aspekt deterministyczny** (sprawdzenia, które zawsze się wykonują).
- Napięcie: chcemy **jak największej pewności** przed wdrożeniem, ale **bez ciężkiego review** dla najprostszych zmian.
- Pewność rośnie z wysiłkiem szybko, a potem się wypłaszcza – **100% nie osiągniemy**, a nadmiar dowodów przy małej zmianie to wysiłek bez zysku.

**Rodzaje zmian i próg akceptacji:**

| Rodzaj zmiany | Co oznacza | Próg akceptacji |
|---|---|---|
| **Składa** (composes) | Mała poprawka, korzysta z tego, co już jest | Niski – kilka sprawdzeń; więcej dowodów daje mało |
| **Rozszerza** (extends) | Zmienia istniejące zachowanie | Średni – więcej i bardziej różnorodnych dowodów |
| **One-way door** | Nowy prymityw, dane, pieniądze | Najwyższy – zatrzymanie się na progu „rozszerza” to akceptacja za wcześnie; zawsze z udziałem człowieka |

**Przykład: dowody dla czterech zmian:**

| Zmiana | Rodzaj | Dowody |
|---|---|---|
| Poprawka literówki na stronie | Składa | Sprawdzenia, przed i po |
| Naprawa webhooka | Rozszerza | Sprawdzenia, testy, prawdziwe requesty, osobny reviewer AI |
| Nowe menu mobilne | Rozszerza | Sprawdzenia, pomiary, przed i po, nagrania, osobny reviewer AI |
| Migracja danych płatności | One-way door | Sprawdzenia, testy, prawdziwe requesty, rekordy danych, osobny reviewer AI, zgoda człowieka |

- Webhook i menu mają **to samo ryzyko, ale inne dowody** – dowód zależy też od rodzaju zmiany, a nie tylko od ryzyka.

**Zmiany zakresu w trakcie pracy:**

- Agent wie z porozumienia, jak zweryfikować pracę, zanim ją skończy – ale potrzebuje **elastyczności**, bo zakres może się trochę zmienić.
- Każde dodane albo usunięte kryterium agent **zgłasza** – kryterium zostaje w podsumowaniu z informacją, co się z nim stało.
- Brakujące narzędzie albo wiedzę wyłapujemy na dwa sposoby: **agent sam zgłasza** albo **wychodzi to w zaplanowanych sprawdzeniach** (sekcja 4); można użyć obu.

**Przykład: podsumowanie akceptacji w PR** (menu mobilne, kryteria częściowo przykładowe):

```
Akceptacja · nowe menu mobilne

✓ Otwiera się na telefonie             nagranie
✓ Zamyka się po wyborze pozycji        nagranie
✓ Nie zasłania koszyka                 przed i po
✓ Nie nachodzi na treść na tablecie    przed i po     ← dodane w trakcie (zgłoszone)
✗ Działa z klawiaturą                  brak narzędzia
– Animowane otwieranie                 usunięte w trakcie (zgłoszone)
```

> Dowód dobieramy do **ryzyka i rodzaju zmiany** i **zbieramy z prawdziwego buildu** – „agent mówi, że gotowe” nie leży nawet na krzywej pewności.

| Ograniczenie | Rozwiązanie |
|---|---|
| Dowód ma pochodzić z działającej aplikacji, a agent bez narzędzi widzi wynik swojej pracy tylko w kodzie | **Agentic lab** (sekcja 3) – narzędzia, którymi agent używa aplikacji jak użytkownik |

---

## 3. Agentic lab

**Agentic lab to zestaw narzędzi zbudowanych tylko dla agentów – głównie skryptów CLI – którymi agent uruchamia aplikację, używa jej jak użytkownik i zapisuje dowody; o tym, czy lab działa, decydują szczegóły: zasoby, izolacja, koszty i granice.**

- Feedback z działającego systemu (S03E03) to fundament: system trzeba dostosować do agentów, a nie tylko do nas.
- **Przykładowa aplikacja** – wspólny runtime i dwa cienkie klienty (desktop i web) z prawie całym wspólnym kodem; runtime działa na urządzeniu użytkownika albo w chmurze.
- Agent w labie **klika, pisze, dołącza pliki, robi zrzuty ekranu i nagrywa krótkie filmy**; wyniki trafiają do tymczasowego folderu.

**Przepływ: agent, lab i aplikacja:**

```
                     ┌─ Lab (tylko dla agentów) ─────┐       ┌─ Testowana aplikacja (produkt) ──┐
Agent ──zadanie──────┼──► Narzędzia labu ────────────┼──używa jak użytkownik──► Interfejs       │
  ▲                  │    (start, sterowanie, ocena) │       │                  (desktop,       │
  │                  │         │ zapisuje            │       │                   web)           │
  │                  │         ▼                     │       │                    │             │
  └──dowody──────────┼─── Zapisy przebiegów          │       │                    ▼             │
                     │    (zrzuty, logi, wyniki)     │       │                  Runtime         │
                     └───────────────────────────────┘       │   (urządzenie lub chmura)        │
                                                             └──────────────────────────────────┘
```

**Lab a testowana aplikacja:**

| | Lab | Testowana aplikacja |
|---|---|---|
| Co to jest | Skrypty CLI tylko dla agentów | Budowany produkt (interfejs desktop/web i runtime) |
| Co robi | Uruchamia aplikację, klika, pisze, robi zrzuty, nagrania i logi | Działa tak jak u użytkownika |
| Trafia do użytkowników | Nie | Tak – ten sam kod |
| Agent w zadaniu | Tylko z niego korzysta | Zmienia jej kod |
| Po co | Żeby agent zobaczył i udowodnił, że zmiana działa | Żeby służyć użytkownikom |

- **Przykład:** agent zmienia kod menu mobilnego (aplikacja), a potem skrypt labu uruchamia aplikację w przeglądarce, otwiera menu i nagrywa film, który jest dowodem.
- Bez labu agent widzi tylko kod, a bez aplikacji lab nie ma czego testować.
- **Analogia:** lab to tor testowy (trasa, bramki pomiarowe, kamery), a aplikacja to samochód – jeździ tak samo jak na zwykłej drodze.

**Zasady agentic labu:**

| Zasada | Jak działa |
|---|---|
| **Limit instancji** | Ograniczona liczba przeglądarek i instancji naraz – testy, linting i kompilacja (np. Rust) zjadają CPU i RAM |
| **Izolacja** | Każda instancja ma własne konto i workspace, więc agenci sobie nie przeszkadzają; seedy profili dają różne konfiguracje; osobny tryb do testów logowania (Clerk) i synchronizacji z chmurą |
| **Wspólne logowanie** | Jeden interfejs logów – agent mierzy przepływ danych, UI i wydajność |
| **Osobna maszyna** | Aplikacji desktop nie da się testować na VPS, a na naszym laptopie kradłaby focus okna – działa w maszynie wirtualnej (np. VMPal) |
| **Nagrania** | Krótkie klipy z przeglądarki i z systemu jako dowód |
| **Udawane wywołania LLM** | Testy UI nie płacą za prawdziwe requesty; osobny tryb live z prawdziwym kluczem API, limitem wydatków i liczby akcji |
| **Skrypty agentów** | Agenci skryptują powtarzalne sprawdzenia i raporty; skrypty trzeba co jakiś czas przeglądać i sprzątać |
| **Wiedza dla reviewera AI** | Reviewer wie, które zachowania zależą od platformy, więc nie zgłasza ich jako błędów |
| **Twarde granice** | Agent nie dotyka naszego środowiska, workspace'u ani naszych instancji; my mamy tryb debug do ręcznych testów |
| **Blokada nieodwracalnych akcji** | Tam, gdzie się da, agent nie może zrobić rzeczy nie do cofnięcia, np. wysłać e-maila |

- Powyższe zasady pasują **prawie do każdej aplikacji**. Różnią się zmiany w samej architekturze aplikacji – lab musi być **podłączony bezpośrednio do modułów**, żeby wiernie odtwarzał prawdziwe interakcje.

> Lab to **tor testowy dla agentów**: osobny od dróg publicznych, z limitem samochodów i bez możliwości wjazdu do naszego garażu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Lab to nie jednorazowa praca – produkt się zmienia, narzędziom czegoś brakuje albo są trudne w użyciu, a my o tym nie wiemy | **Utrzymanie agentic labu** (sekcja 4) – rutyny w tle, które czytają historię zadań agentów |

---

## 4. Utrzymanie agentic labu

**Utrzymanie agentic labu to rutyny w tle, które czytają historię zadań agentów i zamieniają ją w poprawki labu – po każdym zadaniu zbierają problemy, a raz w tygodniu agent w chmurze proponuje zmiany w PR, który zatwierdzamy.**

**Rutyny utrzymania agentic labu:**

```
Po każdym     PR wylądował ──► Warto przejrzeć? ──tak──► Czyta historię ──► Zgłoszenia labu:
zadaniu                               │                  zadania             niejasne zadanie,
                                      │ nie                                  brak narzędzia,
                                      ▼                                      trudne w użyciu
                                   Pomija
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Raz w         Cloud agent ──► Czyta wszystkie ──► Zmiany w labie: ──► PR ──► Człowiek
tygodniu                      zadania (historie   łączy podobne narzędzia,    zatwierdza
                              i zgłoszenia labu)  wycofuje nieużywane,
                                                  skryptuje ręczne sprawdzenia,
                                                  przyspiesza wolne kroki
```

**Zasady rutyn utrzymania agentic labu:**

- **Zaczynamy od małego** – stworzyć rutynę łatwo, zrobić dobrą trudno; iterujemy.
- **Rejestr rutyn** – agenci zawsze zapisują, które rutyny są aktywne i gdzie je włączono; nie ma nic gorszego niż rutyna, o której nikt nie wie, skąd się wzięła.
- **Porządek w dowodach** – agenci trzymają dowody w jednym miejscu, ale trzeba ich o to poprosić; inaczej dowody rozjadą się po wielu miejscach i łatwo je zgubić.
- Rutyny ustawimy w wielu harnessach, np. Cursor, Devin czy Claude Code (rutyny w chmurze: harmonogram, wywołanie API, zdarzenia z GitHuba).

> Lab bez utrzymania to **tor testowy, który nie nadąża za nowymi samochodami**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Lab potwierdza, że zmiana działa, ale nie że zrobiono ją tak, jak chcieliśmy – a zmian zespołu agentów nie da się śledzić na bieżąco | **System diff** (sekcja 5) – dokument, który pokazuje, co zmiana zmienia w systemie |

---

## 5. System diff

**System diff to dokument dopasowany do nas, rodzaju pracy i projektu, który pokazuje, co zmiana naprawdę zmienia w systemie – zachowanie, UX, dane, architekturę, złożoność i operacje – z najlepszym stosunkiem sygnału do szumu, żebyśmy podejmowali decyzje bez czytania kodu.**

**Decyzje przy projektowaniu system diffu:**

| Decyzja | Możliwości |
|---|---|
| **Cel** | Przegląd architektury (czy kierunek jest dobry), diff kodu z najważniejszą logiką, interaktywny dashboard ze zmianami |
| **Format** | Tabele, wykresy, grafy, zrzuty ekranu, filmy, audio – zwykle HTML albo Markdown z komponentami |
| **Treść** | Balans szerokiej i wąskiej perspektywy (albo obie z przełączaniem) – najlepszy stosunek sygnału do szumu przy wystarczającym kontekście |

**Warstwy system diffu** (od ogółu do szczegółu):

| Warstwa | Co pokazuje |
|---|---|
| **Odpowiedź** | Co zmiana robi, w jednym zdaniu |
| **Decyzje** | Ponumerowane decyzje z opcjami (a, b) i rekomendacją |
| **Mapa** | Funkcje i moduły, których zmiana dotyka (pomaga mapa funkcji, S03E03) |
| **Przed i po** | Dowody zmiany |
| **Pliki i linie** | Kod – otwierany dopiero na kliknięcie |

- Pierwszy ekran to odpowiedź i decyzje; resztę czytamy **tylko wtedy, gdy trzeba**.

**Budowa skilla system diffu:**

1. Wybieramy cel, format i treść.
2. Agenci skanują ostatnie PR i historię naszej pracy z agentami.
3. Przygotowują pierwszą wersję skilla (np. `/system-diff`).
4. Skill tworzy system diff dla każdego PR.
5. Decydujemy, schodząc tylko tak głęboko, jak trzeba.
6. To, czego system diffowi zabrakło, wraca do skilla.

**Przykład: pierwszy ekran system diffu** (menu mobilne, treść przykładowa):

```
System diff · nowe menu mobilne

Odpowiedź: menu nie nachodzi już na treść na tablecie; dane i API bez zmian.

Decyzje:
1. Zamykanie menu      a) po wyborze pozycji   b) tylko przyciskiem ★
2. Pozycja koszyka     a) w menu ★             b) w nagłówku

Mapa · Przed i po · Pliki i linie – tylko w razie potrzeby
```

**Feedback głosowy do system diffu:**

1. Agent otwiera system diff w naszej przeglądarce.
2. Czytamy i nagrywamy swobodną notatkę głosową (np. Superwhisper).
3. Transkrypcja wraca do agenta.
4. Agent wprowadza decyzje, sprawdza zgłoszony problem i aktualizuje system diff.

**Przykład: notatka głosowa do system diffu** (transkrypcja, treść przykładowa):

```
Idźmy z 1b. 2a jest OK. Czemu lista skacze na telefonie?
```

**System diff a dobry PR:**

- **Podsumowanie** – skupione na najważniejszych zmianach.
- **Dowód** – przed i po.
- **Merge danger** – sekcja, która zwraca uwagę na potencjalne problemy.

**System diff dla agentów:**

- Agent porównuje system diff z **wizją produktu** i innymi dokumentami o długim horyzoncie.
- Sprawdza **user stories** i **syntetyczne przepływy** – znajduje luki, konflikty i okazje do ulepszeń.

> System diff to **rzut zmian dla inwestora**: zamiast chodzić po każdym pokoju, widzi, co się zmieniło, i decyduje.

| Ograniczenie | Rozwiązanie |
|---|---|
| System diff pokazuje kierunek i decyzje, ale nie mówi, czy kod jest dobrze zorganizowany, bezpieczny i wydajny – a w kod już nie patrzymy | **Review** (sekcja 6) – reviewerzy AI sterowani zasadami, źródłami i granicami |

---

## 6. Review

**Review to ocena zmiany przez reviewerów AI – kodu, architektury, UX, dostępności, bezpieczeństwa, wydajności i utrzymywalności – sterowana zasadami, źródłami i granicami, bo bez nich reviewerzy naciskają za mocno albo za słabo i nadpisują sobie nawzajem zmiany.**

- To, że nie patrzymy w kod, **nie znaczy, że przestaje nas obchodzić** – organizacja, spójność, złe wzorce, wydajność i bezpieczeństwo.
- **Reviewerzy AI** – usługi (np. Bugbot, CodeRabbit, Devin) albo nasza własna aplikacja (S01E05).

**Problemy reviewerów AI:**

| Problem | Przyczyna | Rozwiązanie |
|---|---|---|
| **Naciskają za mocno albo za słabo** | Brak kryteriów, co ważne w tym produkcie | Zasady i granice |
| **Nadpisują sobie zmiany** | Review robią osobni agenci, a zmianę jednego agenta łatwo cofa drugi | Źródła – kto jeszcze zmienia ten kod |

**Kontekst reviewerów AI:**

- **Zasady** – czym się kierować (np. „najpierw użytkownicy i dane”).
- **Źródła** – skąd pochodzi kod i kto jeszcze go zmienia (np. „ten plik edytuje inny agent”).
- **Granice** – czego reviewer nie rusza albo kiedy oddaje decyzję człowiekowi (np. feasibility matrix z S03E01, one-way door, ostatnia runda).

**Przykład: dwie rundy review jednej zmiany** (znaleziska i liczba rund przykładowe):

| Runda | Reviewer AI | Znalezisko | Kontekst | Reakcja |
|---|---|---|---|---|
| 1 | Bezpieczeństwo | Wejście nie jest sprawdzane | Zasada: najpierw użytkownicy i dane | Autor zmiany dodaje sprawdzanie wejścia |
| 1 | Kod | Zmiana nazwy | Źródło: ten plik edytuje inny agent | Tylko notatka – bez zmiany |
| 2 | Dane | Migracja jest jednokierunkowa | Granica: one-way door | Człowiek zatwierdza migrację |
| 2 | Styl | Drobne uwagi | Granica: ostatnia runda | Reviewer porzuca drobiazgi; autor merguje |

**Review poza kodem:**

| Zadanie | Co robi agent |
|---|---|
| **Synchronizacja** | Aktualizuje dokumentację, bazę wiedzy i stronę produktu – tekst, obrazy, animacje, komponenty (S01E03–S01E05) |
| **Learnings** | Aktualizuje notatki, które dostanie w kolejnych przebiegach, żeby nie powtarzać błędów |
| **Komunikacja** | Daje marketingowi i sprzedaży kontekst nowych funkcji; powiadamia zespół, gdy funkcję zamówił konkretny klient – szansa na mniejszy churn albo upsell |
| **Outcome check** | Ustawia harmonogram, który monitoruje funkcję na produkcji i sprawdza po czasie jej adopcję |
| **Usprawnienia** | Robi research, jak ulepszyć funkcję – także poza produktem: rynek, alternatywne narzędzia, biblioteki |

- **Churn** – odsetek użytkowników, którzy w danym okresie przestają korzystać z produktu.

> Reviewer bez kontekstu to **inspektor bez normy**: albo przyczepi się do wszystkiego, albo przepuści wszystko.

| Ograniczenie | Rozwiązanie |
|---|---|
| Reviewer AI ocenia według zasad, więc ma swobodę – a części wymagań nie można zostawić osądowi agenta | **Quality gates** (sekcja 7) – twarde, deterministyczne reguły |

---

## 7. Quality gates

**Quality gates to twarde reguły, które blokują zmianę, dopóki nie jest spełniona – większość z nich (jeśli nie wszystkie) to kontrola deterministyczna, bo przy regułach, inaczej niż przy zasadach, nie zostawiamy agentowi swobody.**

**Zasada a reguła:**

| | Zasada | Reguła |
|---|---|---|
| Kto ocenia | Agent, osądem | Kod, deterministycznie |
| Swoboda agenta | Tak | Nie |
| Gdzie | Akceptacja (sekcja 2), review (sekcja 6) | Quality gates |

**Elementy quality gates:**

- **Progi pewności** – ile dowodów wystarcza dla danego rodzaju zmiany.
- **Blokery wydania** – co zatrzymuje merge i deploy.
- **Znane ryzyka** – zapisane, a nie ukryte.
- **Gotowość rollbacku** – czy zmianę da się cofnąć.
- **Zgoda człowieka** – dla zmian o najwyższym ryzyku.

**Przykład: sprawdzenia w workflow `validate`** (projekt Kody, około 30 sprawdzeń):

| Sprawdzenie | Narzędzie |
|---|---|
| Formatowanie | `oxfmt` |
| Linting | `oxlint` |
| Typy | TypeScript |
| Wdrożenie na próbę | Wrangler dry run (Cloudflare) |
| Zależności | `npm audit` |
| Testy | Vitest, testy jednostkowe workerów (`@cloudflare/vitest-plugin`) |
| Testy e2e w przeglądarce | Playwright |
| Testy CLI | `tsx --test` |
| Reguły projektu | Własne skrypty: prymitywy, mapy funkcji, drift dokumentacji |

- Całość działa na GitHub Actions i WarpBuild, który przyspiesza CI.

**Przepływ: quality gate dla każdego PR:**

```
                 ┌──► Testy jednostkowe ──────────┐
                 ├──► Testy runtime serwera ──────┤
PR ──uruchamia───┼──► Testy w przeglądarce ───────┤
                 ├──► Testy narzędzi agenta ──────┼──► Sprawdzenie końcowe ──┬──wszystko zielone──► Merge
                 ├──► Testy CLI ──────────────────┤                          └──coś czerwone──────► Blokada
                 └──► Sprawdzenia statyczne ──────┘
                      (typowe narzędzia + reguły projektu)
```

**Utrzymanie quality gates:**

- **Komentarz powtórzony dwa razy zostaje regułą** – gdy reviewer zgłasza to samo drugi raz, dopisujemy regułę projektu.
- **Nocne sprzątanie testów** – agent co noc usuwa słabe testy, więc bramka zostaje szybka.

**Od czego zacząć quality gates:**

1. Pobieramy repozytorium z przykładowymi narzędziami (np. Kody).
2. Rozmawiamy z agentem o narzędziach i ich konfiguracji.
3. Prosimy agenta o przegląd naszego projektu i propozycję najważniejszych quality gates.

> Zasada mówi agentowi, **jak myśleć**; reguła **nie pyta go o zdanie**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wszystkie bramki zwiększają szansę, ale nie gwarantują wyniku – błąd i tak może trafić na produkcję | **Blast radius** (sekcja 8) – ograniczanie szkód błędu na produkcji |

---

## 8. Blast radius

**Blast radius to zasięg szkód błędu, który przeszedł wszystkie bramki i trafił na produkcję – ograniczanie go to trzeci krok po dobrym wejściu i łapaniu błędów: zamieniamy one-way door w two-way door, pilnujemy wdrożenia i umiemy odtworzyć dane.**

**Trzy kroki projektu na autopilocie:**

| Krok | Cel | Gdzie |
|---|---|---|
| 1. Jakość na wejściu | Agenci od początku robią dobry kod: porozumienie, dobry PR | S03E02 |
| 2. Łapanie błędów | Błąd zostaje złapany przed produkcją | Sekcje 2–7 |
| 3. Mały blast radius | Błąd, który przeszedł, nie jest dużym problemem | Sekcje 9–11 |

- Gdy wszystkie trzy kroki działają, agenci robią całą pracę, a człowiekowi zostają **decyzje produktowe i architektoniczne**.

**Przykłady błędów na produkcji:**

- Zła migracja **usuwa dane użytkowników**.
- Użytkownicy zaczynają korzystać z funkcji, która **nie jest kierunkiem**, w którym chcemy rozwijać produkt.
- Użytkownicy od razu integrują się z **nowym publicznym API** – wycofanie go jest bardzo trudne.

**Mechanizmy ograniczania blast radius:**

| Mechanizm | Na jakie pytanie odpowiada | Sekcja |
|---|---|---|
| **Feature flagi** | Jak cofnąć zmianę bez redeployu i ograniczyć ją do części użytkowników? | Sekcja 9 |
| **Obserwacja wdrożenia** | Czy zmiana naprawdę trafiła na produkcję i co się na niej zmieniło? | Sekcja 10 |
| **Disaster recovery** | Jak odzyskać dane, gdy błąd je usunął? | Sekcja 11 |

> Usterka i tak kiedyś się zdarzy – pytanie brzmi, **jak dużo zepsuje**.

---

## 9. Blast radius - Feature flagi

**Feature flagi w blast radius to przełączniki, które włączają zmianę tylko wybranym użytkownikom i wyłączają ją bez redeployu – zamieniają one-way door w two-way door, a przynajmniej ją do niej przybliżają.**

**Przykład: cykl życia feature flagi** (Kody, pakiety deklarują z góry dozwolone credentials):

1. Agent zauważa, że wiele istniejących pakietów używa credentials bez deklaracji – stawia zmianę za flagą, **domyślnie wyłączoną**, i zapisuje w PR, że to two-way door.
2. Flagę włączają **chętni użytkownicy**, którzy chcą najnowszych funkcji i spodziewają się błędów.
3. Gdy coś jest bardzo źle – **wyłączamy flagę**.
4. Okazuje się, że **211 pakietów** wymaga ręcznej migracji – migrujemy je.
5. Włączamy flagę **dla wszystkich**.
6. **Usuwamy flagę** z kodu.

**Zakres rolloutu feature flagi:**

| Zakres | Dla kogo |
|---|---|
| **Konkretne osoby** | Wybrani użytkownicy, np. do testu pomysłu |
| **Chętni** (opt-in) | Użytkownicy, którzy sami zapisali się na eksperymenty |
| **Procent użytkowników** | Część wszystkich użytkowników |
| **Wszyscy** | Ostatni krok przed usunięciem flagi |

- **Metryka sukcesu** – każda flaga ma metrykę, a kod jest zinstrumentowany, żeby ją mierzyć; to ona mówi, czy włączyć flagę dla wszystkich.
- **Własna implementacja** – są gotowe usługi do feature flag, ale agent zbuduje też własną, z panelem admina.
- Flaga daje też miejsce na **eksperymenty** – funkcję, której nie jesteśmy pewni, dajemy do przetestowania i możemy ją później wycofać.

**Przykład: feature flaga z metryką sukcesu** (nazwa flagi z panelu Kody, pozostałe wartości przykładowe):

```
Flaga:            execute-invoke
Domyślnie:        wyłączona
Rollout:          chętni (opt-in)
Metryka sukcesu:  spada liczba zdarzeń dynamic workerów u objętych użytkowników
Decyzja:          włączyć dla wszystkich, gdy metryka spada; potem usunąć flagę
```

> Feature flaga to **wyłącznik w skrzynce z bezpiecznikami**: jeden pokój bez prądu zamiast pożaru całego domu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Flaga pozwala szybko wyłączyć zmianę, ale ktoś musi wiedzieć, że zmiana trafiła na produkcję i co właściwie się zmieniło | **Obserwacja wdrożenia** (sekcja 10) – agent pilnuje wdrożenia i raportuje |

---

## 10. Blast radius - Obserwacja wdrożenia

**Obserwacja wdrożenia w blast radius to praca agenta po merge: śledzi workflow wdrożenia, sprawdza na health endpoincie, czy jego commit jest na produkcji, naprawia nieudany deploy i wysyła nam raport – merge to nie koniec pracy agenta.**

**Obserwacja wdrożenia krok po kroku:**

1. Po merge agent znajduje workflow, który wdraża jego zmianę, i subskrybuje go.
2. Po zakończeniu wdrożenia odpytuje **health endpoint** na produkcji.
3. Sprawdza, czy wdrożony commit to jego commit albo commit późniejszy.
4. Jeśli nie – czyta workflow wdrożenia i naprawia to, co poszło źle, aż zmiana trafi na produkcję.
5. Wysyła nam raport (np. na prywatny kanał Discord z agentami).

**Przykład: odpowiedź health endpointu** (pola przykładowe):

```json
{
  "status": "ok",
  "commit": "3f9c2ab",
  "deployedAt": "2026-12-16T10:42:00Z"
}
```

**Elementy raportu z wdrożenia:**

| Element | Po co |
|---|---|
| **Podsumowanie** | Co weszło na produkcję, jednym zdaniem i w pełnym opisie |
| **Koszt** | Ile kosztowała zmiana (np. w ramach subskrypcji) |
| **Diff, model, trudność** | Skala zmiany i to, kto ją zrobił |
| **Two-way door?** | Czy zmianę łatwo cofnąć |
| **Sprzątanie** | Czy coś trzeba było posprzątać |
| **Linki** | Do agenta, repozytorium i PR |

**Przykład: raport z wdrożenia na Discordzie** (treść przykładowa):

```
Kody · wdrożone na produkcję
Agenci mogą udostępnić pakiet bez credentials po audycie – bez kliknięcia Kenta.
Koszt: w ramach subskrypcji · Diff: +214 / −37 · Model: claude-opus-5-5
Trudność: średnia · Two-way door: tak (flaga) · Sprzątanie: brak
PR #1234 · agent · repozytorium
```

- Raporty pozwalają **trzymać rękę na pulsie** z telefonu, bez otwierania GitHuba – i szybko zareagować na „tego nie zamawiałem”.
- Te same kroki prowadzi proces ship z S03E03.

> Merge to dla agenta **połowa drogi** – praca kończy się, gdy zmiana jest na produkcji i zostaliśmy o niej poinformowani.

| Ograniczenie | Rozwiązanie |
|---|---|
| Raport i flaga pomogą przy złej funkcji, ale gdy błąd usunie dane, wyłączenie flagi ich nie przywróci | **Disaster recovery** (sekcja 11) – przetestowane odtwarzanie danych z backupów |

---

## 11. Blast radius - Disaster recovery

**Disaster recovery w blast radius to przetestowany proces odtwarzania danych z backupów – nie sam backup, tylko regularnie ćwiczone przywracanie, bo każda chwila odtwarzania to kolejne utracone dane.**

- **Backup to nie odtworzenie** – to, że dane gdzieś są, nie znaczy, że łatwo je przywrócić.
- **Czas to dane** – gdy błąd usuwa albo przestaje zapisywać dane użytkowników (np. notatki ze spotkań), każda minuta przywracania to kolejne straty.
- **Bez drilli nie wiemy, czy backupy działają** – drill disaster recovery u Kenta pokazał, że przywracanie nie działało; zostało naprawione, zanim było potrzebne.

**Przykład: incydent bez przetestowanego disaster recovery:**

1. Agent usunął wolumen, który uznał za staging – był to wolumen produkcyjny z bazą danych.
2. Firma sięgnęła po plan disaster recovery, którego nigdy nie testowała.
3. Backupy leżały **na tym samym wolumenie** co baza – zniknęły razem z nią.

**Zasady disaster recovery:**

| Zasada | Jak działa |
|---|---|
| **Osobna infrastruktura** | Backupy i panel disaster recovery na innej infrastrukturze niż produkcja (np. fly.io), za prostym logowaniem (np. Cloudflare Access) |
| **Plan disaster recovery** | Dokument, który opisuje dokładnie, co zrobić w razie katastrofy |
| **Automatyczne drille** | Regularnie przywracamy backup na wersję aplikacji, która nie jest produkcją, i sprawdzamy, czy są wszystkie oczekiwane dane |
| **Weryfikacja backupów** | Każdy backup ma status: manifest, zweryfikowany, odtwarzalny, zapieczętowany i weryfikacja pieczęci |
| **Deterministyczne przywracanie** | Przywracanie produkcji to stały proces krok po kroku, a nie improwizacja |

**Przywracanie produkcji krok po kroku:**

1. Wybieramy backup, do którego chcemy wrócić.
2. System przygotowuje przywracanie.
3. Przechodzimy przez deterministyczne kroki procesu.
4. Dane wracają do stanu z wybranego momentu.

- Disaster recovery to dobra praktyka od zawsze, ale z agentami jest **jeszcze cenniejsze** – ufamy im coraz bardziej, a nawet najlepszym zdarzają się rzeczy poza naszą kontrolą.

> Disaster recovery to **ubezpieczenie, które sprawdziliśmy przed pożarem**, a nie polisa, którą czytamy pierwszy raz na zgliszczach.

| Ograniczenie | Rozwiązanie |
|---|---|
| Proces weryfikacji jest gotowy, ale to tylko część techniczna – ktoś musi wziąć odpowiedzialność za wynik produktu | **Mindset Product Engineera** (S03E01) – odpowiedzialność za outcome, a nie tylko za kod |

---

## 12. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Weryfikacja wyników produktu | Agenci **szybko budują nie to, co trzeba**, więc **zaufanie budujemy przed autonomią** – nawet kosztem tempa. |
| 2. Akceptacja | „Gotowe” to nie dowód – dowody dobieramy do **ryzyka i rodzaju zmiany** i **zbieramy z prawdziwego buildu**. |
| 3. Agentic lab | Agent potrzebuje **labu tylko dla siebie**, w którym używa aplikacji jak użytkownik – z **izolacją, limitami i twardymi granicami**. |
| 4. Utrzymanie agentic labu | **Rutyny w tle** czytają historię zadań i poprawiają lab, a agenci **pilnują rejestru rutyn i porządku w dowodach**. |
| 5. System diff | **System diff** daje nam **decyzje bez czytania kodu** – najpierw odpowiedź, a szczegóły tylko w razie potrzeby. |
| 6. Review | Reviewerzy AI potrzebują **zasad, źródeł i granic**, a review może wyjść **daleko poza kod**. |
| 7. Quality gates | Tego, czego nie zostawiamy osądowi agenta, pilnują **deterministyczne reguły**, które **blokują merge**. |
| 8. Blast radius | Bramki zwiększają szansę, a nie dają gwarancji – trzeci krok to **mały blast radius** błędu na produkcji. |
| 9. Blast radius - Feature flagi | **Feature flaga z metryką sukcesu** zamienia **one-way door w two-way door**. |
| 10. Blast radius - Obserwacja wdrożenia | Agent kończy pracę, gdy **health endpoint pokazuje jego commit** i **wysłał nam raport**. |
| 11. Blast radius - Disaster recovery | Liczy się **przetestowane przywracanie**, a nie sam backup – **bez drilli nie wiemy, czy backupy działają**. |
| Całość | Weryfikacja wyników to tylko częściowo technika – wymaga też **wzięcia odpowiedzialności za wynik**, czyli **mindsetu Product Engineera**. |

---

## 13. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Weryfikacja wyników produktu | Dlaczego nie skalować agentów od razu? | Agenci szybko budują nie to, co trzeba – bez zaufania do procesu szybkość mnoży błędy |
| 1. Weryfikacja wyników produktu | Co znaczy, że część elementów budujemy tylko dla agentów? | Notatki, dowody, narzędzia, a nawet moduły istnieją wyłącznie po to, żeby agenci weryfikowali swoją pracę |
| 1. Weryfikacja wyników produktu | Od czego zacząć weryfikację? | Od kilku dobrze zbudowanych elementów zamiast wszystkiego naraz |
| 2. Akceptacja | Dlaczego raport agenta „gotowe” nie wystarcza? | Agent może skończyć za wcześnie albo wygenerować dowód zamiast go zebrać |
| 2. Akceptacja | Jak dobrać dowody do zmiany? | Według ryzyka i rodzaju zmiany: składa, rozszerza albo one-way door |
| 2. Akceptacja | Dlaczego dwie zmiany o tym samym ryzyku mają różne dowody? | Bo dowód zależy też od rodzaju zmiany – webhook potrzebuje requestów, menu nagrań i pomiarów |
| 2. Akceptacja | Jak wyłapać brakujące narzędzie do weryfikacji? | Agent sam zgłasza albo wychodzi to w zaplanowanych sprawdzeniach |
| 3. Agentic lab | Czym jest agentic lab? | Zestawem narzędzi tylko dla agentów, którymi agent uruchamia aplikację, używa jej jak użytkownik i zbiera dowody |
| 3. Agentic lab | Jak izolować agentów w labie? | Każda instancja ma własne konto i workspace, a agent nie dotyka naszego środowiska |
| 3. Agentic lab | Jak testować UI bez płacenia za LLM? | Udawać wywołania LLM, a prawdziwe zostawić w trybie live z limitem wydatków |
| 4. Utrzymanie agentic labu | Jak utrzymywać lab? | Rutyna po każdym zadaniu zbiera problemy, a cotygodniowy cloud agent proponuje zmiany w PR |
| 4. Utrzymanie agentic labu | Po co rejestr rutyn? | Żeby wiedzieć, które rutyny są aktywne i gdzie je włączono |
| 5. System diff | Czym jest system diff? | Dokumentem, który pokazuje, co zmiana zmienia w systemie, z najlepszym stosunkiem sygnału do szumu |
| 5. System diff | Jak zbudować pierwszy skill system diffu? | Wybrać cel, format i treść, a agentom kazać przeanalizować ostatnie PR i historię pracy |
| 5. System diff | Co daje system diff agentom? | Porównanie zmiany z wizją produktu, user stories i syntetycznymi przepływami |
| 6. Review | Jakie są typowe problemy reviewerów AI? | Naciskają za mocno albo za słabo i nadpisują sobie zmiany |
| 6. Review | Jaki kontekst potrzebuje reviewer AI? | Zasady, źródła i granice, np. feasibility matrix |
| 6. Review | Co może robić review poza kodem? | Synchronizację dokumentacji, learnings, komunikację z zespołem, outcome check i research usprawnień |
| 7. Quality gates | Czym różni się reguła od zasady? | Regułę sprawdza kod bez swobody agenta, zasadę agent stosuje osądem |
| 7. Quality gates | Co zwykle zawiera quality gate? | Formatowanie, linting, typy, audyt zależności, testy jednostkowe i e2e oraz własne reguły projektu |
| 7. Quality gates | Jak utrzymać quality gate szybki i przydatny? | Powtarzane komentarze zamieniać w reguły, a słabe testy usuwać co noc |
| 8. Blast radius | Jakie są trzy kroki projektu na autopilocie? | Jakość na wejściu, łapanie błędów przed produkcją i mały blast radius |
| 8. Blast radius | Jakimi mechanizmami ograniczyć blast radius? | Feature flagami, obserwacją wdrożenia i disaster recovery |
| 9. Blast radius - Feature flagi | Jak feature flaga zmienia one-way door? | Pozwala wyłączyć zmianę bez redeployu, więc przybliża ją do two-way door |
| 9. Blast radius - Feature flagi | Po co feature fladze metryka sukcesu? | Mówi, czy zmiana poprawia wynik i czy można ją włączyć dla wszystkich |
| 9. Blast radius - Feature flagi | Jak kończy się życie feature flagi? | Włączeniem dla wszystkich i usunięciem flagi z kodu |
| 10. Blast radius - Obserwacja wdrożenia | Co robi agent po merge? | Śledzi wdrożenie, sprawdza commit na health endpoincie, naprawia nieudany deploy i wysyła raport |
| 10. Blast radius - Obserwacja wdrożenia | Po co raporty z wdrożeń? | Żeby trzymać rękę na pulsie zmian bez otwierania GitHuba |
| 11. Blast radius - Disaster recovery | Dlaczego sam backup nie wystarcza? | Nie wiadomo, czy da się z niego odtworzyć dane, a czas przywracania to kolejne straty |
| 11. Blast radius - Disaster recovery | Jak testować disaster recovery? | Regularnymi, automatycznymi drillami przywracania na wersji aplikacji, która nie jest produkcją |
| 11. Blast radius - Disaster recovery | Gdzie trzymać backupy? | Na innej infrastrukturze niż produkcja – nigdy na tym samym wolumenie co baza |
