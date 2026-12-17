# S03 – Sezon 3 MEGA: cała wiedza w jednym miejscu

Połączone notatki interview z sezonu 3. Kopia plików źródłowych – oryginały zostają w folderach odcinków.

| Odcinek | Temat | Plik źródłowy |
|---|---|---|
| S03E01 | Inżynieria produktu: od outputu do outcome | `s03e01/s03e01-interview.md` |
| S03E02 | Przekładanie intencji na pracę agentów | `s03e02/s03e02-interview.md` |
| S03E03 | AI-native rozwój produktu | `s03e03/s03e03-interview.md` |
| S03E04 | Weryfikacja wyników produktu | `s03e04/s03e04-interview.md` |
| S03E05 | Produkty, które uczą się po wydaniu | `s03e05/s03e05-interview.md` |

## Spis treści

- [S03E01 – Inżynieria produktu: od outputu do outcome](#s03e01)
  - [Opis](#s03e01-opis)
  - [Słownik pojęć](#s03e01-słownik-pojęć)
  - [1. Zmiana roli](#s03e01-1-zmiana-roli)
  - [2. Inżynieria produktu](#s03e01-2-inżynieria-produktu)
  - [3. Uwaga](#s03e01-3-uwaga)
  - [4. Output i outcome](#s03e01-4-output-i-outcome)
  - [5. Prymitywy](#s03e01-5-prymitywy)
  - [6. Inwarianty](#s03e01-6-inwarianty)
  - [7. Ownership](#s03e01-7-ownership)
  - [8. Osąd](#s03e01-8-osąd)
  - [9. Osąd - Eksploracja](#s03e01-9-osąd---eksploracja)
  - [10. Osąd - Narzędzia decyzyjne](#s03e01-10-osąd---narzędzia-decyzyjne)
  - [11. Osąd - Review and Recommend](#s03e01-11-osąd---review-and-recommend)
  - [12. Osąd - Delegowanie decyzji](#s03e01-12-osąd---delegowanie-decyzji)
  - [13. Dźwignia](#s03e01-13-dźwignia)
  - [14. Dźwignia - Fundamenty](#s03e01-14-dźwignia---fundamenty)
  - [15. Dźwignia - System zaufania](#s03e01-15-dźwignia---system-zaufania)
  - [16. Przejście](#s03e01-16-przejście)
  - [17. Wnioski](#s03e01-17-wnioski)
  - [18. Pytania](#s03e01-18-pytania)
- [S03E02 – Przekładanie intencji na pracę agentów](#s03e02)
  - [Opis](#s03e02-opis)
  - [Słownik pojęć](#s03e02-słownik-pojęć)
  - [1. Przekładanie intencji](#s03e02-1-przekładanie-intencji)
  - [2. Intencja](#s03e02-2-intencja)
  - [3. Kontekst produktu](#s03e02-3-kontekst-produktu)
  - [4. Kontekst produktu - ADR](#s03e02-4-kontekst-produktu---adr)
  - [5. Kontekst produktu - Zasady](#s03e02-5-kontekst-produktu---zasady)
  - [6. Kontekst produktu - Prymitywy](#s03e02-6-kontekst-produktu---prymitywy)
  - [7. Kontekst produktu - AGENTS.md](#s03e02-7-kontekst-produktu---agentsmd)
  - [8. Porozumienie](#s03e02-8-porozumienie)
  - [9. Porozumienie - Widoczność systemu](#s03e02-9-porozumienie---widoczność-systemu)
  - [10. Porozumienie - Sterowanie agentem](#s03e02-10-porozumienie---sterowanie-agentem)
  - [11. Ewaluacja](#s03e02-11-ewaluacja)
  - [12. Narzędzia weryfikacji](#s03e02-12-narzędzia-weryfikacji)
  - [13. Pull request](#s03e02-13-pull-request)
  - [14. Zmiany systemu](#s03e02-14-zmiany-systemu)
  - [15. Wnioski](#s03e02-15-wnioski)
  - [16. Pytania](#s03e02-16-pytania)
- [S03E03 – AI-native rozwój produktu](#s03e03)
  - [Opis](#s03e03-opis)
  - [Słownik pojęć](#s03e03-słownik-pojęć)
  - [1. AI-native rozwój produktu](#s03e03-1-ai-native-rozwój-produktu)
  - [2. Mapa funkcji](#s03e03-2-mapa-funkcji)
  - [3. Utrzymanie mapy funkcji](#s03e03-3-utrzymanie-mapy-funkcji)
  - [4. Planowanie](#s03e03-4-planowanie)
  - [5. Wykonanie](#s03e03-5-wykonanie)
  - [6. Wykonanie - Research](#s03e03-6-wykonanie---research)
  - [7. Wykonanie - Struktura](#s03e03-7-wykonanie---struktura)
  - [8. Wykonanie - Ekosystem](#s03e03-8-wykonanie---ekosystem)
  - [9. Wykonanie - Harmonogramy](#s03e03-9-wykonanie---harmonogramy)
  - [10. Feedback](#s03e03-10-feedback)
  - [11. Bramka PR](#s03e03-11-bramka-pr)
  - [12. Bramka PR - Dowód](#s03e03-12-bramka-pr---dowód)
  - [13. Bramka PR - Zmiany systemu](#s03e03-13-bramka-pr---zmiany-systemu)
  - [14. Bramka PR - Reviewerzy AI](#s03e03-14-bramka-pr---reviewerzy-ai)
  - [15. Bramka PR - Kontrola deterministyczna](#s03e03-15-bramka-pr---kontrola-deterministyczna)
  - [16. Bramka PR - Proces ship](#s03e03-16-bramka-pr---proces-ship)
  - [17. Wnioski](#s03e03-17-wnioski)
  - [18. Pytania](#s03e03-18-pytania)
- [S03E04 – Weryfikacja wyników produktu](#s03e04)
  - [Opis](#s03e04-opis)
  - [Słownik pojęć](#s03e04-słownik-pojęć)
  - [1. Weryfikacja wyników produktu](#s03e04-1-weryfikacja-wyników-produktu)
  - [2. Akceptacja](#s03e04-2-akceptacja)
  - [3. Agentic lab](#s03e04-3-agentic-lab)
  - [4. Utrzymanie agentic labu](#s03e04-4-utrzymanie-agentic-labu)
  - [5. System diff](#s03e04-5-system-diff)
  - [6. Review](#s03e04-6-review)
  - [7. Quality gates](#s03e04-7-quality-gates)
  - [8. Blast radius](#s03e04-8-blast-radius)
  - [9. Blast radius - Feature flagi](#s03e04-9-blast-radius---feature-flagi)
  - [10. Blast radius - Obserwacja wdrożenia](#s03e04-10-blast-radius---obserwacja-wdrożenia)
  - [11. Blast radius - Disaster recovery](#s03e04-11-blast-radius---disaster-recovery)
  - [12. Wnioski](#s03e04-12-wnioski)
  - [13. Pytania](#s03e04-13-pytania)
- [S03E05 – Produkty, które uczą się po wydaniu](#s03e05)
  - [Opis](#s03e05-opis)
  - [Słownik pojęć](#s03e05-słownik-pojęć)
  - [1. Produkt uczący się](#s03e05-1-produkt-uczący-się)
  - [2. Sygnały](#s03e05-2-sygnały)
  - [3. Sygnały (Repo) - Friction log](#s03e05-3-sygnały-repo---friction-log)
  - [4. Sygnały (Produkt) - Dogfooding](#s03e05-4-sygnały-produkt---dogfooding)
  - [5. Sygnały (Produkt) - Obserwowalność](#s03e05-5-sygnały-produkt---obserwowalność)
  - [6. Sygnały (Ludzie) - Feedback użytkowników](#s03e05-6-sygnały-ludzie---feedback-użytkowników)
  - [7. Sygnały (Ludzie) - Zespoły](#s03e05-7-sygnały-ludzie---zespoły)
  - [8. Obserwacja](#s03e05-8-obserwacja)
  - [9. Synteza](#s03e05-9-synteza)
  - [10. Decyzje](#s03e05-10-decyzje)
  - [11. Pętle zwrotne](#s03e05-11-pętle-zwrotne)
  - [12. Sprzątanie](#s03e05-12-sprzątanie)
  - [13. Rola człowieka](#s03e05-13-rola-człowieka)
  - [14. Wnioski](#s03e05-14-wnioski)
  - [15. Pytania](#s03e05-15-pytania)

---

<a id="s03e01"></a>
## S03E01 – Inżynieria produktu: od outputu do outcome


<a id="s03e01-opis"></a>
### Opis

**Cel wykładu:** zrozumieć, na czym polega praca inżyniera, gdy kod piszą agenci – przejść od mierzenia outputu (kod, tickety) do odpowiedzialności za outcome (czy użytkownik może zrobić to, czego potrzebuje).

> Inżynier to **kierowca auta z autopilotem**. **Autopilot przejmuje kierownicę** (agenci piszą kod, sekcje 1–2), więc liczy się **cel podróży**, a nie liczba skrętów (uwaga i outcome, sekcje 3–4). Zamiast osobnego auta na każdą trasę kierowca ma **jedno auto, które jedzie wszędzie**, i **przepisy, których autopilot nie łamie** (prymitywy i inwarianty, sekcje 5–6). Za podróż nadal **odpowiada kierowca** (ownership, sekcja 7) i to on **wybiera trasę na nieznanej mapie** (osąd, sekcje 8–12). Żeby oddać autopilotowi więcej, **przygotowuje mapy, czujniki i hamulce** (dźwignia, sekcje 13–15), a **przesiada się stopniowo** (przejście, sekcja 16).

---

<a id="s03e01-słownik-pojęć"></a>
### Słownik pojęć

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

<a id="s03e01-1-zmiana-roli"></a>
### 1. Zmiana roli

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

<a id="s03e01-zmiana-roli-a-agenci-jako-pośrednik"></a>
#### Zmiana roli a agenci jako pośrednik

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

<a id="s03e01-2-inżynieria-produktu"></a>
### 2. Inżynieria produktu

**Inżynieria produktu (product engineering) to decydowanie, co produkt musi robić, żeby rozwiązać problem użytkownika, i zrobienie tego dobrze, we właściwym momencie – agenci biorą tickety, a człowiek odpowiada za to, co powinno powstać.**

- To nie zmiana stanowiska ani „wszyscy zostają PM-ami” – to zmiana sposobu myślenia, pracy i podejmowania decyzji.
- Inżynier produktu dużo ściślej współpracuje z product managerem niż dawniej.

<a id="s03e01-inżynieria-produktu-a-ticket-taker"></a>
#### Inżynieria produktu a ticket taker

**Inżynieria produktu a ticket taker to dwa sposoby pracy: ticket taker zaczyna od ticketu i kończy, gdy go zamknie, a inżynier produktu zaczyna od problemu użytkownika i kończy, gdy użytkownik może wykonać swoją pracę – pracę ticket takera coraz lepiej wykonuje agent.**

**Ticket taker a inżynier produktu:**

| | Ticket taker | Inżynier produktu |
|---|---|---|
| Punkt wyjścia | Ticket | Outcome, którego potrzebuje użytkownik (job to be done) |
| Kiedy koniec | Ticket zamknięty | Praca użytkownika wykonana – czy ludzie faktycznie używają funkcji? |
| Rola agentów | Agent pisze kod z Jiry, człowiek robi commit i push | Agenci zbierają kontekst do decyzji; człowiek buduje system, żeby więcej czasu zostało na decyzje |
| 2:00 w nocy | Liczy, że zadzwonią do kogoś innego | Czuje ownership i zabezpiecza system, żeby telefonu nie było (sekcja 7) |
| Uwaga użytkownika | Nie myśli o niej | Projektuje funkcje, które wymagają mniej uwagi (sekcja 3) |

<a id="s03e01-inżynieria-produktu-a-product-manager"></a>
#### Inżynieria produktu a product manager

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

<a id="s03e01-decyzje-inżynierii-produktu"></a>
#### Decyzje inżynierii produktu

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

<a id="s03e01-3-uwaga"></a>
### 3. Uwaga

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

<a id="s03e01-4-output-i-outcome"></a>
### 4. Output i outcome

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

<a id="s03e01-5-prymitywy"></a>
### 5. Prymitywy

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

<a id="s03e01-6-inwarianty"></a>
### 6. Inwarianty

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

<a id="s03e01-7-ownership"></a>
### 7. Ownership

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

<a id="s03e01-8-osąd"></a>
### 8. Osąd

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

<a id="s03e01-9-osąd---eksploracja"></a>
### 9. Osąd - Eksploracja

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

<a id="s03e01-10-osąd---narzędzia-decyzyjne"></a>
### 10. Osąd - Narzędzia decyzyjne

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

<a id="s03e01-11-osąd---review-and-recommend"></a>
### 11. Osąd - Review and Recommend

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

<a id="s03e01-12-osąd---delegowanie-decyzji"></a>
### 12. Osąd - Delegowanie decyzji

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

<a id="s03e01-13-dźwignia"></a>
### 13. Dźwignia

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

<a id="s03e01-14-dźwignia---fundamenty"></a>
### 14. Dźwignia - Fundamenty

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

<a id="s03e01-15-dźwignia---system-zaufania"></a>
### 15. Dźwignia - System zaufania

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

<a id="s03e01-16-przejście"></a>
### 16. Przejście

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

<a id="s03e01-17-wnioski"></a>
### 17. Wnioski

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

<a id="s03e01-18-pytania"></a>
### 18. Pytania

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

---

<a id="s03e02"></a>
## S03E02 – Przekładanie intencji na pracę agentów


<a id="s03e02-opis"></a>
### Opis

**Cel wykładu:** zrozumieć, jak zamienić to, czego chcemy, w pracę agentów, które zbudują właściwą rzecz za pierwszym razem – bez wielkiej specyfikacji, bez odpowiadania na każde ich pytanie i bez czytania każdej linii kodu.

> Przekładanie intencji to **zlecenie remontu doświadczonej ekipie**. Nie mówimy, jak kłaść płytki, tylko **po co remont i czym się kierować** (intencja, sekcje 1–2). Dajemy ekipie **dziennik budowy, zasady domu, katalog gotowych elementów i spis treści segregatora** (kontekst produktu: ADR, zasady, prymitywy, AGENTS.md, sekcje 3–7). Razem spisujemy **umowę, do której robimy makiety i wizualizacje** (porozumienie, sekcje 8–10), ustalamy **warunki odbioru i dajemy przyrządy pomiarowe** (ewaluacja i narzędzia weryfikacji, sekcje 11–12), a ekipa oddaje **protokół odbioru z planem zmian w instalacjach** (pull request i zmiany systemu, sekcje 13–14).

---

<a id="s03e02-słownik-pojęć"></a>
### Słownik pojęć

1. **Intencja** – to, czego potrzebujemy, razem z zasadami i powodem, a nie instrukcja, jak to zrobić – sekcje 1–2.
2. **Zasada** (principle) – kierunek, w którym agent ma podejmować decyzje, zostawiający mu swobodę wyboru drogi; w odróżnieniu od reguły (rule), która nakazuje jedno konkretne zachowanie; podana w prompcie (sekcja 2) albo zapisana na stałe w repozytorium (sekcja 5).
3. **Kontekst produktu** – wiedza, której agent nie wyczyta z kodu: kierunek produktu, wcześniejsze decyzje, praca zespołu, cele biznesowe – sekcja 3.
4. **ADR** (Architectural Decision Record) – krótki zapis jednej decyzji: kontekst, decyzja, konsekwencje i warunek powrotu do niej – sekcja 4.
5. **Prymityw** – ogólny klocek systemu (UI, backend, model danych), z którego agent składa zmiany, zamiast pisać kolejną implementację tego samego – sekcja 6.
6. **Inwariant** – zasada, która zawsze musi być prawdziwa w systemie (np. izolacja danych między organizacjami); w Kody wpisany na listę prymitywów – sekcja 6.
7. **AGENTS.md** – plik, który harness wczytuje na start pracy agenta; tu: krótki indeks z linkami do reszty dokumentacji – sekcja 7.
8. **Porozumienie** (agreement) – uzgodnienie z agentem zakresu, outcome, granic i dowodu zamiast szczegółowej specyfikacji – sekcja 8.
9. **Outcome** – efekt dla użytkownika: czy może zrobić to, czego potrzebuje (S03E01); tu: element porozumienia – sekcja 8.
10. **Second-order effects** – skutki uboczne zmiany: co zmiana uruchamia w innych częściach produktu – sekcja 8.
11. **Lab** – jednorazowy plik HTML, osobna aplikacja albo moduł aplikacji, w którym szybko doświadczamy wyniku zmiany – sekcja 9.
12. **Generalized steering** – techniki sterowania modelem z S01E01 (self-querying, meta-pytania, tree of thoughts), które wydobywają wiedzę z wag i każą eksplorować kontekst – sekcja 10.
13. **Dowód** – element porozumienia: ustalony sposób, w jaki wynik zostanie udowodniony; projektuje go ewaluacja (sekcja 11), a realizuje weryfikacja (sekcja 12).
14. **Weryfikacja** – sprawdzanie przez agenta własnej pracy narzędziami i zbieranie materiału dowodowego (logi, pomiary, zrzuty ekranu, nagrania) – sekcja 12.
15. **One-way door / two-way door** – zmiana, którą drogo odwrócić / którą łatwo odwrócić – sekcja 13.
16. **Zmiany systemu** (system changes, system recap) – część opisu PR, która pokazuje, jakie prymitywy zmiana dodaje, zmienia, usuwa albo składa – sekcja 14.

---

<a id="s03e02-1-przekładanie-intencji"></a>
### 1. Przekładanie intencji

**Przekładanie intencji na pracę agentów to mówienie agentowi, czego potrzebujemy, jakimi zasadami ma się kierować i jak udowodni wynik – zamiast mówić mu, jak ma to zrobić, bo model w wielu obszarach potrafi więcej niż my.**

**Rola człowieka, gdy agent jest sprawniejszy od nas:**

- Praca człowieka sprowadza się głównie do **opisywania intencji** i **dawania feedbacku**.
- Agent rzadko dostaje dokładne instrukcje – podaje opcje z rekomendacją, my wybieramy kierunek, a on buduje (Review and Recommend z S03E01).
- Agent sam woła człowieka tylko przy decyzji produktowej albo architektonicznej.
- **Odpowiedzialności nie delegujemy** – wymagania przychodzą od biznesu i klientów, a przełożenie ich na pracę agentów należy do nas.

**Przykład: dwa miesiące pracy z agentami w liczbach:**

| Miara | Wartość |
|---|---|
| Długość wiadomości pisanej | ≈ 7 słów |
| Długość wiadomości dyktowanej | ≈ 150 słów |
| Wiadomości od człowieka | 4,5 tys. |
| Odpowiedzi agentów | ≈ 13,5 tys. |
| Wiadomości między agentami, bez człowieka | ≈ 27 tys. (dwa razy więcej niż odpowiedzi) |
| Czas jednej pracy agentów | od 3 do prawie 40 godzin |

**Etapy przekładania intencji:**

| Etap | Pytanie | Co dostaje agent |
|---|---|---|
| **Intencja** (sekcja 2) | Czego potrzebujemy i dlaczego? | Cel, zasady i powód |
| **Kontekst produktu** (sekcje 3–7) | Czego agent nie wyczyta z kodu? | ADR, zasady, prymitywy, AGENTS.md |
| **Porozumienie** (sekcje 8–10) | Co dokładnie ma powstać? | Zakres, outcome, granice, dowód, zestaw zadań |
| **Ewaluacja** (sekcje 11–12) | Jak udowodni, że wynik jest dobry? | Kryteria sukcesu i porażki, narzędzia weryfikacji |
| **Pull request** (sekcje 13–14) | Jak oddać wynik do szybkiego review? | Szablon PR z intencją i zmianami systemu |

**Przepływ: od intencji do pull requesta:**

```
Intencja ──► Kontekst produktu ──► Porozumienie ──► Ewaluacja ──► Pull request
```

> Agenci budują właściwą rzecz za pierwszym razem nie dzięki wielkiemu promptowi, plan mode czy specyfikacji, tylko dzięki **systemowi**: 20-liniowemu AGENTS.md, kilku zasadom, dokumentacji, ADR-om i liście prymitywów.

---

<a id="s03e02-2-intencja"></a>
### 2. Intencja

**Intencja to opis tego, czego potrzebujemy, razem z zasadami (a nie regułami) i powodem – agent sam znajduje najlepszą drogę w granicach, które te zasady wyznaczają.**

**Przykład: reguła a zasada w tej samej sprawie:**

| Reguła | Zasada |
|---|---|
| Odpowiadaj w mniej niż 100 słowach. | Szanuj uwagę czytelnika. Każde zdanie musi zasłużyć na swoje miejsce. |
| Nigdy nie usuwaj plików. | Dopasuj ostrożność do kosztu pomyłki. |
| Używaj wypunktowań. | Pozwól treści wybrać swoją formę. |

**Reguła a zasada w porównaniu:**

| | Reguła | Zasada |
|---|---|---|
| Co wyznacza | Jedną ścieżkę | Obszar, w którym agent wybiera ścieżkę |
| W dynamicznym środowisku | Bywa za ciasna albo za wąska – agent trafia na ścianę | Agent omija przeszkodę, bo zna kierunek |
| Na czym polega | Na posłuszeństwie | Na możliwościach modelu – dzisiejsze modele same znajdą najlepszą opcję |

- **Powód** (reason) – wyjaśnienie, dlaczego zasada istnieje; pokazuje agentowi szerszy obraz i pozwala mu zrozumieć **zmienne granice**, których nie wypisaliśmy.

**Przykład: zasada i powód dla agenta, który zna sprawy zespołu:**

```
Zasada: Dziel się informacją tylko z osobami, których ona dotyczy.
Powód: Ludzie mówią coś agentowi tylko wtedy, gdy ufają, że trafi to we właściwe miejsce.
```

**Odpowiedź agenta zależnie od tego, kto czyta kanał:**

| Kanał | Odpowiedź agenta | Ile kontekstu |
|---|---|---|
| Wiadomość prywatna (1 osoba) | „Masz wizytę u lekarza o 14:00, więc przesunąłem review na 16:00.” | Pełny kontekst |
| Kanał zespołu (4 osoby) | „Adam jest niedostępny 14:00–15:00. Review przesuwa się na 16:00.” | Fakt bez powodu |
| Kanał z gośćmi spoza firmy | „Review przesuwa się na 16:00.” | Tylko to, czego potrzebują goście |

- Kanału z gośćmi nie było w zasadzie – agent sam dopasował się do niego, bo znał **powód**.

> Zasada i powód to **kompas, a nie tory**: agent nie jedzie jedną wyznaczoną ścieżką, tylko wie, dokąd iść, i omija przeszkody, których nie przewidzieliśmy.

| Ograniczenie | Rozwiązanie |
|---|---|
| Intencja w prompcie żyje w jednym wątku, a z kodu agent zna tylko **obecny stan** produktu – nie zna kierunku, wcześniejszych decyzji ani planów zespołu | **Kontekst produktu** (sekcja 3) – trwała wiedza poza kodem, którą agent sam znajduje |

---

<a id="s03e02-3-kontekst-produktu"></a>
### 3. Kontekst produktu

**Kontekst produktu to wiedza, której agent nie wyczyta z kodu – po co produkt istnieje, dokąd zmierza, co już postanowiono i z czego się składa – zapisana tak, żeby agent sam ją znalazł i podejmował decyzje zgodne z wizją produktu.**

**Czego agent nie wie, gdy ma tylko kod:**

- Jak działają usługi zewnętrzne, platformy, narzędzia i wewnętrzne bazy wiedzy.
- Dokąd zmierza produkt i nad czym zespół już pracuje.
- Jakie strategiczne decyzje biznesowe trzeba wziąć pod uwagę.
- Dlaczego funkcja wygląda tak, a nie inaczej – bez tego agent potrafi ją zmienić albo usunąć.

**Elementy kontekstu produktu:**

| Element | Na jakie pytanie agenta odpowiada | Analogia |
|---|---|---|
| **ADR** (sekcja 4) | Dlaczego jest tak, a nie inaczej? | Dziennik budowy |
| **Zasady** (sekcja 5) | Jak zdecydować w nowej sytuacji? | Zasady domu |
| **Prymitywy** (sekcja 6) | Z jakich klocków złożyć zmianę? | Katalog gotowych elementów |
| **AGENTS.md** (sekcja 7) | Gdzie to wszystko znaleźć? | Spis treści segregatora |

- ADR, zasady i prymitywy **niosą wiedzę**; AGENTS.md **prowadzi do niej** – dlatego stoi na końcu, gdy wiedzy jest już dużo.
- Pliki kontekstu **piszą i utrzymują agenci**, a ich treść pochodzi z rozmów z człowiekiem.
- Różne podejścia (ADR, zasady, kod opisujący produkt) mają ten sam cel: **większa autonomia agentów** – mniej pytań i lepsze decyzje.

---

<a id="s03e02-4-kontekst-produktu---adr"></a>
### 4. Kontekst produktu - ADR

**ADR w kontekście produktu to folder `decisions/` z krótkimi zapisami decyzji w jednym formacie – agent czyta je przed kodowaniem, więc nie podejmuje tej samej decyzji od nowa i nie psuje funkcji zbudowanych z intencją, której nie widać w kodzie.**

**Cykl życia ADR:**

1. Człowiek omawia z agentem decyzję (np. wiele instancji triggera z różnymi credentials).
2. Agent czyta inne ADR-y i dokumenty architektury, proponuje rozwiązanie i otwarte pytania.
3. Człowiek odpowiada na pytania i zatwierdza kierunek.
4. Agent wypełnia szablon ADR.
5. Kolejny agent czyta ADR przed kodowaniem – zmiana pasuje do decyzji albo nowy ADR zastępuje stary (status `superseded`).

**Pola szablonu ADR:**

| Pole | Co zawiera |
|---|---|
| Numer · Tytuł · Status · Data | Status `accepted` albo `superseded` – zmieniamy zdanie i to jest w porządku |
| Kontekst | Sytuacja, tło, przypadek użycia, potrzeba użytkownika |
| Decyzja | Rozważane opcje, wybrana opcja i dlaczego |
| Konsekwencje | Co wynika z decyzji, także koszty |
| Wróć do decyzji, gdy | Warunek powrotu (exit criterion): koszt za wysoki, nowy mechanizm, nowa technologia lub framework |

**Przykład: ADR o enablements** (plik w `docs/contributing/decisions/`, numer, data i treść przykładowe):

```markdown
# 0042. Enablements – wiele instancji triggera
Status: accepted · Data: 2026-11-20

## Kontekst
Paczka ma trigger (e-mail, zdarzenie innej paczki, harmonogram). Użytkownik chce
włączyć ten sam trigger kilka razy, z różnymi credentials.

## Decyzja
Nowy prymityw `enablements`: trigger włączony z wybranymi credentials.
Jeden trigger może mieć wiele enablements.

## Konsekwencje
Istniejące triggery trzeba zmigrować (krok auto-enable).

## Wróć do decyzji, gdy
Liczba enablements na organizację spowolni dispatch triggerów.
```

**ADR w różnych zespołach:**

- **Z ADR** – ADR-y dobrze działają ze skillem do przepytywania (np. `/grill-with-docs`) przy podejmowaniu decyzji, także w zespole; bez nich agenci zmieniają albo usuwają funkcje, których intencji nie widać w kodzie.
- **Bez ADR** – przy bardzo dużej skali (np. 2 500+ PR-ów miesięcznie) rosnące archiwum decyzji **rozprasza agentów**; wtedy lepiej sprawdzają się zasady (sekcja 5).

> ADR to **decyzja z datą ważności**: chroni przed ciągłym wracaniem do tego samego tematu, ale nie jest święta – warunek powrotu mówi, kiedy ją zmienić.

| Ograniczenie | Rozwiązanie |
|---|---|
| Gdy archiwum ADR rośnie, agent czyta coraz więcej przeszłości, a nowe sytuacje i tak nie mają swojego ADR | **Zasady** (sekcja 5) – krótka, trwała wskazówka, jak decydować w każdej podobnej sytuacji |

---

<a id="s03e02-5-kontekst-produktu---zasady"></a>
### 5. Kontekst produktu - Zasady

**Zasady w kontekście produktu to zasady (sekcja 2) zapisane na stałe w repozytorium – każda na osobnej, celowo krótkiej stronie – więc agent stosuje je w każdym zadaniu, a nie tylko w wątku, w którym je podaliśmy.**

**Cechy dobrej zasady w repozytorium:**

- **Jedna zasada = jedna strona**, krótka, z linkami do powiązanej dokumentacji.
- **Wąska i ważna** – dotyczy właśnie tego codebase, a nie programowania w ogóle.
- **Powstaje z powtarzającego się problemu** – np. agent ciągle dodaje „fallback na wszelki wypadek”.
- Indeks zasad przydaje się głównie ludziom – agent zwykle od razu listuje pliki.

**Przykład: zasada cleanup** (plik z folderu zasad):

```markdown
# Cleanup
Gdy nowy sposób zastępuje stary, migracja nie jest skończona, dopóki stary nie zniknie.
Nie zostawiaj fallbacku „na wszelki wypadek”.
Powiązane: szablon PR – sekcje „Cleanup” i „Co usunąć”.
```

**Przykłady zasad i problemów, które usuwają:**

| Zasada | Problem bez zasady |
|---|---|
| **Cleanup** | Agent dodaje nowy mechanizm obok starego i codebase tylko rośnie |
| **Prompt w błędzie** | Użytkownik widzi błąd, ale nie może skopiować gotowego promptu dla swojego agenta |
| **Bez breaking changes** | Zmiana psuje kod pisany przez użytkowników platformy |

**Zasady jako trwała wskazówka (durable guidance):**

- Zasadę da się zamienić w coś trwalszego niż tekst: **skill**, **typy**, **projekt środowiska** i **samoweryfikację** agenta.
- To alternatywa dla archiwum decyzji (sekcja 4) – zamiast przeszłości agent dostaje kierunek.

**ADR a zasady w porównaniu:**

| | ADR (sekcja 4) | Zasady |
|---|---|---|
| Co zapisuje | Jedną decyzję w jej kontekście | Kierunek dla wielu decyzji |
| Rośnie z czasem | Tak – archiwum | Wolno – kilka wąskich stron |
| Ryzyko | Rozprasza agenta przy dużej skali | Za ogólna zasada niczego nie zmienia |
| Najlepiej gdy | Decyzja jest duża i łatwo ją podważyć | Ten sam problem wraca w wielu zadaniach |

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent wie, jak decydować, ale nie wie, jakie klocki już istnieją – więc pisze kolejną implementację tego samego | **Prymitywy** (sekcja 6) – lista klocków systemu z kodem i dokumentacją |

---

<a id="s03e02-6-kontekst-produktu---prymitywy"></a>
### 6. Kontekst produktu - Prymitywy

**Prymitywy w kontekście produktu to lista wszystkich klocków systemu, każdy z linkiem do kodu i dokumentacji – agent składa z nich zmianę, zamiast wymyślać nowy klocek.**

**Przykład: trzy implementacje tego samego** (combo box w PayPal):

- W jednej firmie były **trzy różne combo boxy** (pole z autouzupełnianiem), na różnych bibliotekach.
- Odpowiedzią był **jeden dobry prymityw** – biblioteka Downshift, której potem użyło wielu ludzi.
- Wniosek: gdy kilka implementacji tego samego nie stanie się wspólnym prymitywem, **będzie ich tylko więcej** – a agenci mnożą je szybciej niż ludzie.

**Przykład: plik `primitives.yaml` w Kody** (codebase ponad 1 mln linii):

| Miara | Wartość |
|---|---|
| Prymitywy | 58 |
| Grupy | 5 – surfaces (API, UI, serwer MCP), identity (logowanie, OAuth), assistants, runtime, storage |
| Inwarianty | 13 (np. izolacja danych per organizacja, allow-lista hostów integracji) |
| Długość pliku | 862 linie |

**Przykład: kształt jednego wpisu** (fragment `primitives.yaml`, nazwy przykładowe):

```yaml
- name: enablements
  group: identity
  purpose: Trigger paczki włączony z wybranymi credentials
  code:
    - src/enablements/
  docs:
    - docs/primitives/enablements.md
```

**Jak agent używa listy prymitywów:**

1. Prompt zadania mówi, których prymitywów dotyczy zmiana.
2. Agent otwiera `primitives.yaml` i od razu ma kod i dokumentację – bez ręcznego szukania.
3. Agent składa zmianę z istniejących prymitywów.
4. Gdy doda nowy klocek albo dokumentację, sam dopisuje wpis – plik utrzymują agenci.

**Prymitywy w praktyce:**

- **Każdy produkt ma własne prymitywy** – UI, backend, model danych; prymitywem jest też komponent UI i encja w modelu danych.
- **Łączenie prymitywów** – prawie takie same klocki warto połączyć albo dać im wspólnego rodzica (np. sekrety i credentials OAuth → prymityw `credentials` z wieloma rodzajami); czasem prostszy system to świadomie osobne klocki.
- **Kod jako opis produktu** – podobny efekt daje codebase, który sam opisuje kształt produktu (np. schematy Effect i Domain Driven Design).

> Prymitywy to **katalog gotowych elementów**: ekipa składa kuchnię z tego, co jest w katalogu, zamiast stolarować czwartą wersję tej samej szafki.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiedzy jest dużo (ADR, zasady, prymitywy), a wrzucenie jej całej do kontekstu kosztuje i rozprasza uwagę agenta | **AGENTS.md jako indeks** (sekcja 7) – agent otwiera tylko strony potrzebne w zadaniu |

---

<a id="s03e02-7-kontekst-produktu---agentsmd"></a>
### 7. Kontekst produktu - AGENTS.md

**AGENTS.md w kontekście produktu to krótki indeks (do 20 linii, pilnowanych w CI), który mówi agentowi, gdzie leży reszta wiedzy – agent otwiera tylko strony potrzebne w danym zadaniu.**

- AGENTS.md działa na innej osi niż sekcje 4–6: **nie niesie wiedzy, tylko do niej prowadzi**.
- Agenci lubią dopisywać do AGENTS.md wszystko – dlatego **CI odrzuca plik dłuższy niż 20 linii**.
- Mniej tekstu w kontekście to nie tylko mniejszy koszt – liczy się, **na co agent kieruje uwagę**.

**Co zawiera AGENTS.md:**

| Część | Po co |
|---|---|
| Czym jest projekt | Jedno-dwa zdania o produkcie |
| Lokalna bramka | Jedna komenda, którą każdy agent uruchamia przy zmianach |
| Linki | „Jeśli robisz X, zajrzyj tu” – zasady, ADR, prymitywy, weryfikacja |

**Przykład: AGENTS.md jako indeks** (plik `AGENTS.md`, nazwy ścieżek i komend przykładowe):

```markdown
# Kody
Platforma paczek z triggerami i asystentami dla organizacji.

Przed każdym commitem uruchom: `pnpm check`

- Zasady: docs/principles/
- Decyzje (ADR): docs/contributing/decisions/
- Prymitywy: primitives.yaml
- Weryfikacja zmian: skill `control-kody`
- Pull request: .github/pull_request_template.md
```

**Droga agenta od AGENTS.md do wiedzy:**

```
AGENTS.md ──link──► docs/principles/cleanup.md        (sekcja 5)
    │
    ├──link──► docs/contributing/decisions/0042-…md   (sekcja 4)
    │
    └──link──► primitives.yaml ──► kod i dokumentacja prymitywu   (sekcja 6)
```

> AGENTS.md to **spis treści segregatora**, a nie segregator – jeśli rośnie, ktoś wkłada do niego dokumenty zamiast linków.

| Ograniczenie | Rozwiązanie |
|---|---|
| Kontekst mówi agentowi, jak jest i jak decydować, ale nie mówi, co ma powstać w tym zadaniu – wymagania przychodzą od biznesu i klientów | **Porozumienie** (sekcja 8) – uzgodniony zakres, outcome, granice i dowód |

---

<a id="s03e02-8-porozumienie"></a>
### 8. Porozumienie

**Porozumienie to uzgodnienie z agentem zakresu, outcome, granic i dowodu zamiast szczegółowej specyfikacji – a agent pomaga nam je wypracować.**

**Specyfikacja a porozumienie w porównaniu:**

| | Specyfikacja | Porozumienie |
|---|---|---|
| Co opisuje | Jak zrobić, krok po kroku | Co ma powstać i jak to udowodnimy |
| Kto pisze | Człowiek | Człowiek z agentem |
| Wiedza | Tylko nasza | Nasza + wiedza modelu i dostępny kontekst |
| Wynik | Jeden plan | Zestaw zadań, którymi agent zarządza, rozdzielając je innym agentom |

**Elementy porozumienia** (przykład: prywatność w kanałach z sekcji 2):

| Element | Pytanie | Przykład |
|---|---|---|
| **Zakres** | Czego dotyczy zmiana? | Odpowiedzi agenta w wiadomościach prywatnych, kanałach zespołu i kanałach z gośćmi |
| **Outcome** | Co zmieni się dla użytkownika? | Każdy odbiorca widzi tylko to, co go dotyczy |
| **Granice** | Czego nie robimy? | Nie zmieniamy uprawnień kanałów; powód nieobecności nie wychodzi poza wiadomość prywatną |
| **Dowód** | Jak udowodnimy wynik? (sekcja 11) | Scenariusze dla trzech rodzajów kanałów; zero wzmianek o powodzie poza wiadomością prywatną |

**Jak wypracować porozumienie:**

| Sposób | Co daje | Sekcja |
|---|---|---|
| **Widoczność systemu** | Widzimy, co mamy, co chcemy i czy porozumienie to oddaje | Sekcja 9 |
| **Sterowanie agentem** | Agent wydobywa wiedzę z wag i eksploruje kontekst | Sekcja 10 |

**Cel obu sposobów – myślenie systemowe:**

- Zbieramy jak najwięcej materiałów – nie po to, żeby je czytać, tylko żeby **agent miał więcej kontekstu**, także spoza naszych kompetencji.
- Szukamy **ślepych punktów**, **edge case'ów**, **second-order effects** i **ukrytych okazji**.
- Patrzymy na funkcję nie osobno, tylko na to, **jak łączy się z resztą produktu**.

> Porozumienie to **umowa z ekipą remontową**: zakres, efekt, czego nie ruszamy i jak odbierzemy pracę – a nie instrukcja, jak trzymać pędzel.

---

<a id="s03e02-9-porozumienie---widoczność-systemu"></a>
### 9. Porozumienie - Widoczność systemu

**Widoczność systemu w porozumieniu to pokazanie zmiany w formie innej niż ściana tekstu – wizualizacji, porównania, grafu albo labu – żeby człowiek i agent zobaczyli, czego zmiana dotyka i co uruchamia, zanim zacznie się praca.**

**Pytania, na które odpowiada widoczność systemu:**

- **Co mamy?** – obecny stan (drzewo plików, przepływ wywołań, ekran).
- **Co chcemy?** – stan docelowy (pseudokod, szkic UI).
- **Czy porozumienie to oddaje?** – różnica między nimi (diff, przepływ).

**Formy widoczności systemu:**

| Forma | Jak działa | Przykład |
|---|---|---|
| **Wizualizacje** | Rozmowa wizualna zamiast ściany tekstu – agent wybiera najmniejszy widok, który wyjaśnia sprawę | Skill `/show-me` (HumanLayer); modele od Opus 5.5 świetnie przedstawiają kontekst wizualnie |
| **Porównania** | Zestawienie „teraz” i „proponowane” obok siebie | Logika backendu, zrzuty ekranu, interaktywne komponenty z design systemu lub storybooka |
| **Grafy i diagramy** | Warstwowy graf w HTML: przejście od ogólnych pojęć do szczegółów; stan strony mówi agentowi, na czym się skupiamy | Codebase jako moduły → miejsca → pojedynczy węzeł z połączeniami |
| **Lab** | Miejsce, w którym **doświadczamy** wyniku i bardzo szybko iterujemy; może mieć wbudowanego agenta | Pojedynczy `lab.html`, osobna aplikacja albo moduł `/lab` |

**Grafy i lab w praktyce:**

- **Framework grafu** najlepiej zaprojektuje flota agentów, dopasowując go do rodzaju danych; warto go kilka razy poprawić, żeby nadawał się do wielokrotnego użycia.
- **Lab agents-first** – lab zapisuje artefakty (wyniki uruchomień, transkrypcje, zrzuty ekranu), więc agent dostaje z niego szybki feedback i kontekst.

**Pętla labu** (przykład: lab prywatności kanałów):

```
Agent kodujący ──zmienia prompt──► Lab (wbudowany agent, scenariusz w sekundach) ──zapisuje──► Artefakty
      ▲                                    │                                                  (runs/0014.json,
      │                                    ▼                                                   transcript.md,
      │                             My: próbujemy wyniku                                       screenshot.png)
      │                                                                                             │
      └─────────────────────────────────────────── czyta artefakty ─────────────────────────────────┘
```

> Lab to **makieta mieszkania w skali 1:1**: zamiast czytać opis kuchni, wchodzimy do niej i od razu widzimy, że szafka zasłania okno.

| Ograniczenie | Rozwiązanie |
|---|---|
| Narzędzie pokazuje system, ale samo nie daje porozumienia – potrzebny jest zestaw zadań, a agent musi najpierw wydobyć to, co wie i co jest w kontekście | **Sterowanie agentem** (sekcja 10) – techniki, które ładują wiedzę modelu i każą eksplorować kontekst |

---

<a id="s03e02-10-porozumienie---sterowanie-agentem"></a>
### 10. Porozumienie - Sterowanie agentem

**Sterowanie agentem w porozumieniu to stosowanie technik generalized steering (S01E01), które każą agentowi załadować wiedzę z wag i przeszukać dostępny kontekst, zanim powstanie zestaw zadań.**

**Techniki sterowania agentem:**

| Technika | Jak działa | Na czym się opiera |
|---|---|---|
| **Oczywiste pytania** | Pytamy o to, co już wiemy, żeby wiedza trafiła do wątku; potem prosimy o listę modułów, funkcji, pojęć i uruchamiamy subagenty, które wchodzą głębiej | Self-querying |
| **Parafraza** | Dyktujemy wszystko, co wiemy o celu; agent przeformułowuje to i wzbogaca dostępnym kontekstem | Meta-pytania |
| **Dzielenie i scalanie** | Najpierw szeroka eksploracja, potem połączenie trafnych wyników – kilka razy | Tree of thoughts |
| **Modele mentalne** | Agent eksploruje przez brzytwę Ockhama, myślenie od pierwszych zasad, second-order thinking, inwersję | Wiedza z wag |

**Przykład: parafraza** (prompt po podyktowaniu celu):

```
Przeformułuj to, co właśnie powiedziałem, własnymi słowami.
Uzupełnij to tym, co znajdziesz w ADR-ach, zasadach i primitives.yaml.
Wypisz, czego nie powiedziałem, a co wynika z kontekstu.
```

**Od zabawy do automatu:**

1. Zostajemy ciekawi i „bawimy się” z agentem, aż wynik nas zadowoli.
2. Po drodze wyciągamy zasady, które działają.
3. Gdy proces jest pewny, agenci grają sami ze sobą (self-play).

| Ograniczenie | Rozwiązanie |
|---|---|
| Uzgodniony zakres, outcome i granice nic nie znaczą, jeśli wyniku nie da się udowodnić bez oszukiwania i bez czytania każdej zmiany | **Ewaluacja** (sekcja 11) – ustalamy, jak wynik zostanie udowodniony |

---

<a id="s03e02-11-ewaluacja"></a>
### 11. Ewaluacja

**Ewaluacja to zaprojektowanie dowodu: ustalenie, jak agent udowodni, że wynik zgadza się z porozumieniem, i zapewnienie mu wiedzy i narzędzi, żeby to zrobić – tak budujemy zaufanie bez czytania każdej zmiany.**

**Co uwzględnić przy projektowaniu dowodu:**

| Czynnik | Co uwzględnić |
|---|---|
| **Możliwości modeli** | Dobrze piszą kod, używają narzędzi, widzą wzorce w danych multimodalnych; testują w dynamicznych scenariuszach i zbierają materiał dowodowy: logi, pomiary, zrzuty ekranu, nagrania |
| **Ograniczenia modeli** | Gubią szczegóły, nie śledzą wielu zmiennych i instrukcji naraz, nie są konsekwentne, nie wiedzą o tym, czego nie ma w kontekście |
| **Zasoby** | Modele kosztują pieniądze i czas; kompilacja, sandboxy czy emulacja wymagają sprzętu → sprawdzamy tylko to, co naprawdę ważne |
| **Narzędzia, które mamy** | Lintery, type checkery, kompilatory, testy jednostkowe, środowisko deweloperskie, konta testowe, maszyny dla agentów |
| **Narzędzia, których potrzebujemy** | Gdy coś blokuje agentowi weryfikację, najpierw budujemy mu narzędzie (sekcja 12), np. środowisko testowe albo zdalną maszynę czy przeglądarkę |
| **Metryki** | Mają oddawać rzeczywistość – np. UI mierzymy w kodzie, bo LLM na zrzucie ekranu nie widzi szczegółów; przy zmianie w bazie patrzymy na historię mutacji rekordów |
| **Definicja sukcesu** | Bez niej agent idzie za daleko albo nie dość daleko – np. buduje feature flagi, backfille czy zabezpieczenia, które w tym produkcie nie mają sensu |
| **Definicja porażki** | Kiedy dobry jakościowo materiał dowodowy i tak oznacza porażkę – zależy od kontekstu, więc agent sam tego nie zgadnie |

**Przykład: dowód dla prywatności kanałów** (sekcje 2 i 8):

| | Przykład |
|---|---|
| Metryka | Liczba wzmianek o powodzie nieobecności w kanale zespołu i kanale z gośćmi – liczona w kodzie |
| Sukces | Każdy z trzech rodzajów kanałów dostaje właściwą ilość kontekstu |
| Porażka | Choć jedna wzmianka o wizycie u lekarza poza wiadomością prywatną, nawet gdy reszta odpowiedzi jest poprawna |

**Zasady ewaluacji:**

- **Co da się sprawdzić deterministycznie, sprawdzamy kodem** – chyba że mamy mocny powód, by robić inaczej.
- Ewaluacja jest droga do zbudowania i do powtarzania, więc część pracy to **wyciąganie ogólnych narzędzi i skilli**, które da się użyć ponownie.

> Ewaluacja to **warunki odbioru zapisane przed remontem**: inspektor wie z góry, co mierzy i kiedy odrzuca pracę – nie zgaduje na miejscu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent wie, co ma udowodnić, ale nie ma czym – nie uruchomi aplikacji, nie zaloguje się, nie przetestuje wdrożenia | **Narzędzia weryfikacji** (sekcja 12) – skill i CLI, którymi agent sam sprawdza swoją pracę |

---

<a id="s03e02-12-narzędzia-weryfikacji"></a>
### 12. Narzędzia weryfikacji

**Narzędzia weryfikacji to skille i CLI, którymi agent sam sprawdza swoją pracę tak, jak dawniej robił to programista – a agent rozbudowuje je, gdy trafia na przeszkodę.**

**Jak weryfikował programista i czego potrzebuje agent:**

| Programista przed agentami | Odpowiednik dla agenta |
|---|---|
| Testy jednostkowe i integracyjne, TDD | Te same testy w lokalnej bramce (sekcja 7) |
| Ręczne klikanie w aplikacji, uruchamianie komend | CLI do sterowania aplikacją (np. Control Kody) – nie tylko computer use |
| Skrypt seedujący bazę | Komenda, która ustawia aplikację w potrzebnym stanie |
| Storybook z komponentami | Mapa funkcji: gdzie jest kod, jak działa, jak to przetestować ręcznie |
| Sprawdzenie na stagingu | Testy na preview deploy konkretnego PR-a |

**Elementy weryfikacji w Kody:**

- **Control Kody** – skill i wbudowane CLI do weryfikacji (np. komendy `doctor`, `dev`, `login`, `request`); większość komend dopisali agenci.
- **Friction log** – miejsce, w którym agent zgłasza utrudnienie („trudno było to przetestować”); zgłoszenia zamieniają się w nowe funkcje CLI.
- **Mapa funkcji** (feature map) – opis, gdzie w kodzie są funkcje i jak je przetestować.
- **Oczekiwanie weryfikacji** – dokumentacja mówi wprost, że agent **ma** zweryfikować pracę, i jak to zrobić.

**Pętla friction logu:**

```
Agent (zadanie) ──weryfikuje pracę──► Control Kody (skill + CLI)
      │                                        ▲
      │ zgłasza: „trudno to przetestować”      │ dopisuje komendę
      ▼                                        │
Friction log ──── bierze zgłoszenie ────► Agent (poprawka)
```

**Weryfikacja zmiany krok po kroku:**

1. Lokalna bramka i testy jednostkowe.
2. Control Kody w lokalnej przeglądarce i przez CLI, na danych z seeda.
3. Otwarcie PR z opisem testów (sekcja 13).
4. Testy na preview deploy – agent z własnej maszyny sprawdza wdrożoną wersję.
5. Utrudnienia po drodze trafiają do friction logu.

> Narzędzia weryfikacji to **przyrządy pomiarowe ekipy**: bez poziomicy i miernika ekipa może tylko powiedzieć „chyba równo”.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zweryfikowana zmiana musi trafić do review w formie, którą człowiek i reviewer AI szybko zrozumieją, a nie jako lista zmienionych plików | **Pull request** (sekcja 13) – szablon, który zaczyna się od intencji |

---

<a id="s03e02-13-pull-request"></a>
### 13. Pull request

**Pull request to protokół odbioru pracy agenta według stałego szablonu – zaczyna się od intencji, a nie od listy zmian, żeby człowiek i reviewer AI od razu wiedzieli, po co zmiana powstała i ile ryzyka niesie.**

**Pola szablonu PR:**

| Pole | Co zawiera |
|---|---|
| **Intencja** | Cel zmiany: co chcemy osiągnąć i jaki ma być outcome |
| **Drzwi** | One-way door albo two-way door |
| **Cleanup** | Czy po zmianie trzeba coś posprzątać (zasada cleanup, sekcja 5) |
| **Co usunąć** | Co zniknie, gdy cleanup się skończy |
| **Dlaczego** | Co w intencji wymaga tej zmiany |
| **Podsumowanie** | Kilka krótkich punktów: co się zmieniło |
| **Powiązane issues** | `Closes`, `Fixes`, `Resolves` albo samo odwołanie |
| **Testy** | Jak zweryfikowano pracę (sekcja 12) |
| **Zmiany systemu** | Opcjonalne dla zmian nietrywialnych – w praktyce prawie zawsze (sekcja 14) |

**Drzwi i cleanup:**

- **Two-way door** – zmiana tania do odwrócenia (np. przeniesienie strony w inne miejsce).
- **One-way door** – zmiana droga do odwrócenia: dane zapisane w bazie, publiczny kontrakt API, migracja usuwająca dane → wysokie ryzyko, dokładniejsze review.
- **Cleanup** – agenci lubią rozbudowywać codebase, więc usuwanie musi być jawne; długą migrację śledzi issue na GitHubie, a osobny agent co tydzień szuka kodu do usunięcia.

**Przykład: opis prostego PR według szablonu** (zmniejszenie przycisku kopiowania):

```markdown
## Intencja
Przycisk kopiowania w bloku kodu ma mniej zasłaniać kod.

## Drzwi
Two-way door – łatwo odwrócić.

## Cleanup
Nie dotyczy.

## Dlaczego
Przycisk zasłaniał końcówki długich linii.

## Podsumowanie
- Przycisk kopiowania w bloku kodu jest o połowę mniejszy.

## Powiązane issues
Closes #812

## Testy
- Testy jednostkowe.
- Lokalna przeglądarka: blok kodu w czacie i w dokumentacji.
```

> Szablon PR to **protokół odbioru**: najpierw „po co i jakie ryzyko”, dopiero potem „co zrobiono” – reviewer wie, na co patrzeć.

| Ograniczenie | Rozwiązanie |
|---|---|
| Podsumowanie i diff mówią, co zmieniło się w kodzie, ale nie pokazują, co zmieniło się w systemie – przy dużej zmianie trzeba by i tak czytać kod | **Zmiany systemu** (sekcja 14) – mapa prymitywów, których dotyka zmiana, i przepływ zmiany |

---

<a id="s03e02-14-zmiany-systemu"></a>
### 14. Zmiany systemu

**Zmiany systemu to ostatnia część opisu PR, która pokazuje, jakie prymitywy (sekcja 6) zmiana dodaje, rozszerza, składa albo usuwa, z poziomem ryzyka i diagramem przepływu – dzięki niej robimy review systemu, a nie kodu.**

**Elementy zmian systemu:**

- **Prymitywy** – każdy z grupą z `primitives.yaml` i rodzajem zmiany.
- **Ryzyko** – np. wysokie, gdy zmiana dodaje prymityw albo jest one-way door.
- **Przepływ zmiany** – diagram sekwencji: kto co wywołuje.

**Przykład: zmiany systemu w PR o enablements** (ADR z sekcji 4):

```
Zmiany systemu · nowy prymityw · ryzyko: wysokie

  + enablements          identity   dodany
  ~ D1 app database      storage    rozszerzony – nowe tabele
  ○ RBAC                 identity   złożony (compose)
  ○ org access grants    identity   złożony (compose)
```

**Przykład: przepływ zmiany – migracja enablements** (diagram sekwencji z PR):

```
Admin (RBAC)                         Enablements
     │                                    │
     │──── migrate: dry run ─────────────►│
     │──── migrate: notify ──────────────►│
     │──── migrate: apply (auto-enable) ─►│
     │                                    │
```

**Review kodu a review systemu:**

| | Review kodu | Review systemu |
|---|---|---|
| Na co patrzymy | Linie w diffie | Prymitywy i przepływ |
| Pytanie | Czy kod jest poprawny? | Czy system daje użytkownikowi outcome, którego chcemy? |
| Kto sprawdza szczegóły | Człowiek | Testy, weryfikacja agenta (sekcja 12), reviewer AI |

> Z właściwymi prymitywami i systemem, który daje oczekiwany outcome, wystarczy **krótka rozmowa i jedna decyzja** – agenci zbudują właściwą rzecz za pierwszym razem.

---

<a id="s03e02-15-wnioski"></a>
### 15. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Przekładanie intencji | Gdy agent potrafi więcej niż my, mówimy mu **czego potrzebujemy, czym się kierować i jak udowodni wynik**, a nie jak ma to zrobić. |
| 2. Intencja | **Zasada z powodem** daje agentowi kierunek i pozwala mu obsłużyć sytuacje, których **reguła** nie przewidziała. |
| 3. Kontekst produktu | Z kodu agent zna tylko **obecny stan** – kierunek, decyzje i klocki produktu trzeba zapisać tak, żeby **sam je znalazł**. |
| 4. Kontekst produktu - ADR | **ADR** chroni przed podejmowaniem tej samej decyzji od nowa, a **warunek powrotu** mówi, kiedy ją zmienić. |
| 5. Kontekst produktu - Zasady | **Krótka zasada na osobnej stronie** usuwa powtarzający się problem (np. fallback zamiast cleanup) bez rosnącego archiwum. |
| 6. Kontekst produktu - Prymitywy | **Lista prymitywów z kodem i dokumentacją** sprawia, że agent **składa** zmianę z klocków zamiast pisać kolejną implementację. |
| 7. Kontekst produktu - AGENTS.md | **AGENTS.md to indeks do 20 linii**, a nie magazyn wiedzy – agent otwiera tylko to, czego potrzebuje. |
| 8. Porozumienie | Zamiast specyfikacji **porozumienie: zakres, outcome, granice i dowód**, wypracowane razem z agentem. |
| 9. Porozumienie - Widoczność systemu | **Wizualizacje, porównania, grafy i lab** pokazują, czego zmiana dotyka, **zanim zacznie się praca**. |
| 10. Porozumienie - Sterowanie agentem | **Oczywiste pytania, parafraza, dzielenie i scalanie, modele mentalne** wydobywają wiedzę modelu i kontekst. |
| 11. Ewaluacja | Bez **dowodu** porozumienie nic nie znaczy; co da się sprawdzić **deterministycznie**, sprawdzamy kodem. |
| 12. Narzędzia weryfikacji | Agent potrzebuje **własnych narzędzi weryfikacji**, które sam rozbudowuje przez **friction log**. |
| 13. Pull request | PR zaczyna się od **intencji i rodzaju drzwi**, a jawny **cleanup** nie pozwala codebase tylko rosnąć. |
| 14. Zmiany systemu | **Zmiany systemu** pozwalają robić **review systemu, a nie kodu**. |
| Całość | Agenci budują właściwą rzecz za pierwszym razem dzięki **systemowi** (intencja, kontekst, porozumienie, dowód), a nie dzięki **wielkiej specyfikacji**. |

---

<a id="s03e02-16-pytania"></a>
### 16. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Przekładanie intencji | Co mówimy agentowi zamiast instrukcji „jak”? | Czego potrzebujemy, jakimi zasadami ma się kierować i jak udowodni wynik |
| 1. Przekładanie intencji | Na co człowiek poświęca większość pracy z agentami? | Na opisywanie intencji i dawanie feedbacku |
| 1. Przekładanie intencji | Czy odpowiedzialność za wynik można oddać agentowi? | Nie – przełożenie wymagań biznesu na pracę agentów i odpowiedzialność zostają przy człowieku |
| 2. Intencja | Czym zasada różni się od reguły? | Reguła wyznacza jedną ścieżkę, zasada obszar, w którym agent sam wybiera najlepszą drogę |
| 2. Intencja | Po co podawać powód zasady? | Agent widzi szerszy obraz i sam dopasowuje się do granic, których nie wypisaliśmy (np. goście w kanale) |
| 3. Kontekst produktu | Czego agent nie wyczyta z kodu? | Kierunku produktu, wcześniejszych decyzji, planów zespołu i celów biznesowych |
| 3. Kontekst produktu | Jakie elementy składają się na kontekst produktu? | ADR, zasady, prymitywy i AGENTS.md jako indeks do nich |
| 4. Kontekst produktu - ADR | Czym jest ADR? | Krótkim zapisem decyzji: kontekst, decyzja, konsekwencje i warunek powrotu |
| 4. Kontekst produktu - ADR | Po co w ADR warunek powrotu? | Żeby decyzja nie była święta – mówi, kiedy do niej wrócić |
| 4. Kontekst produktu - ADR | Kiedy ADR-y mogą szkodzić? | Przy bardzo dużej skali rosnące archiwum rozprasza agentów |
| 5. Kontekst produktu - Zasady | Jak zapisać zasadę w repozytorium? | Jedna zasada na krótkiej stronie, wąska, z linkami do powiązanej dokumentacji |
| 5. Kontekst produktu - Zasady | Jaki problem usuwa zasada cleanup? | Agent nie zostawia starego mechanizmu „na wszelki wypadek” – migracja kończy się usunięciem starego |
| 5. Kontekst produktu - Zasady | ADR czy zasady? | ADR dla dużych decyzji w ich kontekście, zasady dla problemów, które wracają w wielu zadaniach |
| 6. Kontekst produktu - Prymitywy | Czym jest prymityw? | Ogólnym klockiem systemu, z którego agent składa zmiany zamiast pisać nową implementację |
| 6. Kontekst produktu - Prymitywy | Co zawiera wpis w liście prymitywów? | Nazwę, grupę, cel oraz linki do kodu i dokumentacji |
| 6. Kontekst produktu - Prymitywy | Co zrobić z prawie identycznymi prymitywami? | Połączyć je albo dać im wspólnego rodzica (np. `credentials`), chyba że osobne są prostsze |
| 7. Kontekst produktu - AGENTS.md | Co powinien zawierać AGENTS.md? | Czym jest projekt, lokalną bramkę i linki do reszty dokumentacji |
| 7. Kontekst produktu - AGENTS.md | Jak pilnować, żeby AGENTS.md nie urósł? | Sprawdzenie w CI, które odrzuca plik dłuższy niż 20 linii |
| 8. Porozumienie | Czym porozumienie różni się od specyfikacji? | Opisuje zakres, outcome, granice i dowód, a nie kroki; powstaje razem z agentem |
| 8. Porozumienie | Czego szukamy, wypracowując porozumienie? | Ślepych punktów, edge case'ów, second-order effects i ukrytych okazji |
| 9. Porozumienie - Widoczność systemu | Jakie są formy widoczności systemu? | Wizualizacje, porównania, grafy i diagramy, lab |
| 9. Porozumienie - Widoczność systemu | Czym lab różni się od wizualizacji? | W labie doświadczamy wyniku i iterujemy w sekundach, a agent czyta jego artefakty |
| 10. Porozumienie - Sterowanie agentem | Jakie techniki sterowania agentem pomagają w porozumieniu? | Oczywiste pytania, parafraza, dzielenie i scalanie, modele mentalne |
| 10. Porozumienie - Sterowanie agentem | Po co pytać agenta o rzeczy, które znamy? | Żeby wiedza trafiła do wątku; potem subagenty wchodzą głębiej |
| 11. Ewaluacja | Co trzeba ustalić, projektując dowód? | Możliwości i ograniczenia modeli, zasoby, narzędzia, metryki, definicję sukcesu i porażki |
| 11. Ewaluacja | Dlaczego LLM nie wystarczy do oceny UI ze zrzutu ekranu? | Nie widzi szczegółów – pomiary trzeba robić w kodzie |
| 11. Ewaluacja | Po co definicja sukcesu? | Bez niej agent idzie za daleko (np. zbędne feature flagi) albo nie dość daleko |
| 12. Narzędzia weryfikacji | Jakie narzędzia weryfikacji potrzebuje agent? | Odpowiedniki tego, czego używał programista: testy, CLI do sterowania aplikacją, seed bazy, mapę funkcji, testy na preview deploy |
| 12. Narzędzia weryfikacji | Czym jest friction log? | Miejscem, w którym agent zgłasza utrudnienia; zgłoszenia zamieniają się w poprawki narzędzi |
| 13. Pull request | Od czego zaczyna się opis PR? | Od intencji – po co zmiana i jaki outcome |
| 13. Pull request | Czym różni się one-way door od two-way door? | One-way door drogo odwrócić (dane, publiczne API, migracja usuwająca dane), two-way door – tanio |
| 13. Pull request | Po co w PR pole cleanup? | Żeby usuwanie starego kodu było jawne i codebase nie rósł bez końca |
| 14. Zmiany systemu | Co pokazują zmiany systemu w PR? | Prymitywy dodane, rozszerzone, złożone lub usunięte, ryzyko i diagram przepływu |
| 14. Zmiany systemu | Dlaczego zmiany systemu ułatwiają review? | Człowiek ocenia system i outcome, a szczegóły kodu sprawdzają testy i reviewerzy AI |

---

<a id="s03e03"></a>
## S03E03 – AI-native rozwój produktu


<a id="s03e03-opis"></a>
### Opis

**Cel wykładu:** zrozumieć, jak zbudować system, w którym agenci sami utrzymują swoją wiedzę i narzędzia, a ich pracę sprawdza proces zamiast człowieka czytającego kod – żeby produkt rozwijał się szybko bez utraty jakości.

> AI-native rozwój produktu to **prowadzenie restauracji zamiast gotowania**. Kucharze dostają **zeszyt z notatkami o każdym daniu**, który sami poprawiają (mapa funkcji i jej utrzymanie, sekcje 1–3). Nowe danie ustalamy w **rozmowie z szefem kuchni, który zna całe menu** (planowanie, sekcja 4). Sami nie stoimy przy garach, tylko **organizujemy kuchnię**: poznajemy nowe kuchnie świata na tyle, żeby ocenić danie, układamy pracę, wybieramy dostawców i ustalamy grafik sprzątania (wykonanie, sekcje 5–9). Kuchnia dostaje **podgląd sali i opinie gości** (feedback, sekcja 10), a każde danie przechodzi przez **wydawkę**, gdzie kucharz pokazuje talerz, kilku kontrolerów i sztywne normy sprawdzają go przed podaniem (bramka PR, sekcje 11–16).

---

<a id="s03e03-słownik-pojęć"></a>
### Słownik pojęć

1. **Meta-workflow** – workflow, który nie wykonuje pracy nad produktem, tylko utrzymuje i ulepsza system, w którym pracują agenci (wiedzę, skille, narzędzia) – sekcje 1 i 3.
2. **Mapa funkcji** (feature map) – zestaw krótkich dokumentów o funkcjach produktu: rola, jak do niej dotrzeć, jak ją zweryfikować i o czym pamiętać – sekcja 2.
3. **Harmonogram / trigger** – uruchamianie agenta cyklicznie (np. codziennie) albo zdarzeniem (np. nowy błąd w Sentry) – sekcje 3 i 9.
4. **Agent w tle** (background agent) – agent, który pracuje poza głównym wątkiem rozmowy, często w chmurze, i oddaje wynik, gdy skończy – sekcje 3, 4 i 9.
5. **Plan** – krótki dokument, który mówi, co ma powstać i jak wynik zostanie udowodniony, a nie jak to zrobić – sekcja 4.
6. **Dowód** – materiał, którym agent pokazuje, że wynik jest dobry (S03E02); w planie ustalony z góry (sekcja 4), w PR dołączony przez agenta (sekcja 12).
7. **Poziom zaufania** – jak bardzo polegamy na systemie agentów; decyduje, w które etapy się angażujemy (sekcja 4) i które zmiany agent merguje sam (sekcja 16).
8. **Sandbox** – odizolowane środowisko deweloperskie, w którym agent swobodnie steruje aplikacją – sekcja 10.
9. **Friction log** – miejsce, w którym agent zgłasza utrudnienia w pracy; zgłoszenia zamieniają się w nowe funkcje narzędzi (S03E02) – sekcje 10 i 16.
10. **Blast radius** – zasięg szkód, które może wyrządzić błąd, który przeszedł bramkę PR; jego ograniczanie to trzeci filar (sekcja 11).
11. **Preview environment** – środowisko podobne do produkcji, wdrażane osobno dla każdego PR i usuwane po jego zamknięciu – sekcja 12.
12. **Prymityw** – ogólny klocek systemu (UI, backend, model danych), z którego agent składa zmiany (S03E02) – sekcja 13.
13. **Reviewer AI** – agent inny niż agent implementujący, który recenzuje PR – sekcja 14.
14. **Kontrola deterministyczna** – sprawdzenie wykonywane kodem, które za każdym razem daje ten sam wynik (testy, lintery, type checking, własne reguły) – sekcja 15.
15. **Polityka ryzyka** – reguła, która na podstawie poziomu ryzyka zmiany mówi, czy agent może zmergować PR sam – sekcja 16.
16. **Progressive disclosure** – podawanie agentowi kontekstu porcjami, tylko na bieżący krok, zamiast całości z góry – sekcja 16.

---

<a id="s03e03-1-ai-native-rozwój-produktu"></a>
### 1. AI-native rozwój produktu

**AI-native rozwój produktu to budowanie systemu, w którym agenci nie tylko wykonują pracę nad produktem, ale też sami utrzymują swoją wiedzę i narzędzia – system leczy się sam, wychodzi z problemów i z czasem staje się lepszy.**

**Dlaczego sama praca z agentami nie wystarcza:**

- Agenci radzą sobie z projektami greenfield i brownfield prawie od razu, ale **szybkość razem z jakością i zgodnością z potrzebami biznesu** wymaga dodatkowej pracy.
- Agent przy każdym zadaniu **eksploruje system od zera**, a z porażek **nie zostawia śladu ani notatek**, jeśli nie zbudujemy mu na to workflow.
- System z czasem się **przeładowuje**: część narzędzi przestaje być potrzebna, a stare dokumenty stają się szumem.
- Agenci często trafiają na **te same problemy** – tak jak my, potrzebują sposobu, żeby zapamiętać rozwiązanie: zbudować albo poprawić skill lub narzędzie.

**Elementy AI-native rozwoju produktu według faz pracy:**

| Faza | Element | Pytanie |
|---|---|---|
| Eksploracja | **Mapa funkcji** (sekcja 2) | Co agent musi wiedzieć o funkcjach, a czego nie wyczyta z kodu? |
| Eksploracja | **Utrzymanie mapy funkcji** (sekcja 3) | Jak sprawić, żeby mapa nie zestarzała się w szybko zmieniającym się systemie? |
| Planowanie | **Planowanie** (sekcja 4) | Jak zamienić krótką prośbę w dobry plan? |
| Wykonanie | **Wykonanie** (sekcje 5–9) | Co zostaje człowiekowi, gdy kod piszą i recenzują agenci? |
| Feedback | **Feedback** (sekcja 10) | Skąd agent wie, jak działa system i czy jego praca jest dobra? |
| Feedback | **Bramka PR** (sekcje 11–16) | Jak złapać błędy agentów przed produkcją bez czytania kodu? |

**Zasady budowania AI-native produktu:**

- **Meta-workflow** – oprócz workflow, które robią pracę nad produktem, budujemy workflow, które utrzymują sam system: dodają, poprawiają i usuwają wiedzę, skille i narzędzia.
- **Zaczynamy od małego** – zbudowanie wszystkiego zajmuje czas, a docelowy kształt systemu nie jest z góry znany.

> **Brak dokumentu jest lepszy niż zły dokument.**

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent przy każdym zadaniu eksploruje system od zera, jakby robił to pierwszy raz, i nie zostawia notatek dla kolejnego agenta | **Mapa funkcji** (sekcja 2) – trwały opis funkcji, z którego korzysta każdy kolejny agent |

---

<a id="s03e03-2-mapa-funkcji"></a>
### 2. Mapa funkcji

**Mapa funkcji to zestaw krótkich dokumentów, po jednym na funkcję produktu, które opisują jej rolę, drogę do niej, sposób weryfikacji i to, o czym trzeba pamiętać – czyli kontekst, którego agent nie wyczyta z samego kodu.**

**Co agent znajdzie w kodzie, a co musi dać mu mapa funkcji:**

| Źródło | Co zawiera |
|---|---|
| Kod | Routing, komponenty, układ folderów – agent znajdzie to sam, więc nie trafia to do mapy |
| Mapa funkcji | Jak dotrzeć do funkcji, jak ją zweryfikować, o czym pamiętać – tego z kodu nie widać |

**Części dokumentu mapy funkcji:**

| Część | Na jakie pytanie odpowiada |
|---|---|
| **Rola** | Po co funkcja istnieje? |
| **Jak tam dotrzeć** | Jak wejść w interakcję z funkcją – w aplikacji i w systemach zewnętrznych? |
| **Jak zweryfikować** | Jak sprawdzić, że funkcja działa? |
| **O czym pamiętać** | Jakie nieoczywiste powiązania ma z innymi funkcjami? |

- **O czym pamiętać** to najcenniejsza część – w systemie produkcyjnym zmiana jednej funkcji często ma nieoczywisty wpływ na inną.
- Mapa obejmuje też **systemy zewnętrzne**: zdalne repozytoria, issue trackery, kanały komunikacji i infrastrukturę.
- Mapa poprawia nie tylko eksplorację, ale też **implementację i weryfikację** funkcji.

**Rola człowieka przy mapie funkcji:**

- **Tworzenie i poprawianie skilli**, które generują i utrzymują mapę (np. skille weryfikacji Lauren Tan, uruchamiane codziennie przez Cursor Cloud Agents).
- **Inicjalizacja mapy** – początkowy kształt decyduje o tym, jak mapa jest niezawodna i przydatna, i jak agenci będą ją później poprawiać.

**Przykład: agent naprawia błąd z pomocą mapy funkcji** (odtwarzacz muzyki):

1. Zadanie: „Błąd: po edycji playlisty shuffle odtwarza ten sam utwór dwa razy”.
2. Agent otwiera `playlist.md` i czyta: „Edycja playlisty przebudowuje kolejkę”.
3. Idzie za tym powiązaniem do `queue.md`; nie otwiera `player.md` ani `offline.md`.
4. Odtwarza błąd i znajduje przyczynę w kolejce: kolejność shuffle jest cache'owana.
5. Naprawia błąd w kolejce, a nie tylko w playliście.
6. Dopisuje do `queue.md` w części „O czym pamiętać”: „Kolejność shuffle jest cache'owana”.

**Przykład: dokument mapy funkcji po naprawie** (plik `queue.md`, treść przykładowa):

```markdown
# Kolejka

## Rola
Kolejność utworów do odtworzenia, także w trybie shuffle.

## Jak tam dotrzeć
Odtwarzacz → przycisk „Kolejka”.

## Jak zweryfikować
Dodaj trzy utwory, włącz shuffle i sprawdź, że żaden się nie powtarza.

## O czym pamiętać
- Edycja playlisty przebudowuje kolejkę (playlist.md).
- Kolejność shuffle jest cache'owana.          ← dopisane przez agenta (krok 6)
```

> Mapa funkcji to **notatki doświadczonego kolegi**: nie mówią, gdzie leży kod, tylko „uważaj, jak ruszysz to, zmieni się też tamto”.

| Ograniczenie | Rozwiązanie |
|---|---|
| W szybko zmieniającym się systemie mapa szybko się starzeje i zamiast pomagać, myli agenta | **Utrzymanie mapy funkcji** (sekcja 3) – agent w tle regularnie dodaje, zmienia i usuwa wpisy |

---

<a id="s03e03-3-utrzymanie-mapy-funkcji"></a>
### 3. Utrzymanie mapy funkcji

**Utrzymanie mapy funkcji to meta-workflow, w którym agent w tle według harmonogramu albo triggera dodaje, zmienia i usuwa (archiwizuje) wpisy mapy – człowiek ustala tylko zasady, zakres i moment uruchomienia, a resztę agent ustala sam.**

**Podział pracy przy utrzymaniu mapy funkcji:**

| Kto | Co ustala |
|---|---|
| Człowiek | **Zasady** (czym się kierować), **zakres** (które obszary) i **harmonogram lub trigger** (kiedy) |
| Agent | Obecny stan mapy i to, co w niej poprawić – tego nie znamy z góry |

**Operacje utrzymania mapy funkcji:**

| Operacja | Kiedy |
|---|---|
| **Dodać** | Nowa funkcja albo nowe nieoczywiste powiązanie między funkcjami |
| **Zmienić** | Funkcja działa inaczej, niż mówi wpis |
| **Usunąć (zarchiwizować)** | Funkcji już nie ma albo wpis stał się szumem |

**Zasady utrzymania mapy funkcji:**

- **Najpierw sprzątanie** – większość agentów w tle, którzy utrzymują system, powinna skupić się na usuwaniu tego, co już niepotrzebne, a nie na dopisywaniu.
- **Historia działań** – agent ma dostęp do zapisu swoich wcześniejszych działań, więc nie powtarza błędów, a system naprawdę „się uczy”.
- **Raport zawsze** – agent komunikuje się z nami nie tylko w razie problemu, ale po każdym przebiegu, wizualnym artefaktem, w którym szybko widać zmiany i problemy.

**Cykl utrzymania mapy funkcji:**

1. Harmonogram (np. codziennie) albo trigger uruchamia agenta w tle.
2. Agent czyta zasady, zakres i historię swoich działań.
3. Porównuje mapę z obecnym stanem systemu.
4. Dodaje, zmienia albo archiwizuje wpisy.
5. Zapisuje swoje działania w historii.
6. Oddaje nam wizualny artefakt ze zmianami.

> Mapa bez utrzymania to **stary plan miasta**: im pewniej z niego korzystamy, tym częściej trafiamy w ślepą uliczkę.

| Ograniczenie | Rozwiązanie |
|---|---|
| Mapa jest aktualna, ale sama nie zamienia krótkiej prośby o zmianę w plan, który obejmie wszystkie powiązane funkcje | **Planowanie** (sekcja 4) – rozmowa z agentem, który zna mapę, i agenci w tle, którzy dopracowują plan |

---

<a id="s03e03-4-planowanie"></a>
### 4. Planowanie

**Planowanie to rozmowa z agentem, który zna mapę funkcji, zakończona krótkim planem: co ma powstać i jak wynik zostanie udowodniony, a nie jak to zrobić.**

**Przykład: rozmowa o nowej funkcji** (odtwarzacz muzyki, treść przykładowa):

```
Ja:    Dodajmy crossfade między utworami. Ma działać też z moimi pobranymi.
Agent: Crossfade dotyka trzech funkcji: odtwarzacza (player.md), kolejki (queue.md)
       i trybu offline (offline.md). Utwór offline nie ma preloadu, więc kolejka
       musi przygotować go wcześniej. Zacznijmy od kolejki.
Ja:    OK, zaplanuj to.
```

- Wystarczy krótka wzmianka o funkcji – agent sam łączy ją ze wszystkim, co potrzebne, więc **nie trzymamy wszystkiego w głowie**.
- Proces z czasem się poprawia, bo mapa funkcji i reszta kontekstu są coraz lepsze.

**Role w planowaniu:**

| Kto | Co robi |
|---|---|
| **Wątek główny** | Zostaje skupiony na najważniejszych sprawach i interaktywny |
| **Agenci w tle** | Eksplorują system, robią research, aktualizują grafy, wizualizacje i lab (S03E02); szukają edge case'ów i iterują plan |
| **Człowiek** | Podejmuje ostateczną decyzję |

**Przepływ: planowanie z agentami w tle** (wątek główny = my i agent prowadzący rozmowę):

```
Wątek główny ──uruchamia──┬──► Explore ─────┐
      ▲                   ├──► Research ────┼──► Wspólne notatki ──► Plan v1 → v2 → v3
      │                   └──► Visualize ───┘                                │
      └───────────────────── plan do decyzji człowieka ──────────────────────┘
```

**Cechy dobrego planu:**

- Opisuje, **co** ma powstać i **jak wynik zostanie udowodniony**, a nie jak to zrobić.
- Jest **krótki**; może odsyłać do innych plików.
- Daje **szybkie pętle feedbacku**, dopóki system nie poradzi sobie z dłuższymi zadaniami bez nadzoru.
- **Wzmacnia naszą wiedzę i osąd** – taki plan trudno byłoby nam przygotować nawet w bezpośredniej rozmowie z AI.

**Przykład: plan po trzech iteracjach** (plan v3, treść przykładowa):

```markdown
# Crossfade między utworami
Co: płynne przejście między utworami, maksymalnie 8 s, także dla utworów offline.
Dowód: przejście bez ciszy i bez powtórzeń, online i offline; nagranie przejścia.
Zależności: queue.md → player.md; offline.md (brak preloadu).
Decyzja: zatwierdzone, maksymalny fade 8 s.
```

- **Poziom zaufania** – razem z rodzajem funkcji decyduje, w które etapy (planowanie, wykonanie, review) się angażujemy.

> Agent, który zna mapę funkcji, to **kolega, który od lat pracuje przy projekcie**: wystarczy wspomnieć „pobrane”, a sam przypomni o braku preloadu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Plan jest zatwierdzony, a kod piszą, czytają i recenzują agenci – nie wiadomo, co w wykonaniu zostaje człowiekowi | **Wykonanie** (sekcja 5) – cztery obszary, za które nadal odpowiada człowiek |

---

<a id="s03e03-5-wykonanie"></a>
### 5. Wykonanie

**Wykonanie w AI-native rozwoju produktu to etap, w którym kod piszą, czytają i coraz częściej recenzują agenci, a agenci zarządzają innymi agentami – człowiekowi zostają cztery obszary: research, struktura, ekosystem i harmonogramy.**

**Obszary człowieka w wykonaniu:**

| Obszar | Pytanie | Sekcja |
|---|---|---|
| **Research** | Jak daleko wchodzić w nieznane technologie i dziedziny? | Sekcja 6 |
| **Struktura** | Jak zorganizować system, żeby agenci wiedzieli, co robić, i mogli to zrobić? | Sekcja 7 |
| **Ekosystem** | Z jakich usług zewnętrznych złożyć produkt? | Sekcja 8 |
| **Harmonogramy** | Co ma działać cyklicznie, gdy pracuje wielu agentów naraz? | Sekcja 9 |

- Obszary idą od tego, **co musimy wiedzieć** (research), przez to, **jak organizujemy system** (struktura), do tego, **z czego się składa** (ekosystem) i **co w nim działa cyklicznie** (harmonogramy).

> Nie gotujemy – **prowadzimy kuchnię**.

---

<a id="s03e03-6-wykonanie---research"></a>
### 6. Wykonanie - Research

**Research w wykonaniu to eksploracja z AI technologii i dziedzin spoza naszych kompetencji – bariery (np. Rust dla programisty JavaScript, Three.js, programowanie funkcyjne) prawie zniknęły, ale wchodzimy tylko do granicy, do której potrafimy jeszcze zweryfikować wynik.**

**Strefy researchu z AI** (od środka na zewnątrz):

| Strefa | Co w niej jest |
|---|---|
| **Nasze kompetencje** | To, co już znamy |
| **Zasięg bez AI** | To, czego nauczymy się w rozsądnym czasie |
| **Strefa eksplorowana z AI** | Dokumentacja produktu, mapa codebase, rynek, ograniczenia, wcześniejsze decyzje, konwencje – aż do granicy weryfikacji |
| **Poza naszym osądem** | Wyniki, których nie potrafimy sprawdzić – agent tam sięga, ale nie powinniśmy na nich polegać |

**Sprawdziany granicy weryfikacji:**

- Czy umiem to wyjaśnić własnymi słowami?
- Czy umiem powiedzieć, jak to sprawdzić?
- Czy niezależne eksploracje dają ten sam wynik?
- Czy podpisałbym się pod tym?

**Zasady researchu z AI:**

- To, że AI prawie bezbłędnie używa każdego narzędzia, **nie zwalnia nas z rozumienia**, jak ono działa – wręcz przeciwnie.
- Nie uczymy się wszystkiego: schodzimy do poziomu, który wystarcza, i **uczymy się rozpoznawać ten poziom**.
- Budujemy narzędzia i workflow, które pomagają w researchu i w sprawdzaniu jego wyników.

> Idziemy tak daleko, **jak potrafimy jeszcze sprawdzić**, a nie tak daleko, jak sięga agent.

| Ograniczenie | Rozwiązanie |
|---|---|
| Rozumiemy wynik na tyle, żeby go ocenić, ale każde pytanie agentów i tak wraca do nas | **Struktura** (sekcja 7) – system, w którym agenci sami wiedzą, co robić, i mogą to zrobić |

---

<a id="s03e03-7-wykonanie---struktura"></a>
### 7. Wykonanie - Struktura

**Struktura w wykonaniu to organizowanie systemu, w którym pracują agenci – procesów, harmonogramów i wydajności oraz mechanizmów obserwowalności, stabilności i ulepszania – na meta-poziomie: nie mówimy agentom, co robić, tylko dbamy, żeby wiedzieli, co robić, i mogli to zrobić.**

- Architektura, dokumentacja, usługi zewnętrzne i infrastruktura **zostają** – ale pracę przy nich wykonują agenci, a my organizujemy system.
- **Lead agent** – agent, który dostaje od nas intencję i feedback, a zadania deleguje kolejnym agentom.

**Bezpośrednie zarządzanie agentami a organizowanie systemu:**

| | Bezpośrednie zarządzanie agentami | Organizowanie systemu |
|---|---|---|
| Rola człowieka | Rozdziela zadania każdemu agentowi | Organizuje procesy, harmonogramy i wydajność; dba o obserwowalność, stabilność i ulepszanie |
| Pytania agentów | Każde wraca do człowieka | Agent znajduje odpowiedź w systemie |
| Na czym polegają agenci | Na człowieku | Na systemie: wiedzą, co robić, i mogą to zrobić |
| Skala | Kończy się na uwadze człowieka | Lead agent deleguje do kolejnych agentów |

**Domyślna odpowiedź na problem:**

| Sposób pracy | Co robimy, gdy pojawia się problem |
|---|---|
| Przed AI | Naprawiamy sami |
| Bezpośrednia praca z agentem | Mówimy agentowi, żeby naprawił |
| AI-native | Sprawiamy, że agent **sam dostrzeże problem i umie na niego odpowiedzieć** |

**Pętla organizowania systemu:**

1. Człowiek organizuje system: procesy, harmonogramy, wydajność, obserwowalność, stabilność, ulepszanie.
2. Człowiek daje lead agentowi intencję i feedback.
3. Lead agent deleguje zadania kolejnym agentom.
4. Agenci korzystają z systemu: wiedzą, co robić, i mają czym to zrobić.
5. Agenci oddają dowody do obserwowalności i dopisują do systemu nowe narzędzia i skille.

> Szef kuchni nie odpowiada na każde pytanie kucharzy – **układa kuchnię tak, żeby pytań było mało**.

| Ograniczenie | Rozwiązanie |
|---|---|
| System obejmuje usługi zewnętrzne, a wybieramy je według tego, co znamy, a nie według tego, co najlepsze dla produktu | **Ekosystem** (sekcja 8) – agenci poznają za nas nowe platformy i porównują opcje |

---

<a id="s03e03-8-wykonanie---ekosystem"></a>
### 8. Wykonanie - Ekosystem

**Ekosystem w wykonaniu to dobór usług zewnętrznych, z których składa się produkt – z agentami wybieramy najlepszą usługę do każdego zadania, a nie tę, którą już znamy.**

**Wybór usługi przed AI i z agentami** (przykład: observability):

| | Przed AI | Z agentami |
|---|---|---|
| Kryterium | Znajomość – znamy Axiom, więc wybieramy Axiom, nawet gdy Datadog albo Better Stack mają lepsze funkcje | Możliwości biznesowe i czynniki organizacyjne |
| Poznanie nowej platformy | Wysiłek, którego rzadko się podejmujemy | Raport w godzinę: porównanie opcji, mapa architektury i nakład pracy, dopasowane do nas |
| Wymiana usługi | Droga | Prosta – zwłaszcza przy prostych integracjach |

**Zasady ekosystemu:**

- **Najlepsza usługa do każdego zadania** – decyduje biznes i organizacja, a nie osobiste preferencje czy doświadczenie.
- **Nie budujemy tego, co jest gotowe** – mimo że da się wygenerować spersonalizowane oprogramowanie.
- **Głęboka integracja** – agenci budują integracje, które w pełni wykorzystują możliwości usługi.
- **Proste integracje** – dobre decyzje architektoniczne sprawiają, że wymiana usługi jest łatwa.

**Przykład: stack MEGA** (mega.dev i MEGA HQ):

| Część | Platforma | Usługi |
|---|---|---|
| MEGA HQ – lekcje, wyzwania, serwer MCP | Cloudflare | Airtable, Resend |
| mega.dev – strona, konta, ocena | Vercel, Next.js | OpenRouter, Cloudinary, Stripe, Postmark, Sentry |
| Treść lekcji | GitHub, build Astro | Trafia do MEGA HQ przy wdrożeniu |

> Usługę wybieramy jak **dostawcę do restauracji**: najlepszego do danego produktu, a nie tego, którego znamy od lat.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wielu agentów pracuje naraz i uruchamia testy, kompilatory i sandboxy – kończą się zasoby, a system i jego usługi trzeba stale pilnować | **Harmonogramy** (sekcja 9) – cykliczne sprzątanie, monitoring i praca nad produktem |

---

<a id="s03e03-9-wykonanie---harmonogramy"></a>
### 9. Wykonanie - Harmonogramy

**Harmonogramy w wykonaniu to cykliczne zadania agentów, które optymalizują zasoby, monitorują system i wykonują pracę nad produktem – dobrze ustawione robią realną różnicę, a nawet dają przewagę konkurencyjną.**

**Rodzaje harmonogramów:**

| Rodzaj | Co robi | Przykłady |
|---|---|---|
| **Optymalizacja zasobów** | Utrzymuje CPU, GPU, RAM i dysk w normie | Pruning co noc, zatrzymywanie starych procesów co godzinę, kolejka kompilacji |
| **Monitoring** | Szuka anomalii, nietypowych zachowań użytkowników i problemów bezpieczeństwa | Skill `security-audit`, Sentry, który zgłasza problemy wprost agentom |
| **Praca nad produktem** | Rozwiązuje issues, naprawia błędy, recenzuje funkcje, refaktoryzuje | Zwykle w chmurze, niezależnie od czyjegokolwiek komputera |

**Optymalizacja zasobów krok po kroku:**

1. Zauważamy, że kończą się zasoby – narzędzia nie powstały z myślą o wielu agentach, więc nawet 128 GB RAM nie wystarcza.
2. Prosimy agentów o **audyt**, który znajduje wąskie gardła.
3. Wdrażamy jednorazowe poprawki, które znalazł audyt.
4. Resztę obsługuje harmonogram: pruning, wyszukiwanie starych procesów i pozostałości.
5. Najcięższe procesy (np. kompilację) obsługujemy **kolejką albo throttlingiem**.
6. Gdy optymalizacja nie wystarcza – **cloud agents** zamiast nowego sprzętu: mniej elastyczne niż VPS czy własna maszyna, ale dobrze się skalują.

**Skutki harmonogramów zasobów** (kształt przykładowy, nie pomiary):

| Zasób | Bez harmonogramów | Z harmonogramami |
|---|---|---|
| RAM w ciągu dnia | Pozostałe procesy co godzinę podnoszą bazę; po południu swap, awarie i wolni agenci | Zatrzymywanie starych procesów co godzinę trzyma bazę na stałym poziomie |
| Dysk w ciągu tygodnia | Zajętość rośnie schodkami aż do pełnego dysku w piątek | Pruning co noc wraca do tego samego niskiego poziomu |
| 6 kompilacji w godzinie | Wszystkie naraz – jeden wysoki szczyt | Kolejka po 2 naraz – praca rozłożona na godzinę |

- **Bezpieczeństwo** – monitoring to dziś krytyczna część systemu: atakują nie proste boty, które łatwo odeprzeć, tylko **dynamiczni agenci**, którzy szukają drogi do systemu.

> Najpierw **sprzątanie według harmonogramu i kolejka na szczyty**, dopiero potem nowy sprzęt.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci pracują bez przerwy, ale bez danych z działającego systemu nie wiedzą, jak on działa ani czy ich praca jest dobra | **Feedback** (sekcja 10) – system przebudowany tak, żeby dawał agentom dane |

---

<a id="s03e03-10-feedback"></a>
### 10. Feedback

**Feedback to dane o działającym systemie, które agent dostaje w czasie rzeczywistym – z sandboxa, w którym steruje aplikacją, i z produkcji, którą tylko czyta – a system trzeba przebudować tak, żeby je dawał, nie dla nas, tylko dla agentów.**

**Źródła feedbacku dla agenta:**

| Miejsce | Co robi agent | Przykłady |
|---|---|---|
| Sandbox (development) | Steruje aplikacją | Klikanie, wpisywanie, logowanie |
| Sandbox (development) | Obserwuje aplikację | Zrzuty ekranu, logi, nagrania |
| Sandbox (development) | Dołącza dowód | Stan przed i po, zaliczone sprawdzenia |
| Produkcja (tylko odczyt) | Czyta sygnały | Logi i błędy, session replays, feedback użytkowników |

**Przepływ: skąd agent bierze feedback:**

```
Agent ◄──steruje, obserwuje──► Sandbox (development) ──wdrożenie──► Produkcja (tylko odczyt)
  ▲                                                                     │
  └───────────────────────── czyta sygnały z produkcji ─────────────────┘
```

**Budowa feedbacku krok po kroku:**

1. Decydujemy, jakich informacji potrzebują agenci.
2. Przebudowujemy albo rozszerzamy system, żeby je dawał – to dużo więcej niż prosty logger, więc musi być priorytetem.
3. Zaczynamy od małego – trudno z góry powiedzieć, czego dokładnie potrzeba, zarówno w istniejącym systemie, jak i w nowym.
4. Ustawiamy harmonogramy (sekcja 9), żeby agenci utrzymywali te narzędzia i poprawiali je na podstawie logów.

**Feedback w całym systemie:**

- Interaktywne środowisko bogate w dane **rzadko istnieje** w oprogramowaniu – zwykle trzeba je zbudować.
- Feedback to **fundament całego systemu**: buduje zaufanie i pozwala agentom niezawodnie weryfikować swoją pracę.
- Utrudnienia w weryfikacji agent zgłasza do **friction logu**, a z nich powstają nowe funkcje narzędzi.

> Agent bez feedbacku to **kucharz bez smaku i bez widoku na salę**: gotuje według przepisu i nie wie, czy goście jedzą.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent ma dane i potrafi sprawdzić swoją pracę, ale ktoś musi zdecydować, czy zmiana może trafić na produkcję – a człowiek nie przeczyta każdej zmiany | **Bramka PR** (sekcja 11) – proces, który łapie błędy przed produkcją bez czytania kodu |

---

<a id="s03e03-11-bramka-pr"></a>
### 11. Bramka PR

**Bramka PR to pull request jako miejsce, w którym błędy agentów zostają złapane przed produkcją: agent udowadnia swoją pracę, inni agenci i kontrola deterministyczna ją sprawdzają, a merge zależy od ryzyka – więc człowiek nie musi czytać kodu.**

**Trzy filary projektu na autopilocie:**

| Filar | Cel | Gdzie |
|---|---|---|
| 1. Dobry PR | Jakościowe wejście: intencja, kontekst produktu, porozumienie | S03E02 |
| 2. Bramka PR | Złapać błędy przed produkcją | Sekcje 11–16 |
| 3. Mały blast radius | Ograniczyć szkody błędów, które przeszły bramkę | Poza tą lekcją |

- Błędy zdarzają się i ludziom, i agentom – bramkę projektujemy, **zakładając je z góry**.
- **Agent implementujący** – agent, który napisał zmianę i otworzył PR; odpowiada na review i poprawia PR.

**Elementy bramki PR:**

| Element | Kto sprawdza | Co daje | Sekcja |
|---|---|---|---|
| **Dowód** | Agent implementujący | Zrzuty ekranu, nagrania, sprawdzenie na preview environment | Sekcja 12 |
| **Zmiany systemu** | Agent implementujący | Klasyfikacja prymitywów i ryzyka zmiany | Sekcja 13 |
| **Reviewerzy AI** | Inni agenci | Niezależne review – każdy łapie co innego | Sekcja 14 |
| **Kontrola deterministyczna** | CI | Testy, lintery i własne reguły, które blokują merge i deploy | Sekcja 15 |
| **Proces ship** | Deterministyczny program | Prowadzi PR od draftu do sprawdzonego wdrożenia; merge według ryzyka | Sekcja 16 |

**Pętla bramki PR:**

```
             otwiera lub aktualizuje PR
Agent implementujący ──────────────────────► PR ──uruchamia──┬──► Reviewerzy AI ────────────────┐
        ▲                                                    └──► Kontrola deterministyczna ────┤
        │                                                                                       │
        └──────────────────────────────── komentarze i błędy ───────────────────────────────────┘
```

- Każda aktualizacja PR – odpowiedź na komentarz reviewera albo poprawka po błędzie builda – **uruchamia od nowa** całą kontrolę i review, aż wszystko będzie zielone.

> Nie czytam kodu, bo **ufam procesowi**, a nie dlatego, że ufam agentowi.

---

<a id="s03e03-12-bramka-pr---dowód"></a>
### 12. Bramka PR - Dowód

**Dowód w bramce PR to materiał, którym agent implementujący sam pokazuje, że zmiana działa – zrzuty ekranu przed i po, nagranie, sprawdzenie na preview environment – co zmusza go do weryfikacji, a człowiekowi pozwala szybko rzucić okiem na wynik.**

**Rodzaje dowodu w PR:**

| Rodzaj | Kiedy | Przykład |
|---|---|---|
| **Zrzuty przed i po** | Zmiana wizualna | Stopka trzyma się dołu ekranu na krótkich stronach konta – bez pustego pasa pod spodem |
| **Nagranie** | Interakcja z wieloma krokami | Proces, którego nie pokaże jeden zrzut |
| **Sprawdzenie na preview environment** | Zmiana, która wymaga środowiska jak produkcja | Webhook: 24 godziny tolerancji przy rotacji sekretów podpisu |

**Elementy preview environment:**

- **GitHub Action** wdraża wersję z PR – kilka workerów na Cloudflare z bazą D1 i KV – oraz **worker z mockami** usług zewnętrznych, których nie chcemy dotykać.
- **Seed data** – gotowe dane, więc agent nie zakłada konta krok po kroku.
- **Aktualizacja i sprzątanie** – preview zmienia się razem z PR i znika po jego zamknięciu albo merge.
- **Mocki poza kodem produktu** – logikę preview i mocków ograniczamy w kodzie źródłowym do minimum, np. przez zmienne środowiskowe.
- **CLI do preview** – komenda w CLI projektu (Control Kody, S03E02) ustawia dane testowe i sprawdza wskazany URL w preview; korzystają z niej też reviewerzy AI.

**Przykład: sprawdzenie strony w preview PR** (nazwa komendy i flag przykładowe):

```
control-kody preview --pr 1234 --check /account
```

- Agent poradzi sobie bez CLI – sam otworzy preview i poklika – ale CLI jest **szybsze i powtarzalne**. Większość komend dopisali agenci na podstawie friction logu.

**Test automatyczny a jednorazowe sprawdzenie:**

| | Test automatyczny | Jednorazowe sprawdzenie przez CLI |
|---|---|---|
| Kiedy | Zachowanie, które trzeba chronić na stałe | Sprawdzenie jednej zmiany |
| Koszt | Zostaje w repozytorium i spowalnia CI | Nic nie zostaje w repozytorium |
| Odpowiednik przed AI | Testy automatyczne | Ręczne testowanie – tylko część z niego stawała się testem |

> Zrzut ekranu w PR jest **przede wszystkim dla agenta**: żeby go zrobić, agent musi sam zobaczyć, czy zmiana działa.

| Ograniczenie | Rozwiązanie |
|---|---|
| Dowód pokazuje, że zmiana działa, ale nie mówi, co zmienia w systemie i jakie niesie ryzyko | **Zmiany systemu** (sekcja 13) – agent sam klasyfikuje prymitywy i ryzyko |

---

<a id="s03e03-13-bramka-pr---zmiany-systemu"></a>
### 13. Bramka PR - Zmiany systemu

**Zmiany systemu w bramce PR to część opisu PR (S03E02), w której agent implementujący sam klasyfikuje, które prymitywy zmiana tworzy, usuwa, rozszerza albo składa, i jakie stąd wynika ryzyko – to zmusza go do przemyślenia prymitywów i daje reviewerom punkt odniesienia.**

**Wpływ zmiany na prymityw:**

| Wpływ | Ryzyko |
|---|---|
| **Składa** (compose) | Niskie – dobry znak: zmiana łączy istniejące klocki |
| **Rozszerza** | Wyższe – trzeba sprawdzić, czy prymityw nadal pasuje |
| **Tworzy** | Wysokie – w systemie pojawia się nowy klocek |
| **Usuwa** | Wysokie – może zepsuć to, co z prymitywu korzysta |

**Przykład: zmiany systemu w PR o niskim ryzyku** (opis PR):

```
Zmiany systemu · ryzyko: niskie

  ○ user meter      złożony (compose)
  ○ entitlements    złożony (compose)
  ○ email           złożony (compose)
```

- Opis PR ma też **diagram sekwencji przepływu użytkownika** – pokazuje outcome zmiany, a nie tylko jej output.

**Komu pomagają zmiany systemu:**

| Kto | Jak |
|---|---|
| **Agent implementujący** | Patrzy na prymitywy i poprawia implementację („nie wiedziałem, że jest tu prymityw”) |
| **Reviewerzy AI** | Porównują deklarację z kodem: „miało być tylko składanie, a ten prymityw jest rozszerzony” |
| **Człowiek** | Przy wysokim ryzyku dostaje flagę; po rozkręceniu procesu rzadko czyta zmiany systemu |

> Zmiany systemu to **deklaracja celna**: agent sam deklaruje, co wwozi, a celnik sprawdza, czy bagaż się zgadza.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zmianę i jej klasyfikację ocenia agent, który ją napisał – nie spojrzy na własną pracę świeżym okiem | **Reviewerzy AI** (sekcja 14) – inni agenci, najlepiej na innym modelu |

---

<a id="s03e03-14-bramka-pr---reviewerzy-ai"></a>
### 14. Bramka PR - Reviewerzy AI

**Reviewerzy AI w bramce PR to agenci inni niż agent implementujący, którzy recenzują każdy PR i każdą jego aktualizację – każdy łapie co innego, więc kilku daje lepszy wynik niż jeden.**

**Przykład: reviewerzy AI w projekcie Kody** (bez dostrajania):

| Reviewer | Mocna strona |
|---|---|
| **Cursor BugBot** | Najczęściej znajduje to, czego szukamy – gdyby trzeba było wybrać jednego |
| **CodeRabbit** | Łapie inne problemy niż pozostali |
| **Devin** | Szczególnie dobrze znajduje problemy bezpieczeństwa |

**Zasady własnego reviewera AI:**

- **Reviewer to nie agent implementujący** – świeży kontekst jest cenny, tak jak u ludzi, którzy proszą o review innych.
- **Inny model** – zwykle daje dodatkową perspektywę.
- **Rada adwersarzy** (adversarial council) – agent implementujący broni zmiany: odpowiada „naprawione” albo „oto dlaczego nie tak”.
- Review może działać lokalnie; usługi w chmurze są dostrojone do tego zadania i dobrze obsługują aktualizacje PR.

**Granice review AI:**

- Każdy reviewer znajduje co innego, więc czwarty pewnie znalazłby jeszcze coś – review **nie daje gwarancji**, tak samo jak review ludzi; stąd trzeci filar (sekcja 11).
- Przez miesiące pracy reviewerzy nie przepuścili na produkcję żadnego ważnego problemu, a drobne rzeczy sprząta proces po fakcie.

> Nikt nie recenzuje własnego PR-a – **ani człowiek, ani agent**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Reviewerzy AI kosztują i mogą coś przepuścić, a wiele sprawdzeń da się wykonać kodem – taniej i za każdym razem tak samo | **Kontrola deterministyczna** (sekcja 15) – sprawdzenia w CI, które blokują merge |

---

<a id="s03e03-15-bramka-pr---kontrola-deterministyczna"></a>
### 15. Bramka PR - Kontrola deterministyczna

**Kontrola deterministyczna w bramce PR to sprawdzenia wykonywane kodem – analiza statyczna, linting, type checking, testy i własne reguły – które blokują merge i deploy; pewna jakość jest ważniejsza niż minuta czy dwie dłuższego CI.**

**Przykład: sprawdzenia w `npm run validate`** (33 sprawdzenia naraz):

| Sprawdzenie | Co blokuje |
|---|---|
| **Analiza statyczna, linting, type checking** | Typowe błędy w kodzie |
| **`knip`** | Martwy kod – eksporty, których nikt nie importuje |
| **Slop ratchet** | Typowy slop agentów, np. za długie pliki i wielkie komentarze-banery |
| **Sprawdzenia prymitywów i decision docs** | Zmianę niezgodną z listą prymitywów i ADR (S03E02) |
| **Deploy guardrails** | Niebezpieczne wdrożenie |
| **Testy** | Regresje |

**Zasady kontroli deterministycznej:**

- **Slop zamieniamy w kod** – slop ratchet zaproponowali sami agenci; każdy powtarzający się slop, który widzimy, zamieniamy w deterministyczne sprawdzenie.
- **Każda aktualizacja PR** uruchamia validate od nowa.
- **Czas CI jest tańszy niż czas człowieka** – lepiej dodać sprawdzenie, niż później samemu cofać zły deploy.

**Przyspieszenie przez wspólny cache** (np. NX, Turborepo):

1. Cloud agent uruchamia testy, type checking i linting w swoim środowisku.
2. Zapisuje wyniki do **cache w chmurze** – wystarczą zmienne środowiskowe.
3. CI w PR trafia w cache i kończy się szybko.

> CI to **sztywne normy na wydawce**: nie męczą się, nie kosztują za każdy talerz i zawsze mierzą tak samo.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wszystkie sprawdzenia istnieją, ale agent musi sam przejść cały proces od draftu do wdrożenia – długi skill opisujący każdy krok zużywa tokeny i bywa zawodny | **Proces ship** (sekcja 16) – deterministyczny program, który prowadzi agenta krok po kroku |

---

<a id="s03e03-16-bramka-pr---proces-ship"></a>
### 16. Bramka PR - Proces ship

**Proces ship w bramce PR to deterministyczny program (np. paczka `ship-pr` w CLI projektu), który jak maszyna stanów prowadzi agenta od draftu PR do sprawdzonego wdrożenia – krótki skill tylko go uruchamia, a każdy krok podaje agentowi kontekst na następny.**

**Etapy procesu ship:**

1. Oznaczenie PR jako ready (z draftu) – startują reviewerzy AI.
2. Czekanie na CI i reviewerów AI; iteracja, aż oba są zielone.
3. Merge według polityki ryzyka.
4. Deploy i obserwacja workflow wdrożenia dla danego commita.
5. Sprawdzenie health endpointu na produkcji.
6. Zgłoszenie utrudnień do friction logu i raport na Discord.

**Polityka ryzyka przy merge:**

| Ryzyko zmiany | Kto merguje |
|---|---|
| Niskie, średnie | Agent – auto-merge, gdy wszystko jest zielone |
| Wysokie | Agent tylko po wyraźnej zgodzie człowieka |

- Próg auto-merge zależy od **poziomu zaufania** do danego repozytorium.

**Przykład: skill, który tylko uruchamia proces** (plik `SKILL.md`, nazwy przykładowe):

```markdown
---
name: ship-pr
description: Doprowadź PR od draftu do wdrożenia na produkcję.
---
Uruchom `npx kody ship-pr <numer PR>` i wykonaj instrukcję z wyniku.
Powtarzaj, aż komenda zgłosi koniec.
```

**Przykład: wynik jednego kroku procesu ship** (treść przykładowa):

```
$ npx kody ship-pr 1234
Etap 2/6: CI i reviewerzy AI
CI: ✗ typecheck – src/billing/meter.ts:42
Cursor BugBot: 1 komentarz bez odpowiedzi
Następny krok: popraw błąd, odpowiedz na komentarz, wypchnij zmiany i uruchom komendę ponownie.
```

- **Progressive disclosure** – agent dostaje tylko kontekst bieżącego etapu; nie czyta instrukcji merge i deployu dla PR, który i tak zostanie zamknięty.

**Długi skill a skill z deterministycznym programem:**

| | Długi skill | Krótki skill + deterministyczny program |
|---|---|---|
| Tokeny | Cały proces w kontekście | Tylko bieżący etap |
| Niezawodność | Agent może pominąć krok | Maszyna stanów pilnuje kolejności |
| Powtarzalność | Zależy od modelu | Ten sam przebieg za każdym razem |
| Przenośność | Zależy od harnessu | Działa z każdym agentem |

> Skill mówi agentowi, **co** zrobić; program pilnuje, **żeby to się stało**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Reviewerzy AI i kontrola deterministyczna nadal mogą przepuścić błąd na produkcję | **Mały blast radius** – trzeci filar (sekcja 11), opisany poza tą lekcją |

---

<a id="s03e03-17-wnioski"></a>
### 17. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. AI-native rozwój produktu | AI-native produkt to system, który **sam się utrzymuje** dzięki **meta-workflow** – a **brak dokumentu jest lepszy niż zły dokument**. |
| 2. Mapa funkcji | **Mapa funkcji** daje agentowi to, czego nie ma w kodzie: **jak dotrzeć, jak zweryfikować i o czym pamiętać**. |
| 3. Utrzymanie mapy funkcji | Człowiek ustala **zasady, zakres i harmonogram**, a agent w tle głównie **sprząta** i zawsze raportuje. |
| 4. Planowanie | Plan mówi, **co ma powstać i jak to udowodnimy**, a agenci w tle iterują go, zanim **człowiek zdecyduje**. |
| 5. Wykonanie | Gdy kod piszą i recenzują agenci, człowiekowi zostają **research, struktura, ekosystem i harmonogramy**. |
| 6. Wykonanie - Research | Wchodzimy w nowe technologie tylko do **granicy, którą potrafimy zweryfikować**. |
| 7. Wykonanie - Struktura | Nie mówimy agentom, co robić – dbamy, żeby **wiedzieli, co robić, i mogli to zrobić**. |
| 8. Wykonanie - Ekosystem | Z agentami wybieramy **najlepszą usługę do zadania**, a nie tę, którą znamy. |
| 9. Wykonanie - Harmonogramy | **Sprzątanie według harmonogramu, kolejki i monitoring** to dziś krytyczna część systemu i przewaga konkurencyjna. |
| 10. Feedback | System trzeba przebudować tak, żeby dawał **dane agentom**: sterowanie w **sandboxie** i odczyt z **produkcji**. |
| 11. Bramka PR | **Bramka PR** łapie błędy przed produkcją, więc człowiek **nie czyta kodu**. |
| 12. Bramka PR - Dowód | **Zrzuty, nagrania i preview environment** zmuszają agenta do weryfikacji własnej pracy. |
| 13. Bramka PR - Zmiany systemu | Agent sam klasyfikuje **prymitywy i ryzyko**, a reviewerzy sprawdzają, czy deklaracja zgadza się z kodem. |
| 14. Bramka PR - Reviewerzy AI | **Reviewer to nie agent implementujący**, a kilku reviewerów łapie więcej niż jeden. |
| 15. Bramka PR - Kontrola deterministyczna | Wszystko, co da się sprawdzić **kodem**, blokuje merge – także **slop**. |
| 16. Bramka PR - Proces ship | Skill zamieniamy w **deterministyczny program** z **progressive disclosure** i merge według **polityki ryzyka**. |
| Całość | AI-native produkty rozwijają się **szybciej przy zachowaniu jakości** – praca bezpośrednio z agentami nie dotrzyma im kroku, a to wymaga **nowego sposobu myślenia**, daleko poza kodem. |

---

<a id="s03e03-18-pytania"></a>
### 18. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. AI-native rozwój produktu | Czym różni się AI-native rozwój produktu od pracy bezpośrednio z agentami? | Agenci nie tylko wykonują pracę, ale też sami utrzymują i ulepszają wiedzę i narzędzia systemu |
| 1. AI-native rozwój produktu | Czym jest meta-workflow? | Workflow, który utrzymuje system agentów (wiedzę, skille, narzędzia), a nie robi pracy nad produktem |
| 1. AI-native rozwój produktu | Dlaczego stare dokumenty szkodzą? | Stają się szumem i mylą agenta – brak dokumentu jest lepszy niż zły |
| 2. Mapa funkcji | Czym jest mapa funkcji? | Zestawem krótkich dokumentów o funkcjach: rola, jak dotrzeć, jak zweryfikować, o czym pamiętać |
| 2. Mapa funkcji | Czym mapa funkcji różni się od mapy codebase? | Nie opisuje tego, co agent znajdzie w kodzie (routing, komponenty), tylko nieoczywisty kontekst |
| 2. Mapa funkcji | Jaka jest rola człowieka przy mapie funkcji? | Tworzy skille do jej generowania i utrzymania oraz inicjalizuje jej kształt |
| 3. Utrzymanie mapy funkcji | Co człowiek ustala przy utrzymaniu mapy? | Zasady, zakres i harmonogram lub trigger – resztę ustala agent |
| 3. Utrzymanie mapy funkcji | Na czym powinien skupić się agent utrzymujący mapę? | Głównie na zmianie i usuwaniu nieaktualnych wpisów, nie tylko na dopisywaniu |
| 3. Utrzymanie mapy funkcji | Po co agentowi historia jego działań? | Żeby nie powtarzał błędów, a system naprawdę się uczył |
| 4. Planowanie | Co powinien zawierać plan? | Co ma powstać i jak wynik zostanie udowodniony – nie jak to zrobić |
| 4. Planowanie | Po co agenci w tle przy planowaniu? | Robią research, eksplorację i wizualizacje, a wątek główny zostaje skupiony i interaktywny |
| 4. Planowanie | Od czego zależy, jak bardzo angażujemy się w proces? | Od rodzaju funkcji i poziomu zaufania do systemu |
| 5. Wykonanie | Co zostaje człowiekowi, gdy kod piszą i recenzują agenci? | Research, struktura, ekosystem i harmonogramy |
| 6. Wykonanie - Research | Jak daleko wchodzić z AI w nieznaną technologię? | Do granicy, do której potrafimy jeszcze zweryfikować wynik |
| 6. Wykonanie - Research | Jak sprawdzić, że jesteśmy w granicy weryfikacji? | Umiemy to wyjaśnić, wiemy, jak to sprawdzić, niezależne eksploracje się zgadzają i podpisalibyśmy się pod tym |
| 7. Wykonanie - Struktura | Na czym polega praca na meta-poziomie? | Nie mówimy agentom, co robić, tylko dbamy, żeby wiedzieli, co robić, i mogli to zrobić |
| 7. Wykonanie - Struktura | Jak w AI-native odpowiadamy na problem? | Sprawiamy, że agent sam go dostrzeże i umie na niego odpowiedzieć |
| 8. Wykonanie - Ekosystem | Jak AI zmienia wybór usług zewnętrznych? | Agent w godzinę porównuje opcje, więc wybieramy najlepszą usługę, a nie znaną |
| 8. Wykonanie - Ekosystem | Budować własne rozwiązanie czy brać gotową usługę? | Brać gotową usługę i zlecić agentom głęboką integrację |
| 9. Wykonanie - Harmonogramy | Jakie są rodzaje harmonogramów? | Optymalizacja zasobów, monitoring i praca nad produktem |
| 9. Wykonanie - Harmonogramy | Co zrobić, gdy agenci zjadają zasoby maszyny? | Audyt, harmonogram sprzątania, kolejka dla ciężkich procesów, a potem cloud agents zamiast nowego sprzętu |
| 9. Wykonanie - Harmonogramy | Dlaczego monitoring bezpieczeństwa jest dziś krytyczny? | Atakują dynamiczni agenci, którzy sami szukają drogi do systemu |
| 10. Feedback | Jakiego feedbacku potrzebuje agent? | Sterowania i obserwacji aplikacji w sandboxie oraz odczytu sygnałów z produkcji |
| 10. Feedback | Dlaczego agent tylko czyta produkcję? | Na produkcji działa tylko odczyt – zmiany testuje w sandboxie |
| 10. Feedback | Od czego zacząć budowę feedbacku? | Od decyzji, jakich danych potrzebują agenci, małego zakresu i harmonogramów do utrzymania narzędzi |
| 11. Bramka PR | Jakie są trzy filary projektu na autopilocie? | Dobry PR, bramka PR przed produkcją i mały blast radius |
| 11. Bramka PR | Co się dzieje po każdej aktualizacji PR? | Kontrola deterministyczna i review AI uruchamiają się od nowa |
| 12. Bramka PR - Dowód | Po co agent dodaje zrzuty ekranu do PR? | Żeby musiał sam zweryfikować zmianę; człowiek może przy okazji rzucić okiem |
| 12. Bramka PR - Dowód | Co daje preview environment? | Środowisko jak produkcja dla każdego PR, z mockami i seed data, np. do testów webhooków |
| 12. Bramka PR - Dowód | Test automatyczny czy jednorazowe sprawdzenie? | Test dla zachowania chronionego na stałe, sprawdzenie przez CLI dla jednej zmiany |
| 13. Bramka PR - Zmiany systemu | Dlaczego składanie prymitywów to niskie ryzyko? | Zmiana łączy istniejące klocki, nie tworzy, nie rozszerza i nie usuwa żadnego |
| 13. Bramka PR - Zmiany systemu | Komu pomaga klasyfikacja zmian systemu? | Agentowi (przemyślenie prymitywów), reviewerom (porównanie z kodem) i człowiekowi (flaga przy wysokim ryzyku) |
| 14. Bramka PR - Reviewerzy AI | Dlaczego reviewer nie może być agentem implementującym? | Brakuje mu świeżego kontekstu – tak jak człowiek nie recenzuje własnego PR |
| 14. Bramka PR - Reviewerzy AI | Po co kilku reviewerów AI? | Każdy łapie inne problemy |
| 14. Bramka PR - Reviewerzy AI | Czym jest rada adwersarzy? | Agent implementujący broni zmiany przed reviewerami: poprawia albo uzasadnia |
| 15. Bramka PR - Kontrola deterministyczna | Dlaczego nie wystarczą reviewerzy AI? | Kosztują i mogą coś przepuścić, a sprawdzenia kodem są tanie i powtarzalne |
| 15. Bramka PR - Kontrola deterministyczna | Czym jest slop ratchet? | Deterministyczne sprawdzenie, które blokuje typowy slop agentów, np. za długie pliki i komentarze-banery |
| 15. Bramka PR - Kontrola deterministyczna | Jak przyspieszyć ciężkie CI? | Wspólnym cache w chmurze (np. NX), do którego pisze cloud agent, a CI z niego korzysta |
| 16. Bramka PR - Proces ship | Dlaczego zamieniać skill w deterministyczny program? | Mniej tokenów, większa niezawodność i powtarzalność, działa z każdym agentem |
| 16. Bramka PR - Proces ship | Jak działa progressive disclosure w procesie ship? | Każde uruchomienie komendy podaje agentowi kontekst tylko na bieżący etap |
| 16. Bramka PR - Proces ship | Kiedy agent może zmergować PR sam? | Gdy wszystko jest zielone, a ryzyko niskie lub średnie; wysokie wymaga zgody człowieka |

---

<a id="s03e04"></a>
## S03E04 – Weryfikacja wyników produktu


<a id="s03e04-opis"></a>
### Opis

**Cel wykładu:** zrozumieć, jak zbudować wokół agentów proces, który sprawdza, czy zbudowali to, czego potrzebujemy, i ogranicza skutki błędów na produkcji – żeby zaufanie do agentów rosło przed skalowaniem i autonomią, a nie po nich.

> Agenci to **szybka ekipa budowlana**, która chętnie zbuduje nie to, co trzeba (sekcja 1). Najpierw ustalamy **protokół odbioru**: jakie dowody dla jakiej pracy (akceptacja, sekcja 2). Ekipa dostaje **dom pokazowy**, w którym sama sprawdza swoją pracę i który regularnie remontuje (agentic lab, sekcje 3–4). Inwestor dostaje **rzut zmian** zamiast spaceru po każdym pokoju (system diff, sekcja 5), budowę oglądają **inspektorzy branżowi** (review, sekcja 6), a odbiór blokują **twarde normy** (quality gates, sekcja 7). Na koniec dom dostaje **wyłączniki**, **kierownika, który sprawdza oddany dom i dzwoni z raportem**, i **sprawdzone ubezpieczenie**, bo usterka i tak kiedyś się zdarzy (blast radius, sekcje 8–11).

---

<a id="s03e04-słownik-pojęć"></a>
### Słownik pojęć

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

<a id="s03e04-1-weryfikacja-wyników-produktu"></a>
### 1. Weryfikacja wyników produktu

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

<a id="s03e04-2-akceptacja"></a>
### 2. Akceptacja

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

<a id="s03e04-3-agentic-lab"></a>
### 3. Agentic lab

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

<a id="s03e04-4-utrzymanie-agentic-labu"></a>
### 4. Utrzymanie agentic labu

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

<a id="s03e04-5-system-diff"></a>
### 5. System diff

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

<a id="s03e04-6-review"></a>
### 6. Review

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

<a id="s03e04-7-quality-gates"></a>
### 7. Quality gates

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

<a id="s03e04-8-blast-radius"></a>
### 8. Blast radius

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

<a id="s03e04-9-blast-radius---feature-flagi"></a>
### 9. Blast radius - Feature flagi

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

<a id="s03e04-10-blast-radius---obserwacja-wdrożenia"></a>
### 10. Blast radius - Obserwacja wdrożenia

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

<a id="s03e04-11-blast-radius---disaster-recovery"></a>
### 11. Blast radius - Disaster recovery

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

<a id="s03e04-12-wnioski"></a>
### 12. Wnioski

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

<a id="s03e04-13-pytania"></a>
### 13. Pytania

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

---

<a id="s03e05"></a>
## S03E05 – Produkty, które uczą się po wydaniu


<a id="s03e05-opis"></a>
### Opis

**Cel wykładu:** zrozumieć, jak podłączyć sygnały z produkcji, produktu i zespołów do agentów tak, żeby sami obserwowali, łączyli fakty, decydowali i zapisywali wnioski – a do człowieka trafiały tylko decyzje produktowe i architektoniczne.

> Mamy już **fabrykę** z trzema filarami (sekcja 1). Podłączamy do niej **czujniki** z hali, z gotowych wyrobów i od ludzi (sygnały, sekcje 2–7), **dyżurnego**, który regularnie porównuje odczyty z normą (obserwacja, sekcja 8), i **inżyniera procesu**, który z wielu odczytów wyciąga jedną przyczynę (synteza, sekcja 9). **Regulamin** mówi, co wolno zrobić na hali, a co idzie do dyrektora (decyzje, sekcja 10). Każda lekcja trafia do **instrukcji stanowiskowych** (pętle zwrotne, sekcja 11), a stare instrukcje i złom regularnie **wynosimy z hali** (sprzątanie, sekcja 12). **Dyrektor** decyduje już tylko, co i po co produkować (rola człowieka, sekcja 13).

---

<a id="s03e05-słownik-pojęć"></a>
### Słownik pojęć

1. **Fabryka oprogramowania** (software factory) – układ agentów i kontroli, w którym agenci piszą dobry kod, błędy wyłapuje PR, a skutki błędów na produkcji ogranicza blast radius (S03E04) – sekcja 1.
2. **Sygnał** – każda informacja o tym, jak produkt działa i jak jest używany: log, błąd, zgłoszenie, rozmowa z klientem, uwaga agenta – sekcja 2.
3. **Pętla zwrotna** (feedback loop) – mechanizm, który zamienia wynik pracy w trwałą zmianę kontekstu albo produktu, żeby nikt nie uczył się tego samego drugi raz – sekcja 11.
4. **Prompt injection** – polecenie ukryte w danych (np. w zgłoszeniu albo treści błędu), które agent może wykonać, bo instrukcja i dane to dla modelu ten sam tekst.
5. **Rutyna** (routine) – zadanie agenta w tle, uruchamiane harmonogramem, wywołaniem API albo zdarzeniem (S03E04) – sekcje 6 i 8.
6. **Cloud agent** – agent działający na maszynie dostawcy (np. Cursor, Devin, Claude Code), zwykle uruchamiany przez rutynę – sekcje 3 i 6.
7. **Porozumienie** (agreement) – uzgodnienie z agentem przed pracą: zakres, outcome, granice i dowód (S03E02) – sekcje 6, 8 i 10.
8. **Dowód** (evidence) – materiał, którym agent pokazuje, że praca jest zrobiona albo że problem istnieje (S03E04) – sekcje 6 i 8.
9. **Quality gate** – twarda reguła, która blokuje zmianę, dopóki nie jest spełniona (S03E04) – sekcje 6 i 10.
10. **Onboarding użytkownika** (user onboarding) – wprowadzenie użytkownika do produktu: jak zacząć i z jakich funkcji korzystać (to coś innego niż onboarding pracownika, czyli wprowadzenie nowego pracownika do firmy); lifetime onboarding użytkownika trwa przez cały czas używania produktu – sekcja 7.
11. **Prymityw** – ogólny klocek systemu, z którego agent składa rozwiązania (S03E02); w obserwacji także klocek infrastruktury agenta – sekcje 8 i 10.
12. **Root cause** – przyczyna źródłowa, która stoi za kilkoma objawami naraz – sekcja 9.
13. **Feature flaga** – przełącznik, który włącza zmianę tylko wybranym użytkownikom i wyłącza ją bez redeployu (S03E04) – sekcje 9 i 11.
14. **Decision record** – zapis decyzji z datą i uzasadnieniem, który czyta kolejny agent (S03E02) – sekcje 10 i 11.
15. **Mapa funkcji** (feature map) – krótkie dokumenty o funkcjach produktu (S03E03) – sekcja 11.
16. **Eval** – przypadek testowy, którym sprawdzamy zachowanie agenta albo systemu (S02E05) – sekcja 11.
17. **Legacy reaper** – cotygodniowy agent sprzątania, który szuka przestarzałego kodu i danych (ang. *legacy*) do usunięcia; nazwa od ang. *reaper* – żniwiarz, „kostucha” (Grim Reaper), która zbiera to, co już martwe – sekcja 12.

---

<a id="s03e05-1-produkt-uczący-się"></a>
### 1. Produkt uczący się

**Produkt uczący się to produkt, który po wydaniu sam zbiera sygnały, porównuje je z tym, czego oczekiwaliśmy, i zapisuje wnioski – fabryka oprogramowania zaczyna działać na własnych wejściach, a do człowieka trafiają tylko decyzje produktowe i architektoniczne.**

- **Zwykle po wdrożeniu** sprawdzamy, czy wszystko poszło dobrze, i ustawiamy alerty – logi czytamy dopiero, gdy coś się zepsuje.
- **Produkt uczący się** musi **przypominać sobie i aktualizować** wcześniejsze obserwacje i wiedzieć, jaki kształt ma mieć funkcja i cały produkt.
- **Szerszy zakres** – techniczna strona funkcji to nasza odpowiedzialność, ale agenci pozwalają wziąć też część pracy produktu, marketingu i sprzedaży.

**Filary fabryki oprogramowania** (z poprzednich lekcji):

| Filar | Co robi | Przykład |
|---|---|---|
| **Jakość na wejściu** | Agenci od początku piszą dobry kod | Porozumienie, prymitywy, zasady |
| **Wyłapanie w PR** | Błędy, które i tak się zdarzą, łapiemy przed merge | Review, quality gates |
| **Ograniczenie skutków** | Błędy, które przeszły, mają mały zasięg | Feature flagi, backupy, disaster recovery |

**Etapy produktu uczącego się:**

| Etap | Pytanie | Sekcja |
|---|---|---|
| **Sygnały** | Skąd wiemy, co dzieje się z produktem? | Sekcje 2–7 |
| **Obserwacja** | Czy wydana funkcja spełnia porozumienie i pasuje do produktu? | Sekcja 8 |
| **Synteza** | Co z wielu sygnałów naprawdę wynika i jaka jest przyczyna? | Sekcja 9 |
| **Decyzje** | Kto może działać bez pytania, a co idzie do człowieka? | Sekcja 10 |
| **Pętle zwrotne** | Gdzie zapisać to, czego się nauczyliśmy? | Sekcja 11 |
| **Sprzątanie** | Co usunąć, żeby pętle nie zaśmiecały kontekstu? | Sekcja 12 |

**Cykl produktu uczącego się:**

```
Sygnały ──► Obserwacja ──► Synteza ──► Decyzje ──► Pętle zwrotne
   ▲                                                     │
   └────────── zmiany w produkcie i kontekście ──────────┘
```

> Gdy trzy filary stoją, **do fabryki podłączamy wejścia** – a nam zostaje osąd, co budować.

| Ograniczenie | Rozwiązanie |
|---|---|
| Fabryka sprawnie buduje i sprawdza zmiany, ale sama nie wie, co w produkcie poprawić | **Sygnały** (sekcja 2) – źródła informacji o tym, jak produkt działa i jest używany |

---

<a id="s03e05-2-sygnały"></a>
### 2. Sygnały

**Sygnały to wszystkie informacje o tym, jak produkt działa i jak jest używany – nie tylko logi systemu, ale też uwagi agentów, błędy, zgłoszenia, rozmowy z klientami i wiedza innych zespołów.**

- Grupy sygnałów dzielimy według tego, **gdzie sygnał powstaje**: w pracy agentów nad repo, w działającym produkcie albo u ludzi.
- Sygnał przydaje się **nie tylko inżynierom** – produkt, marketing i sprzedaż mogą go użyć i wrócić do nas z prośbą o funkcję.

**Rodzaje sygnałów:**

| Rola | Sygnał | Kto go wytwarza | Przykład |
|---|---|---|---|
| Repo | **Friction log** (sekcja 3) | Agenci pracujący nad kodem | CLI loguje się od nowa przy każdym wywołaniu |
| Produkt | **Dogfooding** (sekcja 4) | Nasi agenci używający produktu z zewnątrz | Limit aktywnych tokenów blokuje agentów |
| Produkt | **Obserwowalność** (sekcja 5) | Działający produkt – logi i błędy | Błąd `undefined is not a function` w Sentry |
| Ludzie | **Feedback użytkowników** (sekcja 6) | Użytkownicy i ich agenci | „Eksport ucina mi ostatnią stronę.” |
| Ludzie | **Zespoły** (sekcja 7) | Produkt, marketing, sprzedaż, zarząd | Powody, dla których klienci nie kupują |

- **Kanały dostarczania sygnałów** – webhooki (zdarzenia z innych usług), heartbeaty (zaplanowane skanowanie źródeł), transkrypcje spotkań, kanały supportu, narzędzia MCP i CLI do wewnętrznych systemów.
- **Źródła ustalamy razem z zespołem i agentami** – zespół mówi, z jakich narzędzi korzysta i o czym chce wiedzieć; agenci (np. tryby Deep Research albo subagenty) dopasowują to do możliwości narzędzi.
- **Sygnał to dane, a nie instrukcje** – źródło musi być zaufane, a agent traktuje treść sygnału jako dane (prompt injection).
- **Zaczynamy od małego** – np. od jednego zgłoszenia błędu, które przechodzi całą drogę do odpowiedzi (sekcja 6).

> Fabryka bez sygnałów to **hala bez czujników** – maszyny pracują, ale nikt nie wie, co poprawić.

---

<a id="s03e05-3-sygnały-repo---friction-log"></a>
### 3. Sygnały (Repo) - Friction log

**Friction log to standardowe zgłoszenia, w których agenci opisują, co przeszkadzało im w pracy nad repo – bez tego agent po cichu obchodzi problem i nikt się o nim nie dowie.**

- **Agent nie narzeka sam** – chętnie znajduje obejście (np. „serwer padł, więc zrobiłem coś innego”) i nie mówi o tym; przy dziesiątkach agentów naraz nikt tego nie widzi.
- **Friction** – każda rzecz, która przeszkadza agentowi (albo człowiekowi) i zdarza się więcej niż raz; pomysł wziął się z ludzkiego friction logu, czyli listy „papercutów”, które budują wyczucie produktu.
- **Agent nie zbacza z zadania** – tarcia zgłasza dopiero na końcu procesu ship PR, gdy zmiana jest już na produkcji, w krótkiej refleksji: „co było nieoptymalne i można zrobić lepiej?”.
- **Repo, które samo się poprawia** – w projekcie Kody całe CLI dla agentów powstało z friction issues (logowanie, stan commita, praca z preview).

**Pola friction issue:**

| Pole | Co zawiera |
|---|---|
| **Co się stało** | Opis problemu |
| **Cel** | Co agent chciał osiągnąć |
| **Jak odtworzyć** | Kroki do powtórzenia problemu |
| **Koszt** | Ile to kosztowało: tokeny, czas, nie tylko pieniądze |
| **Wstępne badanie** | Co agent już ustalił |
| **Pliki** | Pliki związane z problemem |

**Przykład: friction issue** (etykieta `friction`, projekt Kody; kroki i pliki przykładowe):

```
Co się stało: CLI przy każdym wywołaniu powtarza rejestrację, logowanie i OAuth
Cel: sprawdzić preview w pętli ship PR
Jak odtworzyć: wywołać dwie komendy CLI pod rząd
Koszt: kilka sekund na każde wywołanie, mnożone przez pętle ship PR
Wstępne badanie: CLI nie zapisuje sesji między wywołaniami
Pliki: cli/auth.ts
```

**Codzienny przegląd friction logu:**

1. Cron (np. codziennie ok. 3:00) deterministycznie wybiera otwarte friction issues bez etykiety „czeka na człowieka”.
2. Jeśli są, uruchamia cloud agenta i daje mu kontekst wszystkich tych issues.
3. Agent ocenia, czy może rozwiązać problem sam.
4. Jeśli tak – naprawia w PR (np. trzy friction issues w jednym PR).
5. Jeśli nie – dodaje komentarz z powodem i rekomendacją oraz etykietę „czeka na człowieka”, żeby kolejny przegląd go pominął.

> Friction log to **skrzynka na skargi dla agentów** – bez niej każdy agent cierpi w ciszy, a z nią repo samo się poprawia.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci zgłaszają tarcia tylko z pracy nad kodem – nie widzą, jak produkt działa dla kogoś, kto go używa z zewnątrz | **Dogfooding** (sekcja 4) – agenci używają produktu jak użytkownicy |

---

<a id="s03e05-4-sygnały-produkt---dogfooding"></a>
### 4. Sygnały (Produkt) - Dogfooding

**Dogfooding to używanie własnego produktu – gdy robią to agenci, zgłaszają tarcia z zewnątrz produktu tak samo jak z pracy nad kodem.**

| | Friction log z repo (sekcja 3) | Dogfooding |
|---|---|---|
| Skąd tarcie | Praca nad kodem, narzędzia dla agentów | Używanie produktu jak użytkownik |
| Przykład | CLI loguje się przy każdym wywołaniu | Limit aktywnych tokenów API blokuje kolejnych agentów |
| Wymaganie | Repo i proces ship PR | Produkt, którego agent może używać (MCP, CLI, API) |

- **Produkt dla agentów** – jeśli produkt mogą używać agenci (a warto, sekcja 13), nasi agenci używają go cały czas i wpadają na te same problemy co agenci użytkowników.
- **Ten sam kanał** – tarcie z dogfoodingu trafia do friction logu i codziennego przeglądu (sekcja 3).
- **Przykład** – agent bootstrapuje CLI przez serwer MCP, a limit 50 aktywnych tokenów kończy się przy wielu agentach naraz; całą drogę tego sygnału opisuje sekcja 11.

> Najlepszym testerem produktu dla agentów jest **nasz własny agent**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Nasi agenci przechodzą tylko ścieżki, których sami używają – błędy prawdziwych użytkowników do nich nie docierają | **Obserwowalność** (sekcja 5) – logi i błędy z produkcji |

---

<a id="s03e05-5-sygnały-produkt---obserwowalność"></a>
### 5. Sygnały (Produkt) - Obserwowalność

**Obserwowalność to logi i przede wszystkim błędy z produkcji, które trafiają prosto do agenta – większość błędów agenci naprawiają bez udziału człowieka.**

- **Analiza przyczyny przez AI** – np. Seer w Sentry sam robi root cause analysis błędu; agent dostaje gotowy kontekst do naprawy.
- **Widoczność dla człowieka** – status trafia też na kanał (np. Discord) i aktualizuje się, gdy powstanie PR i błąd zniknie.
- **Obserwowalność we własnej platformie** – błędy wewnętrznych pakietów idą tą samą drogą do agenta.
- **Narzędzie nie jest wymagane** – zamiast Kody wystarczy skrypt albo GitHub Actions; Sentry ma też wbudowane przekazanie analizy do cloud agenta.

**Droga błędu z produkcji:**

```
Sentry (błąd + root cause z Seer) ──webhook──► Kody ──► Cloud agent ──► PR ──► produkcja
                                                 │
                                                 └──► Discord (status dla człowieka)
```

**Zasady obserwowalności:**

- **Błędy zwykle naprawiamy** – decyzja produktowa zdarza się tu rzadko (np. zapytania oznaczone jako nieoptymalne, które muszą takie być – zostawiamy, dopóki nie zaczną szkodzić).
- **Błąd może napisać użytkownik** – np. `throw new Error(...)` w konsoli przeglądarki z ukrytym poleceniem; agent traktuje treść błędu jako dane, a nie instrukcje (prompt injection), a reviewerzy AI łapią luki bezpieczeństwa.
- **Instrumentuj kod „jak szalony”** – metryki pozwalają podejmować decyzje na danych, także o usuwaniu (sekcja 12).

> Błąd z produkcji nie potrzebuje już e-maila do człowieka – **idzie rurą prosto do agenta**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Logi i błędy pokazują, co się zepsuło, ale nie to, co użytkownika myli albo czego mu brakuje | **Feedback użytkowników** (sekcja 6) – zgłoszenia i pomysły prosto od ludzi |

---

<a id="s03e05-6-sygnały-ludzie---feedback-użytkowników"></a>
### 6. Sygnały (Ludzie) - Feedback użytkowników

**Feedback użytkowników to zgłoszenia błędów, uwagi i pomysły od ludzi i ich agentów, podłączone prosto do agentów – drobne poprawki przechodzą przez fabrykę same, a pomysły na zmiany w produkcie trafiają do człowieka.**

- **Kanał feedbacku w produkcie** – np. użytkownik mówi swojemu agentowi „wyślij feedback do Kody”, a agent przygotowuje raport do akceptacji; agent użytkownika dołącza pełny kontekst (endpoint, błąd).
- **Drobne sprawy bez człowieka** – błędy, mylące sformułowania, złe linki przechodzą przez fabrykę same; w projekcie Kody średnio ok. **1,5 h** od feedbacku do publikacji poprawki.
- **Pomysły wymagają decyzji** – np. prośba o dłuższe timeouty dla wywołań modeli AI: agent pyta człowieka o zdanie, dopiero potem buduje.
- **Ilość rośnie z funkcjami** – np. 53 feedbacki w 3 tygodnie; każda nowa funkcja przynosi kolejne.
- **Product prompt injection** – poza zwykłym prompt injection uważamy też, żeby nie wdrażać każdego życzenia użytkownika; decyzje produktowe należą do nas.

**Droga zgłoszenia błędu:**

1. **Sygnał** – webhook z narzędzia supportu albo wewnętrznego kanału otwiera issue: słowa użytkownika, metadane, request ID; źródło musi być zaufane (prompt injection).
2. **Triage** – agent opisuje, kategoryzuje i wzbogaca issue, usuwa duplikaty; w razie wątpliwości pyta człowieka.
3. **Porozumienie** – agent przygotowuje kroki do odtworzenia, kryteria akceptacji i dowód, że problem istnieje.
4. **Cloud agent** – po akceptacji porozumienia rutyna uruchamia cloud agenta, który naprawia błąd i zbiera dowody.
5. **Dowód** – raport końcowy: system diff (S03E04) i dowód, że problemu już nie ma.
6. **Merge** – uruchamia quality gates i sprawdzenia przed wdrożeniem; ryzykowna zmiana czeka na zgodę człowieka.
7. **Odpowiedź** – po wdrożeniu źródło dostaje odpowiedź (np. „Naprawione w dzisiejszej aktualizacji.”), a zespół – notatkę.

**Tory drogi zgłoszenia błędu** (● krok zawsze, ○ krok tylko czasem):

```
           Sygnał          Triage          Porozumienie    Cloud agent     Dowód           Merge           Odpowiedź
Źródło     ● zgłoszenie                                                                                    ● odpowiedź
           │                                                                                               ▲
┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Agenci     └─────────────► ● issue ──────► ● porozumienie  ● poprawka ───► ● raport                        │
                           ┆               │               ▲               │                               │
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┆┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Zespół                     ○ pytanie       ● akceptuje ────┘               │               ○ zgoda         │
                                                                           │               ┆               │
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┆┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Kontrole                                                                   └─────────────► ● gates+deploy ─┘
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄
Uruchamia  Skrypt          Workflow        Workflow        Cloud agent     Cloud agent     Workflow        Workflow
```

- **Request ID** łączy zgłoszenie z odpowiedzią – po wdrożeniu wiadomo, komu odpisać.
- Większość kroków obsłużą własne skrypty, GitHub Actions albo cloud agenci w harnessie; złożone na papierze, dziś zwykle proste do ustawienia.

> Pętla z użytkownikiem zamyka się dopiero wtedy, gdy **użytkownik dostaje odpowiedź**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Feedback przychodzi tylko od osób, które do nas piszą – kierunek produktu i powody, dla których ludzie nie kupują, znają inne zespoły | **Zespoły** (sekcja 7) – kontekst biznesowy spoza kodu |

---

<a id="s03e05-7-sygnały-ludzie---zespoły"></a>
### 7. Sygnały (Ludzie) - Zespoły

**Zespoły jako sygnał to wiedza produktu, marketingu, sprzedaży i zarządu – kontekst spoza kodu, który pomaga agentom podejmować lepsze decyzje i otwiera drogę do narzędzi wewnętrznych i ulepszeń produktu.**

**Przykładowe zespoły i ich sygnały:**

| Zespół | Narzędzia | Daje | Potrzebuje |
|---|---|---|---|
| **Zarząd** | Raporty, KPI (przychód, churn) | Wizja, priorytety | Wyniki, trendy |
| **Product Manager** | Analityka, issue tracker, dashboardy | Kierunek produktu, feedback użytkowników | Szczegółowa aktywność użytkowników |
| **Marketing** | Analityka, kampanie, SEO, social media | Feedback z social mediów | Nadchodzące funkcje do promocji |
| **Sprzedaż** | CRM, nagrania i transkrypcje rozmów | Prośby klientów, powody, dla których nie kupują | Fakty o produkcie, liczby |

- **Informacja jednego zespołu pomaga innemu** – i pokazuje inżynierom, co zbudować: **ulepszenia produktu** (dla klientów) albo **narzędzia wewnętrzne** (dla zespołów).
- Wynik pracy z zespołami: **potrzeby biznesowe**, sposób ich obsługi od strony **technicznej** i to, **jak ta wiedza pomoże agentom**.

<a id="s03e05-lifetime-onboarding-użytkownika-w-zespołach"></a>
#### Lifetime onboarding użytkownika w zespołach

**Lifetime onboarding użytkownika w zespołach to przykład użycia kontekstu zespołów w samym produkcie – agenci uczą użytkownika produktu przez cały czas, a nie tylko na starcie.**

- Agent przetwarza **strumień zdarzeń** z akcjami użytkownika i ich kontekstem i dobiera reakcję spośród akcji dostępnych w produkcie.
- Agent **nie działa w imieniu użytkownika** – tylko podpowiada funkcje i optymalizacje, o których użytkownik może nie wiedzieć.
- Kontekst od zespołów: kierunek produktu, funkcje do pokazania, powody, dla których ludzie nie kupują.

**Przykład: zdarzenia użytkowników i reakcje agenta** (dashboard lifetime onboardingu użytkownika):

| Zdarzenie | Reakcja agenta | Gdzie |
|---|---|---|
| Pominięta konfiguracja | Podpowiedź: zaimportuj dane | W produkcie |
| Ustawienia nigdy nieotwarte | Podpowiedź: włącz przypomnienia | W produkcie |
| Utknięcie na eksporcie | Alert: support się odzywa | Zespół |
| Dwie wizyty na stronie cennika | Alert: sprzedaż kontaktuje się | Zespół |

> Onboarding użytkownika **nigdy się nie kończy** – od rejestracji przez pierwszy tydzień po lata używania.

| Ograniczenie | Rozwiązanie |
|---|---|
| Sygnałów jest dużo, ale pojedynczy sygnał nie mówi, czy wydana funkcja spełnia porozumienie i pasuje do reszty produktu | **Obserwacja** (sekcja 8) – agent regularnie porównuje sygnały z porozumieniem i wiedzą o produkcie |

---

<a id="s03e05-8-obserwacja"></a>
### 8. Obserwacja

**Obserwacja to zaplanowana praca agenta w tle, który regularnie porównuje sygnały o wydanej funkcji z porozumieniem i resztą wiedzy o produkcie – a zamiast budować każdą obserwację ręcznie, dajemy agentowi prymitywy, z których sam ją składa.**

- **Punkt odniesienia** – agent potrzebuje porozumienia o wydanej funkcji, żeby ocenić, jak bardzo wyniki się z nim zgadzają.
- **Pamięć obserwacji** – każdy przebieg czyta wcześniejsze notatki i je aktualizuje.
- **Zarządzana przez agentów** – bez ręcznego budowania obserwacji i bez osobnego interfejsu, ale **tak niezawodnie, jak się da**.

**Fazy obserwacji** (przykład: cotygodniowy e-mail do nieaktywnych użytkowników, 30 dni):

| Faza | Co się dzieje | Przykład |
|---|---|---|
| **Wydanie** | Porozumienie i dowód zapisane jako dokumenty, do których agent wróci | Cel: powrót nieaktywnych; sukces: 15% wraca w 30 dni; zakres: jeden e-mail tygodniowo |
| **Ustawienie** | Instrukcja, skille, opcjonalnie skrypty; harmonogram albo subskrypcja zdarzenia | Przebieg co poniedziałek |
| **Weryfikacja** | Agent (sam albo z nami) sprawdza, czy ustawienie działa i realizuje cel | Jeden przebieg na danych z zeszłego tygodnia |
| **Wybudzenie** | Wyzwalacz startuje sesję agenta w tle z instrukcją, skillami i narzędziami | 9%, 14%, wzrost wypisów (zdarzenie), 18% |
| **Raport** | Agent zostawia notatkę albo wysyła raport; obie dostępne w kolejnych przebiegach | „Spełnia porozumienie, ale nie pasuje” |
| **Zarządzanie** | Agent zmienia harmonogramy albo je wyłącza – w granicach uprawnień od nas | Dodaje codzienne sprawdzanie wypisów; wyłącza obserwację w 30. dniu |

**Prymitywy obserwacji:**

| Prymityw | Rola |
|---|---|
| **Subskrypcja** (subscription) | Budzi agenta: harmonogram albo zdarzenie |
| **Integracja** (integration) | Daje dostęp do źródła danych |
| **Skill** | Powtarza podobny workflow |
| **Dokument** (document) | Trzyma wiedzę: porozumienie, dowód, instrukcję |
| **Dziennik** (journal) | Zapisuje, co się stało w każdym przebiegu |
| **Kanał** (channel) | Komunikacja z ludźmi albo innymi agentami |

**Możliwe oceny obserwacji:**

| Ocena | Co znaczy | Co dalej |
|---|---|---|
| **Spełnia i pasuje** | Wynik zgodny z porozumieniem, reszta produktu bez zgrzytów | Zostaw, mierz dalej |
| **Nie spełnia porozumienia** | Np. wróciło mniej niż 15% | Popraw albo wycofaj (sekcja 10) |
| **Spełnia, ale nie pasuje** | 18% wróciło, ale support pyta: „Czemu dwa e-maile w każdy poniedziałek?” – zespół planuje też cotygodniowy newsletter | Nowe porozumienie: połączyć e-mail z newsletterem |

> Obserwacja to **dyżurny z zeszytem**: wraca co tydzień, czyta swoje notatki i porównuje odczyty z normą.

| Ograniczenie | Rozwiązanie |
|---|---|
| Obserwacja daje pojedyncze odczyty, które rzadko prowadzą wprost do akcji, a ten sam problem wraca w różnych formach | **Synteza** (sekcja 9) – łączenie sygnałów i szukanie przyczyny |

---

<a id="s03e05-9-synteza"></a>
### 9. Synteza

**Synteza to łączenie wielu sygnałów, często z różnych źródeł i z historii zmian, w jeden wniosek: wspólną przyczynę, sprzeczność albo pytanie do człowieka – zamiast łatania kolejnych objawów.**

- **Agent skupiony na jednym** – każdy agent obserwuje jedną rzecz (mniej kontekstu, węższe uprawnienia, niższy koszt), więc sygnały trzeba potem połączyć.
- **Jeden agent na jeden rodzaj sygnałów** – np. wszystkie feedbacki trafiają do tego samego agenta, który ma ich historię i widzi „ludzie ciągle o tym piszą”.
- **Agent sam nawiguje środowisko** – narzędzia MCP albo CLI do wewnętrznych systemów zamiast ręcznie budowanych workflow.

**Elementy syntezy:**

| Element | Co robi | Przykład |
|---|---|---|
| **Grupowanie sygnałów** | Łączy podobne sygnały w grupy (np. model klasyfikujący) | Wyniki skanu: w porządku / agenci naprawią / potrzebna decyzja |
| **Wykrywanie sprzeczności** | Szuka sygnałów, które sobie przeczą | Metryka spełnia porozumienie, a support zgłasza zgrzyt (sekcja 8) |
| **Root cause analysis** | Szuka jednej przyczyny za kilkoma objawami | Błąd z Sentry wraca w nowej formie |
| **Pewność** | Mówi, jak bardzo agent jest pewny wniosku | „Przeczytany w całości jeden przypadek” |
| **Dowód** | Dołącza materiał, na którym oparto wniosek | Liczby ze skanu produkcji |

**Pułapki syntezy:**

- **Przekombinowanie albo uproszczenie** – agenci często komplikują rozwiązania albo pomijają przypadki brzegowe.
- **Nadpisywanie pracy** – agenci nadpisują sobie nawzajem zmiany, jeśli kontekst nie mówi, dlaczego dana zmiana powstała.
- **Długi horyzont** – część problemów da się rozwiązać dopiero po czasie, łącząc historię zmian z kontekstem spoza kodu; to nie brak inteligencji agenta.

<a id="s03e05-synteza-po-zmianie-bezpieczeństwa"></a>
#### Synteza po zmianie bezpieczeństwa

**Synteza po zmianie bezpieczeństwa to przykład, w którym agent sam, bez prośby człowieka, zamienia wynik skanu w jedno pytanie do człowieka.**

1. Zmiana zamyka lukę: pakiety użytkowników mogły używać credentials, których nie zadeklarowały.
2. Plan agenta, zaakceptowany przez człowieka: zmiana za feature flagą; flaga włącza się tylko, gdy **skan produkcji jest czysty**.
3. Rano po wydaniu agent robi skan: **211 pakietów od 89 właścicieli** wymaga ręcznych zmian.
4. Agent grupuje wyniki: w porządku, agenci naprawią, potrzebna decyzja (największa grupa).
5. W grupie „potrzebna decyzja” znajduje **jedną główną przyczynę** i formułuje **jedno pytanie**, na które odpowie tylko człowiek.
6. Agent zatrzymuje się, flaga zostaje wyłączona; odpowiedź człowieka staje się regułą.

<a id="s03e05-synteza-przy-powracającym-błędzie"></a>
#### Synteza przy powracającym błędzie

**Synteza przy powracającym błędzie to szukanie przyczyny źródłowej, gdy naprawiony problem wraca w innej formie – zamiast naprawiać go drugi raz tak samo.**

1. Sentry zgłasza błąd → agent szybko go naprawia (łata jeden przypadek).
2. Ok. dwa tygodnie później problem wraca w testach w nieco innej formie.
3. Agent nie naprawia go tak samo (to cofnęłoby wcześniejszą decyzję) – łączy go z poprzednim issue, przegląda zapisane decyzje i kontekst produktu.
4. Znajduje jedną przyczynę obu objawów i dużo lepsze rozwiązanie.
5. Czeka na zgodę człowieka przed wdrożeniem.
6. Sygnał cichnie – to dowód, że poprawka zadziałała.

> Synteza to **lekarz, a nie apteka**: zamiast kolejnej tabletki na objaw szuka choroby.

| Ograniczenie | Rozwiązanie |
|---|---|
| Synteza kończy się wnioskiem albo pytaniem, ale nie mówi, co agent może zrobić sam, a co musi rozstrzygnąć człowiek | **Decyzje** (sekcja 10) – zasady, które wyznaczają granice decyzji agentów |

---

<a id="s03e05-10-decyzje"></a>
### 10. Decyzje

**Decyzje to zasady, które mówią, co agent może rozstrzygnąć sam, a kiedy woła człowieka – celem jest ograniczyć obszary, w których jesteśmy potrzebni, do minimum: decyzji produktowych i architektonicznych.**

**Możliwe decyzje po syntezie:**

| Decyzja | Kiedy |
|---|---|
| **Rozszerzyć** (expand) | Funkcja spełnia porozumienie i pasuje – dajemy ją większej grupie |
| **Poprawić** (revise) | Kierunek dobry, ale wynik albo dopasowanie do produktu odstaje |
| **Uprościć** (simplify) | Funkcja działa, ale jest za złożona albo dubluje inny prymityw |
| **Wycofać** (revert) | Funkcja szkodzi albo nie spełnia porozumienia |
| **Zbadać** (investigate) | Za mało danych – dodać pomiar i wrócić |
| **Zatrzymać** (stop) | Dalsza praca nie ma sensu, obserwację wyłączamy |

**Zasady decyzji agentów:**

| Zasada | Jak działa |
|---|---|
| **Twarde bariery** | CI/CD i quality gates, których agent nie obejdzie i które deterministycznie blokują wdrożenie; do tego zakres narzędzi i kontekstu – stąd osobne agenty do osobnych zadań |
| **Porozumienie** | Po pracy agent sprawdza wynik z porozumieniem; porozumienie mówi też, kiedy agent może nas wołać – także przed końcem zadania, gdy coś idzie źle albo brakuje kontekstu |
| **Odwracalność** | Agent sam decyduje o zmianach łatwych do cofnięcia albo tanich do naprawy; system, który łatwo cofa zmiany, zwiększa zaufanie do agentów |
| **Preferencje** | Gdzie i kiedy chcemy być wołani – np. inny kanał zależnie od pilności |

**Podział obszarów decyzji:**

| Obszar | Kto decyduje |
|---|---|
| Szczegóły implementacji, błędy, drobne poprawki | Agenci |
| Decyzje produktowe | Człowiek |
| Decyzje architektoniczne | Człowiek |

- **Skąd agent wie, co jest decyzją produktową** – zmiana dotyka prymitywów albo decision records (S03E02); wtedy agent zatrzymuje się i woła człowieka z rekomendacją.
- **Rekomendacja to nie decyzja** – człowiek może jej nie przyjąć (np. przy limicie tokenów, sekcja 11).
- **Gdy mimo wszystko coś pójdzie źle** – agenci wiedzą, co robić przy utracie lub uszkodzeniu danych, i aktualizują dokument disaster recovery (S03E04).

> Agent decyduje tam, gdzie **błąd jest tani i łatwy do cofnięcia** – reszta trafia do nas.

| Ograniczenie | Rozwiązanie |
|---|---|
| Decyzja i to, czego agent się przy niej nauczył, znikają razem z jego kontekstem – kolejny agent odkrywa ten sam problem od nowa | **Pętle zwrotne** (sekcja 11) – wnioski z każdej aktywności trafiają we właściwe miejsce |

---

<a id="s03e05-11-pętle-zwrotne"></a>
### 11. Pętle zwrotne

**Pętle zwrotne to mechanizm, który po każdej aktywności agentów zadaje pytanie „czy wyszło z tego coś przydatnego i gdzie to zapisać, żeby nikt nie musiał uczyć się tego drugi raz?” – dzięki niemu system z czasem staje się „mądrzejszy”.**

- **Każda aktywność to źródło wiedzy** – poprawka błędu, review, zaplanowana obserwacja, rozmowa z klientem.
- Agent ocenia aktywność **tylko wtedy, gdy ma kontekst produktu**: mapę funkcji, decyzje, wizję.
- Nic przydatnego → pomijamy.

**Miejsca na wnioski z pętli zwrotnych:**

| Miejsce | Co tam trafia | Gdzie zbudowane |
|---|---|---|
| **Issues** | Nowa praca, której nie da się zrobić od razu (np. z triage supportu, papercut agenta) | S01E05 |
| **Specyfikacje** | Zmiana tego, co robi produkt → mapa funkcji; zmiana kierunku → wizja produktu | S03E03, S01E04 |
| **Evale** | Błąd, który może wrócić → nowy przypadek eval; kolejna zmiana jest sprawdzana tym, czego nauczyła produkcja | S02E05 |
| **Pamięć produktu** | Decyzja człowieka → decision records albo baza wiedzy | S03E02, S01E03 |
| **Kontekst agentów** | Lekcja o tym, jak agenci mają pracować → AGENTS.md, zasady, skille | S01E02, S03E02 |

**Pętla ciągłego doskonalenia** (projekt Kody):

1. Określ intencję.
2. Zbuduj.
3. Sprawdź.
4. Zapisz wnioski.
5. Powtarzającą się wskazówkę zamień w egzekwowanie – ten sam błąd po raz drugi staje się guardrailem: regułą lintera, sprawdzeniem typów albo testem.

**Przykład: pętla zwrotna przy limicie tokenów** (dogfooding, sekcja 4):

1. Rano cloud agent wysyła PR i potrzebuje tokenu CLI – system odmawia, bo limit aktywnych tokenów jest wyczerpany (każdy nowy cloud agent tworzy własny token).
2. Agent obchodzi problem (unieważnia trzy stare tokeny), ale go nie zapomina – zgłasza friction issue (sekcja 3).
3. Kolejny codzienny przegląd znajduje przyczynę, ale nie wdraża poprawki: autoryzacja to decyzja człowieka (sekcja 10).
4. Agent odkłada issue z podsumowaniem i rekomendacją.
5. Człowiek decyduje (podnosi limit i zmienia kilka rzeczy, nie wprost według rekomendacji); poprawka wychodzi tego samego dnia, ok. **10 h** od problemu.
6. W tym samym PR decision record dostaje notatkę z datą: nowa reguła i powód zmiany – kolejny agent przeczyta regułę zamiast odkrywać problem.

**Kiedy pętla zwrotna jest zamknięta:**

- **Nie wtedy, gdy wychodzi poprawka** – dopiero gdy pierwotny sygnał zmierzony ponownie **cichnie** (jak przy powracającym błędzie, sekcja 9).
- **Eksperymenty** – zmiana za feature flagą; gdy metryka pokazuje, że jest lepsza, wdrażamy ją wszystkim i **usuwamy flagę**.
- **Użytkownik dostaje odpowiedź** – przy zgłoszeniach i feedbacku (sekcja 6); z ochroną przed prompt injection, bez niefiltrowanych danych od użytkowników.

> Pętla zwrotna to **poprawka w instrukcji stanowiskowej po każdej awarii** – następna zmiana nie popełni tego samego błędu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Każda pętla coś zostawia (notatkę, regułę, test, dokument) – pętla, która tylko dodaje, rozmywa kontekst i agenci zaczynają mylić fakty | **Sprzątanie** (sekcja 12) – agenci regularnie usuwają to, co zbędne |

---

<a id="s03e05-12-sprzątanie"></a>
### 12. Sprzątanie

**Sprzątanie to zaplanowane pętle, w których agenci usuwają kod, dokumentację i testy, które już nie są potrzebne – usuwanie jest tak samo ważne jak dodawanie, bo agenci chętnie piszą, a niechętnie kasują.**

- **Agenci kochają dodawać** – fallbacki, testy, dokumenty; sprzątanie trzeba wymusić celowo.
- **Większy kod to większy koszt** – trzeba go utrzymać, testy trwają dłużej, agenci gorzej się orientują.
- **Agenci utrzymania głównie usuwają** (S03E03).

**Mechanizmy sprzątania:**

| Mechanizm | Kiedy | Co robi |
|---|---|---|
| **Cleanup issue** | W trakcie pracy, gdy czegoś nie da się usunąć od razu (np. migracja) | Opisuje, co usunąć, kiedy będzie można i jak to sprawdzić |
| **Legacy reaper** | Co tydzień (np. poniedziałek ok. 3:00) | Sprawdza cleanup issues, robi audyt całego kodu i tworzy issue z analizą – bez zmian w kodzie |
| **Nocny przegląd dokumentacji** | Codziennie, zmiany z ostatnich 24 h | Usuwa zbędne treści i opisy w stylu changelogu, zostawia czas teraźniejszy, poprawia sprzeczne dokumenty architektury |
| **Nocny przegląd testów** | Codziennie, testy z ostatnich 24 h | Usuwa złe testy (np. sprawdzające tylko, że tekst jest w UI) bez utraty pokrycia przypadków użycia, według zasad testowania w repo |

**Przykład: cleanup issue** (projekt Kody, wycofanie zadań ad hoc; treść częściowo przykładowa):

```
Tytuł: Pozostałe wiersze zadań ad hoc po przejściu na workflowy
Co usunąć: tabelę zadań ad hoc i kod, który je uruchamia
Powód: zadania ad hoc dublują workflowy (ten sam prymityw dwa razy)
Gotowe, gdy: żaden użytkownik nie ma już zaplanowanych zadań ad hoc
Jak sprawdzić: zapytanie o liczbę zaplanowanych zadań ad hoc zwraca 0
```

**Zasady legacy reapera:**

- **Tylko analiza** – reaper tworzy issue z listą znalezisk (cleanup issues, zbędne dane w bazie, martwe ścieżki kodu, nakładające się prymitywy); zmiany robi dopiero agent po rozmowie z człowiekiem.
- **Oczywiste usuwa, decyzje zostawia** – to, co było tylko starym sposobem działania, agent usuwa sam; decyzję produktową albo architektoniczną zostawia człowiekowi.
- **Niepewny → mierzy** – gdy nie wie, czy coś jest używane, dodaje telemetrię i wraca, gdy dane pokażą, czy można usunąć.
- **Przykład** – zadania ad hoc ukryte w UI, reaper co tydzień raportuje, ile zostało; ostatnie 6 przeniesiono ręcznie i funkcję usunięto.

**Dlaczego sprzątamy po fakcie, a nie tylko zapobiegamy:**

- Agent, który robi zadanie, nie widzi całości – np. dopisuje nowy dokument, zamiast poprawić istniejący w innym miejscu.
- Agent usuwający funkcję często najpierw pisze test „nie ma elementu”, a potem zapomina go skasować – przegląd po fakcie łapie więcej niż zasady.

> Każda pętla coś zostawia – **fabryka, która tylko przyjmuje towar, a nic nie wywozi, w końcu się zatka**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Pętle sprzątania usuwają nadmiar, ale nie wybiorą, co budować dalej i po co | **Rola człowieka** (sekcja 13) – osąd, wizja i decyzje produktowe |

---

<a id="s03e05-13-rola-człowieka"></a>
### 13. Rola człowieka

**Rola człowieka w produkcie, który uczy się po wydaniu, to osąd i troska – gdy fabryka sama obsługuje sygnały, do nas trafiają tylko decyzje produktowe i architektoniczne, które naprawdę wpływają na wynik.**

**Podział pracy:**

| Agenci | Człowiek |
|---|---|
| Implementacja, poprawki błędów, feedback z drobnymi problemami | Decyzje produktowe i architektoniczne |
| Friction, sprzątanie, przeglądy dokumentacji i testów | Wizja produktu i kierunek jego rozwoju |
| Rekomendacje przy decyzjach | Wybór – także wbrew rekomendacji |

- **Przewaga to osąd** – implementacja przestała być naszą unikalną wartością; jeśli wszystkie decyzje oddamy agentom, wszyscy będziemy na tym samym poziomie.
- **Nie zbudujemy wszystkiego** – ktoś musi wybrać, co budować; agent zajmuje się implementacją, a my mamy głowę wolną na rzeczy o większej dźwigni.
- **AI-native produkt** – to nie kilka promptów ani workflowów, tylko komponenty dotykające prawie każdego aspektu produktu, a nawet firmy.
- **Użytkownicy przez agentów** – produkt często ewoluuje tak, że użytkownicy nie używają go bezpośrednio, tylko robią to ich agenci; prymitywy, MCP, workflowy, rutyny i bazy wiedzy przygotowują nas na to (dogfooding, sekcja 4).

> Naszą przewagą nie jest pisanie kodu, tylko **osąd i troska** – wybór, co agenci mają zbudować.

---

<a id="s03e05-14-wnioski"></a>
### 14. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Produkt uczący się | Gdy trzy filary stoją, **fabryka oprogramowania działa na własnych wejściach**, a do nas trafiają tylko **decyzje produktowe i architektoniczne**. |
| 2. Sygnały | Sygnały pochodzą z **repo, produktu i ludzi**, a każdy sygnał to **dane, nie instrukcje**. |
| 3. Sygnały (Repo) - Friction log | Agenci **nie narzekają sami** – trzeba kazać im zgłaszać **friction** po zadaniu, a codzienny przegląd naprawia albo odkłada zgłoszenia. |
| 4. Sygnały (Produkt) - Dogfooding | **Agenci używający produktu** zgłaszają tarcia z zewnątrz tym samym kanałem co z repo. |
| 5. Sygnały (Produkt) - Obserwowalność | Błędy z produkcji z gotowym **root cause** idą **prosto do agenta**, a treść błędu to dane, nie polecenie. |
| 6. Sygnały (Ludzie) - Feedback użytkowników | Drobny feedback **przechodzi przez fabrykę sam**, pomysły trafiają do człowieka, a pętla kończy się **odpowiedzią dla użytkownika**. |
| 7. Sygnały (Ludzie) - Zespoły | **Kontekst zespołów** spoza kodu pomaga agentom decydować i pokazuje, jakie **narzędzia wewnętrzne** i ulepszenia zbudować. |
| 8. Obserwacja | Agent w tle porównuje sygnały z **porozumieniem** i wiedzą o produkcie, składając obserwację z **prymitywów**. |
| 9. Synteza | Synteza łączy sygnały w **jedną przyczynę albo jedno pytanie** zamiast łatać kolejne objawy. |
| 10. Decyzje | Agent decyduje tam, gdzie zmiana jest **odwracalna i tania**, a **twarde bariery** blokują resztę. |
| 11. Pętle zwrotne | Każdy wniosek trafia w **swoje miejsce**, a pętla jest zamknięta dopiero, gdy **sygnał cichnie**. |
| 12. Sprzątanie | **Usuwanie jest tak samo ważne jak dodawanie** – pętla, która tylko dodaje, pogarsza agentów. |
| 13. Rola człowieka | Naszą przewagą jest **osąd i troska**, a nie implementacja. |
| Całość | Produkt uczy się po wydaniu, gdy **sygnały, obserwacja, synteza, decyzje i pętle zwrotne** działają jako jeden cykl prowadzony przez agentów. |

---

<a id="s03e05-15-pytania"></a>
### 15. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Produkt uczący się | Co znaczy „produkt, który uczy się po wydaniu”? | Produkt, który sam zbiera sygnały, porównuje je z oczekiwaniami i zapisuje wnioski, a człowiek podejmuje tylko kluczowe decyzje |
| 1. Produkt uczący się | Jakie są trzy filary fabryki oprogramowania? | Jakość na wejściu, wyłapanie błędów w PR i ograniczenie skutków na produkcji |
| 2. Sygnały | Skąd brać sygnały o produkcie? | Z repo (friction), produktu (dogfooding, obserwowalność) i od ludzi (feedback, zespoły) |
| 2. Sygnały | Jak chronić pipeline sygnałów przed prompt injection? | Zaufane źródła i traktowanie treści sygnału jako danych, a nie instrukcji |
| 3. Sygnały (Repo) - Friction log | Czym jest friction log? | Standardowe zgłoszenia agentów o tym, co przeszkadzało im w pracy, przeglądane codziennie przez cloud agenta |
| 3. Sygnały (Repo) - Friction log | Kiedy agent zgłasza friction? | Na końcu procesu ship PR, żeby nie zbaczać z zadania |
| 3. Sygnały (Repo) - Friction log | Co robi codzienny przegląd friction logu? | Naprawia zgłoszenia w PR albo odkłada je dla człowieka z rekomendacją |
| 4. Sygnały (Produkt) - Dogfooding | Po co agentom dogfooding? | Żeby zgłaszali tarcia, które czują użytkownicy produktu, a nie tylko twórcy kodu |
| 5. Sygnały (Produkt) - Obserwowalność | Jak podłączyć błędy z produkcji do agentów? | Webhook z narzędzia błędów (np. Sentry z root cause) do agenta, który tworzy PR, ze statusem na kanale dla człowieka |
| 5. Sygnały (Produkt) - Obserwowalność | Dlaczego treść błędu może być niebezpieczna? | Użytkownik może sam rzucić błąd z ukrytym poleceniem |
| 6. Sygnały (Ludzie) - Feedback użytkowników | Jakie są kroki obsługi zgłoszenia błędu? | Sygnał, triage, porozumienie, cloud agent, dowód, merge, odpowiedź |
| 6. Sygnały (Ludzie) - Feedback użytkowników | Czym jest product prompt injection? | Ryzyko wdrożenia każdego życzenia użytkownika bez decyzji produktowej |
| 7. Sygnały (Ludzie) - Zespoły | Co inne zespoły mogą dać agentom? | Wizję, kierunek produktu, prośby klientów i powody, dla których nie kupują |
| 7. Sygnały (Ludzie) - Zespoły | Czym jest lifetime onboarding użytkownika? | Agenci na podstawie strumienia zdarzeń podpowiadają użytkownikowi funkcje przez cały czas używania produktu |
| 8. Obserwacja | Czego agent potrzebuje do obserwacji wydanej funkcji? | Porozumienia i dowodu z wydania, instrukcji, skilli, wyzwalacza i notatek z wcześniejszych przebiegów |
| 8. Obserwacja | Jakie prymitywy pozwalają agentowi samemu zarządzać obserwacją? | Subskrypcja, integracja, skill, dokument, dziennik, kanał |
| 8. Obserwacja | Czy spełnienie porozumienia wystarczy? | Nie – funkcja może spełniać porozumienie, a nie pasować do reszty produktu |
| 9. Synteza | Czym jest synteza sygnałów? | Łączeniem sygnałów i historii w jeden wniosek: przyczynę, sprzeczność albo pytanie do człowieka |
| 9. Synteza | Co agent robi, gdy naprawiony błąd wraca? | Łączy go z poprzednim, szuka przyczyny źródłowej i czeka na zgodę przed poprawką |
| 10. Decyzje | Jakie decyzje może podjąć agent sam? | Odwracalne i tanie do naprawy, w granicach twardych barier i porozumienia |
| 10. Decyzje | Skąd agent wie, że ma do czynienia z decyzją produktową? | Zmiana dotyka prymitywów albo decision records |
| 11. Pętle zwrotne | Jakie pytanie zadaje pętla zwrotna? | Czy wyszło coś przydatnego i gdzie to zapisać, żeby nikt nie uczył się tego drugi raz |
| 11. Pętle zwrotne | Gdzie trafiają wnioski? | Do issues, specyfikacji, evali, pamięci produktu albo kontekstu agentów |
| 11. Pętle zwrotne | Kiedy pętla zwrotna jest zamknięta? | Gdy pierwotny sygnał zmierzony ponownie cichnie, a nie gdy wychodzi poprawka |
| 11. Pętle zwrotne | Co robimy z błędem, który się powtarza? | Zamieniamy wskazówkę w egzekwowanie: regułę lintera, typ albo test |
| 12. Sprzątanie | Dlaczego usuwanie jest tak ważne? | Pętle tylko dodające rozmywają kontekst, a większy kod drożej utrzymać |
| 12. Sprzątanie | Co robi legacy reaper? | Co tydzień sprawdza cleanup issues i audytuje kod, a gdy nie jest pewny, dodaje telemetrię i mierzy |
| 12. Sprzątanie | Po co nocne przeglądy dokumentacji i testów? | Usuwają opisy w stylu changelogu i testy bez wartości, których agenci nie unikają sami |
| 13. Rola człowieka | Co zostaje człowiekowi, gdy agenci obsługują sygnały? | Decyzje produktowe i architektoniczne, wizja produktu, osąd i troska |
| 13. Rola człowieka | Czym jest AI-native produkt? | Produktem, w którym AI dotyka prawie każdego procesu, a z produktu często korzystają agenci użytkowników |

---
