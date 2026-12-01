# S01E02 – Sterowanie modelem przez kontekst

## Spis treści

- [Opis](#opis)
- [1. Kontekst](#1-kontekst)
- [2. Kontekst - Ograniczenia](#2-kontekst---ograniczenia)
- [3. Kontekst - Rozwiązania ograniczeń](#3-kontekst---rozwiązania-ograniczeń)
- [4. Personalizacja harnessu](#4-personalizacja-harnessu)
- [5. Personalizacja (Wiedza) - AGENTS.md](#5-personalizacja-wiedza---agentsmd)
- [6. Personalizacja (Wiedza) - Skills](#6-personalizacja-wiedza---skills)
- [7. Personalizacja (Wiedza) - Memory](#7-personalizacja-wiedza---memory)
- [8. Personalizacja (Wiedza) - Baza wiedzy](#8-personalizacja-wiedza---baza-wiedzy)
- [9. Personalizacja (Wiedza) - Konfiguracja](#9-personalizacja-wiedza---konfiguracja)
- [10. Personalizacja (Działanie) - Narzędzia](#10-personalizacja-działanie---narzędzia)
- [11. Personalizacja (Działanie) - Subagenty](#11-personalizacja-działanie---subagenty)
- [12. Personalizacja (Działanie) - Hooki](#12-personalizacja-działanie---hooki)
- [13. Samodoskonalenie](#13-samodoskonalenie)
- [14. Wnioski](#14-wnioski)
- [15. Pytania](#15-pytania)

---

## Opis

**Cel wykładu:** zrozumieć, co agent widzi w kontekście i dlaczego nie zawsze z tego korzysta, żeby świadomie sterować jego zachowaniem (AGENTS.md, skills, narzędzia, subagenty) i przy okazji zmniejszyć własne obciążenie poznawcze.

> Model żyje jak bohater **Dnia Świstaka**: co rano **budzi się bez pamięci** (kontekst i jego ograniczenia, sekcje 1–3), czyta **karteczki zostawione na lodówce** (AGENTS.md, skills, memory, baza wiedzy, konfiguracja, sekcje 4–9), w ciągu dnia **sam szuka informacji i wysyła pomocników** (narzędzia, subagenty, sekcje 10–11), a niektóre rzeczy dzieją się zawsze, jak **budzik o 6:00** (hooki, sekcja 12). Wieczorem **poprawia karteczki na jutro** (samodoskonalenie, sekcja 13).

**Jak łączą się sekcje:**

- **1. Kontekst → 2. Kontekst - Ograniczenia** – model wie tylko to, co ma w kontekście, ale nawet to, co tam jest, nie zawsze zostanie użyte.
- **2. Kontekst - Ograniczenia → 3. Kontekst - Rozwiązania ograniczeń** – większość przyczyn jest poza naszą kontrolą, więc szukamy tego, na co mamy wpływ.
- **3. Kontekst - Rozwiązania ograniczeń → 4. Personalizacja harnessu** – krótkie wątki zmuszają agenta do odkrywania kontekstu od nowa, więc harness musi go dostarczać automatycznie na starcie.
- **4. Personalizacja harnessu → 5–9. Personalizacja (Wiedza)** – z wielu elementów personalizacji najpierw te, które dają agentowi wiedzę: od pliku ładowanego zawsze po pliki, do których agent sięga sam.
- **5. Personalizacja (Wiedza) - AGENTS.md → 6. Personalizacja (Wiedza) - Skills** – wszystko w AGENTS.md zajmuje kontekst w każdym wątku, więc rzadziej potrzebną wiedzę przenosimy do skilli.
- **6. Personalizacja (Wiedza) - Skills → 7. Personalizacja (Wiedza) - Memory** – AGENTS.md i skills piszemy z góry, a to, czego agent dowie się w trakcie pracy, znika razem z wątkiem; zapamiętuje to memory.
- **7. Personalizacja (Wiedza) - Memory → 8. Personalizacja (Wiedza) - Baza wiedzy** – memory to notatki agenta w jednym harnessie, zwykle jednej osoby; wiedza wspólna dla zespołu, innych agentów i ludzi trafia do bazy wiedzy.
- **8. Personalizacja (Wiedza) - Baza wiedzy → 9. Personalizacja (Wiedza) - Konfiguracja** – baza wiedzy opisuje produkt, ale nie samego agenta; o swoich ustawieniach agent dowiaduje się z konfiguracji i może je zmieniać.
- **9. Personalizacja (Wiedza) - Konfiguracja → 10. Personalizacja (Działanie) - Narzędzia** – przejście od wiedzy do działania: wiedza tylko mówi, jak działać; żeby agent sam zdobył brakujący kontekst i coś zrobił, potrzebuje narzędzi.
- **10. Personalizacja (Działanie) - Narzędzia → 11. Personalizacja (Działanie) - Subagenty** – każdy wynik narzędzia zapycha kontekst głównego wątku, więc część pracy oddajemy do osobnych kontekstów.
- **11. Personalizacja (Działanie) - Subagenty → 12. Personalizacja (Działanie) - Hooki** – narzędzia i subagenty uruchamia model, gdy uzna je za potrzebne; to, co musi się wydarzyć zawsze, przejmują hooki wykonywane przez harness.
- **12. Personalizacja (Działanie) - Hooki → 13. Samodoskonalenie** – mamy już wszystkie mechanizmy sterowania, więc zostaje pytanie, jak je z czasem poprawiać, nie komplikując systemu.

---

## 1. Kontekst

**Kontekst to wszystko, co model widzi w danym wątku, złożone dla niego przez harness – na starcie sesji model nie wie nic o nas, projekcie ani zadaniu, więc kontekst to całe jego „rozumienie sytuacji”.**

- **Dzień Świstaka** – model budzi się w każdym wątku z wiedzą z treningu, ale bez wiedzy, gdzie jest, po co i co ma robić. Kontekst to karteczki, które mu zostawiamy.
- **Zachowanie agenta zależy od kontekstu** co najmniej tak samo jak od modelu – to nasze główne narzędzie sterowania.
- **Kontekst to nie tajemnica** – można zapytać agenta, co widzi, i dostać listę bloków od góry do dołu.

**Przykład: prompt, który pokazuje kontekst agenta:**

```
Nie uruchamiaj żadnych narzędzi. Wypisz bloki kontekstu, które teraz widzisz,
od góry do dołu: system prompt, narzędzia, skills itd.
```

### Co widzi agent

**To, co widzi agent, to bloki kontekstu złożone przez harness – dużo więcej niż nasza wiadomość, także po niej.**

Kolejność bloków w Claude Code (uproszczona):

```
┌ definicje narzędzi (Agent, Bash, Edit, Read, Write…)
│ system prompt (tożsamość, zasady, styl, „potwierdź ryzykowne akcje”, zarządzanie kontekstem)
│ CLAUDE.md (globalny i projektowy), MEMORY.md
│ git status, zasady commitów i PR
│ ── wiadomość użytkownika ──
│ środowisko, output style
│ lista narzędzi odroczonych (deferred – sama nazwa, schemat na żądanie)
│ typy agentów, serwery MCP, lista skilli, auto mode
└ przypomnienia (system reminders), dzisiejsza data
```

| Harness | Cechy kontekstu |
|---|---|
| **Claude Code** | Rozbudowany: narzędzia, system prompt, CLAUDE.md, git status; dużo bloków dopiero po wiadomości użytkownika |
| **Codex** | Podobna struktura; wiadomość użytkownika bliżej końca |
| **Pi** | Minimalny: krótki system prompt, 4 narzędzia (`read`, `bash`, `edit`, `write`), skills, instrukcje projektu, kontekst projektu, wiadomość |

> Kolejność bloków różni się między harnessami, ale zasada jest ta sama: model zna tylko to, co dostał.

### Nie tylko tekst

**„Nie tylko tekst” to zasada, że w kontekście mogą być też obrazy – dla modelu obraz to po prostu kolejny fragment kontekstu.**

- Zrzut ekranu ze strzałką i dopiskiem „Ugly. Get rid of it.” – bez żadnego tekstu w wiadomości – wystarczy, żeby agent znalazł ikonę w kodzie i ją usunął.
- Agent sam może dodać obraz do kontekstu: uruchamia zmianę, otwiera przeglądarkę, robi zrzut ekranu narzędziem i ocenia wynik.

### Rzeczy pierwszej klasy vs zwykły tekst

**Rzecz pierwszej klasy to element, który ma w API własny, wbudowany format i z którym model uczył się pracować w treningu – wszystko inne to zwykły tekst w wiadomościach, który działa tylko dlatego, że model umie czytać instrukcje.**

**Rzeczy pierwszej klasy** (*first-class citizens*; API Anthropic):

| Element | Przykład | Kierunek |
|---|---|---|
| Role wiadomości | `system`, `user`, `assistant` – kto mówi | Wejście (`system`, `user`), wyjście (`assistant`) |
| Definicje narzędzi | Pole `tools`: nazwa, opis, schemat parametrów | Wejście |
| Tool call | Blok `tool_use` z nazwą narzędzia i argumentami | Wyjście |
| Wynik narzędzia | Blok `tool_result` powiązany z tool callem przez `id` | Wejście |
| Obraz, dokument PDF | Blok treści `image` lub `document` | Wejście |
| Reasoning | Blok `thinking` | Wyjście |

**Zwykły tekst:**

| Element | Gdzie go widać | Kierunek |
|---|---|---|
| AGENTS.md / CLAUDE.md | Tekst w system prompcie lub pierwszej wiadomości | Wejście |
| Memory (`MEMORY.md`) | Tekst obok AGENTS.md | Wejście |
| Lista skilli | Tekst z nazwami i opisami | Wejście |
| Lista typów subagentów | Tekst z nazwami i opisami, obok narzędzia `Agent` | Wejście |
| System reminders, data, git status | Tekst w wiadomości, owinięty w znaczniki (np. `<system-reminder>`) | Wejście |
| Treść skilla, raport subagenta | Tekst w wyniku narzędzia (`tool_result`) | Wejście |

- **Reasoning to brudnopis modelu** – model myśli, pisząc; osobny blok pozwala harnessowi oddzielić rozważania od odpowiedzi i odesłać je w pętli narzędzi.
- **Dlatego skill i subagent potrzebują narzędzia** – lista nazw to zwykły tekst, a jedyny wbudowany sposób, żeby coś uruchomić, to tool call (sekcja 11).

### Dwie strony kontekstu

**Dwie strony kontekstu to kontekst modelu i kontekst w naszej głowie – liczy się nie tylko to, co widzi agent, ale też to, co sami musimy pamiętać.**

- **Kontekst modelu** – wszystko, co agent widzi w wątku (cała sekcja 1).
- **Kontekst w naszej głowie** – wszystko, co sami musimy pamiętać i pilnować podczas pracy z agentami; to **obciążenie poznawcze** (*cognitive load*).
- Wiele agentów naraz → ciągłe przełączanie i decyzje → zmęczenie → akceptujemy wszystko, a agentom brakuje kontekstu → **slop** (bylejakość).
- **Wyjście ze spirali** – rozumiemy kontekst modelu i dostarczamy go automatycznie (AGENTS.md, skills, hooki itd., sekcje 4–12). Wtedy nie trzymamy go w głowie i nie podajemy ręcznie w każdym wątku. Mamy mniej na głowie i możemy skupić się na tym, co ważne.

---

## 2. Kontekst - Ograniczenia

**Ograniczenia kontekstu to powody, przez które model nie używa tego, co ma w kontekście, albo nie ma w nim tego, co powinien – sama obecność informacji nie znaczy, że model jej użyje, bo prompt to nie program wykonywany linia po linii.**

- **Model to nie kompilator** – reguły i warunki w prompcie zwiększają szansę, ale niczego nie gwarantują. Jak model przetwarza kontekst w środku, wciąż jest przedmiotem badań.

| Ograniczenie | Przyczyna | Rozwiązanie |
|---|---|---|
| **Attention** – model nie łączy reguł, faktów i instrukcji | Słabe rozumienie relacji między pojęciami w długim kontekście | Krótkie wątki, mniej instrukcji (sekcja 3) |
| **Instruction following** – model nie wykonuje polecenia; szczególny przypadek: **instruction drift** (z czasem przestaje) | Słabość modelu w trzymaniu się instrukcji systemu, dewelopera, użytkownika; przy drifcie – coraz dłuższy kontekst | Krótkie, jasne instrukcje; skills zamiast długich plików (sekcja 6); krótkie wątki (sekcja 3); hooki dla reguł, które muszą zadziałać zawsze (sekcja 12) |
| **Context issues** (*silent context loss*) – myślimy, że model coś widzi, a nie widzi | Harness przycina lub kompresuje kontekst (auto-compaction), oszczędzając tokeny; błędy techniczne | Krótkie wątki; pytać agenta, co widzi (sekcja 1) |
| **Missing context** – informacja nigdy nie trafiła do modelu | Jak człowiek: bez danych nie zrozumie zadania; zgaduje albo halucynuje | Handoff, wiedza w kodzie (sekcja 3); AGENTS.md, baza wiedzy (sekcje 5, 8) |
| **Rozumienie ogólnego kontekstu** – model inaczej interpretuje pojęcia | Różne znaczenia słów; problemy ze szczegółami w obrazie, audio; „ciche” błędy przy czytaniu strony lub dokumentu | Słownik pojęć w AGENTS.md (sekcja 5) |
| **Brak współdzielenia między wątkami** – poprawiony błąd wraca w innym wątku | Każdy wątek ma osobny kontekst; wątki nie wiedzą o sobie | Wiedza zapisana w kodzie i plikach (sekcja 3), memory (sekcja 7) |
| **Limit okna** – błąd przy przepełnieniu | Okno obejmuje wejście i wyjście – przy 95% zajętego okna wystarczy, że reasoning, tool call lub odpowiedź przekroczy pozostałe 5% | Krótkie wątki, subagenty (sekcja 11) |

> **Większość przyczyn jest poza naszą kontrolą – ale nie wszystkie.** Pracujemy na zwiększaniu szansy, a nie na pewności.

---

## 3. Kontekst - Rozwiązania ograniczeń

**Rozwiązania ograniczeń kontekstu to sposoby, którymi sami decydujemy, co i kiedy trafia do kontekstu – najprostsza zasada to: trzymaj wątki jak najkrótsze.**

| Rozwiązanie | Jak działa | Na jakie ograniczenie (sekcja 2) |
|---|---|---|
| **Krótkie wątki** – wątek „jednorazowy”, zamykany zaraz po zadaniu | Mniej tekstu → lepsza uwaga, mniej kompresji, daleko od limitu okna | Attention, context issues, limit okna |
| **Handoff** – plik z opisem stanu pracy dla kolejnego wątku | Agent zapisuje, co zrobił i co zostało; nowy wątek czyta plik zamiast odkrywać wszystko od nowa | Brak współdzielenia między wątkami, missing context |
| **Wiedza w kodzie** – kod i pliki jako wspólna pamięć wątków | Najlepsze źródło dla modelu to sam kod; dobry układ plików ułatwia znalezienie | Brak współdzielenia między wątkami |
| **Pytanie agenta** – „co widzisz?”, „dlaczego tak zrobiłeś?” | Agent pokazuje swój kontekst i powód decyzji; poprawiamy źródło problemu (sekcja 13) | Context issues, missing context |
| **Personalizacja harnessu** – wiedza (AGENTS.md, skills, memory, baza wiedzy, konfiguracja) i działanie (narzędzia, subagenty, hooki), sekcje 4–12 | Harness sam dostarcza wiedzę, na starcie albo na żądanie, i oddaje część pracy do osobnych kontekstów, z których wraca tylko krótki wynik | Missing context, rozumienie ogólnego kontekstu, attention, limit okna |

**Przykład: handoff między dwiema sesjami:**

```
# Sesja 1
User:  Dodajemy do koszyka kody rabatowe i paragon. Zrób tylko krok 1 i testy.
Agent: (zmienia cart.js, testy 8/8 OK, zapisuje handoff.md)           ≈ 5 000 tokenów

# handoff.md
# Cart: discount codes + receipt
Praca podzielona na 2 kroki.
Zrobione: krok 1 – kod SAVE10 (−10%), testy przechodzą.
Do zrobienia: krok 2 – funkcja receipt(), zwraca jeden string.

# Sesja 2 (nowy wątek, bez historii)
User:  Kontynuuj pracę opisaną w handoff.md.
Agent: cat handoff.md → implementuje krok 2                            ≈ 500 tokenów
```

> Nowy wątek wydaje się stratą, bo agent musi odkryć kontekst od nowa – dlatego kontekst trzeba mu **podać automatycznie** (sekcja 4).

---

## 4. Personalizacja harnessu

**Personalizacja harnessu to dopasowanie harnessu do nas i projektu tak, żeby sam dawał agentowi potrzebny kontekst i możliwości – podstawowym budulcem są system plików i pliki tekstowe.**

- **Pliki tekstowe jako prymityw** – w plikach są sesje, ustawienia, instrukcje. Agent umie je edytować, więc **może zmieniać własne ustawienia**.
- Elementy można definiować **globalnie** (wszystkie projekty, tylko u nas) albo **lokalnie** (projekt, dla całego zespołu).

### Podział według roli vs mechanizmu vs kanału

**Elementy personalizacji można podzielić na trzy sposoby: według roli (po co element jest), według mechanizmu (kto i kiedy wkłada go do kontekstu) albo według kanału (w jakiej formie i skąd przychodzi) – to trzy perspektywy na te same elementy.**

| | Podział według roli | Podział według mechanizmu | Podział według kanału |
|---|---|---|---|
| Pytanie | Czego użyć, żeby agent coś **wiedział** albo coś **zrobił**? | Czy to **na pewno** trafi do kontekstu i kto o tym decyduje? | W jakiej **formie** i **skąd** element przychodzi? |
| Grupy | Wiedza, działanie | Kontekst startowy, wywołanie narzędzia, wywołanie przez użytkownika, zdarzenie w harnessie | Wbudowane w harness, pliki, MCP, CLI |
| Przydaje się przy | Projektowaniu personalizacji | Debugowaniu: „czemu agent tego nie użył?” | Wyborze, jak zbudować i rozdać element (koszt kontekstu, odkrywalność) |

### Podział według roli

**Podział według roli dzieli elementy na te, które dają agentowi wiedzę, i te, które pozwalają mu działać.**

| Element | Rola | Co to jest | Kiedy trafia do kontekstu |
|---|---|---|---|
| **AGENTS.md** (sekcja 5) | Wiedza | Główny plik z ogólnym kontekstem projektu i zasadami (`CLAUDE.md` w Claude Code) | Zawsze, na początku wątku |
| **Skills** (sekcja 6) | Wiedza | Folder z `SKILL.md` i opcjonalnymi skryptami, opisujący jeden proces | Nazwa i opis zawsze; treść na żądanie |
| **Memory** (sekcja 7) | Wiedza | Wspomnienia dostępne między wątkami (np. `MEMORY.md`), zapisywane automatycznie lub na prośbę | Zależnie od harnessu: indeks na start, reszta na żądanie |
| **Baza wiedzy** (sekcja 8) | Wiedza | Pliki o produkcie i procesach, niezwiązane z jednym harnessem | Na żądanie (agent czyta pliki); może też być stroną dla ludzi |
| **Konfiguracja** (sekcja 9) | Wiedza | Ustawienia harnessu dostępne dla agenta wraz z dokumentacją | Gdy agent jej potrzebuje – można „porozmawiać z agentem o nim samym” |
| **Narzędzia** (sekcja 10) | Działanie | Funkcje, które agent wywołuje: wbudowane albo własne, dostarczane przez MCP lub CLI | Schematy na start albo na żądanie (wyszukiwanie narzędzi) |
| **Subagenty** (sekcja 11) | Działanie | Pliki z instrukcją i ustawieniami (model, narzędzia, uprawnienia); także **workery** – subagenty w osobnym procesie (sekcja 11) | Nazwa i opis zawsze; uruchamiane jak narzędzie |
| **Hooki** (sekcja 12) | Działanie | Własna logika podpięta pod niemal każdy moment interakcji | Zależnie od hooka |

- **Wiedza** (sekcje 5–9) – AGENTS.md, skills, memory, baza wiedzy, konfiguracja mówią agentowi, co wiedzieć i jak działać.
- **Działanie** (sekcje 10–12) – narzędzia, subagenty, hooki pozwalają mu coś zrobić: zdobyć kontekst, oddać pracę do osobnego wątku albo uruchomić własną logikę w stałym momencie.
- **Konfiguracja działa też poza kontekstem** – część ustawień (uprawnienia, model) harness egzekwuje sam, bez udziału modelu; dla modelu to wiedza, dla harnessu reguła.
- Według tego podziału ułożone są sekcje 5–12.

### Podział według mechanizmu

**Podział według mechanizmu dzieli elementy według tego, kto i kiedy wkłada je do kontekstu – harness na starcie, model przez wywołanie narzędzia, użytkownik albo harness przy zdarzeniu.**

| Mechanizm | Kto uruchamia | Elementy | Ryzyko (sekcja 2) |
|---|---|---|---|
| **Kontekst startowy** – harness wkleja na początku wątku | Harness, zawsze | AGENTS.md, indeks memory (`MEMORY.md`), definicje narzędzi, **nazwy i opisy** skilli i subagentów | Jest w kontekście, ale model może to zignorować (attention, instruction following) |
| **Wywołanie narzędzia** – model zwraca polecenie, harness je wykonuje, wynik wraca do kontekstu | Model, gdy uzna za potrzebne | Narzędzia, **treść** skilla, subagenty, workery, pliki memory, baza wiedzy, konfiguracja (zwykły odczyt i edycja plików) | Model może nie wywołać tego, co trzeba |
| **Wywołanie przez użytkownika** – człowiek sam dołącza coś do wiadomości | Użytkownik | Slash command (skill, MCP prompt), `@plik`, wklejony obraz, dołączony MCP resource | Zależy od naszej pamięci – obciążenie poznawcze (sekcja 1) |
| **Zdarzenie w harnessie** – model nie bierze udziału | Harness, w ustalonym momencie | Hooki, worker uruchamiany harmonogramem lub webhookiem | Zawsze się uruchomi; ryzyko tylko w samej logice |

- **Prawie wszystko to wywołanie narzędzia** – baza wiedzy, konfiguracja i pliki memory to mechanicznie zwykły odczyt pliku; skill też (w Pi agent czyta `SKILL.md` narzędziem `read`).
- **Jeden element, dwa mechanizmy** – skill ma część startową (nazwa i opis) i część na żądanie (treść); tak samo subagenty, memory i narzędzia z wyszukiwaniem.

### Podział według kanału

**Podział według kanału dzieli elementy według tego, w jakiej formie są dostarczone – wbudowane w harness, jako pliki, przez serwer MCP albo jako program CLI; kanał nie przesądza ani o roli, ani o mechanizmie.**

| Kanał | Co dostarcza | Rola | Mechanizm | Skąd model wie, że to istnieje |
|---|---|---|---|---|
| **Wbudowane w harness** | System prompt, narzędzia (`Read`, `Bash`, `Edit`), subagenty (np. `Explore`, `Plan`) | Wiedza i działanie | Kontekst startowy, wywołanie narzędzia | Od startu – są w system prompcie i definicjach narzędzi |
| **Pliki** | AGENTS.md, skills, memory, baza wiedzy, konfiguracja, definicje subagentów, konfiguracja hooków | Wiedza i działanie | Wszystkie cztery: AGENTS.md na starcie, treść skilla na żądanie modelu lub użytkownika (slash command), hook przy zdarzeniu | Harness wkleja plik albo jego nazwę i opis; resztę agent znajduje sam |
| **MCP – tools** | Narzędzia z zewnętrznego serwera | Działanie | Wywołanie narzędzia | Schemat w kontekście od startu albo przez wyszukiwanie narzędzi |
| **MCP – resources** | Dane: pliki, rekordy, dokumenty | Wiedza | Wywołanie przez użytkownika albo wywołanie narzędzia | Lista zasobów na żądanie |
| **MCP – prompts** | Gotowe instrukcje, zwykle jako slash command | Wiedza | Wywołanie przez użytkownika | Lista komend |
| **CLI** | Program uruchamiany przez `Bash` (`gh`, `npm`, własny skrypt) | Działanie | Wywołanie narzędzia (`Bash`) | **Brak schematu w kontekście** – model zna program z treningu, z AGENTS.md lub skilla; szczegóły sprawdza przez `--help` |

- **MCP vs CLI** – oba dają działanie przez wywołanie narzędzia; różnią się odkrywalnością:
  - **MCP** – schematy są w kontekście, więc model łatwo je znajdzie, ale kosztują tokeny.
  - **CLI** – nic nie kosztuje, dopóki nie jest użyte, ale model musi skądś wiedzieć, że istnieje; dlatego CLI często łączy się ze skillem lub wpisem w AGENTS.md.
- **Pliki obejmują wszystko** – jedyny kanał, który daje każdą rolę i każdy mechanizm; dlatego pliki tekstowe to prymityw personalizacji.
- **Plugin to nie osobny kanał** – to paczka z plikami i serwerami MCP; model widzi tylko jej zawartość (sekcja 12).

> Nasza rola: trzymać system **tak prosty, jak to możliwe**.

---

## 5. Personalizacja (Wiedza) - AGENTS.md

**AGENTS.md to plik, który harness ładuje na początku każdego wątku – służy do wiedzy, której nie da się łatwo zdobyć, i do sterowania zachowaniem, a nie do opisywania tego, co agent sam znajdzie jedną komendą.**

- **CLAUDE.md** – nazwa tego pliku w Claude Code; plik może wskazywać inne dokumenty (moduły, funkcje, których nie widać z kodu).
- **Kieruje, ale nie gwarantuje** – agent nie zawsze zastosuje każdą regułę (sekcja 2).

| Do AGENTS.md | Poza AGENTS.md |
|---|---|
| Krótki opis projektu – co to jest | Ścieżki do plików – model świetnie je znajduje |
| Wartości projektu, które model łamie (np. wydajność, praca zdalna) | Wszystko, co da się zdobyć jedną komendą |
| Sposób myślenia autora („measure twice, cut once”, YAGNI) | Rzadko potrzebne procedury → skills (sekcja 6) |
| **Słownik pojęć** zespołu | Szczegółowe instrukcje do jednego zadania |

- **Słownik pojęć** (*glossary*) – wspólna gramatyka: model nie nazywa jednej rzeczy na trzy sposoby w trzech wątkach. Daje więcej, niż się wydaje.
- Treść bywa „na wyczucie” (*vibes*) – chodzi o to, żeby skierować model w stronę naszego sposobu myślenia.
- **Jak poprawiać:** gdy agent zrobi coś nie tak (zły plik, złe narzędzie, push bez zgody, zbyt długa praca), zapytaj go, dlaczego – i popraw plik.

**Przykład: AGENTS.md w stylu T3 Code** (skrócony):

```markdown
# T3 Code
Minimalny interfejs webowy dla agentów kodujących.

## Co jest dla nas ważne
- Open at the core – otwarty rdzeń.
- Performance – nie wprowadzaj zmian, które spowalniają aplikację.
- Remote-ready – każda funkcja działa zdalnie tak samo jak lokalnie.
- Multi-surface – web, desktop i mobile.

## Jak pracujemy
- Measure twice, cut once.
- You ain't gonna need it.

## Słownik
- thread – jedna rozmowa z agentem
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Wszystko w AGENTS.md zajmuje kontekst w każdym wątku, także gdy nie jest potrzebne (np. komendy Tailscale na lokalnej maszynie) | **Skills** (sekcja 6) – wiedza ładowana tylko wtedy, gdy jest potrzebna |

---

## 6. Personalizacja (Wiedza) - Skills

**Skill to instrukcja, którą model wczytuje sam, gdy uzna ją za potrzebną – w kontekście jest tylko jego nazwa i opis.**

- **Skill** – folder z plikiem `SKILL.md` (nazwa, opis, opcjonalne metadane, treść) i opcjonalnymi skryptami.
- **Ładowanie na żądanie** – model widzi tylko nazwę i opis; treść trafia do kontekstu, gdy model (albo użytkownik, np. slash command) ją wywoła.
- **Opis = trigger** – opis nie mówi, *co* skill robi, tylko **kiedy** go użyć. Od niego zależy, czy model go wybierze.
- **Prosta nazwa** – łatwo ją zapamiętać i łatwo ją wybrać modelowi; nazwy skilli łatwo się na siebie nakładają.

**Przykład: skill wywoływany tylko na hasło** (`SKILL.md`):

```markdown
---
name: full-stop
description: Use when Theo asks for "full stop" or explicitly invokes this skill. Not when he asks to stop working.
---
Theo is not watching. Own the work until the PR is ready to merge.
1. Fix, verify, review – loop until it works.
2. Open a PR and monitor it until it is ready.
3. Never merge. Stop and tell Theo it is ready.
```

| Opis | Kiedy model wczyta skill |
|---|---|
| Wąski („Use when Theo asks for full stop”) | Tylko na wyraźne hasło |
| Szeroki („Use whenever an agent drafts, posts or replies to PR comments”) | Sam, gdy pasuje do sytuacji – także w innych skillach |

### Jak pisać skills

**Dobrze napisany skill to krótka instrukcja z jasnym celem i zasadami zamiast szczegółowych reguł – działa lepiej niż długi i szczegółowy.**

| Zamiast | Lepiej |
|---|---|
| Długi skill z wieloma regułami (szansa, że model wykona wszystkie ≈ 0) | Krótki skill, prosty przepływ 1–2–3–4–5 |
| Jeden skill na wszystko | **Router skill** – krótki skill, który wskazuje inne skille |
| Szczegółowe instrukcje „co robić” | **Zasady** i sposób myślenia, które model dopasuje do sytuacji |
| Dokumentacja narzędzia wklejona do skilla | Informacja, **jak łatwo dotrzeć** do aktualnej dokumentacji |
| Długie opisy stylu | **Semantic anchors** – słowa z bogatymi skojarzeniami (np. „Noir”: cienie, cynizm, moralna niejednoznaczność) |
| Sztywny scenariusz | Skill, w którym model **steruje sobą**: zadaje sobie pytania i odpowiada na nie |

- **Dlaczego długie instrukcje szkodzą:** model je ignoruje lub źle rozumie, traci elastyczność, rozprasza się, a skill trudniej utrzymać i szybciej się dezaktualizuje.
- **Generowanie skilli** – LLM dobrze **formułuje**, ale słabo **kompresuje, uogólnia i upraszcza**. Pierwszą wersję może napisać agent, potem usuń ręcznie zbędny tekst.
- **Meta-skill** – „skill do tworzenia skilli”; agent iteracyjnie kształtuje nowe skille i w ten sposób „się uczy”.
- **Osobiste vs projektowe** – skills osobiste (np. „nie przeszkadzaj, dopóki PR nie jest gotowy”) działają tylko u nas i nie zmieniają pracy zespołu.
- **Bezpieczeństwo** – sprawdź skill przed instalacją: może ukrywać instrukcje przed recenzentem (prompt injection).

> Mniej tekstu, prostsze instrukcje – lepszy skill.

| Ograniczenie | Rozwiązanie |
|---|---|
| AGENTS.md i skills piszemy z góry – to, czego agent dowie się w trakcie pracy, znika razem z wątkiem | **Memory** (sekcja 7) – agent sam zapisuje wiedzę na kolejne wątki |

---

## 7. Personalizacja (Wiedza) - Memory

**Memory to notatki, które agent zapisuje sam, żeby wiedza z jednego wątku była dostępna w kolejnych.**

- **Memory** – wspomnienia dostępne między wątkami, zapisywane automatycznie (agent sam uzna, że coś warto zapamiętać) albo na prośbę („zapamiętaj, że…”).
- **Indeks + pliki** – częsty wzorzec: krótki indeks (`MEMORY.md`) ładowany na start, a treść wspomnień w osobnych plikach czytanych na żądanie – podobnie jak skills (sekcja 6).
- **Wiele implementacji** – nawet jeden harness może mieć kilka rodzajów pamięci (np. o użytkowniku, o projekcie, uwagi do sposobu pracy).
- **Co zapisywać** – to, czego nie widać w kodzie ani w historii gita: preferencje, decyzje, uwagi „nie rób tak, bo…”.
- **Ryzyko** – wspomnienie opisuje stan z chwili zapisu i się starzeje; nieaktualne trzeba usuwać (sekcja 13).

**Przykład: indeks pamięci i jedno wspomnienie** (Claude Code, uproszczony):

```markdown
# MEMORY.md
- [Jeden kod rabatowy](discount-rules.md) – kody rabatowe w koszyku się nie łączą

# discount-rules.md
---
name: discount-rules
description: Kody rabatowe w koszyku się nie łączą
type: project
---
Koszyk przyjmuje tylko jeden kod rabatowy naraz.
Why: decyzja zespołu – łączenie kodów dawało ujemne ceny.
```

| | AGENTS.md (sekcja 5) | Memory | Handoff (sekcja 3) |
|---|---|---|---|
| Kto pisze | Zespół (lub agent na prośbę) | Agent, sam albo na prośbę | Agent na koniec pracy |
| Zakres | Projekt, cały zespół | Zwykle jeden użytkownik | Jedno zadanie |
| Jak długo żyje | Długo, zmieniany świadomie | Do usunięcia | Do końca zadania |

> Memory to karteczki, które agent pisze sam sobie – my sprawdzamy, czy wciąż mówią prawdę.

| Ograniczenie | Rozwiązanie |
|---|---|
| Memory należy do jednego harnessu i zwykle jednej osoby – zespół, inni agenci i ludzie jej nie widzą | **Baza wiedzy** (sekcja 8) – wspólne pliki o produkcie i procesach |

---

## 8. Personalizacja (Wiedza) - Baza wiedzy

**Baza wiedzy to zwykłe pliki o produkcie i procesach – niezależne od harnessu, więc korzystają z nich wszyscy agenci i ludzie.**

- **Baza wiedzy** – zbiór plików (zwykle Markdown) z wiedzą, której nie ma w kodzie: reguły biznesowe, procesy, decyzje.
- **Niezależna od harnessu** – ten sam folder czyta Claude Code, Codex, Pi i człowiek; zmiana narzędzia niczego nie psuje.
- **Na żądanie** – agent czyta pliki, gdy ich potrzebuje; AGENTS.md wskazuje tylko, gdzie leżą i kiedy do nich zajrzeć (sekcja 5).
- **Dla ludzi też** – z tych samych plików można zbudować stronę (np. Astro, Next) dla zespołu, użytkowników i ich agentów.

**Przykład: baza wiedzy i wskazanie w AGENTS.md:**

```
docs/
├─ product.md      – co robi sklep i dla kogo
├─ discounts.md    – reguły kodów rabatowych
└─ release.md      – jak wydajemy nową wersję

# AGENTS.md
Wiedza o produkcie i procesach: docs/.
Przed zmianą reguł koszyka przeczytaj docs/discounts.md.
```

| | Memory (sekcja 7) | Baza wiedzy |
|---|---|---|
| Kto pisze | Agent | Zespół (ludzie i agenci) |
| Dla kogo | Jeden harness, zwykle jedna osoba | Agenci, zespół, użytkownicy |
| Zawiera | Preferencje, uwagi do pracy | Produkt, procesy, reguły |

> Memory to notes agenta, baza wiedzy to firmowa biblioteka.

| Ograniczenie | Rozwiązanie |
|---|---|
| Baza wiedzy opisuje produkt, ale nie samego agenta – jego uprawnienia, model, ustawienia | **Konfiguracja** (sekcja 9) |

---

## 9. Personalizacja (Wiedza) - Konfiguracja

**Konfiguracja to ustawienia harnessu zapisane w plikach tekstowych z dokumentacją – agent może je przeczytać, wyjaśnić i sam zmienić.**

- **Zakres** – uprawnienia, model, narzędzia, MCP, hooki; ustawienia globalne (tylko u nas) albo projektowe (dla zespołu, sekcja 4).
- **Self-configuration** – agent ma dostęp do swoich ustawień i dokumentacji, więc można **porozmawiać z agentem o nim samym** i wspólnie dobrać ustawienia.
- **Dynamiczna praca** – agent może sam uznać, jakie ustawienia pasują do zadania, i je dostosować.
- **Nie każdy harness to umie** – warto wybrać taki, który umie (np. Pi, OpenCode, Claude Code).
- **Uprawnienia przeglądamy** – agent, który zmienia własne ustawienia, może sam sobie dać za dużo.

**Przykład: agent zmienia własne ustawienia** (Claude Code):

```
User:  Czemu za każdym razem pytasz o zgodę na `npm test`? Pozwól na to w tym projekcie.
Agent: (dopisuje regułę do .claude/settings.json)

# .claude/settings.json
{
  "permissions": {
    "allow": ["Bash(npm test:*)"]
  }
}
```

> Robot, który sam dokręca swoje śrubki – a my decydujemy, których śrubek nie wolno mu ruszać.

| Ograniczenie | Rozwiązanie |
|---|---|
| Cała wiedza (sekcje 5–9) tylko mówi agentowi, jak działać – sam nie zdobędzie danych ani niczego nie zrobi | **Narzędzia** (sekcja 10) |

---

## 10. Personalizacja (Działanie) - Narzędzia

**Narzędzia to funkcje, które agent wywołuje, żeby sam zdobyć brakujący kontekst i coś zrobić – wszystko, co zwrócą, staje się częścią kontekstu i wpływa na zachowanie modelu.**

- **Native vs custom** – harness ma kilka narzędzi wbudowanych; własne dodajemy przez **MCP** albo lokalne **CLI**.

1. **Discovery** – agent poznaje dostępne narzędzia.
2. **Request** – model wybiera narzędzie i generuje payload (także kilka narzędzi naraz, równolegle).
3. Harness wykonuje narzędzie.
4. **Response** – wynik wraca do kontekstu; model decyduje, co dalej.

- **Programmatic tool use** – agenci coraz częściej piszą kod, który korzysta z narzędzi lub wprost z API.

| | Wszystkie schematy z góry | Narzędzie do wyszukiwania narzędzi |
|---|---|---|
| W kontekście | Schematy wszystkich narzędzi | 1 narzędzie + krótka instrukcja, jak przeszukać katalog |
| Koszt kontekstu | Wysoki – także gdy narzędzie niepotrzebne | Niski |
| Użycie | Od razu | Dodatkowy krok przed wywołaniem |

### Request

**Request to wywołanie narzędzia przez model, czyli nazwa narzędzia i argumenty zgodne ze schematem – schemat pilnuje kształtu wywołania, ale wartości model generuje z kontekstu i wiedzy z wag.**

- Model może się pomylić albo halucynować wartości argumentów.
- **Prompt injection** – model można nakłonić, żeby wyciągnął dane jednym narzędziem i wysłał je innym. Problem wciąż otwarty; wszystkie modele są podatne.

### Response

**Response to wynik narzędzia, który harness odsyła do kontekstu – dla modelu to zwykły tekst, więc projektuj go tak, jakbyś pisał prompt.**

- **Duży wynik** – harness zapisuje go do pliku, a agent czyta tylko fragment.
- **Hints** – odpowiedź może zawierać nie tylko dane, ale też **podpowiedź, co dalej**, bo to model decyduje, co i jak wywołać.
- **Błędy** – harness nie powinien rzucać wyjątku, tylko oddać szczegóły błędu modelowi; agent może się **naprawić** albo poprosić użytkownika o pomoc.
- **Obrazy** – zrzut ekranu z narzędzia trafia do kontekstu tak samo jak tekst (sekcja 1).

**Przykład: błąd z podpowiedzią w tool response** (format Qwen, ChatML):

```
<|im_start|>user
Dodaj kod rabatowy SAVE10 do koszyka.<|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "read", "arguments": {"path": "cart.js"}}
</tool_call><|im_end|>
<|im_start|>user
<tool_response>
Error: file not found: cart.js
Hint: cart code lives in src/cart/. Use `ls src/cart` to list files.
</tool_response><|im_end|>
<|im_start|>assistant
<tool_call>
{"name": "bash", "arguments": {"command": "ls src/cart"}}
</tool_call><|im_end|>
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Każdy wynik narzędzia zostaje w kontekście głównego wątku i go zapycha | **Subagenty** (sekcja 11) – praca w osobnym kontekście, do głównego wraca tylko wynik |

---

## 11. Personalizacja (Działanie) - Subagenty

**Subagent to agent uruchomiony przez innego agenta, a z punktu widzenia modelu po prostu narzędzie – wywołuje się go, a jego odpowiedź trafia do kontekstu; służy głównie do zarządzania kontekstem.**

- **Własne ustawienia** – subagent powstaje dynamicznie albo z gotowego szablonu i może mieć inny model, poziom reasoning, narzędzia, uprawnienia.
- **Worker** – też subagent, ale w **osobnym procesie** (jak druga karta Claude Code); agent nadrzędny dostaje powiadomienie o końcu pracy. Może go też uruchomić zdarzenie: harmonogram, webhook.
- **Fork** – subagent startuje z kopią całego bieżącego wątku (historia, wyniki narzędzi) i zleceniem.
- **Fresh** – subagent startuje z nowym, pustym wątkiem; wie tylko to, co agent nadrzędny wpisze do zlecenia.
- **Orkiestracja** – subagentami może sterować człowiek, inny agent albo skrypt.

| | Fork | Fresh |
|---|---|---|
| Kontekst na start | Kopia bieżącego wątku | Nowy wątek, tylko zlecenie |
| Kiedy | Zadanie potrzebuje całej dotychczasowej wiedzy | Zadanie da się opisać krótko; czysty, skupiony kontekst |
| Ryzyko | Duży, zaśmiecony kontekst od startu – słabsza uwaga (sekcja 2) | Missing context, jeśli zlecenie pominie coś ważnego (sekcja 2) |

| | Subagent | Worker |
|---|---|---|
| Gdzie działa | W ramach wywołania narzędzia | W osobnym procesie |
| Kto uruchamia | Agent | Agent albo zdarzenie (harmonogram, webhook) |
| Wynik | Odpowiedź narzędzia w kontekście | Powiadomienie po zakończeniu |

### Skills vs subagenty

**Skills vs subagenty to wybór, czy zadanie wykonać w bieżącym wątku (skill), czy w osobnym (subagent) – technicznie oba to podobne pliki tekstowe (md, toml) pokazane modelowi jako lista nazw i opisów.**

**Przykład: skill i subagent** (Claude Code):

```markdown
# .claude/skills/commit/SKILL.md
---
name: commit
description: Use when the user asks to commit changes.
---
Write a short commit message in English. Never push.
```

```markdown
# .claude/agents/reviewer.md
---
name: reviewer
description: Use to review changed code before a commit.
tools: Read, Grep
model: haiku
---
Review the diff and list bugs only. Do not edit files.
```

| | Skill (sekcja 6) | Subagent |
|---|---|---|
| Wątek | Ten sam | Osobny |
| Kiedy | Zadanie potrzebuje bieżącego kontekstu | Zadanie można wydzielić; kontekst głównego wątku ma zostać czysty |
| Plik zawiera | Instrukcję | Instrukcję + ustawienia (narzędzia, uprawnienia, model) |

> Najprostszy start: poproś model, żeby sam podzielił zadanie na kroki i rozdał je subagentom.

### Narzędzie vs skill vs subagent vs worker

**Narzędzie, skill, subagent i worker to cztery rzeczy, które model może wywołać jak narzędzie – różnią się tym, kto wykonuje pracę i co wraca do kontekstu.**

| | Narzędzie (sekcja 10) | Skill (sekcja 6) | Subagent | Worker |
|---|---|---|---|---|
| Rola (sekcja 4) | Działanie | Wiedza | Działanie | Działanie |
| Kto wykonuje pracę | Czarna skrzynka: kod, usługa, a nawet człowiek | Główny agent, sam | Inny agent | Inny agent, w osobnym procesie |
| Wątek | Brak – nie ma własnego kontekstu | Ten sam | Osobny | Osobny |
| Co wraca do kontekstu | Dane lub efekt | Instrukcja, jak działać | Wynik pracy agenta | Powiadomienie po zakończeniu |
| Główny agent czeka? | Tak | Tak (krótko – tylko wczytanie) | Tak | Nie, pracuje dalej |
| Kto uruchamia | Model | Model albo użytkownik (slash command) | Model | Model albo zdarzenie (harmonogram, webhook) |
| Jak zdefiniować | Kod: wbudowane, MCP, CLI | `SKILL.md` + opcjonalne skrypty | Plik z instrukcją i ustawieniami | Jak subagent, uruchamiany osobno |
- **Narzędzie to mechanizm pod spodem** – model wywołuje narzędzie `Skill` albo `Agent`, a harness wczytuje skill albo uruchamia subagenta. Role i mechanizmy rozróżnia sekcja 4.
- **Narzędzie ≠ zawsze deterministyczny kod** – w środku może być wyszukiwarka, inny model albo człowiek (np. `AskUserQuestion`).

### Wywołanie narzędzi, skilli i subagentów

**Model wie, co jest narzędziem, skillem albo subagentem, tylko z kontekstu – tylko narzędzie ma w API własny format (sekcja 1); skill i subagent to zwykły tekst (lista nazw i opisów) plus narzędzie, które je uruchamia** (Claude Code):

| | Jak trafia do kontekstu | Jak model to wywołuje |
|---|---|---|
| **Narzędzie** | Schemat JSON (nazwa, opis, parametry) w osobnym polu API (`tools`) | Tool call z nazwą narzędzia, np. `Read` |
| **Skill** | Tekst: lista nazw i opisów skilli | Tool call do narzędzia `Skill` z nazwą skilla (w Pi: `read` na `SKILL.md`) |
| **Subagent** | Tekst: lista typów agentów z opisami | Tool call do narzędzia `Agent` z `subagent_type` i zleceniem; harness tworzy nowy wątek, a wynik odsyła jako tool result |

| Ograniczenie | Rozwiązanie |
|---|---|
| Narzędzia i subagenty uruchamia model, gdy uzna je za potrzebne – nie ma gwarancji, że zrobi to za każdym razem (sekcja 2) | **Hooki** (sekcja 12) – logika wykonywana przez harness zawsze |

---

## 12. Personalizacja (Działanie) - Hooki

**Hook to własna logika, którą harness uruchamia sam w określonym momencie – działa zawsze, bez względu na to, czy model o niej pamięta.**

- **Zdarzenia** – komenda lub skrypt podpięty pod moment w harnessie: start sesji, wiadomość użytkownika, przed i po wywołaniu narzędzia, koniec pracy agenta.
- **Zawsze się wykonuje** – instrukcję w AGENTS.md model może pominąć (sekcja 2); hook harness wykona za każdym razem. Pewne jest uruchomienie, nie wynik: hook z niestabilnym testem nadal może dać różne wyniki.
- **Wpływ na kontekst** – hook może dodać tekst do kontekstu albo zablokować wywołanie narzędzia i oddać modelowi powód, jak błąd z podpowiedzią (sekcja 10).
- **Rozszerzenia** – w części harnessów (np. Pi) to kod podpięty pod zdarzenia, czyli rozbudowany hook, który może też dodać narzędzia i komendy. Plugin w Claude Code to coś innego: paczka z gotowymi elementami (hooki, skills, subagenty, MCP), czyli kanał dostarczania (sekcja 4).
- **AI zbuduje je za nas** – trudniejsze jest pytanie, **kiedy w ogóle potrzeba czegoś ponad domyślną konfigurację**.

| Moment | Przykład użycia |
|---|---|
| Start sesji | Dodaj do kontekstu stan pracy (np. `handoff.md`, sekcja 3) |
| Przed narzędziem | Zablokuj `git push` bez zgody |
| Po narzędziu | Uruchom testy po każdej edycji pliku |
| Koniec pracy | Wyślij powiadomienie, że agent skończył |

**Przykład: testy po każdej edycji pliku** (Claude Code, `.claude/settings.json`):

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [{ "type": "command", "command": "npm test" }]
      }
    ]
  }
}
```

| | Instrukcja (AGENTS.md, skill) | Hook |
|---|---|---|
| Kto wykonuje | Model, jeśli uzna za potrzebne | Harness, zawsze |
| Gwarancja | Zwiększa szansę | Zawsze się uruchomi |
| Elastyczność | Model dopasuje do sytuacji | Sztywna reguła |

> Budzik w Dniu Świstaka dzwoni o 6:00 każdego dnia – niezależnie od tego, co bohater pamięta.

| Ograniczenie | Rozwiązanie |
|---|---|
| Każdy hook, skill, wspomnienie i reguła w ustawieniach to kolejny element do utrzymania | **Samodoskonalenie** (sekcja 13) – agent proponuje poprawki, my trzymamy system prosty |

---

## 13. Samodoskonalenie

**Samodoskonalenie to stałe poprawianie pracy z agentem, w którym agent na podstawie swoich ustawień i historii rozmów sam proponuje zmiany – a my pilnujemy prostoty.**

1. Zauważ niechciane zachowanie (złe narzędzie, zły plik, za długa praca, skill nie działa albo działa za często).
2. Zapytaj agenta: **dlaczego** tak zrobił i **co miał w kontekście**.
3. Popraw źródło: AGENTS.md (sekcja 5), opis lub treść skilla (sekcja 6), memory (sekcja 7), odpowiedź narzędzia (sekcja 10), hook (sekcja 12).
4. Zautomatyzuj: agent **według harmonogramu** przegląda historię rozmów i proponuje poprawki lub nowe skille.
5. Usuń to, co niepotrzebne (także nieaktualne wspomnienia) – system ma zostać **jak najprostszy**.

- **Self-improving system** – z czasem przechodzi w autonomię: proste mechanizmy, które działają coraz lepiej wraz z lepszymi modelami.
- **AI coraz lepiej zarządza kontekstem** – pozwól agentom wybierać skuteczne sposoby i wspieraj je przy długich zadaniach.
- Strategie zarządzania kontekstem **starzeją się** – bądź gotów wymienić je po kilku miesiącach.

> Agent sam poprawia swoje karteczki – a my pilnujemy, żeby nie było ich za dużo.

---

## 14. Wnioski

| Sekcja | Wniosek |
|---|---|
| 1. Kontekst | Zachowanie agenta wynika z **kontekstu** co najmniej tak samo jak z modelu – a kontekst można po prostu **zobaczyć, pytając agenta**. |
| 2. Kontekst - Ograniczenia | **Informacja w kontekście ≠ informacja użyta** – prompt to nie kompilator. |
| 3. Kontekst - Rozwiązania ograniczeń | **Krótkie wątki** + wiedza zapisana w **kodzie i plikach** (handoff) zamiast długiej historii. |
| 4. Personalizacja harnessu | **Pliki tekstowe** to podstawa personalizacji – agent może je czytać i **sam zmieniać**. |
| 5. Personalizacja (Wiedza) - AGENTS.md | W AGENTS.md tylko to, czego **nie da się zdobyć jedną komendą**, plus **wartości** i **słownik pojęć**. |
| 6. Personalizacja (Wiedza) - Skills | **Opis skilla to trigger**, a **krótki** skill z zasadami działa lepiej niż długi z regułami. |
| 7. Personalizacja (Wiedza) - Memory | **Memory** przenosi wiedzę między wątkami, ale **się starzeje** – trzeba ją przeglądać. |
| 8. Personalizacja (Wiedza) - Baza wiedzy | **Baza wiedzy** to zwykłe pliki **niezależne od harnessu** – czytają je agenci i ludzie. |
| 9. Personalizacja (Wiedza) - Konfiguracja | Agent zna **swoje ustawienia** i może je **sam zmieniać** – można z nim rozmawiać o nim samym. |
| 10. Personalizacja (Działanie) - Narzędzia | **Wynik narzędzia to kontekst** – dodawaj **podpowiedzi** i oddawaj **błędy** modelowi. |
| 11. Personalizacja (Działanie) - Subagenty | **Subagent to narzędzie** do zarządzania kontekstem: skill – **ten sam wątek**, subagent – **osobny**. |
| 11. Personalizacja (Działanie) - Subagenty | **Fork** daje subagentowi całą wiedzę wątku, ale i jego bałagan; **fresh** daje czysty kontekst, ale tylko tyle, ile zawiera **zlecenie**. |
| 12. Personalizacja (Działanie) - Hooki | **Hook** wykonuje harness **zawsze** – tam, gdzie instrukcja tylko **zwiększa szansę**. |
| 13. Samodoskonalenie | Pytaj agenta **„dlaczego?”**, poprawiaj źródło i **trzymaj system prosty**. |
| Całość | Nie da się wymusić zachowania modelu – można **zwiększać szansę**, dając mu **właściwy kontekst we właściwym momencie**. |

---

## 15. Pytania

| Sekcja | Pytanie | Krótka odpowiedź |
|---|---|---|
| 1. Kontekst | Co wie model na starcie sesji? | Tylko to, co ma w wagach i w kontekście złożonym przez harness – nic o nas ani projekcie |
| 1. Kontekst | Co harness wkłada do kontekstu poza wiadomością? | Narzędzia, system prompt, AGENTS.md, memory, git status, listy skilli i agentów, przypomnienia, datę |
| 1. Kontekst | Jak sprawdzić, co widzi agent? | Zapytać go, żeby bez uruchamiania narzędzi wypisał bloki kontekstu od góry do dołu |
| 1. Kontekst | Czy obraz to inny rodzaj danych dla agenta? | Nie – to kolejny fragment kontekstu; wystarczy nawet bez tekstu |
| 1. Kontekst | Czym jest rzecz pierwszej klasy? | Elementem z własnym formatem w API (role, narzędzia, tool call, wynik, obraz, reasoning); AGENTS.md, skills, memory i przypomnienia to zwykły tekst |
| 2. Kontekst - Ograniczenia | Czy instrukcja w kontekście zostanie wykonana? | Nie ma gwarancji – model może ją pominąć albo z czasem zignorować (instruction drift) |
| 2. Kontekst - Ograniczenia | Czy instruction drift to to samo co instruction following? | Nie – drift to szczególny przypadek: model najpierw słucha, a z czasem, przy rosnącym kontekście, wraca do domyślnego zachowania |
| 2. Kontekst - Ograniczenia | Czym jest silent context loss? | Harness po cichu przycina lub kompresuje kontekst, więc model nie widzi tego, co zakładamy |
| 2. Kontekst - Ograniczenia | Czy context window dotyczy tylko wejścia? | Nie – obejmuje też reasoning, tool calle i odpowiedź modelu |
| 2. Kontekst - Ograniczenia | Dlaczego poprawiony błąd wraca w innym wątku? | Wątki nie dzielą kontekstu; wiedza musi być zapisana w kodzie lub plikach |
| 3. Kontekst - Rozwiązania ograniczeń | Dlaczego krótkie wątki? | Mniej tekstu to lepsza uwaga, mniej kompresji i daleko od limitu okna |
| 3. Kontekst - Rozwiązania ograniczeń | Czym jest handoff? | Plik ze stanem pracy, który nowy wątek czyta zamiast odkrywać kontekst od nowa (≈ 5 000 → 500 tokenów) |
| 4. Personalizacja harnessu | Co można personalizować w harnessie? | AGENTS.md, skills, memory, bazę wiedzy, konfigurację, narzędzia, subagenty i hooki |
| 4. Personalizacja harnessu | Czym różnią się podziały według roli, mechanizmu i kanału? | Rola mówi, po co jest element (wiedza czy działanie); mechanizm – kto i kiedy wkłada go do kontekstu (harness na starcie, model przez narzędzie, użytkownik, harness przy zdarzeniu); kanał – w jakiej formie przychodzi (wbudowane w harness, pliki, MCP, CLI) |
| 4. Personalizacja harnessu | Czym różni się MCP od CLI? | Oba dają narzędzia; schematy MCP są w kontekście (łatwo je znaleźć, ale kosztują tokeny), a o CLI model musi wiedzieć z treningu, AGENTS.md lub skilla |
| 4. Personalizacja harnessu | Czym różnią się skills od subagentów w personalizacji? | Oba konfigurujemy plikami, ale skill daje wiedzę w tym samym wątku, a subagent działa w osobnym |
| 5. Personalizacja (Wiedza) - AGENTS.md | Co powinno być w AGENTS.md? | Wiedza trudna do zdobycia, wartości projektu, sposób myślenia, słownik pojęć |
| 5. Personalizacja (Wiedza) - AGENTS.md | Czego nie wkładać do AGENTS.md? | Ścieżek do plików i wszystkiego, co agent zdobędzie jedną komendą |
| 5. Personalizacja (Wiedza) - AGENTS.md | Po co słownik pojęć? | Daje wspólną gramatykę – model nie nazywa jednej rzeczy na różne sposoby w różnych wątkach |
| 6. Personalizacja (Wiedza) - Skills | Czym jest skill? | Folder z `SKILL.md` i skryptami; model widzi nazwę i opis, treść wczytuje na żądanie |
| 6. Personalizacja (Wiedza) - Skills | Do czego służy opis skilla? | Mówi modelowi, kiedy użyć skilla – to trigger, a nie opis działania |
| 6. Personalizacja (Wiedza) - Skills | Dlaczego skills powinny być krótkie? | Długie instrukcje są ignorowane, odbierają elastyczność i trudno je utrzymać |
| 6. Personalizacja (Wiedza) - Skills | Czym jest router skill? | Krótki skill, który wskazuje inne skille zamiast zawierać wszystko |
| 6. Personalizacja (Wiedza) - Skills | Czym są semantic anchors? | Słowa z bogatymi skojarzeniami (np. „Noir”), które zastępują długi opis |
| 6. Personalizacja (Wiedza) - Skills | Czy LLM dobrze pisze skills? | Dobrze formułuje, ale słabo kompresuje i upraszcza – wersję od agenta trzeba oczyścić |
| 7. Personalizacja (Wiedza) - Memory | Czym jest memory w harnessie? | Notatkami agenta dostępnymi między wątkami, zapisywanymi automatycznie lub na prośbę |
| 7. Personalizacja (Wiedza) - Memory | Czym memory różni się od AGENTS.md? | AGENTS.md pisze zespół dla całego projektu, a memory zapisuje agent, zwykle dla jednej osoby |
| 7. Personalizacja (Wiedza) - Memory | Jakie ryzyko niesie memory? | Wspomnienia się starzeją i mogą wprowadzać w błąd, więc trzeba je przeglądać i usuwać |
| 8. Personalizacja (Wiedza) - Baza wiedzy | Czym jest baza wiedzy? | Plikami o produkcie i procesach, niezależnymi od harnessu, czytanymi na żądanie |
| 8. Personalizacja (Wiedza) - Baza wiedzy | Czym baza wiedzy różni się od memory? | Jest wspólna dla zespołu, agentów i ludzi, a nie prywatnymi notatkami jednego agenta |
| 9. Personalizacja (Wiedza) - Konfiguracja | Co znaczy, że harness jest self-configurable? | Agent ma dostęp do ustawień i dokumentacji harnessu, więc może sam go konfigurować |
| 9. Personalizacja (Wiedza) - Konfiguracja | Na co uważać, gdy agent zmienia swoje ustawienia? | Na uprawnienia – agent może sam sobie dać za dużo, więc takie zmiany trzeba przeglądać |
| 10. Personalizacja (Działanie) - Narzędzia | Jak agent poznaje narzędzia? | Przez schematy podane z góry albo przez narzędzie do wyszukiwania w katalogu |
| 10. Personalizacja (Działanie) - Narzędzia | Czy schemat narzędzia chroni przed błędem? | Pilnuje kształtu, ale wartości model generuje sam i może je zmyślić |
| 10. Personalizacja (Działanie) - Narzędzia | Jak obsłużyć błąd narzędzia? | Oddać szczegóły błędu modelowi zamiast wyjątku, żeby agent mógł się naprawić |
| 10. Personalizacja (Działanie) - Narzędzia | Po co hinty w odpowiedzi narzędzia? | To model decyduje, co dalej – podpowiedź kieruje go do właściwego kroku |
| 11. Personalizacja (Działanie) - Subagenty | Czym jest subagent dla modelu? | Narzędziem – wywołuje go, a odpowiedź trafia do kontekstu |
| 11. Personalizacja (Działanie) - Subagenty | Czym różni się worker od subagenta? | Działa w osobnym procesie, powiadamia o końcu i może go uruchomić harmonogram lub webhook |
| 11. Personalizacja (Działanie) - Subagenty | Skill czy subagent? | Skill w tym samym wątku, gdy potrzebny jest bieżący kontekst; subagent w osobnym, gdy zadanie da się wydzielić |
| 11. Personalizacja (Działanie) - Subagenty | Czym różni się plik skilla od pliku subagenta? | Oba to pliki tekstowe z nazwą, opisem i instrukcją; plik subagenta zawiera też ustawienia (narzędzia, uprawnienia, model) |
| 11. Personalizacja (Działanie) - Subagenty | Czym różnią się narzędzie, skill, subagent i worker? | Wszystkie model może wywołać jak narzędzie; narzędzie zwraca dane, skill – instrukcję dla głównego agenta, subagent – wynik pracy w osobnym wątku, worker – powiadomienie z osobnego procesu |
| 11. Personalizacja (Działanie) - Subagenty | Fork czy fresh? | Fork kopiuje bieżący wątek; fresh startuje z samym zleceniem i czystym kontekstem |
| 11. Personalizacja (Działanie) - Subagenty | Jakie ryzyko niosą fork i fresh? | Fork – duży, zaśmiecony kontekst i słabsza uwaga; fresh – brakujący kontekst, jeśli zlecenie pominie coś ważnego |
| 12. Personalizacja (Działanie) - Hooki | Czym jest hook? | Własną logiką uruchamianą przez harness przy zdarzeniu, np. przed lub po wywołaniu narzędzia |
| 12. Personalizacja (Działanie) - Hooki | Hook czy instrukcja w AGENTS.md? | Hook, gdy coś musi zadziałać zawsze; instrukcja, gdy model ma dopasować zachowanie do sytuacji |
| 12. Personalizacja (Działanie) - Hooki | Czym są rozszerzenia harnessu? | Zależy od harnessu: w Pi to kod podpięty pod zdarzenia (rozbudowany hook), a w Claude Code plugin, czyli paczka z hookami, skillami, subagentami i MCP |
| 12. Personalizacja (Działanie) - Hooki | Czym jest plugin dla modelu? | Niczym – model widzi tylko jego zawartość (skille, narzędzia, subagenty); plugin to paczka do dystrybucji |
| 13. Samodoskonalenie | Jak poprawiać pracę z agentem? | Pytać, dlaczego coś zrobił, poprawiać AGENTS.md lub skills i okresowo przeglądać historię |
| 13. Samodoskonalenie | Jaka jest rola człowieka w self-improving system? | Pilnować, żeby system był jak najprostszy |
