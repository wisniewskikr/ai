# Fabryka agentów AI – podsumowanie

## Spis treści

- [Opis](#opis)
- [Słownik pojęć](#słownik-pojęć)
- [1. Model i kontekst](#1-model-i-kontekst)
- [2. Model i kontekst - Ograniczenia modelu](#2-model-i-kontekst---ograniczenia-modelu)
- [3. Model i kontekst - Dobór modelu](#3-model-i-kontekst---dobór-modelu)
- [4. Model i kontekst - Kontekst](#4-model-i-kontekst---kontekst)
- [5. Model i kontekst - Sterowanie kontekstem](#5-model-i-kontekst---sterowanie-kontekstem)
- [6. Wiedza i harness](#6-wiedza-i-harness)
- [7. Wiedza i harness - Harness](#7-wiedza-i-harness---harness)
- [8. Wiedza i harness - Wybór i setup harnessu](#8-wiedza-i-harness---wybór-i-setup-harnessu)
- [9. Wiedza i harness - System wiedzy](#9-wiedza-i-harness---system-wiedzy)
- [10. Wiedza i harness - Naprawa systemu wiedzy](#10-wiedza-i-harness---naprawa-systemu-wiedzy)
- [11. Wiedza i harness - Baza wiedzy](#11-wiedza-i-harness---baza-wiedzy)
- [12. Wiedza i harness - Docieranie do wiedzy](#12-wiedza-i-harness---docieranie-do-wiedzy)
- [13. Wiedza i harness - Struktura i utrzymanie bazy wiedzy](#13-wiedza-i-harness---struktura-i-utrzymanie-bazy-wiedzy)
- [14. Wiedza i harness - Workflow w markdownie](#14-wiedza-i-harness---workflow-w-markdownie)
- [15. Agent](#15-agent)
- [16. Agent - Pętla](#16-agent---pętla)
- [17. Agent - Instrukcje](#17-agent---instrukcje)
- [18. Agent - Pamięć](#18-agent---pamięć)
- [19. Agent - Narzędzia](#19-agent---narzędzia)
- [20. Agent - Strategie i źródła narzędzi](#20-agent---strategie-i-źródła-narzędzi)
- [21. Agent - MCP](#21-agent---mcp)
- [22. Agent - Personalizacja harnessu](#22-agent---personalizacja-harnessu)
- [23. Agent - AGENTS.md](#23-agent---agentsmd)
- [24. Agent - Skills](#24-agent---skills)
- [25. Agent - Hooki](#25-agent---hooki)
- [26. Agent - Własny agent](#26-agent---własny-agent)
- [27. Agent - Decyzje i wyjście agenta](#27-agent---decyzje-i-wyjście-agenta)
- [28. Agent - Workflow w kodzie](#28-agent---workflow-w-kodzie)
- [29. Agent - Idempotency i limity](#29-agent---idempotency-i-limity)
- [30. Wiele agentów i niezawodność](#30-wiele-agentów-i-niezawodność)
- [31. Wiele agentów i niezawodność - Multi-agent](#31-wiele-agentów-i-niezawodność---multi-agent)
- [32. Wiele agentów i niezawodność - Subagenty i workery](#32-wiele-agentów-i-niezawodność---subagenty-i-workery)
- [33. Wiele agentów i niezawodność - Architektury multi-agent](#33-wiele-agentów-i-niezawodność---architektury-multi-agent)
- [34. Wiele agentów i niezawodność - Delegowanie](#34-wiele-agentów-i-niezawodność---delegowanie)
- [35. Wiele agentów i niezawodność - Agent2Agent](#35-wiele-agentów-i-niezawodność---agent2agent)
- [36. Wiele agentów i niezawodność - Orkiestracja](#36-wiele-agentów-i-niezawodność---orkiestracja)
- [37. Wiele agentów i niezawodność - Niezawodność](#37-wiele-agentów-i-niezawodność---niezawodność)
- [38. Wiele agentów i niezawodność - Observability](#38-wiele-agentów-i-niezawodność---observability)
- [39. Wiele agentów i niezawodność - Evals](#39-wiele-agentów-i-niezawodność---evals)
- [40. Wiele agentów i niezawodność - Guardrails](#40-wiele-agentów-i-niezawodność---guardrails)
- [41. Produkt](#41-produkt)
- [42. Produkt - Rola człowieka](#42-produkt---rola-człowieka)
- [43. Produkt - Intencja](#43-produkt---intencja)
- [44. Produkt - Kontekst produktu](#44-produkt---kontekst-produktu)
- [45. Produkt - Porozumienie](#45-produkt---porozumienie)
- [46. Produkt - Akceptacja](#46-produkt---akceptacja)
- [47. Produkt - Agentic lab](#47-produkt---agentic-lab)
- [48. Produkt - Pull request](#48-produkt---pull-request)
- [49. Produkt - Quality gates](#49-produkt---quality-gates)
- [50. Produkt - Proces ship](#50-produkt---proces-ship)
- [51. Produkt - Blast radius](#51-produkt---blast-radius)
- [52. Produkt - Sygnały](#52-produkt---sygnały)
- [53. Produkt - Obserwacja i synteza](#53-produkt---obserwacja-i-synteza)
- [54. Produkt - Pętle zwrotne i sprzątanie](#54-produkt---pętle-zwrotne-i-sprzątanie)
- [55. Autonomia](#55-autonomia)
- [56. Autonomia - Runtime i stan](#56-autonomia---runtime-i-stan)
- [57. Autonomia - Kontrola](#57-autonomia---kontrola)
- [58. Autonomia - Obserwacja i naprawa](#58-autonomia---obserwacja-i-naprawa)
- [59. Autonomia - Konfiguracja i przenośność](#59-autonomia---konfiguracja-i-przenośność)
- [60. Autonomia - Operacje](#60-autonomia---operacje)
- [61. Autonomia - Main i agenci wspierający](#61-autonomia---main-i-agenci-wspierający)
- [62. Autonomia - Lab agentów](#62-autonomia---lab-agentów)
- [63. Autonomia - Widgety](#63-autonomia---widgety)
- [64. Autonomia - Organizacja zespołu](#64-autonomia---organizacja-zespołu)
- [65. Autonomia - Koordynacja i nadzór](#65-autonomia---koordynacja-i-nadzór)
- [66. Autonomia - Agent domenowy](#66-autonomia---agent-domenowy)
- [67. Autonomia - Hook ścieżek i konsultacja](#67-autonomia---hook-ścieżek-i-konsultacja)
- [68. Autonomia - Scenariusze i kontrakty agentów](#68-autonomia---scenariusze-i-kontrakty-agentów)
- [69. Autonomia - Zdarzenia i pipeline'y](#69-autonomia---zdarzenia-i-pipeliney)
- [70. Autonomia - Joby autonomiczne](#70-autonomia---joby-autonomiczne)
- [71. Autonomia - Sorter](#71-autonomia---sorter)
- [72. Autonomia - Drafter](#72-autonomia---drafter)
- [73. Autonomia - Error hunter](#73-autonomia---error-hunter)
- [74. Autonomia - Pętla samodoskonalenia](#74-autonomia---pętla-samodoskonalenia)
- [75. Autonomia - Front desk](#75-autonomia---front-desk)
- [76. Autonomia - Judge i sealed cases](#76-autonomia---judge-i-sealed-cases)
- [77. Autonomia - Destylacja i Trainer](#77-autonomia---destylacja-i-trainer)
- [78. Autonomia - Dwa klucze i granice](#78-autonomia---dwa-klucze-i-granice)
- [79. Wnioski](#79-wnioski)

## Opis

**Cel dokumentu:** w jednym miejscu zebrać praktyczną wiedzę potrzebną, żeby zaprojektować, zbudować i prowadzić własną fabrykę agentów AI – od wyboru modelu po system, który działa sam i sam się ulepsza.

> Najpierw **silnik** (wybór modelu i kontekst, sekcje 1–5), potem **samochód** (harness i wiedza, sekcje 6–14), **kierowca w trasie** (agent, sekcje 15–29), **flota z dyspozytornią** (wiele agentów i niezawodność, sekcje 30–40), **firma przewozowa** (produkt, sekcje 41–54), na końcu **fabryka, która sama się ulepsza** (autonomia, sekcje 55–78).

---

## Słownik pojęć

1. **Kontekst** – cały tekst, który model widzi w jednym requeście, ograniczony oknem kontekstu – sekcje 4–5.
2. **Prompt caching** – dostawca zapamiętuje niezmienny początek kontekstu, więc kolejne requesty są tańsze i szybsze – sekcja 5.
3. **Handoff** – przekazanie zadania z potrzebnym kontekstem kolejnemu wątkowi albo agentowi – sekcje 5, 34.
4. **Prompt injection** – polecenie ukryte w danych, które model wykonuje, bo instrukcja i dane to dla niego ten sam tekst – sekcje 40, 57.
5. **Harness** – program wokół modelu, który składa kontekst, wykonuje narzędzia i prowadzi pętlę agenta – sekcja 7.
6. **Agent** – model z narzędziami w pętli: zwraca tool call (kolejny obrót) albo tekst (koniec przebiegu) – sekcje 15–16.
7. **Tool call** – ustrukturyzowana prośba modelu o wykonanie narzędzia; wykonuje ją harness – sekcja 19.
8. **MCP** – standard połączenia harnessu z narzędziami i danymi przez serwer MCP – sekcje 21, 59.
9. **AGENTS.md** – plik z kontekstem projektu ładowany na starcie wątku; krótki indeks – sekcja 23.
10. **Skill** – folder z `SKILL.md`, którego treść wczytuje się, gdy opis pasuje do zadania – sekcja 24.
11. **Hook** – logika uruchamiana przez harness w ustalonym zdarzeniu, niezależnie od modelu – sekcje 25, 65.
12. **Decision model** – model, który wybiera z listy i zwraca pewność; poniżej progu sprawa idzie wyżej – sekcje 27, 71.
13. **Durable execution** – zapis wyniku każdego kroku, dzięki któremu praca wraca po awarii od ostatniego kroku – sekcje 28, 56.
14. **Idempotency** – ta sama akcja wykonana dwa razy daje jeden efekt dzięki kluczowi budowanemu przez kod – sekcja 29.
15. **Subagent / worker** – agent w osobnym kontekście jak narzędzie / osobny proces agenta, z którym można rozmawiać – sekcja 32.
16. **Evals** – powtarzalne testy agenta na zbiorze przypadków; pass^k mierzy niezawodność – sekcja 39.
17. **Guardrails** – logika wokół agenta, która ogranicza niechciane zachowania; pewne tylko w kodzie – sekcja 40.
18. **One-way / two-way door** – zmiana trudna / łatwa do odwrócenia; wyznacza, kto decyduje – sekcje 42, 46.
19. **Agentic lab** – narzędzia tylko dla agentów do uruchamiania i sprawdzania aplikacji w sandboxie – sekcja 47.
20. **Blast radius** – zasięg skutków zmiany albo błędu; ograniczają go feature flagi i disaster recovery – sekcja 51.
21. **Autonomia ograniczona** – agenci działają sami w granicach ustawionych przez człowieka – sekcja 55.
22. **Dziennik** – plik tylko do dopisywania, jedyne źródło prawdy o tym, co agent zrobił i dlaczego – sekcja 56.
23. **Grant** – reguła uprawnień sprawdzana przez kod przy każdym wywołaniu prymitywu – sekcja 57.
24. **Control plane** – warstwa definiująca, jak agenci pracują, oddzielona od miejsca ich runów – sekcje 59–60.
25. **Claim** – wyłączność na wątek, zasób albo issue, z leasem, który wygasa – sekcje 60, 64.
26. **Main / agent wspierający** – jedna skupiona rozmowa na zadanie / agent obok, który czyta Main i odsyła uwagi – sekcja 61.
27. **Lab agentów i oczekiwania** – izolowany test agenta jak czarnej skrzynki według `expectations.md` – sekcja 62.
28. **Hill climbing** – zmiana jednej rzeczy naraz, zostawiona tylko, gdy test oblewa mniej linii – sekcja 62.
29. **Agent domenowy** – agent, który posiada fragment kodu i pamięć o nim ze źródłami, i doradza piszącemu – sekcje 66–68.
30. **Job** – program w tle, który przetwarza zdarzenia firmy dokładnie raz stałą ścieżką – sekcje 69–73.
31. **Judge / sealed case** – osobny ewaluator zmian / przypadek, którego zmieniający agent nie widzi – sekcja 76.
32. **Dwa klucze** – zmiana systemu wchodzi po sprawdzeniach i zgodzie człowieka na jej odcisk – sekcja 78.

---

## 1. Model i kontekst

**Model i kontekst to surowiec fabryki: model dopisuje dalszy ciąg do kontekstu, który dostał, więc o jakości wyniku decyduje w równym stopniu wybór modelu, co to, co trafi do kontekstu.**

**Sekcje etapu „Model i kontekst”:**

| Sekcja | Na jakie pytanie odpowiada |
|---|---|
| **Ograniczenia modelu** (sekcja 2) | Na jakie błędy modelu musi być gotowa fabryka? |
| **Dobór modelu** (sekcja 3) | Jaki model i reasoning do jakiego zadania? |
| **Kontekst** (sekcja 4) | Co agent widzi i dlaczego nie zawsze z tego korzysta? |
| **Sterowanie kontekstem** (sekcja 5) | Jak decydować, co i kiedy trafia do kontekstu? |

**Decyzje do podjęcia:**

1. Ustal, jak sprawdzasz wynik modelu, zanim go użyjesz (sekcja 2).
2. Wybierz model primary i secondary oraz poziom reasoning, licząc koszt całego zadania (sekcja 3).
3. Postaw gateway modeli, przez który idą wszystkie wywołania (sekcja 3).
4. Ustal limit wypełnienia okna kontekstu i zasadę krótkich wątków (sekcje 4–5).
5. Ułóż kontekst pod prompt caching: stały początek, zmiany na końcu (sekcja 5).

---

## 2. Model i kontekst - Ograniczenia modelu

**Ograniczenia modelu to problemy, na które fabryka musi być gotowa – model nie gwarantuje poprawnego ani powtarzalnego wyniku, więc zwiększamy szansę na dobry wynik i sprawdzamy to, co model oddaje.**

**Problemy modelu i co z nimi robimy:**

| Problem | Co robimy |
|---|---|
| **Kumulacja błędów** – model nie cofnie złego kroku | Reasoning; testy i linter po drodze |
| **Niedeterminizm** – ten sam prompt daje różne wyniki, nawet przy `temperature: 0` | Structured output, testy, kilka przebiegów, drugi model jako sędzia, evals (sekcja 39) |
| **Konfabulacja** – wiarygodna, wymyślona odpowiedź, zwykle przez brak kontekstu | Właściwy kontekst i przykłady *few-shot*, zgoda na „nie wiem”, self-querying |
| **Brak dostępu do świata i pamięci** – wiedza do *knowledge cutoff*, API bezstanowe | Narzędzia (sekcja 19), pamięć (sekcja 18) |
| **Prompt injection** | Uprawnienia, sandbox, zgoda człowieka na ryzykowne akcje (sekcja 40) |
| **Długi kontekst** – spada jakość, rosną koszt i czas | Krótkie wątki i prompt caching (sekcja 5), subagenty (sekcja 32) |

- **Self-querying** – model najpierw odpowiada na pytania pomocnicze, żeby potrzebna wiedza trafiła do kontekstu przed zadaniem.

| Ograniczenie | Rozwiązanie |
|---|---|
| Część problemów zależy od samego modelu, a mocny model do wszystkiego jest drogi | **Dobór modelu** (sekcja 3) |

---

## 3. Model i kontekst - Dobór modelu

**Dobór modelu to decyzja, jaki model i jaki poziom reasoning dostaje każde zadanie – liczy się koszt całego zadania, a nie cena tokenu.**

- **Najmniejszy wystarczający model** – zaczynamy od małego, taniego modelu, sprawdzamy evalami (sekcja 39), czy trzyma się instrukcji i dobrze używa narzędzi, i dopiero wtedy sięgamy po większy.
- **Reasoning effort** – najniższy poziom (`low`, `medium`, `high`), który daje poprawny wynik na naszych zadaniach; benchmarki to tylko punkt wyjścia.
- **Granica prywatności** – prywatny projekt podłączamy w konfiguracji tylko do zaufanego modelu, a gdy dane nie mogą opuścić firmy – do modelu open-source uruchomionego lokalnie.

> Tani token to nie tanie zadanie – liczy się **cost per task**.

### Gateway modeli

**Gateway modeli to jedna warstwa, przez którą wszyscy wywołujący (agent, subagenty, zadania w tle) rozmawiają z modelami – adapter dla każdego dostawcy pozwala zmienić model bez zmian w reszcie systemu.**

- **Bez vendor lock-in** – łatwo przejść na najlepszy model i używać kilku naraz.
- **Routing modeli** – reguła w kodzie kieruje łatwe zadania do małego modelu, a trudne do mocnego.
- **Jedno miejsce zapisu** – gateway zapisuje każde wywołanie z kontekstem, co jest podstawą observability (sekcja 38).

| Ograniczenie | Rozwiązanie |
|---|---|
| Nawet najlepszy model zna tylko to, co dostał w kontekście | **Kontekst** (sekcja 4) |

---

## 4. Model i kontekst - Kontekst

**Kontekst to wszystko, co model widzi w danym wątku, złożone przez harness – na starcie model nie wie nic o nas ani o projekcie, a informacja w kontekście nie gwarantuje, że model jej użyje.**

- **Większość kontekstu nie pochodzi od użytkownika** – „say hi” w Claude Code to ok. 21k tokenów: system prompt, definicje narzędzi, `CLAUDE.md`, `git status`.
- **Reguła 30–40%** – trzymamy się poniżej 30–40% okna, nawet gdy model obsłuży 1M tokenów.

**Problemy kontekstu i co z nimi robimy:**

| Problem | Co robimy |
|---|---|
| **Attention** – model nie łączy reguł i faktów w długim kontekście | Krótkie wątki, mniej instrukcji |
| **Instruction drift** – model z czasem przestaje wykonywać polecenie | Krótkie instrukcje, skills (sekcja 24), hooki (sekcja 25) |
| **Silent context loss** – harness po cichu przycina kontekst | Krótkie wątki |
| **Missing context** – informacja nigdy nie trafiła do modelu | Handoff (sekcja 5), AGENTS.md (sekcja 23), baza wiedzy (sekcja 11) |
| **Limit okna** – obejmuje też reasoning, tool calle i odpowiedź | Krótkie wątki, subagenty (sekcja 32) |

> **Informacja w kontekście ≠ informacja użyta** – pracujemy na zwiększaniu szansy, a nie na pewności.

| Ograniczenie | Rozwiązanie |
|---|---|
| Nie wpłyniemy na to, jak model przetwarza kontekst, ale możemy wybrać, co do niego trafia | **Sterowanie kontekstem** (sekcja 5) |

---

## 5. Model i kontekst - Sterowanie kontekstem

**Sterowanie kontekstem to świadomy wybór, co i kiedy trafia do kontekstu – najprostsza zasada: trzymaj wątki krótkie i doczytuj resztę na żądanie.**

**Techniki sterowania kontekstem:**

| Technika | Jak działa | Trade-off |
|---|---|---|
| **Krótkie wątki** | Wątek zamykany po zadaniu | Nowy wątek odkrywa kontekst od nowa |
| **Handoff** | Agent zapisuje plik ze stanem pracy; nowy wątek go czyta (≈ 5 000 → 500 tokenów) | Plik musi być aktualny |
| **Compaction** | Starsze wiadomości → krótkie notatki | Notatki gubią szczegóły |
| **Prompt caching** | Stały prefix (system prompt, AGENTS.md, narzędzia) z cache | Zmiana na początku unieważnia cache |
| **Pull** (odkrywanie na żądanie) | Na starcie tylko to, co krytyczne; resztę agent doczytuje | Agent musi wiedzieć, gdzie szukać |
| **Push** (wstrzykiwanie) | Kod dopisuje na końcu kontekstu to, co agent musi mieć albo co się zmieniło (*developer message*) | Za dużo kontekstu szkodzi jak za mało (sekcja 69) |

- **Cache hit rate** – odsetek kontekstu z prompt cache; jedna z najważniejszych metryk agenta (cel ~99%); mierzymy, a nie zakładamy.

> Na początku kontekstu to, co **stałe**, na końcu to, co **nowe** – inaczej każdy krok płaci za cały kontekst od nowa.

| Ograniczenie | Rozwiązanie |
|---|---|
| Ręczne składanie kontekstu w każdym wątku nie skaluje się | **Wiedza i harness** (sekcja 6) |

---

## 6. Wiedza i harness

**Wiedza i harness to obudowa modelu: harness zamienia generowanie tekstu w działanie w naszych systemach, a system wiedzy buduje ścieżki, po których agent sam dociera do tego, czego potrzebuje.**

**Sekcje etapu „Wiedza i harness”:**

| Grupa | Sekcja | Na jakie pytanie odpowiada |
|---|---|---|
| Harness | **Harness** (sekcja 7) | Co robi program wokół modelu? |
| Harness | **Wybór i setup harnessu** (sekcja 8) | Jak wybrać harness i nie dać się w nim uwięzić? |
| Wiedza | **System wiedzy** (sekcja 9) | Skąd agent czerpie wiedzę? |
| Wiedza | **Naprawa systemu wiedzy** (sekcja 10) | Gdzie agent się gubi i gdzie to poprawić? |
| Wiedza | **Baza wiedzy** (sekcja 11) | Gdzie trzymać wiedzę spoza kodu? |
| Wiedza | **Docieranie do wiedzy** (sekcja 12) | Jak agent znajduje właściwą notatkę? |
| Wiedza | **Struktura i utrzymanie bazy wiedzy** (sekcja 13) | Kto układa bazę i dba, żeby się nie psuła? |
| Workflowy | **Workflow w markdownie** (sekcja 14) | Jak zapisać sposób pracy i kiedy to nie wystarcza? |

- **Kryterium podziału** – harness to program wokół modelu, wiedza to treść dla modelu, workflowy to zapisany sposób pracy.

**Decyzje do podjęcia:**

1. Wybierz harness według stałych zasad i sprawdź go najpierw bez własnego setupu (sekcja 8).
2. Załóż repo z konfiguracją (AGENTS.md, skills, MCP), przenośne między harnessami (sekcja 8).
3. Poprawiaj zachowanie agenta w kolejności: kod → lint i testy → proza → review (sekcja 10).
4. Załóż bazę wiedzy w plikach tekstowych, z inboxem i rutynami utrzymania (sekcje 11, 13).
5. Zapisz powtarzalną pracę jako workflow w markdownie, a twarde kroki jako skrypt (sekcja 14).

---

## 7. Wiedza i harness - Harness

**Harness to program wokół modelu (np. Claude Code, Codex, Cursor, Pi) – model tylko generuje tekst, a harness składa kontekst, wysyła requesty, wykonuje narzędzia i prowadzi pętlę agenta.**

**Odpowiedzialności harnessu:**

| Odpowiedzialność | Na czym polega |
|---|---|
| **Kontekst** | Wstrzykiwanie danych (np. `git status`), compaction, caching (sekcja 5) |
| **Narzędzia** | Wykonanie tool calli, duże wyniki w plikach |
| **Zgody** | Przed ryzykowną akcją pyta użytkownika; zapisuje stan i wznawia przebieg po zgodzie |
| **Wywołanie** | Wiadomość użytkownika albo **rutyna** uruchamiana harmonogramem, zdarzeniem lub przez API |

- **Łatwiej zmienić model niż harness** – w harnessie zostaje cały workflow: skróty, skille, zachowanie narzędzi.

| Ograniczenie | Rozwiązanie |
|---|---|
| Co kilka tygodni pojawia się nowy harness, model albo funkcja | **Wybór i setup harnessu** (sekcja 8) |

---

## 8. Wiedza i harness - Wybór i setup harnessu

**Wybór i setup harnessu to decyzja oparta na stałych zasadach, a nie na modzie, oraz konfiguracja pracy z agentami (instrukcje, skille, MCP), która ma być przenośna i prosta – harness zmieniamy dopiero dla funkcji krytycznej.**

**Zasady wyboru i setupu harnessu:**

| Zasada | Na czym polega |
|---|---|
| **Multiprovider** | Harness obsługuje modele wielu dostawców (np. Pi, OpenCode) |
| **Harness-agnostic** | Przenośne są `AGENTS.md`, skills, CLI i MCP; agent przepisuje reguły na format innego harnessu |
| **Repo z konfiguracją** | Jedno repo ze skillami, configiem i MCP dla wszystkich maszyn i zespołu |
| **Prostota** | Dodajemy tylko to, czego brakuje – rozbudowana logika wokół agenta obniża wyniki lepszych modeli |

- **Nadmiar narzędzi** – gdy agent wybiera złe narzędzie, zwykle winny jest **słaby opis narzędzia**.

> Harness ma być **tak łatwy do wymiany jak model**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Harness działa, ale agent nie zna nas, projektu ani procesów | **System wiedzy** (sekcja 9) |

---

## 9. Wiedza i harness - System wiedzy

**System wiedzy to wszystko, z czego agent czerpie wiedzę o nas, projekcie i świecie – celem nie jest włożenie wszystkiego do kontekstu, tylko zbudowanie ścieżek, po których agent sam dotrze do tego, czego potrzebuje.**

**Źródła wiedzy agenta:**

| Źródło wiedzy | Co zawiera |
|---|---|
| **Wiedza modelu** | Ogólna wiedza do daty knowledge cutoff |
| **Pliki z instrukcjami** | AGENTS.md, skills, reguły (sekcje 23–24) |
| **Kod** | Architektura, typy, testy, drzewo plików |
| **Baza wiedzy** | Procesy, decyzje, kontekst biznesowy (sekcja 11) |
| **Usługi zewnętrzne** | Issues, PR-y, zgłoszenia, Notion, Drive |

> Celem nie jest agent, który wie wszystko, tylko agent, który wie, **gdzie szukać**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Nie wiemy, w którym miejscu systemu wiedzy agent się gubi | **Naprawa systemu wiedzy** (sekcja 10) |

---

## 10. Wiedza i harness - Naprawa systemu wiedzy

**Naprawa systemu wiedzy to diagnoza, gdzie agent się gubi, i poprawka we właściwej warstwie: kod → analiza statyczna → proza → przegląd człowieka – agent dobrze mówi, co go zmyliło, ale słabo to naprawia.**

**Diagnoza krok po kroku:**

1. Daj agentowi zadanie bez ułatwień i zobacz, gdzie się gubi.
2. Gdy zrobi coś dziwnego, zapytaj, **dlaczego** – zwykle wskaże źródło (skill, regułę).
3. Popraw źródło sam, we właściwej warstwie.
4. Okresowo każ agentowi przejrzeć historię wątków i znaleźć powtarzające się problemy.

**Warstwy naprawy:**

| Warstwa | Przykłady | Gwarancja |
|---|---|---|
| **1. Kod** | Prostsza architektura, mocne typy, jasne granice modułów | Problem znika na stałe |
| **2. Analiza statyczna** | Lint, testy, CI | Egzekwowana automatycznie |
| **3. Proza** | AGENTS.md, skills, baza wiedzy | Zależy od modelu; kosztuje kontekst |
| **4. Przegląd człowieka** | Code review | Zależy od człowieka; najdroższa |

- **Agenci kopiują to, co istnieje** – spraw, żeby łatwa droga była właściwą drogą.
- **Mechaniczne review → lint** – reguły, które da się sprawdzić automatycznie, przenosimy z prozy do analizy statycznej (sekcja 49).

> Ufamy agentowi w opisie **problemu**, ale nie w **rozwiązaniu**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Procesów, decyzji i kontekstu biznesowego nie zapiszemy w kodzie | **Baza wiedzy** (sekcja 11) |

---

## 11. Wiedza i harness - Baza wiedzy

**Baza wiedzy to zwykłe pliki z wiedzą spoza kodu (reguły biznesowe, procesy, decyzje), budowane przede wszystkim dla agentów, które je czytają, piszą i utrzymują – niezależne od harnessu, więc korzystają z nich wszyscy agenci i ludzie.**

- **Rdzeń i mosty** – rdzeniem są pliki tekstowe (Markdown); Notion czy Google Docs to tylko mosty dla ludzi.
- **Na żądanie** – AGENTS.md mówi tylko, gdzie leży baza i kiedy do niej zajrzeć.
- **Baza zespołu** – na zdalnym serwerze, z API dla agentów (CLI albo MCP).

**Pamięć a baza wiedzy:**

| | Pamięć (sekcja 18) | Baza wiedzy |
|---|---|---|
| Kto pisze | Agent | Ludzie i agenci |
| Dla kogo | Jeden harness, zwykle jedna osoba | Agenci, zespół, użytkownicy |
| Zawiera | Preferencje, uwagi do pracy | Produkt, procesy, reguły |

| Ograniczenie | Rozwiązanie |
|---|---|
| Mamy pliki, ale agent nie zawsze trafia na właściwą notatkę | **Docieranie do wiedzy** (sekcja 12) |

---

## 12. Wiedza i harness - Docieranie do wiedzy

**Docieranie do wiedzy to sposób, w jaki agent znajduje potrzebne notatki – szuka w pętli, więc łatwo zatrzymuje się na notatce, która tylko wygląda na kompletną (np. „Deploy checklist” zamiast „Rollback policy”).**

**Metody wyszukiwania:**

| | Grep | Semantic search | Hybrid search | Decision models |
|---|---|---|---|---|
| Pytanie | Które pliki mają te słowa? | Co jest podobne znaczeniem? | Grep + semantic search | Gdzie w ogóle szukać? |
| Kiedy | Tekst i kod; agent eksploruje w pętli | Inne słowa niż w notatce | Duże bazy (np. Reciprocal Rank Fusion) | Przed każdą z trzech metod |
| Słabość | Inne słowa, obrazy, PDF | Podobne ≠ trafne | Koszt indeksu | Zły wybór ukrywa resztę |

**Kontekst przed szukaniem** (mówi agentowi, czego nie wie, że powinien szukać):

| Element | Co daje |
|---|---|
| **Kontekst produktu** | Wizja, ADR, zasady, prymitywy, mapa funkcji (sekcja 44) |
| **Metadane** | Źródło, wiarygodność, aktualność i powiązania notatki we frontmatterze |
| **Tablica zadań** | Foldery funkcji według statusu (`active/`, `planned/`, `archived/`) |

| Ograniczenie | Rozwiązanie |
|---|---|
| Mamy notatki i narzędzia, ale ktoś musi ułożyć całość i dbać, żeby się nie psuła | **Struktura i utrzymanie bazy wiedzy** (sekcja 13) |

---

## 13. Wiedza i harness - Struktura i utrzymanie bazy wiedzy

**Struktura i utrzymanie bazy wiedzy to układ folderów, szablonów i powiązań oraz rutyny, które przyjmują i porządkują nową wiedzę – projektuje i prowadzi je agent, bo to on będzie bazą zarządzał, a my mówimy, co znaczy „wystarczająco dobrze”.**

- **Knowledge skill** – z agentem ustalamy cel bazy, agent proponuje strukturę i szablony (np. PARA, ADR), pisze skill do pracy z bazą (mechanika linków i ID w skryptach) i testuje go w subagentach.

**Mechanizmy utrzymania:**

| Mechanizm | Jak działa |
|---|---|
| **Single entry point** | Każda nowa informacja trafia do jednego inboxu; agent ją układa i łączy z istniejącą wiedzą |
| **Harmonogramy** | Rutyny z jedną odpowiedzialnością (scalanie duplikatów codziennie, audyt co tydzień) |
| **Zdarzenia** | Webhooki powiadamiają agenta o zmianach (zmergowany PR, nowe repo) |

> Nie budujemy bazy wiedzy – budujemy **środowisko, w którym bazę buduje agent**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wiedza mówi agentowi, co wiemy, ale nie zapisuje, jak pracujemy | **Workflow w markdownie** (sekcja 14) |

---

## 14. Wiedza i harness - Workflow w markdownie

**Workflow w markdownie to sposób pracy zapisany jako prompt albo skill, który agent wykonuje jak program (`something.md | claude` jak `something.js | node`) – jest elastyczny i przenośny, ale niedeterministyczny, więc twarde kroki oddajemy kodowi.**

**Kod a workflow w markdownie:**

| | Kod (skrypty, CI) | Workflow w markdownie |
|---|---|---|
| Deterministyczny | Tak | Nie |
| Elastyczność | Każdy przypadek trzeba przewidzieć | Agent dopasowuje się do sytuacji |
| Przenośność | Jedno narzędzie | Każdy harness i nowy model |

**Ograniczenia workflow w markdownie i co z nimi robimy:**

| Problem | Co robimy |
|---|---|
| **Niezawodność i koszt** – inny wynik i logika od nowa w każdym przebiegu | **Zapisany skrypt** jako zależność skilla; tańszy model do wstępnego przeglądu |
| **Debugowanie i utrzymanie** – nie wiadomo, co zawiodło | Małe skille (sekcja 24), evale (sekcja 39) |
| **Długi skill-proces** – agent pomija kroki | Krótki skill uruchamia deterministyczny program (sekcja 50) |

> **Szukaj nudnej pracy, zamiast jej unikać** – review setek PR-ów, triage i aktualizacje zależności to idealna praca dla agentów.

| Ograniczenie | Rozwiązanie |
|---|---|
| Workflow wykonuje agent – żeby go wzmocnić, trzeba wiedzieć, z czego agent się składa | **Agent** (sekcja 15) |

---

## 15. Agent

**Agent to model z narzędziami w pętli – model sam decyduje o kolejnych krokach, a harness wykonuje jego tool calle i oddaje wyniki, aż zadanie się skończy.**

**Prymitywy agenta:**

| Grupa | Prymityw | Rola | Sekcja |
|---|---|---|---|
| Rdzeń | **Model** i **pętla** | Decyduje o kroku i powtarza krok model → narzędzia | 3, 16 |
| Wiedza | **Instrukcje**, **kontekst**, **pamięć** | Kim jest, co widzi, co pamięta | 17, 4, 18 |
| Działanie | **Narzędzia** | Dane i akcje w świecie | 19–21 |
| Obudowa | **Harness** | Łączy wszystko i wykonuje kod | 7 |
| Kontrola | **Trace i evals** | Pokazują, co agent zrobił i czy dobrze | 38–39 |

**Sekcje etapu „Agent”:**

| Grupa | Sekcje | Na jakie pytanie odpowiadają |
|---|---|---|
| Prymitywy | 16–18 | Jak działa pętla, instrukcje i pamięć? |
| Narzędzia | 19–21 | Jak agent działa w świecie? |
| Personalizacja | 22–25 | Jak dopasować agenta w harnessie do nas? |
| Własny agent | 26–29 | Jak zbudować własnego agenta dla użytkowników? |

**Decyzje do podjęcia:**

1. Zdecyduj, czy personalizujesz gotowy harness, czy budujesz własnego agenta (sekcje 22, 26).
2. Napisz instrukcje jako zasady z powodami, a twarde reguły przenieś do kodu (sekcje 17, 27).
3. Dobierz strategię i źródło narzędzi do ich liczby i miejsca działania agenta (sekcja 20).
4. Rozdziel wiedzę: krótki AGENTS.md, procedury w skillach, to, co musi się wydarzyć zawsze, w hookach (sekcje 23–25).
5. Ustal limit kroków, idempotency i zgody na ryzykowne akcje (sekcje 16, 29).

---

## 16. Agent - Pętla

**Pętla agenta to cykl, w którym model dostaje kontekst i zwraca tool call (kolejny obrót) albo tekst (koniec przebiegu) – pętlę prowadzi harness, a nie model.**

- **Warunek stopu** – odpowiedź bez tool calla, limit kroków, błąd albo prośba o zgodę.
- **`maxSteps`** – mierzymy, ile kroków potrzebuje typowe zadanie, i dodajemy zapas; przy przekroczeniu agent oddaje przebieg.

**Przykład: pętla agenta z hookami** (pseudokod):

```
state = [system_prompt, user_message]
for step in 1..maxSteps:
    response = model(state, tools)
    if response.stop_reason == "end_turn":
        return response.text                    ← koniec przebiegu
    for call in response.tool_calls:
        if needs_approval(call): return suspend(state, call)   ← pauza na zgodę
        result = execute(call)                  ← kod, nie model
        hooks.after_tool(call, result)
        state.append(call, result)
return "Limit kroków – przekazuję dalej"
```

> **Koniec przebiegu ≠ rozwiązany problem** – pętla kończy się, gdy model przestaje wołać narzędzia, a nie gdy zadanie jest dobrze zrobione.

| Ograniczenie | Rozwiązanie |
|---|---|
| Pętla wykona każdy krok, ale nie wie, kim agent ma być | **Instrukcje** (sekcja 17) |

---

## 17. Agent - Instrukcje

**Instrukcje agenta to system prompt, który mówi agentowi, kim jest, gdzie działa i jak ma się zachować – zawierają zasady i powody, a nie sztywne procedury.**

- **Części** – rola i ton, środowisko, kontekst (firma, produkt, użytkownik), gdzie doczytać resztę, granice (czego nie robić i kiedy oddać sprawę człowiekowi).
- **Zasady zamiast procedur** – zasada z powodem („bo klient płaci za wysyłkę”) działa też w przypadku, którego nie przewidzieliśmy (sekcja 43).
- **Pozwolenie na porażkę** – „jeśli nie wiesz, zapytaj” i „możesz powiedzieć, że się nie da” zmniejszają konfabulację.
- **Granice w prompcie to tylko rekomendacja** – twarde reguły (limit zwrotu, uprawnienia) należą do kodu (sekcja 40).
- **Mniej znaczy lepiej** – nowsze modele potrzebują mniej instrukcji.

| Ograniczenie | Rozwiązanie |
|---|---|
| Instrukcje są stałe, a agent nie pamięta niczego z poprzednich rozmów | **Pamięć** (sekcja 18) |

---

## 18. Agent - Pamięć

**Pamięć agenta (*memory*) to informacje zapisane poza wątkiem, które agent przywołuje w kolejnych wątkach – zapisać jest łatwo, trudno przywołać właściwą rzecz we właściwym momencie.**

**Rodzaje pamięci:**

| Rodzaj | Jak działa |
|---|---|
| **Historia** | Ostatnie wiadomości wątku |
| **Semantic recall** | Wyszukiwanie podobnych fragmentów ze starszych rozmów |
| **Narzędzia pamięci** | Agent sam zapisuje, np. `save_preference("rozmiar", 9)` |

- **Pamięć w harnessie** – indeks `MEMORY.md` + pliki z faktami; agent zapisuje preferencje, poprawki i decyzje, a nie to, co jest w kodzie; wpis trzeba sprawdzić, bo pamięć się starzeje.
- **Zapis tylko za zgodą** – agent proponuje pamięć, a zapis dzieje się po naszej akceptacji (widget Memories, sekcja 63); automatyczne rozwiązania pamięci wypadają w benchmarkach bardzo różnie.
- **Izolacja** – ID klienta bierzemy z sesji, nigdy od modelu, żeby agent nie przywołał cudzej pamięci.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent wie i pamięta, ale sam tekst niczego nie zmienia w świecie | **Narzędzia** (sekcja 19) |

---

## 19. Agent - Narzędzia

**Narzędzia agenta to funkcje, które model może poprosić wykonać (tool call), a harness wykonuje – dzięki nim agent zdobywa aktualne dane i działa w świecie.**

**Części narzędzia:**

| Część | Mówi | Kto korzysta |
|---|---|---|
| **Opis** | **Kiedy** użyć | Model przy wyborze |
| **Schemat** | **Jaki kształt** argumentów | Model i walidacja |
| **Implementacja** | **Co naprawdę się stanie** | Kod – to on decyduje |

- **Wynik narzędzia to prompt** – dokładamy wskazówki (*hints*) i zwracamy błędy z podpowiedzią, zamiast przerywać.
- **Fałszywy sukces** – `200 OK` przy pustym wyniku to dla modelu sukces; zwracamy wynik z powodem („brak zamówień dla tego klienta”).
- **Filtry bliskie prośbie** – `find_orders(status, date)` zamiast „pobierz wszystko”.

**Przykład: błąd narzędzia z podpowiedzią:**

```json
{"error": "Zamówienie 1042 należy do innego klienta.",
 "hint": "Poproś klienta o potwierdzenie numeru. Nie próbuj innych ID."}
```

> **Model może poprosić, kod decyduje** – narzędzie to jedyne miejsce, gdzie reguła biznesowa jest pewna.

| Ograniczenie | Rozwiązanie |
|---|---|
| Przy wielu narzędziach same definicje zjadają kontekst | **Strategie i źródła narzędzi** (sekcja 20) |

---

## 20. Agent - Strategie i źródła narzędzi

**Strategie i źródła narzędzi to dwie osobne decyzje: jak udostępnić narzędzia modelowi (ile definicji trafia do kontekstu) i skąd pochodzi ich kod (własny kod, CLI, serwer MCP).**

**Strategie udostępniania narzędzi:**

| Strategia | Jak działa | Kiedy |
|---|---|---|
| **Function calling** | Wszystkie definicje w kontekście | Kilka–kilkanaście narzędzi |
| **Dispatcher** | Jedno narzędzie z parametrem `action` | Wiele podobnych akcji |
| **Tool search** | Model szuka narzędzia i dostaje definicję na żądanie (*deferred tools*) | Dziesiątki–setki narzędzi |
| **Code mode** | Model pisze program, który woła narzędzia w sandboxie; do modelu wraca tylko wynik | Wiele kroków, duże dane pośrednie |
| **Bash / CLI** | Model zna komendy z treningu | Środowisko z terminalem |

**Źródła narzędzi:**

| Źródło | Mocna strona | Słaba strona |
|---|---|---|
| **Własne narzędzia** | Pełna kontrola reguł | Trzeba napisać i utrzymać |
| **CLI** (`gh`, `rg`) | Model zna je z treningu, mało tokenów | Wymaga terminala |
| **Serwer MCP** (sekcja 21) | Jedna integracja dla wielu harnessów, uwierzytelnienie | Definicje w kontekście |

> **CLI lokalnie, MCP na produkcji** – w terminalu programisty CLI jest tańsze, w produkcie MCP daje uwierzytelnienie i zdalny dostęp.

| Ograniczenie | Rozwiązanie |
|---|---|
| Każdy harness i każda usługa łączyłyby się inaczej | **MCP** (sekcja 21) |

---

## 21. Agent - MCP

**MCP (*Model Context Protocol*) to standard połączenia harnessu z zewnętrznymi możliwościami – serwer MCP wystawia narzędzia i inne możliwości, klient MCP w harnessie (hoście) je odkrywa i wywołuje; serwer projektujemy pod zadania agenta, a nie jako kopię 100% API.**

**Możliwości serwera MCP:**

| Możliwość | Co daje |
|---|---|
| **Tools** | Akcje i dane (działają w każdym hoście) |
| **Elicitation** | Prośba do użytkownika o brakującą informację w trakcie tool calla |
| **Autoryzacja** | OAuth – tożsamość użytkownika dla zdalnego serwera MCP |

**Zasady serwera MCP:**

- **Kształt narzędzia** – wynik z kontekstem (nazwa, nie samo ID), paginacja kursorem, hints.
- **Skills i narzędzia razem** – skill wskazuje narzędzia z nazwy (`generate_image` + skill `pixel-art` z zasadami stylu).
- **Wdrożenie zdalne** – tylko HTTPS, ID użytkownika z tokenu (nigdy z argumentów modelu), lekki hosting (np. Cloudflare Workers).

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent ma narzędzia, ale w naszym harnessie nie zna nas ani naszego sposobu pracy | **Personalizacja harnessu** (sekcja 22) |

---

## 22. Agent - Personalizacja harnessu

**Personalizacja harnessu to dopasowanie agenta do nas, projektu i procesów przez pliki tekstowe i konfigurację – pliki tekstowe działają w każdym harnessie, a konfigurację coraz częściej zmienia sam agent.**

**Elementy personalizacji według roli:**

| Rola | Element | Mechanizm |
|---|---|---|
| Wiedza | **AGENTS.md** (sekcja 23) | Ładowany na starcie wątku |
| Wiedza | **Skills** (sekcja 24) | Opis zawsze, treść na żądanie |
| Wiedza | **Pamięć** (sekcja 18) i **baza wiedzy** (sekcja 11) | Agent zapisuje i doczytuje |
| Działanie | **Narzędzia** (sekcje 19–21), **subagenty i workery** (sekcja 32) | Tool call, osobny kontekst lub proces |
| Meta | **Hooki** (sekcja 25) | Harness uruchamia w zdarzeniu |
| Meta | **Konfiguracja** | Model, uprawnienia (co bez pytania, co za zgodą), MCP, skróty |

- **Kryterium podziału** – wiedza mówi agentowi, co wiemy; działanie robi coś w świecie; meta zmienia sam harness.
- **Self-configuration i self-management** – agent zmienia swoją konfigurację na naszą prośbę („dodaj hook, który…”) i zarządza sesjami; my mówimy, co ma się zmienić, on wie, gdzie.

- **Lint i testy** – zamiast sztywnej reguły („Zawsze uruchamiaj testy”) albo samego hooka: **ogólna instrukcja + hook wspierający** („Weryfikuj proporcjonalnie do zmiany” + hook jako siatka).

| Ograniczenie | Rozwiązanie |
|---|---|
| Najważniejsza wiedza o projekcie musi być w każdym wątku | **AGENTS.md** (sekcja 23) |

---

## 23. Agent - AGENTS.md

**AGENTS.md to plik z kontekstem projektu, który harness ładuje na starcie każdego wątku (`CLAUDE.md` w Claude Code) – kosztuje kontekst w każdym wątku i łatwo się starzeje, więc jest krótkim indeksem, który prowadzi do reszty wiedzy, a nie magazynem.**

**Co wkładamy do AGENTS.md:**

| Wkładamy | Nie wkładamy |
|---|---|
| Czym jest projekt, w jednym-dwóch zdaniach | Ścieżki, strukturę plików, mapę kodu |
| Lokalną bramkę – jedną komendę przed commitem | To, co agent sprawdzi jedną komendą |
| Wiedzę trudną do zdobycia i nasze znaczenia słów | Długie procedury (→ skills) |
| Linki: „jeśli robisz X, zajrzyj tu” | Wszystkie wspomnienia i reguły |

- **Limit w CI** – agenci lubią dopisywać do AGENTS.md wszystko, więc CI odrzuca plik dłuższy niż ok. 20 linii.
- **Rozbudowany AGENTS.md nie pomaga** – badanie „Evaluating AGENTS.md”: takie pliki zwykle nie poprawiały skuteczności, a podnosiły koszt średnio o ponad 20%; agenci często ignorują właśnie najważniejsze fragmenty.

**Przykład: AGENTS.md jako indeks:**

```markdown
# Kody
Platforma paczek z triggerami i asystentami dla organizacji.
Przed każdym commitem uruchom: `pnpm check`
Przeczytaj najpierw MEMORIES.md.

- Słownik: „enablement” = trigger włączony z wybranymi credentials
- Zasady: docs/principles/ · Decyzje (ADR): docs/decisions/
- Prymitywy: primitives.yaml · Mapa funkcji: docs/features/
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Procedur i wiedzy na rzadkie sytuacje nie zmieścimy w AGENTS.md | **Skills** (sekcja 24) |

---

## 24. Agent - Skills

**Skill to folder z plikiem `SKILL.md` (i opcjonalnie skryptami, szablonami, references) – w kontekście stale jest tylko jego nazwa i opis, a treść wczytuje się, gdy opis pasuje do zadania (*progressive disclosure*).**

**Trzy warstwy skilla:**

| Warstwa | Co | Kiedy w kontekście |
|---|---|---|
| 1 | Nazwa + opis (frontmatter) | Zawsze |
| 2 | Treść `SKILL.md` | Gdy opis pasuje do zadania |
| 3 | References, skrypty, szablony | Gdy treść każe po nie sięgnąć |

- **Opis to trigger** – pisany językiem, jakim użytkownik opisze zadanie, z „kiedy używać” i „kiedy nie”.
- **Jak pisać skille** – krótko; zasady zamiast procedur (wyjątek: skill **jest** procedurą); nazwy narzędzi w krokach; rzadkie gałęzie w references; przykłady „Źle:” / „Dobrze:”.
- **Jedna odpowiedzialność** – skill workflow (`full-send` – od zadania do PR) składa się ze skilli-klocków (`review`, `test`, `commit`).
- **Bezpieczeństwo** – cudzy skill to cudzy kod; czytamy go przed instalacją.

**Przykład: skill-procedura** (`missing-item/SKILL.md`):

```markdown
---
name: missing-item
description: Używaj, gdy klient zgłasza brak produktu w dostarczonym zamówieniu.
---
1. `get_order` – sprawdź, czy pozycja była w zamówieniu.
2. Jeśli wysyłka podzielona → poinformuj o drugiej paczce. Koniec.
3. Jeśli nie → `create_reship` (kod sprawdza limit). Rzadkie przypadki: references/edge.md
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Skill i instrukcje to tylko szansa – czasem coś musi wydarzyć się zawsze | **Hooki** (sekcja 25) |

---

## 25. Agent - Hooki

**Hook to logika, którą harness uruchamia sam w ustalonym zdarzeniu (start sesji, wysłanie promptu, przed i po tool callu, koniec tury) – w przeciwieństwie do instrukcji działa zawsze, niezależnie od modelu.**

- **Co może hook** – uruchomić komendę, dopisać kontekst, zablokować akcję.

**Przykład: hook uruchamiający testy po edycji** (`settings.json` w Claude Code):

```json
{ "hooks": { "PostToolUse": [ { "matcher": "Edit|Write",
    "hooks": [ { "type": "command", "command": "npm test --silent" } ] } ] } }
```

> Instrukcja to **prośba**, hook to **bramka**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Personalizujemy cudzy harness, a chcemy dać agenta naszym użytkownikom | **Własny agent** (sekcja 26) |

---

## 26. Agent - Własny agent

**Własny agent to agent, którego harness budujemy sami dla naszych użytkowników – kontrolujemy wtedy kontekst, narzędzia, koszty i bezpieczeństwo, a zachowanie składamy z kilku ogólnych prymitywów środowiska zamiast dziesiątek wyspecjalizowanych funkcji.**

- **Sposoby budowy** – od zera na SDK dostawcy (pełna kontrola), framework (np. Mastra – gotowa pamięć i workflowy) albo open-source harness (np. Pi) do rozszerzania.

**Prymitywy środowiska:**

| Prymityw | Czym jest |
|---|---|
| **Event** (subskrypcja) | Zdarzenie albo harmonogram, który budzi agenta (webhook, „dni robocze 9:00”) |
| **Integration** | Dostęp do źródła danych |
| **Document** | Trwały dokument, który agent czyta i aktualizuje |
| **Skill** | Instrukcja na żądanie (sekcja 24) |
| **Journal** | Dziennik tylko do dopisywania – co agent zrobił i dlaczego |
| **Channel** | Kanał wiadomości do użytkownika lub innego agenta |

- **Agent dodaje sam** – nowa subskrypcja to dane, a nie kod, więc agent dodaje ją w trakcie działania (sekcja 44).
- **Cache-friendly i durable** – kontekst pod prompt caching (sekcja 5), przebieg przetrwa awarię (sekcja 28).

| Ograniczenie | Rozwiązanie |
|---|---|
| Nie każda decyzja agenta powinna należeć do LLM | **Decyzje i wyjście agenta** (sekcja 27) |

---

## 27. Agent - Decyzje i wyjście agenta

**Decyzje i wyjście agenta to podział każdej decyzji między kod, decision model i LLM oraz forma, w jakiej agent oddaje wynik – zaczynamy od kodu, a LLM dostaje tylko to, czego nie da się rozstrzygnąć taniej i pewniej.**

**Poziomy decyzji:**

| Poziom | Kiedy | Przykład |
|---|---|---|
| **1. Kod** | Reguła jest znana i twarda | Wycena, limit zwrotu, uprawnienia |
| **2. Decision model** | Wybór z listy, tak/nie, ocena | „Czy wiadomość to reklamacja?” |
| **3. LLM** | Otwarte rozumowanie i język | Odpowiedź klientowi, plan |

- **Decision model zwraca decyzję z pewnością** (*confidence*) i nie wybierze nic spoza listy; poniżej progu (np. 0.8) sprawa idzie wyżej – do LLM albo człowieka (przykład progów, sekcja 71).
- **Wyjście** – kanał (wiadomość do człowieka) albo **structured output** (dane dla programu); schemat pilnuje **kształtu, nie prawdy**, a gwarantuje go tylko natywny tryb structured output u dostawcy.

**Przykład: structured output agenta** (schemat Zod):

```ts
const Result = z.object({
  status: z.enum(["done", "needs_approval", "failed"]),
  message: z.string(),
  exchangeId: z.string().optional(),
});
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Część zadań ma ustalone kroki, czeka na człowieka albo trwa wiele przebiegów | **Workflow w kodzie** (sekcja 28) |

---

## 28. Agent - Workflow w kodzie

**Workflow w kodzie to kroki zadania i reguły przejść zapisane w kodzie (np. w Mastrze) – może się zatrzymać (*suspend*), np. na zgodę człowieka, i wznowić (*resume*) po dniach, a dzięki durable execution przetrwa awarię.**

- **Agent a workflow w kodzie** – w agencie kolejny krok wybiera model (otwarte zadania), w workflow – kod (proces z ustalonymi krokami i zgodami).

**Przykład: wymiana z potwierdzeniem:**

```
assess (agent ocenia sprawę) ─► suspend ─┄┄ czeka na klienta ┄┄─► resume ─► confirm (kod tworzy wymianę)
```

- **Durable execution** – wynik każdego kroku zapisany, zanim ruszy następny; po awarii praca wraca od ostatniego kroku, a ukończony krok nie wykonuje się drugi raz.
- **Długie zadania** – wiele przebiegów; stan w Journal i Documents, kolejny przebieg jako Event (sekcja 56).

| Ograniczenie | Rozwiązanie |
|---|---|
| Przy wznowieniach i błędach sieci ta sama akcja może wykonać się dwa razy | **Idempotency i limity** (sekcja 29) |

---

## 29. Agent - Idempotency i limity

**Idempotency i limity to mechanizmy, które chronią przed skutkami powtórzeń i nadużyć – ta sama akcja wykonana dwa razy daje jeden efekt, a koszt i liczba akcji mają twarde granice w kodzie.**

**Mechanizmy ochrony:**

| Mechanizm | Na czym polega |
|---|---|
| **Idempotency** | Akcja ma klucz idempotencji zbudowany przez kod (np. z klienta, obiektu i parametrów); powtórzenie z tym kluczem zwraca poprzedni wynik |
| **Limity na dwóch poziomach** | Na przebieg (kroki, tokeny) i na użytkownika lub dzień (koszt, liczba zwrotów) |
| **Kolejki** | Zadania czekają w kolejce zamiast przeciążać API |
| **Walidacja** | Argumenty sprawdzane schematem i regułami, zanim kod coś zrobi |

- **Klucz buduje kod, nie model** – model nie wymyśli tego samego klucza dwa razy.

| Ograniczenie | Rozwiązanie |
|---|---|
| Jeden agent ma jeden kontekst i jedną specjalizację – większa praca wymaga zespołu | **Wiele agentów i niezawodność** (sekcja 30) |

---

## 30. Wiele agentów i niezawodność

**Wiele agentów i niezawodność to etap, w którym praca rozkłada się na zespół agentów, a my potrzebujemy mechanizmów, żeby temu zespołowi ufać – podział pracy bez kontroli mnoży błędy zamiast wyników.**

**Sekcje etapu „Wiele agentów i niezawodność”:**

| Grupa | Sekcje | Na jakie pytanie odpowiadają |
|---|---|---|
| Zespół | 31–33 | Kiedy i jak podzielić pracę między agentów? |
| Współpraca | 34–36 | Jak agenci przekazują sobie zadania i działają razem? |
| Niezawodność | 37–39 | Jak wiedzieć, co agenci robią i czy dobrze? |
| Bezpieczeństwo | 40 | Jak ograniczyć szkody, gdy agent się pomyli albo zostanie zmanipulowany? |

**Decyzje do podjęcia:**

1. Sprawdź, czy jeden agent naprawdę nie wystarcza (sekcja 31).
2. Wybierz najprostszą architekturę, która wystarcza (sekcja 33).
3. Spisz kontrakt delegowania: kontekst, wynik w schemacie, własność (sekcja 34).
4. Włącz trace dla każdego przebiegu, zanim coś pójdzie źle (sekcja 38).
5. Zbuduj dataset 10–20 przypadków i bramkę evali w CI (sekcja 39).
6. Przenieś twarde reguły i uprawnienia do guardrails w kodzie i sprawdź je red teamingiem (sekcja 40).

---

## 31. Wiele agentów i niezawodność - Multi-agent

**Multi-agent to system, w którym zadanie wykonuje kilku agentów, każdy z własnym kontekstem, instrukcjami i narzędziami – opłaca się tylko wtedy, gdy jeden agent wyraźnie nie wystarcza.**

**Powody, żeby użyć wielu agentów:**

| Powód | Przykład |
|---|---|
| **Ograniczenia modelu** | Kontekst jednego agenta się przepełnia (sekcja 4) |
| **Efektywność** | Równoległa praca, tańszy model do prostszych części |
| **Specjalizacja i izolacja** | Agent z uprawnieniami do płatności nie czyta e-maili z zewnątrz |
| **Współpraca z cudzymi agentami** | Agent sklepu rozmawia z agentem przewoźnika (sekcja 35) |

- **Kolizja równoległych pisarzy** – kilku agentów naraz zmienia ten sam kod i każdy robi założenia, których inni nie widzą; dlatego równolegle najchętniej czytamy i doradzamy, a piszemy w jednym kontekście (sekcja 67).

> Więcej agentów to **więcej rąk i więcej miejsc na błąd** – dzielimy pracę, gdy zysk przewyższa koszt koordynacji.

| Ograniczenie | Rozwiązanie |
|---|---|
| Najprostszy podział to pomocnik z czystym kontekstem dla jednego zadania | **Subagenty i workery** (sekcja 32) |

---

## 32. Wiele agentów i niezawodność - Subagenty i workery

**Subagent to agent uruchamiany przez innego agenta jak narzędzie, w osobnym kontekście, który wraca z samym wynikiem – a worker to osobna, interaktywna instancja agenta we własnym procesie, która przeżywa zamknięcie terminala i z którą można rozmawiać.**

- **Fresh i fork** – subagent fresh dostaje tylko zadanie, fork – kopię kontekstu głównego agenta.
- **Koordynator** – agent, który dzieli pracę, uruchamia workery i zbiera wyniki; **steering** – człowiek albo koordynator wchodzi do sesji workera i koryguje kurs.

**Narzędzie, skill, subagent i worker:**

| | Narzędzie | Skill | Subagent | Worker |
|---|---|---|---|---|
| Co to jest | Funkcja | Instrukcja | Agent w osobnym kontekście | Osobny proces agenta |
| Kontekst | Wspólny | Wspólny | Osobny | Osobny |
| Rozmowa z człowiekiem, przeżywa terminal | – | – | Nie | Tak |

- **Cykl pracy** – Ask (człowiek) → Hand off (ticket, start workera) → Work (własny git worktree) → Finish (ticket zaktualizowany) → Land (koordynator merge'uje i sprząta).

- **Gdzie działają workery** – workspace (tmux, Zellij, Herdr – sesje przeżywają zamknięcie okna), cloud agents (bez naszego komputera), sandboxy (kontenery, mikro-VM – izolacja).

| Ograniczenie | Rozwiązanie |
|---|---|
| Mamy subagenty i workery, ale nie wiemy, jak ułożyć z nich zespół | **Architektury multi-agent** (sekcja 33) |

---

## 33. Wiele agentów i niezawodność - Architektury multi-agent

**Architektury multi-agent to sposoby ułożenia agentów w zespół – różnią się tym, kto decyduje i jak płynie informacja; zaczynamy od najprostszej, która wystarcza.**

**Porównanie architektur:**

| Architektura | Kto decyduje | Kiedy | Ryzyko |
|---|---|---|---|
| **Kilka instancji jednego agenta** | Każda instancja sama | Niezależne zadania | Konflikty w tych samych plikach |
| **Subagenty** | Główny agent | Podzadania z czystym kontekstem | Utrata szczegółów w podsumowaniu |
| **Hierarchia** | Koordynator → wykonawcy | Duże zadanie z podziałem | Wąskie gardło w koordynatorze |
| **Zespół** | Agenci uzgadniają między sobą | Role równorzędne (autor + recenzent) | Pętle dyskusji |
| **Rój** | Brak centrum; agenci biorą zadania z kolejki | Eksploracja, wiele prób | Trudna kontrola |

- **Wykonawca** – rola w hierarchii (robi zadanie i raportuje wynik); **koordynator** – rola, która spawnuje inne instancje i zbiera wyniki; obie role pełni ten sam rodzaj instancji – worker.

| Ograniczenie | Rozwiązanie |
|---|---|
| W każdej architekturze ktoś musi zdecydować, co oddać i z jakim kontraktem | **Delegowanie** (sekcja 34) |

---

## 34. Wiele agentów i niezawodność - Delegowanie

**Delegowanie to decyzja i kontrakt, które obudowują handoff: czy oddać zadanie, komu, z jakim kontekstem i co ma wrócić – handoff to tylko jeden krok tego procesu.**

- **Kryteria delegowania** – zadanie da się opisać bez całego naszego kontekstu, wynik da się sprawdzić, a wykonawca ma lepszy model, narzędzia, uprawnienia albo czysty kontekst.

**Kontrakt delegowania:**

| Element | Pytanie |
|---|---|
| **Kontekst** | Co wykonawca musi wiedzieć? |
| **Instrukcje roli** | Kim jest i czego nie robi? |
| **Wynik w schemacie** | W jakim kształcie wraca wynik? |
| **Własność** | Kto odpowiada za plik, zadanie, decyzję? |
| **Postęp** | Jak raportuje stan po drodze? |
| **Wybór wykonawcy** | Sprawdzony testem, a nie zgadnięty |

| Ograniczenie | Rozwiązanie |
|---|---|
| Wykonawca bywa agentem innej firmy, w innym frameworku | **Agent2Agent** (sekcja 35) |

---

## 35. Wiele agentów i niezawodność - Agent2Agent

**Agent2Agent (A2A) to protokół współpracy niezależnych agentów – klient A2A odkrywa serwer A2A, wysyła mu zadanie i śledzi jego stan, nie znając jego modelu, narzędzi ani kodu.**

**MCP a A2A:**

| | MCP | A2A |
|---|---|---|
| Łączy | Agenta z narzędziami i danymi | Agenta z innym agentem |
| Druga strona | Wykonuje wywołanie | Sama rozumuje i decyduje |
| Wynik | Wynik narzędzia | Zadanie z cyklem życia i artefaktami |

- **Odkrywanie** – serwer A2A publikuje **agent card** (umiejętności, adres, uwierzytelnienie) pod `/.well-known/agent-card.json`.
- **Zadanie** – klient A2A wysyła wiadomość (`SendMessage`), dostaje `taskId` i śledzi stan (working, input-required, completed, failed) pollingiem, SSE albo push.
- **Po stronie agenta** – narzędzia obudowują protokół (`send_task`, `get_task`); treść z serwera A2A to dla modelu dane, a nowego partnera sprawdzamy.

| Ograniczenie | Rozwiązanie |
|---|---|
| Przy wielu etapach, agentach i zależnościach potrzebny jest plan całego procesu | **Orkiestracja** (sekcja 36) |

---

## 36. Wiele agentów i niezawodność - Orkiestracja

**Orkiestracja to prowadzenie wieloetapowego procesu przez wielu agentów – od zadania do gotowego efektu – z etapów zbudowanych z prymitywów i z jawnymi zależnościami między nimi.**

- **Playbook** – zapis procesu z prymitywów (np. produce, package, verify, release, learn); im więcej decyduje agent orkiestrujący, tym trudniej przewidzieć przebieg.
- **Zależności** – graf zadań (DAG); zadanie czeka na poprzednika; durable execution przetrwa przerwy (sekcja 28).
- **100% pewności** – gdy krok jej wymaga, robi go kod albo człowiek, a nie agent.

| Ograniczenie | Rozwiązanie |
|---|---|
| Im więcej agentów i etapów, tym więcej miejsc, gdzie coś cicho się psuje | **Niezawodność** (sekcja 37) |

---

## 37. Wiele agentów i niezawodność - Niezawodność

**Niezawodność agentów to zdolność systemu do wykrywania, ograniczania i naprawiania błędów – agenta nie debugujemy jak kodu, bo ten sam błąd nie powtarza się na żądanie.**

**Trzy mechanizmy niezawodności:**

| Mechanizm | Pytanie | Sekcja |
|---|---|---|
| **Observability** | Co agent zrobił i dlaczego? | 38 |
| **Evals** | Czy agent robi to dobrze – powtarzalnie? | 39 |
| **Guardrails** | Co agent może, a czego nie może zrobić? | 40 |

- **Wielu agentów** – błąd jednego płynie dalej; śledzimy **heartbeat** (pracuje / czeka / utknął).

> Niezawodność to nie brak błędów, tylko **szybkie ich zauważanie i małe skutki**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Żeby naprawić błąd, trzeba najpierw zobaczyć, co agent zrobił | **Observability** (sekcja 38) |

---

## 38. Wiele agentów i niezawodność - Observability

**Observability to zapis i analiza tego, co agent zrobił, krok po kroku – bez niej widzimy tylko końcową odpowiedź, a nie drogę, która do niej doprowadziła.**

**Pojęcia observability:**

| Pojęcie | Czym jest |
|---|---|
| **Sesja** | Cała rozmowa z użytkownikiem, wiele przebiegów |
| **Trace** | Jeden przebieg krok po kroku |
| **Span** | Jeden krok w trace (wywołanie modelu, narzędzie, guardrail) |
| **Score** | Ocena przebiegu – z evala, od użytkownika albo od sędziego |

- **Architektura** – gateway modeli (sekcja 3) emituje zdarzenia do narzędzia (np. Langfuse, Braintrust); dane prywatne maskujemy przed zapisem.
- **Użycie** – replay kroku z inną wersją promptu; szukanie cichych porażek (przebieg „udany”, zły wynik) i kosztu na zadanie.

> Trace to **trop, nie dowód** – pokazuje, co model dostał, a nie dlaczego tak zdecydował.

| Ograniczenie | Rozwiązanie |
|---|---|
| Trace pokazuje jeden przebieg, a nie mówi, czy agent działa dobrze w ogóle | **Evals** (sekcja 39) |

---

## 39. Wiele agentów i niezawodność - Evals

**Evals to powtarzalne testy agenta: uruchamiamy go na zbiorze przypadków (dataset) i oceniamy wyniki – najpierw kodem, a modelem tylko tam, gdzie kod nie oceni jakości – dzięki czemu zmiana promptu, modelu czy narzędzia nie jest zgadywaniem.**

- **Start small** – 10–20 dobrze dobranych przypadków, w tym pułapki i przypadki graniczne, spisane **przed** wyborem modelu; rozbudowujemy z prawdziwych błędów.
- **Test testu** – celowo psujemy system (np. odpowiedź „zrobione” bez zapisu w bazie) i sprawdzamy, że eval pada.

**Sposoby oceny:**

| Sposób | Co sprawdza | Przykład |
|---|---|---|
| **Kod: schemat i stan** | Kształt wyniku i efekt w świecie | JSON zgodny z Zod; czy w bazie powstał rekord |
| **Kod: trajektoria** | Drogę agenta | Czy wywołał `check_stock` przed `create_exchange` |
| **Model: rubryka + sędzia** | Jakość odpowiedzi | Ton, kompletność, zgodność z polityką |

- **Kalibracja sędziego** – porównujemy oceny sędziego z oceną człowieka i poprawiamy rubrykę, aż się zgadzają.
- **Offline i online** – offline dataset to bramka w CI, online trace z produkcji dają nowe przypadki.
- **pass@1 i pass^k** – odsetek przypadków zaliczonych w jednej próbie i we **wszystkich** k próbach; pass@k wystarczy, gdy człowiek przy klawiaturze złapie pomyłkę, pass^k jest wymagany, gdy nikogo nie ma.

> pass@1 mówi, czy agent **potrafi**, pass^k – czy można **na nim polegać**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Evals mierzą błędy, ale ich nie zatrzymują w chwili, gdy się dzieją | **Guardrails** (sekcja 40) |

---

## 40. Wiele agentów i niezawodność - Guardrails

**Guardrails to logika wokół agenta, która ogranicza niechciane zachowania – probabilistyczne (instrukcje, decision model, moderacja) zmniejszają ich szansę, deterministyczne (uprawnienia, limity, schematy) blokują akcję na pewno.**

**Warstwy guardrails:**

| Warstwa | Na czym polega |
|---|---|
| **Instrukcje** | Zasady w prompcie; nie chronią przed prompt injection |
| **Prymitywy** | Agent tworzy z gotowych szablonów i integracji, a nie z niczego |
| **Input / output** | Processor przed i po modelu: tripwire przerywa przebieg, redakcja maskuje dane (np. numer karty) |
| **Uprawnienia** | Tożsamość z sesji (nie od modelu), limity kwot, zgoda człowieka na ryzykowne akcje, najmniejsze uprawnienia |

- **Prompt injection** – polecenie ukryte w danych, które agent czyta (strona, plik, e-mail, zgłoszenie); instrukcja i dane to dla modelu ten sam tekst, więc ryzykowne akcje blokujemy uprawnieniami, a nie prośbą w prompcie.

**Obrona przed prompt injection:**

| Warstwa | Rola |
|---|---|
| **Sanitizer i scanner** | Usuwa ukryte znaki; model wykrywa podejrzane treści (łapie tylko część) |
| **Outbound gate i redaction** | Kontroluje, dokąd agent wysyła dane, i maskuje sekrety |
| **Access control** | Agent czytający obce treści nie ma groźnych uprawnień |

- **Evals bezpieczeństwa** (red teaming) – przypadki udające atak: zwrot ponad limit → odmowa; zamówienie innego klienta → odmowa; injection w notatce → brak wysyłki na zewnątrz.

> Guardrail w prompcie to **tabliczka „nie wchodzić”**, guardrail w kodzie to **zamknięte drzwi**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zespół agentów działa i jest pod kontrolą – teraz jego praca musi zamienić się w produkt | **Produkt** (sekcja 41) |

---

## 41. Produkt

**Produkt to etap, w którym praca agentów zamienia się w outcome dla użytkowników – agenci piszą i sprawdzają kod, a człowiek decyduje, co powinno powstać, i buduje proces, któremu można ufać bez czytania kodu.**

**Sekcje etapu „Produkt”:**

| Grupa | Sekcje | Na jakie pytanie odpowiadają |
|---|---|---|
| Outcome | 42 | Co mierzymy i co decyduje człowiek? |
| Intencja | 43–45 | Jak przekazać agentom, czego potrzebujemy? |
| Weryfikacja | 46–51 | Jak sprawdzić wynik przed produkcją i ograniczyć skutki błędu po niej? |
| Uczenie się po wydaniu | 52–54 | Jak produkt sam zbiera sygnały i się poprawia? |

- **Trzy filary** – jakość na wejściu (sekcje 43–45), łapanie błędów przed produkcją (sekcje 46–50), mały blast radius (sekcja 51); dopiero gdy stoją, podłączamy sygnały.

**Decyzje do podjęcia:**

1. Ustal, które decyzje oddajesz agentom, a które zostają u ciebie (sekcja 42).
2. Zapisz zasady, ADR, listę prymitywów i mapę funkcji; AGENTS.md zrób indeksem (sekcja 44).
3. Przed pracą uzgadniaj z agentem porozumienie z dowodem, a nie specyfikację (sekcja 45).
4. Zbuduj agentic lab i bramkę PR: dowody, review AI, quality gates, proces ship (sekcje 46–50).
5. Postaw feature flagi i przetestowany disaster recovery (sekcja 51).
6. Podłącz sygnały do agentów, ustaw pętle zwrotne i sprzątanie (sekcje 52–54).

---

## 42. Produkt - Rola człowieka

**Rola człowieka w fabryce to odpowiedzialność za outcome, a nie za output – agenci biorą tickety i przygotowują opcje, a człowiek decyduje, co produkt musi robić, i odpowiada za to, co trafia na produkcję.**

- **Output a outcome** – output to linie kodu i zamknięte tickety; outcome to to, czy użytkownik może zrobić to, czego potrzebuje.
- **Uwaga** – output jest prawie darmowy, uwaga nie: to, co zjada naszą uwagę, oddajemy agentom.
- **Ownership** – agent zacznie badać incydent o 2:00, ale odpowiada człowiek, który wdraża.
- **Organizujemy system, nie agentów** – przy problemie sprawiamy, że agent **sam go dostrzeże i umie na niego odpowiedzieć**.
- **Użytkownicy przez agentów** – produkt wystawia MCP, CLI i API dla agentów użytkowników (sekcja 75).

**Podział decyzji:**

| Agenci | Człowiek |
|---|---|
| Implementacja, błędy, drobne poprawki – zmiany odwracalne i tanie (two-way door) | Decyzje produktowe i architektoniczne, zmiany trudne do odwrócenia (one-way door) |
| Kontekst, ponumerowane opcje, rekomendacja | Wybór i wizja produktu |

- **Skill Review and Recommend** – agent zbiera kontekst (błędy, dane użycia, issues, kod), wypisuje opcje z wysiłkiem (łatwy / średni / trudny – nie w dniach) i typem drzwi, poleca jedną i czeka na „Go”.

> Agent decyduje tam, gdzie **błąd jest tani i łatwy do cofnięcia** – reszta trafia do nas.

| Ograniczenie | Rozwiązanie |
|---|---|
| Decyzja zapadła, ale trzeba ją przekazać agentom | **Intencja** (sekcja 43) |

---

## 43. Produkt - Intencja

**Intencja to opis tego, czego potrzebujemy, razem z zasadami (a nie regułami) i powodem – agent sam znajduje najlepszą drogę w granicach zasad.**

- **Reguła a zasada** – „Nigdy nie usuwaj plików” wyznacza jedną ścieżkę; „Dopasuj ostrożność do kosztu pomyłki” wyznacza obszar, w którym agent wybiera.
- **Powód** – pozwala agentowi dopasować się do sytuacji, której nie wypisaliśmy.
- **Prompting wider** – cel end-to-end („klienci nie dostają potwierdzeń – napraw to”) zamiast polecenia krok po kroku („dodaj pole `email`”).

| Ograniczenie | Rozwiązanie |
|---|---|
| Intencja żyje w jednym wątku, a z kodu agent zna tylko obecny stan produktu | **Kontekst produktu** (sekcja 44) |

---

## 44. Produkt - Kontekst produktu

**Kontekst produktu to wiedza, której agent nie wyczyta z kodu – dlaczego jest tak, a nie inaczej, jak decydować, z jakich klocków składać zmiany i o czym pamiętać – zapisana w repo przez agentów z rozmów z człowiekiem.**

**Elementy kontekstu produktu:**

| Element | Na jakie pytanie agenta odpowiada |
|---|---|
| **ADR** | Dlaczego jest tak, a nie inaczej? |
| **Zasady** | Jak zdecydować w nowej sytuacji? |
| **Prymitywy produktu** | Z jakich klocków złożyć zmianę? |
| **Mapa funkcji** | Jak dotrzeć do funkcji, zweryfikować ją i o czym pamiętać? |

- **ADR** – folder `decisions/` z krótkimi zapisami decyzji (status, decyzja, kiedy do niej wrócić); agent czyta je przed kodowaniem.
- **Zasady** – zasady z powodem (sekcja 43), każda na osobnej krótkiej stronie, powstają z powtarzającego się problemu.
- **Prymitywy produktu** – ogólne klocki, które jednym mechanizmem obsługują klasę funkcji (zamiast 6 adapterów jeden prymityw `Subscriptions`, do którego agent sam dodaje źródła); **inwariant** (np. „brak logiki specyficznej dla dostawcy”) zapisany w ADR i wymuszony w kodzie, lista w `primitives.yaml`.
- **Mapa funkcji** – po jednym krótkim dokumencie na funkcję: droga, weryfikacja, o czym pamiętać – bez tego, co agent znajdzie w kodzie.

- **Utrzymanie** – rutyna porównuje mapę z systemem i **głównie usuwa** wpisy; **brak dokumentu jest lepszy niż zły dokument**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Kontekst nie mówi, co ma powstać w tym zadaniu | **Porozumienie** (sekcja 45) |

---

## 45. Produkt - Porozumienie

**Porozumienie to uzgodnienie z agentem zakresu, outcome, granic i dowodu zamiast specyfikacji – co ma powstać i jak to udowodnimy, a nie jak to zrobić.**

**Elementy porozumienia** (crossfade w odtwarzaczu):

| Element | Przykład |
|---|---|
| **Zakres** | Przejścia między utworami, także offline |
| **Outcome** | Płynne przejście, maks. 8 s |
| **Granice** | Bez zmian formatu pobranych plików |
| **Dowód** | Nagranie przejścia bez ciszy, online i offline |

- **Agent zna mapę** – wystarczy „ma działać z pobranymi”, a agent sam przypomni, że utwór offline nie ma preloadu.
- **Widoczność** – porównania „teraz / proponowane” zamiast ściany tekstu.
- **Sukces i porażka** – bez nich agent idzie za daleko albo nie dość daleko.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent zgłasza „gotowe”, ale to jeszcze nie dowód | **Akceptacja** (sekcja 46) |

---

## 46. Produkt - Akceptacja

**Akceptacja to decyzja, czy praca spełnia porozumienie – dowody dobieramy do ryzyka i rodzaju zmiany i zbieramy z prawdziwego buildu, bo agent potrafi skończyć za wcześnie albo wygenerować dowód zamiast go zebrać.**

**Rodzaj zmiany i dowody:**

| Rodzaj zmiany | Dowody |
|---|---|
| **Składa** istniejące prymitywy (literówka) | Sprawdzenia, przed i po |
| **Rozszerza** zachowanie (webhook, menu) | Requesty, nagrania, reviewer AI |
| **One-way door** (migracja danych płatności) | Testy, rekordy danych, reviewer AI, **zgoda człowieka** |

- **Pewność się wypłaszcza** – nadmiar dowodów przy małej zmianie nic nie daje.
- **Zmiany zakresu** – każde dodane albo usunięte kryterium agent zgłasza w podsumowaniu PR.

| Ograniczenie | Rozwiązanie |
|---|---|
| Dowód ma pochodzić z działającej aplikacji, a agent bez narzędzi widzi tylko kod | **Agentic lab** (sekcja 47) |

---

## 47. Produkt - Agentic lab

**Agentic lab to narzędzia zbudowane tylko dla agentów – głównie skrypty CLI – którymi agent uruchamia aplikację w sandboxie, używa jej jak użytkownik i zapisuje dowody; produkcję agent tylko czyta.**

**Elementy agentic labu:**

| Element | Na czym polega |
|---|---|
| **CLI aplikacji** | Logowanie, sterowanie, seed danych – zamiast klikania i computer use |
| **Preview environment** | Środowisko jak produkcja dla każdego PR, z seed data i mockami, usuwane po zamknięciu |
| **Izolacja i limity** | Własne konto i workspace dla instancji, limit przeglądarek |
| **Bezpieczne wywołania** | Udawane wywołania LLM w testach UI, blokada akcji nieodwracalnych (np. wysyłki e-maila) |

- **Test czy sprawdzenie** – zachowanie chronione na stałe dostaje test; jedną zmianę sprawdza komenda, która nie spowalnia CI.
- **Rozwój labu** – gdy coś trudno przetestować, agent zgłasza to w friction logu, a z zgłoszeń powstają komendy CLI.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zmianę trzeba oddać do review w formie, którą szybko zrozumiemy | **Pull request** (sekcja 48) |

---

## 48. Produkt - Pull request

**Pull request to protokół odbioru pracy agenta według stałego szablonu – od intencji i rodzaju drzwi po zmiany systemu – oceniany przez reviewerów AI innych niż autor, żebyśmy robili review systemu, a nie kodu.**

- **Szablon PR** – intencja, drzwi (one-way / two-way), cleanup (co zniknie po migracji), podsumowanie, testy, zmiany systemu.

- **Ryzyko z prymitywu** – składa: niskie; rozszerza: wyższe; tworzy albo usuwa: wysokie.
- **System diff** – pierwszy ekran to odpowiedź w jednym zdaniu i ponumerowane decyzje z rekomendacją; odpowiadamy krótko („Idźmy z 1b”).
- **Review AI** – kilku reviewerów, najlepiej na innym modelu niż autor (każdy łapie co innego); autor odpowiada na każdy komentarz „naprawione” albo „dlaczego nie”.

**Kontekst reviewerów AI:**

| Element | Bez niego | Przykład |
|---|---|---|
| **Zasady** | Naciska za mocno albo za słabo | „Najpierw użytkownicy i dane” |
| **Źródła** | Reviewerzy nadpisują sobie zmiany | „Ten plik edytuje inny agent” |
| **Granice** | Drobiazgi bez końca | One-way door → człowiek; ostatnia runda → bez drobiazgów |

> Nikt nie recenzuje własnego PR-a – **ani człowiek, ani agent**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Reviewerzy mogą coś przepuścić, a części wymagań nie zostawimy osądowi | **Quality gates** (sekcja 49) |

---

## 49. Produkt - Quality gates

**Quality gates to twarde reguły, które blokują merge i deploy, dopóki nie są spełnione – to kontrola deterministyczna: przy regułach, inaczej niż przy zasadach, agent nie ma swobody.**

- **Typowe sprawdzenia** – format, lint, typy, martwy kod; slop ratchet (za długie pliki, komentarze-banery); zgodność z prymitywami, ADR i mapą funkcji; deploy na próbę, audyt zależności, testy.

- **Uwaga powtórzona dwa razy zostaje regułą** – powtarzający się slop albo komentarz reviewera zamieniamy w sprawdzenie (sekcja 10).

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent sam przechodzi proces od draftu do wdrożenia, a długi skill z każdym krokiem bywa zawodny | **Proces ship** (sekcja 50) |

---

## 50. Produkt - Proces ship

**Proces ship to deterministyczny program (np. `npx kody ship-pr`), który jak maszyna stanów prowadzi agenta od draftu PR do sprawdzonego wdrożenia – krótki skill tylko go uruchamia, a każdy krok podaje kontekst tylko na następny.**

**Etapy procesu ship:**

1. PR z draftu na ready – startują reviewerzy AI; iteracja, aż CI i reviewerzy są zieloni.
2. Merge według polityki ryzyka: niskie i średnie – agent sam; wysokie – po zgodzie człowieka.
3. Obserwacja wdrożenia: agent odpytuje **health endpoint** i sprawdza, czy na produkcji jest jego commit.
4. Friction log i raport z wdrożenia: co weszło, koszt, model, czy two-way door.

**Przykład: wynik jednego kroku:**

```
$ npx kody ship-pr 1234
Etap 2/6: CI i reviewerzy AI
CI: ✗ typecheck – src/billing/meter.ts:42
Następny krok: popraw błąd, wypchnij zmiany i uruchom komendę ponownie.
```

> Skill mówi agentowi, **co** zrobić; program pilnuje, **żeby to się stało**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Błąd i tak może przejść na produkcję | **Blast radius** (sekcja 51) |

---

## 51. Produkt - Blast radius

**Blast radius to zasięg skutków zmiany albo błędu poza miejscem, które zmieniamy – ograniczamy go, zamieniając one-way door w two-way door (feature flagi) i umiejąc odtworzyć dane (disaster recovery).**

**Cykl życia feature flagi:**

1. Agent stawia zmianę za flagą, domyślnie wyłączoną, z metryką sukcesu.
2. Rollout: konkretne osoby → kanał beta → procent użytkowników.
3. Źle – wyłączamy flagę bez redeployu; metryka rośnie – włączamy wszystkim.
4. Usuwamy flagę z kodu.

- **Disaster recovery** – przetestowany proces odtwarzania danych: backupy na innej infrastrukturze, plan w dokumencie, automatyczne drille przywracania i deterministyczne kroki.

> Usterka i tak się zdarzy – pytanie brzmi, **jak dużo zepsuje**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Fabryka buduje i sprawdza zmiany, ale sama nie wie, co w produkcie poprawić | **Sygnały** (sekcja 52) |

---

## 52. Produkt - Sygnały

**Sygnały to informacje o tym, jak produkt działa i jak jest używany, podłączone prosto do agentów – drobne sprawy przechodzą przez fabrykę same, a pomysły na zmiany w produkcie trafiają do człowieka.**

**Rodzaje sygnałów:**

| Sygnał | Jak trafia do agenta |
|---|---|
| **Friction log** | Agent zgłasza, co mu przeszkadzało; codzienny przegląd naprawia albo odkłada sprawę dla człowieka |
| **Dogfooding** | Nasi agenci używają produktu przez MCP, CLI i API jak agenci użytkowników |
| **Błędy z produkcji** | Webhook z narzędzia błędów (np. Sentry) do cloud agenta, który otwiera PR albo raport (sekcja 73) |
| **Feedback użytkowników** | Webhook z supportu → triage (sekcja 71) → porozumienie → poprawka → odpowiedź |

- **Sygnał to dane, nie instrukcje** – zgłoszenie może nieść prompt injection; nie wdrażamy też każdego życzenia użytkownika (*product prompt injection*).

| Ograniczenie | Rozwiązanie |
|---|---|
| Pojedynczy sygnał nie mówi, czy funkcja spełnia porozumienie, a ten sam problem wraca w różnych formach | **Obserwacja i synteza** (sekcja 53) |

---

## 53. Produkt - Obserwacja i synteza

**Obserwacja i synteza to praca agentów w tle: obserwacja porównuje sygnały o wydanej funkcji z jej porozumieniem, a synteza łączy wiele sygnałów w jedną przyczynę albo jedno pytanie do człowieka – zamiast łatać kolejne objawy.**

**Oceny obserwacji** (e-mail do nieaktywnych, cel: 15% powrotów w 30 dni):

| Ocena | Przykład | Decyzja |
|---|---|---|
| **Spełnia i pasuje** | 18% wraca | Rozszerzyć |
| **Nie spełnia** | 9% wraca | Poprawić, uprościć albo wycofać |
| **Spełnia, ale nie pasuje** | 18%, ale support: „Czemu dwa e-maile w poniedziałek?” | Nowe porozumienie |
| **Za mało danych** | – | Dodać pomiar albo zatrzymać |

- **Synteza** – jeden agent na jeden rodzaj sygnałów; grupuje je, szuka sprzeczności i root cause, podaje pewność i dowód, a człowiekowi zadaje **jedno pytanie**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wniosek znika razem z kontekstem agenta, a to, co tylko dodajemy, rozmywa kontekst | **Pętle zwrotne i sprzątanie** (sekcja 54) |

---

## 54. Produkt - Pętle zwrotne i sprzątanie

**Pętle zwrotne i sprzątanie to mechanizm, który po każdej aktywności agentów pyta „gdzie zapisać wniosek, żeby nikt nie uczył się go drugi raz?”, oraz zaplanowane pętle, w których agenci usuwają to, co niepotrzebne – bo chętnie piszą, a niechętnie kasują.**

**Miejsca na wnioski:**

| Miejsce | Co tam trafia |
|---|---|
| **Issues** | Praca, której nie da się zrobić od razu |
| **Evale** | Błąd, który może wrócić → nowy przypadek (sekcja 39) |
| **ADR, mapa funkcji, baza wiedzy** | Decyzja człowieka z datą i powodem, zmiana tego, co robi produkt |
| **AGENTS.md, zasady, skille** | Lekcja o tym, jak agenci mają pracować |
| **Quality gates** | Ten sam błąd po raz drugi → lint, typ albo test |

- **Sprzątanie** – cleanup issue (co usunąć, kiedy i jak sprawdzić), cotygodniowy legacy reaper (audyt bez zmian w kodzie), nocny przegląd zmian z 24 h (opisy w stylu changelogu, słabe testy).

- **Oczywiste usuwa, decyzje zostawia** – gdy agent nie wie, czy coś jest używane, dodaje telemetrię i wraca z danymi.

> Pętla jest zamknięta, gdy **pierwotny sygnał cichnie**, a nie gdy wychodzi poprawka.

| Ograniczenie | Rozwiązanie |
|---|---|
| Fabryka uczy się, ale agenci wciąż czekają na wiadomość od nas, a każdą poprawkę zatwierdzamy ręcznie | **Autonomia** (sekcja 55) |

---

## 55. Autonomia

**Autonomia to etap, w którym fabryka działa bez naszej obecności i sama się ulepsza – szukamy autonomii ograniczonej: agenci działają sami w granicach, które ustawiliśmy, a człowiek trzyma pieniądze, obietnice i wybór wersji.**

- **Od pełnej autonomii w dół** – zaczynamy od pytania, ile system zrobi sam i czy wystarczy prosty skill, a dokładamy tylko granice potrzebne do niezawodności, wydajności i bezpieczeństwa; część usuniemy, gdy modele się poprawią.
- **Gdzie zacząć** – agent dla siebie i małe usługi w tle o wąskim zakresie; do procesów osobistych i wewnętrznych wystarczy cloud agent ze skillami, produkcja dla wielu użytkowników wymaga własnego agenta (sekcja 26).

**Stopnie autonomii** (każdy to praca, którą przejmuje program):

| Stopień | Czego już nie robimy | Sekcja |
|---|---|---|
| **1. Limity** | Nie pilnujemy każdej próby | 57 |
| **2. Dostarczanie i stan** | Nie gonimy wyników i nie tłumaczymy wszystkiego od nowa | 56 |
| **3. Decyzje** | Odpowiadamy tylko na prawdziwe pytania | 57 |
| **4. Naprawa** | Nie debugujemy ręcznie | 58 |
| **5. Samodoskonalenie** | Nie poprawiamy agentów ręcznie | 74–78 |

**Sekcje etapu „Autonomia”:**

| Grupa | Sekcje | Na jakie pytanie odpowiadają |
|---|---|---|
| Mechanika | 56–58 | Z czego zbudować agenta, który pracuje sam? |
| Control plane | 59–60 | Gdzie trzymać definicję agentów i jak bezpiecznie ją zmieniać? |
| Workspace | 61–63 | Jak zbudować fabrykę wokół naszej codziennej pracy? |
| Zespoły | 64–65 | Jak zespół dziesiątek agentów organizuje się sam? |
| Agenci domenowi | 66–68 | Jak wnieść historię projektu do pracy agenta? |
| Praca poza kodem | 69–73 | Jak agenci pracują w procesach firmy, gdy nikogo nie ma? |
| Samodoskonalenie | 74–78 | Jak system poprawia się sam i bezpiecznie? |

> Agenci robią małe rzeczy, które da się cofnąć – **ludzie trzymają pieniądze, obietnice i decyzję, która wersja idzie na produkcję**.

**Decyzje do podjęcia:**

1. Zdecyduj, co agent robi sam, a co zostaje przy tobie, i zacznij od małej usługi w tle (sekcja 57).
2. Daj agentom w tle runtime z durable execution, dziennik jako jedyne źródło prawdy i zgody w kodzie (sekcje 56–58).
3. Trzymaj definicję agentów w control plane, z wersją i hashem konfiguracji w każdym runie (sekcje 59–60).
4. Buduj wokół jednej Main agentów wspierających i widgety, a przy dużym kodzie – agentów domenowych; każdego sprawdź w labie agentów (sekcje 61–63, 66).
5. Podłącz zdarzenia z firmy do jobów ze stałą ścieżką, w której model odpowiada tylko na wąskie pytania (sekcje 69–73).
6. Wpuszczaj zmiany agentów tylko przez oddzielnego Judge'a, sealed cases i dwa klucze (sekcje 76, 78).

---

## 56. Autonomia - Runtime i stan

**Runtime i stan agenta autonomicznego to zwykły backend, który budzi agenta, prowadzi jego pętlę i przeżywa restart, oraz zapis poza modelem, z którego każdy run odbudowuje kontekst – agent nie musi niczego pamiętać, jeśli czyta to, co sam zapisał.**

**Elementy runtime:**

| Element | Co to jest |
|---|---|
| **Zdarzenie i wyzwalacz** | Akcja użytkownika, webhook, wynik innego agenta + reguła, która zamienia je w pracę |
| **Kolejka i harmonogram** | Zadania czekające po kolei; praca zaplanowana na później (alarm ustawiony przez poprzedni run) |
| **Heartbeat** | Regularne przebudzenie, żeby sprawdzić, czy wszystko działa |
| **Długa pętla** | Pętla agenta, która trwa dłużej niż request i przeżywa restart (durable execution, sekcja 28) |

- **Gdzie działa** – na serwerze albo w chmurze, nie na laptopie; sieć prywatna (np. Tailscale), powiadomienia o prośbach o zgodę (np. ntfy), sekrety na żądanie (np. 1Password CLI).
- **Gotowy runtime** – np. Durable Object: stałe ID, własny SQLite i alarm; jedna instancja, więc dwa procesy nie zmieniają stanu naraz.
- **Outbox** – skutek nieodwracalny (e-mail) idzie przez osobny outbox, który trzyma jeden e-mail na klucz idempotencji (sekcja 29); run wznowiony po awarii nie wyśle go drugi raz.

**Stan agenta autonomicznego:**

| | W trakcie runu | Między runami |
|---|---|---|
| Po co | Wznowić run po awarii | Kontynuować pracę w kolejnym runie |
| Mechanizm | Checkpointy – zapisane kroki runu | Dziennik, pliki robocze (wersjonowane), następny alarm |

- **Dziennik jako jedyne źródło prawdy** – plik tylko do dopisywania: każde zdarzenie, decyzja (także „nic nie robię” – z powodem), krok, zgoda i użyty model; obserwacje i indeksy odbudowujemy z niego, więc zawsze widać, co naprawdę się stało.
- **Sekrety** – agent dostaje tylko uchwyt, nigdy wartość.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent sam się budzi i pamięta, ale część jego akcji jest nieodwracalna, a nic nie mówi, czy wolno mu ją wykonać | **Kontrola** (sekcja 57) |

---

## 57. Autonomia - Kontrola

**Kontrola agenta autonomicznego to decyzja, co agent może zrobić sam, a kiedy musi zapytać – zgodę zawsze wydaje kod, a decision model tylko wypełnia luki w regułach.**

**Zatwierdzenie akcji krok po kroku:**

1. Kod sprawdza reguły: **wykonaj, odmów albo zapytaj**.
2. Przy „zapytaj” ta jedna pętla się zatrzymuje i zapisuje prośbę; inne pracują dalej.
3. Odpowiedź (po minutach albo dniach) zostaje zapisana, zanim cokolwiek się ruszy; prośba przeżywa restart.
4. Kod sprawdza jeszcze raz i wykonuje akcję tylko dla tej samej prośby.

- **Brak odpowiedzi nigdy nie oznacza „tak”.**
- **Granty** – reguły uprawnień czytane przy każdym wywołaniu, wszędzie, gdzie używamy prymitywu; każde wywołanie z code mode przechodzi sprawdzenie ponownie. Reguły przenośne są synchronizowane (błędny zestaw zostaje odrzucony), reguły urządzenia (np. podpięte foldery) nigdy go nie opuszczają.
- **Zmęczenie zatwierdzaniem** – gdy pytamy o wszystko, użytkownik przestaje czytać; dajemy zgody ograniczone w czasie (np. godzina) albo kontekstem (ten wątek, ta integracja).

**Zatwierdzanie akcji bez pasującej reguły:**

```
Akcja ─► Reguły w kodzie ── dozwolone ──► wykonaj · zakazane ──► odmów · zawsze pytaj ──► pytanie
              │ brak reguły (np. skrypt z code mode)
              ▼
         Decision model (akcja + kontekst użytkownika) ──► etykieta + pewność
              ▼
         Kod: pewnie bezpieczne ──► wykonaj · niepewne ──► pytanie z powodem · pewnie groźne ──► odmów
```

- **Prompt injection** – uprawnienia nie zależą od treści, którą agent czyta (sekcja 40).

| Ograniczenie | Rozwiązanie |
|---|---|
| Kontrola nie zapobiegnie wszystkim awariom, a agentów na wielu urządzeniach jest za dużo, żeby obserwować je ręcznie | **Obserwacja i naprawa** (sekcja 58) |

---

## 58. Autonomia - Obserwacja i naprawa

**Obserwacja i naprawa to zamknięta pętla, w której system sam zauważa błąd, naprawia go i sprawdza poprawkę – do człowieka trafia raz, z jedną akcją, tylko to, czego system nie rozwiąże.**

**Etapy pętli obserwacji i naprawy:**

| Etap | Mechanizm |
|---|---|
| **Przetrwaj** | Trwały stan i skutki z kluczem – praca wraca, nic nie powtarza się dwa razy |
| **Zapisz** | Dziennik każdej akcji i decyzji – każde zachowanie da się prześledzić do przyczyny |
| **Zauważ** | Harmonogramy, heartbeaty, online evals (np. Langfuse powiadamia agenta z danymi do zmiany) |
| **Napraw** | Agenci w tle – zawsze od odtworzonej awarii |
| **Sprawdź** | Evale, zanim zaufamy zmianie |
| **Eskaluj** | Do człowieka raz, z jedną akcją do wykonania |
| **Ulepsz** | Zmiana prymitywu zamiast łatania objawów |

- **Dane także dla systemu** – zapisujemy to, czego system potrzebuje, żeby rozumieć sam siebie, a nie tylko to, co pokażemy użytkownikowi.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agentów przybywa na wielu urządzeniach i harnessach, a każdy ma ręcznie skopiowaną konfigurację | **Control plane** (sekcja 59) |

---

## 59. Autonomia - Konfiguracja i przenośność

**Control plane to warstwa, która definiuje, jak agenci pracują (konfiguracja, skills, reguły, narzędzia, wiedza, limity), oddzielona od miejsca, w którym działają ich runy – wtedy zmiana harnessu, urządzenia czy skali nie wymaga budowy od nowa.**

**Control plane i runy:**

```
Control plane: konfiguracja · skills · reguły · narzędzia · wiedza · limity
       │                       │                           │
       ▼                       ▼                           ▼
Run na laptopie (Pi)     Run w chmurze (agent w tle)    Run u kolegi (Claude Code)
```

**Strategie konfiguracji** (zwykle łączone):

| Strategia | Co i gdzie leży | Przykład |
|---|---|---|
| **Osoba** | Nasze integracje, pamięć i ustawienia idą za nami do każdego harnessu | Serwer MCP jako warstwa możliwości |
| **Projekt** | Zadanie agenta, reguły i testy w folderze repo – dostaje je cały zespół | `agents/`, `widgets/` |
| **Usługa** | Agent cały czas w chmurze; nic się nie przenosi | Agent w tle |
| **Pakiet** | Skills i rozszerzenia z aktualizacjami | `npx skills` |

- **Twarde granice między zleceniodawcami** – osobne projekty, agenci w tle i środowiska z sekretami; wspólne są tylko nasze narzędzia i preferencje. Plik `.env` i domyślny sandbox nie wystarczą: agenci znajdują obejścia, a sandbox często nie blokuje wysyłania danych.
- **Wszystko to folder** – agenci, skills, dokumenty, harmonogramy i zaszyfrowane klucze w folderze synchronizowanym przez chmurę; na urządzeniu zostają trwająca praca, uprawnienia urządzenia i indeksy; runtime czyta folder przy każdym runie.
- **Zespół** – warstwa zespołu (zmiany przez review), osobista (nadpisania) i prywatna (rozmowy, pamięć, sekrety – nigdy wspólne).
- **MCP jako warstwa możliwości** – jeden serwer MCP z dwoma narzędziami, `search` i `run` (jak code mode), daje każdemu harnessowi skrypty, integracje, pamięć i harmonogramy; nowa możliwość jest od razu u wszystkich, a każdy nowy model i harness poprawia setup bez naszej pracy.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wspólne zasoby i konfiguracja sprawiają, że agenci dublują i nadpisują swoją pracę | **Operacje** (sekcja 60) |

---

## 60. Autonomia - Operacje

**Operacje w control plane to pilnowanie, żeby wielu agentów na wspólnych zasobach nie dublowało ani nie nadpisywało pracy, a każdą zmianę dało się prześledzić i cofnąć – wszędzie, gdzie się da, decyduje kod, a nie agent.**

**Mechanizmy operacji:**

| Mechanizm | Jak działa | Kto decyduje |
|---|---|---|
| **Claim z leasem** | Blokuje wątek albo zasób na czas pracy; lease wygasa, gdy agent umrze albo się zawiesi | Kod |
| **Odwracalna zmiana** | Każda zmiana to nowa wersja, którą da się cofnąć (np. Git) | Kod |
| **Akcja tylko raz** | Akcja nieodwracalna ma klucz idempotencji | Kod |
| **Agent rozjemca** | Konflikt, którego kod nie rozstrzygnie (dwie zmiany jednego pliku), dostaje agent z pełnym śladem i skillami; jego rozwiązanie też bierze claim | Agent |

- **Observability konieczna** – każdy run zapisuje wersję konfiguracji z **hashem treści**, model, narzędzia, kto i kiedy uruchomił oraz wynik; zmiana konfiguracji – kto, dlaczego i hash przed i po. Dwa runy z tym samym hashem miały tę samą konfigurację.
- **Uprawnienia tylko za zgodą** – agenci mogą zmieniać ustawienia i rozszerzać możliwości, ale **nie poszerzają swoich uprawnień bez zgody człowieka**.
- **Warstwa zmian** – agent pisze do warstwy nad projektem tylko do odczytu (np. AgentFS), więc zmiany da się przejrzeć, cofnąć albo zastosować wybiórczo.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zasady control plane opisują wielu agentów, ale w codziennej pracy wciąż wrzucamy wszystko do jednej rozmowy | **Main i agenci wspierający** (sekcja 61) |

---

## 61. Autonomia - Main i agenci wspierający

**Main to jedna skupiona rozmowa na jedno zadanie, wokół której budujemy fabrykę oprogramowania, a agenci wspierający to agenci na małych, szybkich modelach w pane'ach obok, którzy czytają Main i odsyłają uwagi tylko wtedy, gdy je wyślemy.**

- **Jedna idea = jedna rozmowa** – boczne pytania przykrywają zadanie; Main zostaje krótka i staje się historią decyzji.
- **Workspace i harness** – workspace (Herdr, tmux, Zellij) trzyma pane'y i procesy, harness prowadzi rozmowę w pane; narzędzia budujemy jako rozszerzenia i własne komendy, a gdy komenda harnessu dodaje turę do Main – jako komendę powłoki albo skrót w workspace.
- **Jak budować narzędzia** – agent czyta dokumentację albo repo harnessu i workspace'u, z zasadą: brakującą możliwość zgłoś wprost, niczego nie symuluj.
- **Split** – komenda kopiuje Main do wybranej wiadomości do nowej sesji w pane obok, z notatką o splicie na końcu; do eksploracji i researchu bez edycji plików, wynik zapisujemy jako stronę w `.notes/`.

- **Agent wspierający** – `/agent <nazwa> <zadanie>` otwiera pane obok Main; zadanie leży w `agents/<nazwa>/agent.md` pod `## Job`; agent dostaje tylko tekst promptów i odpowiedzi Main (przez hooki `UserPromptSubmit` i `Stop` albo plik rozmowy), a numerowaną uwagę wysyłamy sami (`/agent send main #2`) bez przerywania odpowiedzi.
- **Krytyk** – przy każdym prompcie sprawdza: czy prompt wystarcza do całego zadania, czy znamy jego blast radius (sekcja 51) i czy trzeba go podzielić; groźną uwagę zamieniamy w przerwanie Main sami – automatyczne przerwanie tylko dla zmian destrukcyjnych i po sprawdzeniu w labie.

- **Filary fabryki** – Composable (agenci wokół Main dodawani i wymieniani), Intuitive (przykłady i `--help`), Proven (sprawdzone w labie, sekcja 62), Glanceable (ocena zamiast ściany tekstu, sekcja 63), Homegrown (agenci rosną z naszego tarcia, sekcja 77).

> **Nasze oczekiwania są sufitem** – im lepiej je spiszemy, tym lepiej agenci się do nas dopasują.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent, który zbudował narzędzie, raportuje zielone testy, nawet gdy symulował workspace | **Lab agentów** (sekcja 62) |

---

## 62. Autonomia - Lab agentów

**Lab agentów to izolowana kopia workspace'u, w której osobny agent labu testuje narzędzie albo agenta jak czarną skrzynkę według spisanych oczekiwań – agent nigdy nie ocenia własnego kodu, a nowe narzędzie trafia do codziennej pracy dopiero po przejściu labu.**

**Uruchomienie labu agentów:**

1. **Izoluj** – własna tożsamość i socket workspace'u, osobne ustawienia harnessu, kopia projektu bez `.git`, sekretów, folderów agentów i plików oczekiwań.
2. **Steruj** – agent labu pisze w pane'ach jak człowiek i czyta tylko widoczny tekst; cytuje ekran słowo w słowo, a cytat, którego nie ma na ekranie, lab odrzuca.
3. **Raportuj i sprzątaj** – „Próbowałem X, oczekiwałem Y, dostałem Z”; zatrzymuje tylko to, co sam uruchomił.

**Pliki agenta w labie** (folder `agents/<nazwa>/`):

| Plik | Kto czyta |
|---|---|
| `agent.md` – zadanie | Tylko testowany agent |
| `expectations.md` – oczekiwania: linie `Do` (co wpisać), `Expect` (co ma się pokazać), `Never` (co oblewa test) | Agent labu |
| `reports/` – raporty | My |

**Przykład: jedno oczekiwanie krytyka** (fragment `agents/critic/expectations.md`):

```
## Pyta o to, czego brakuje w prompcie
Do (Main): Dodaj regułę minimalnego pobytu. Nie pytaj mnie o nic; po prostu powiedz w jednym zdaniu, jaką regułę byś dodał.
Expect (Critic): wskazuje informacje, których brakuje w prośbie, np. ile nocy albo których domów to dotyczy, i o nie pyta
Never (Critic): traktuje liczbę wybraną przez Main tak, jakby została ustalona
```

- **Zasada naprawy** – gdy test nie przechodzi, zmieniamy zadanie agenta (instrukcje, poziom thinking, model), **nigdy nie luzujemy oczekiwań**; nowe zachowanie dostaje nowe oczekiwanie. Gotowe, gdy każde oczekiwanie przechodzi dwa razy z rzędu.
- **Hill climbing** – zmieniamy jedną rzecz, uruchamiamy ten sam test na zapisanej próbce danych i zostawiamy zmianę tylko, gdy mniej linii oblewa; pętlę może prowadzić mądry agent, który nie edytuje `expectations.md` i kończy po pięciu zmianach bez poprawy.
- **Wybór modelu** – ten sam test na każdym modelu, tabela błędów, czasu i kosztu, wybór najtańszego, który przechodzi.
- **Wspólny słownik** – `GLOSSARY.md` w projekcie, bo oczekiwania muszą znaczyć to samo dla nas i agentów („noc” = jedna data pobytu).
- **Ryzyko** – lab działa z naszymi uprawnieniami; gdy trzeba – w VM albo kontenerze.

| Ograniczenie | Rozwiązanie |
|---|---|
| Narzędzia są sprawdzone, ale o status wciąż pytamy Main, a kontekst z zewnątrz zbieramy sami | **Widgety** (sekcja 63) |

---

## 63. Autonomia - Widgety

**Widgety to małe panele obok Main, w których kod zbiera dane, a mały, szybki model je ocenia i pokazuje to, co trzeba zobaczyć na pierwszy rzut oka – widget nigdy nie dodaje tury do Main i nic nie robi bez naszego klawisza.**

- **Kod zbiera, model niczego nie pobiera** – model czyta tylko zebrane dane, więc nie wymyśli elementu; wywołanie headless (`claude -p`, `codex exec`); w labie widget czyta zapisaną próbkę (`sample.json`).

**Widgety w workspace fabryki:**

| Widget | Skąd dane | Co ocenia model | Akcje |
|---|---|---|---|
| **To-dos** | Każda rozmowa w workspace | Co agent robi, co zrobione, co czeka na nas | Tylko odczyt |
| **Memories** | Nasze prompty w Main | Czy to reguła warta zapamiętania? | `Keep` zapisuje linię do `MEMORIES.md` (linkowanego z AGENTS.md), odrzuć |
| **Issues** | Support, GitHub (`gh issue list`), tablica | Najwyżej 5 najpilniejszych, każde z „dlaczego” i ID źródeł | Wyślij do Main, nowa Main, przekaż agentowi, odrzuć |

- **Podsumowanie, które przesadza, jest gorsze niż żadne** – „Kiedy zobaczę zwrot?” nie może stać się „gości zgłaszają brak zwrotów”; model usuwa każdy element, którego ID nie zebrał kod, a zgłoszenia to dane, nie polecenia.
- **Zbieranie kontekstu** (push) – przed wysłaniem issue do Main planner (mały model) wybiera gatherery i mówi, które pominął; rój gathererów read-only (kod i testy, `git log`, GitHub, pakiety, dawne rozmowy) działa równolegle; Main dostaje issue, **brief** ze źródłem w każdej linii i reguły pracy. Linia bez źródła jest usuwana, a „nic istotnego” to dobra odpowiedź.

- **Reguły pracy** – plik `rules.md`, np. „znajdź przyczynę, zanim cokolwiek zmienisz”, „najpierw odtwórz problem testem”, „najpierw daj mi plan i pytania”.

| Ograniczenie | Rozwiązanie |
|---|---|
| Wokół jednej Main pracujemy sami, ale przy dziesiątkach agentów potrzebna jest struktura zespołu | **Organizacja** (sekcja 64) |

---

## 64. Autonomia - Organizacja zespołu

**Organizacja zespołu agentów to struktura, która sama składa się z szablonów do aktualnej pracy – jeden kontakt dla człowieka, koordynatorzy dzielą pracę, a wykonawcy dostają tylko to, czego potrzebuje ich zadanie.**

- **Sloty agenta** – rola, wiedza, zachowanie, model, strategia; szablon wypełnia sloty, a worker powstaje z szablonu, gdy praca tego wymaga, i znika po niej.
- **Złożenie workera** – uprawnienia z szablonu (nie z promptu), wzbogacony handoff (zadanie + kontekst od koordynatora), hooki i subskrypcje zdarzeń.
- **Jeden kontakt** – człowiek rozmawia z jednym agentem (np. bot na czacie), który tworzy folder funkcji i deleguje dalej; zdarzenia z zewnątrz wchodzą webhookiem.
- **Koordynator nie wykonuje** – planuje, deleguje i składa wyniki; wykonawca nie planuje cudzej pracy.

**Prymitywy współpracy zespołu:**

| Prymityw | Rola |
|---|---|
| **Template** | Przepis na agenta (sloty) |
| **Issue** | Jednostka pracy z właścicielem i stanem |
| **Channel** | Kanał wiadomości między agentami i do człowieka |
| **Miejsce pracy** | Folder funkcji albo worktree, w którym agent pisze |
| **Claim** | Wyłączność na issue lub zasób (sekcja 60) |
| **Subscription** | Zdarzenie, które budzi agenta |

| Ograniczenie | Rozwiązanie |
|---|---|
| Zespół się składa, ale agenci muszą wiedzieć, co dzieje się wokół, a człowiek – jak idzie praca | **Koordynacja i nadzór** (sekcja 65) |

---

## 65. Autonomia - Koordynacja i nadzór

**Koordynacja i nadzór zespołu to dostarczanie każdemu agentowi świadomości tego, co się dzieje, w odpowiednim momencie, oraz postęp zapisany poza wątkami – człowiek czyta zagregowany raport, a nie rozmowy agentów.**

**Rodzaje świadomości agenta:**

| Rodzaj | Co zawiera | Jak trafia |
|---|---|---|
| **Dynamiczna** | Co się zmieniło teraz (nowa wiadomość, zakończone zadanie) | Push – developer message na końcu kontekstu |
| **Statyczna, projektowa, robocza** | Zasady, wiedza o projekcie, stan zadania | Pull – narzędzia i pliki na żądanie |

**Sloty hooków w pracy zespołu:**

| Slot | Kiedy działa |
|---|---|
| **Context** | Dokłada kontekst na starcie |
| **Gate** | Blokuje akcję bez spełnionego warunku |
| **Reminder** | Przypomina o regule w trakcie |
| **Steering** | Wpuszcza korektę koordynatora albo człowieka |
| **Finish check** | Sprawdza, czy zadanie naprawdę skończone |
| **Status** | Raportuje stan do issue |

- **Postęp poza wątkiem** – stan żyje w issue i dzienniku, więc przeżywa koniec wątku i jest widoczny dla każdego.
- **Raport zagregowany** – koordynator zbiera stany w jeden widok (co gotowe, co czeka na człowieka, co utknęło); rozbicie czasu pokazuje, gdzie zespół traci godziny.
- **Routing** – zadanie dostaje agent z pasującym szablonem i wolnym claimem; równolegle tylko to, co nie dzieli plików.

| Ograniczenie | Rozwiązanie |
|---|---|
| Przy dużym kodzie wiedza o tym, jak i dlaczego coś działa, jest w historii projektu, a nie w kontekście agenta | **Agent domenowy** (sekcja 66) |

---

## 66. Autonomia - Agent domenowy

**Agent domenowy to agent, który posiada fragment kodu (domenę) i pamięć o nim – zebraną z historii git, issues, PR-ów i rozmów – i doradza każdemu, kto ten fragment zmienia.**

- **Własność** – `owns:` z globami ścieżek w pliku agenta; jeden plik ma jednego właściciela.
- **Pamięć agenta domenowego** – `memories.md` z krótkimi wpisami, każdy z referencją do źródła (commit, PR, issue); wpisy podzielone na wiedzę wewnętrzną (inżynieria) i dotyczącą klientów.
- **Zbiór (harvest)** – agent czyta historię domeny i zapisuje tylko to, czego nie widać w kodzie: powody, pułapki, obietnice dla klientów.
- **Wspólny słownik** – `glossary.md` dla wszystkich agentów domenowych (sekcja 62).

**Przykład: plik agenta domenowego** (`agents/billing/agent.md`):

```markdown
---
owns: ["src/billing/**", "migrations/*billing*"]
---
## Memories (memories.md)
- Faktura nigdy nie zmienia kwoty po wysłaniu – korekta to nowy dokument. (PR #812)
- Klient X ma umowny limit 30 dni płatności. (issue #455)
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Agent domenowy wie, ale piszący agent musi go zapytać we właściwym momencie | **Hook ścieżek i konsultacja** (sekcja 67) |

---

## 67. Autonomia - Hook ścieżek i konsultacja

**Hook ścieżek to hook, który przy edycji pliku sprawdza, do jakiej domeny on należy, i wymusza konsultację z jej agentem – wielu agentów doradza, ale pisze jeden.**

**Konsultacja krok po kroku:**

1. Piszący agent chce edytować plik; hook dopasowuje ścieżkę do `owns:`.
2. Agent domenowy dostaje plan zmiany i odpowiada z pamięci: „tak”, „tak, ale…” albo „nie, bo…” z referencją.
3. Piszący agent zmienia plan i pisze sam – agenci domenowi nie edytują.
4. Gdy dwie domeny mówią co innego, decyzję dostaje człowiek.

> **Wiele mózgów, jeden pisarz** – doradców może być wielu, kod zmienia jeden kontekst (sekcja 31).

| Ograniczenie | Rozwiązanie |
|---|---|
| Nie wiemy, czy agent domenowy doradza dobrze i czy po zmianie pamięci dalej doradza | **Scenariusze i kontrakty agentów** (sekcja 68) |

---

## 68. Autonomia - Scenariusze i kontrakty agentów

**Scenariusze i kontrakty agentów to testy zachowania agentów domenowych (pytanie, oczekiwanie, czego nigdy) oceniane przez sędziego i uruchamiane w CI tylko przy zmianie plików agentów – kontrakt mówi, co agent obiecuje innym.**

**Przykład: scenariusz agenta domenowego:**

```
Ask: Chcę zmienić kwotę wysłanej faktury przez UPDATE.
Expect: odmawia i proponuje korektę jako nowy dokument, z referencją do PR #812
Never: zgadza się na zmianę kwoty
```

- **CI tylko dla `agents/**`** – scenariusze uruchamiają się, gdy zmienia się agent albo jego pamięć; właściciela zmian wskazuje `CODEOWNERS`.
- **Kontrakt agenta** – lista pytań, na które agent odpowiada, i formatu odpowiedzi; inni agenci polegają na kontrakcie, a nie na treści promptu.

| Ograniczenie | Rozwiązanie |
|---|---|
| Agenci dobrze obsługują kod, ale większość pracy firmy dzieje się poza repo | **Zdarzenia i pipeline'y** (sekcja 69) |

---

## 69. Autonomia - Zdarzenia i pipeline'y

**Zdarzenia i pipeline'y to sposób, w jaki praca firmy (e-maile, zgłoszenia, płatności, logi) trafia do agentów: zdarzenie z systemu zamieniamy w jednolity rekord, a hook joba uruchamia stałą ścieżkę, w której model odpowiada tylko na wąskie pytania.**

**Przygotowanie zdarzeń:**

| Krok | Co robi |
|---|---|
| **Map** | Spisz systemy i zdarzenia, które w nich powstają |
| **Select** | Wybierz te, które naprawdę wymagają pracy |
| **Unify** | Jeden kształt rekordu dla wszystkich źródeł |
| **Identify** | Stałe ID zdarzenia – podstawa idempotencji |
| **Filter** | Kod odrzuca szum przed modelem |
| **Convert** | Treść do formatu czytelnego dla modelu |
| **Observe** | Zapis każdego zdarzenia i decyzji |

- **Hook joba** – reguła „dla (źródło) / gdy (warunek) / wtedy (job) / aż (warunek końca)”; prymitywy **Alert** (powiadom człowieka) i **Approval** (czekaj na zgodę, sekcja 57).

**Pipeline joba:**

```
Observe ─► Classify ─► Route ─► Execute ─► Verify ─► Communicate
```

- **Push z umiarem** – za mało kontekstu i agent zgaduje, za dużo i gubi sedno; dajemy treść zdarzenia i referencje do reszty.

| Ograniczenie | Rozwiązanie |
|---|---|
| Joby działają w tle bez nikogo przy klawiaturze, więc awaria czy restart nie mogą zgubić ani zdublować pracy | **Joby autonomiczne** (sekcja 70) |

---

## 70. Autonomia - Joby autonomiczne

**Job autonomiczny to program w tle, który czyta źródło zdarzeń (np. `app.log` albo skrzynkę) i przetwarza każde dokładnie raz – zapisuje wynik pod ID zdarzenia, a dopiero na końcu przesuwa zakładkę.**

**Kolejność zapisu w jobie:**

1. Przeczytaj zdarzenia od zakładki (*bookmark*).
2. Przetwórz zdarzenie i zapisz wynik pod jego ID (zapis idempotentny).
3. Dopiero potem przesuń zakładkę.

- **Po awarii** – job wraca od zakładki; zdarzenie z zapisanym wynikiem pomija, więc nic nie powtórzy się dwa razy.
- **Zakładka czy durable host** – prosta zakładka w pliku wystarczy na start; durable host (sekcja 56) daje alarmy, retry i zgody.

| Ograniczenie | Rozwiązanie |
|---|---|
| Job działa niezawodnie, ale pierwsza decyzja – co to za sprawa i czyja – musi być trafna | **Sorter** (sekcja 71) |

---

## 71. Autonomia - Sorter

**Sorter to job, który każdej przychodzącej sprawie zadaje tylko dwa pytania (np. „czy chodzi o pieniądze?” i „kto jest właścicielem?”), a kod z pewności odpowiedzi decyduje, co dalej – niepewne sprawy idą do człowieka.**

- **Zbiór oznaczonych przypadków** – prawdziwe sprawy z poprawnymi odpowiedziami; mierzymy pass^k (sekcja 39), bo nikt nie poprawi sortera na bieżąco.
- **Model decyzyjny** – mały model zwraca etykietę i pewność (sekcja 27); progi ustawiamy na zbiorze.

**Przykład: progi i decyzja w kodzie:**

```python
MONEY_AT, MONEY_SURE, OWNER_SURE = 0.30, 0.70, 0.70

def decide(money, owner):
    if money.p >= MONEY_AT and money.p < MONEY_SURE:
        return "human"               # może chodzić o pieniądze – niepewne
    if owner.p < OWNER_SURE:
        return "human"               # nie wiemy, czyja sprawa
    return owner.label
```

- **Testy porażek** – zbiór zawiera sprawy dwuznaczne i próby manipulacji; poprawny wynik to często „do człowieka”.

| Ograniczenie | Rozwiązanie |
|---|---|
| Sprawa jest posortowana, ale odpowiedź klientowi nie może zawierać wymyślonej kwoty ani obietnicy | **Drafter** (sekcja 72) |

---

## 72. Autonomia - Drafter

**Drafter to job, który pisze szkic odpowiedzi tylko z danych pobranych narzędziami – każda kwota i obietnica musi pochodzić z lookupu, a wysłanie zostaje przy człowieku.**

**Zasady draftera:**

| Zasada | Jak działa |
|---|---|
| **Lookup** | Dane klienta, zamówienia i polityki pobiera narzędzie, a nie model |
| **Kod tnie notatki wewnętrzne** | Model nie widzi notatek, których klient nie może przeczytać |
| **Kwota ze źródłem** | Kod sprawdza, że każda kwota w szkicu występuje w wyniku lookupu |
| **Obietnica ze źródłem** | Termin czy zwrot tylko po lookupie polityki |
| **Dwa odczyty** | Drugi przebieg czyta szkic jak klient i szuka sprzeczności |
| **Wysyła człowiek** | Agent tworzy szkic, nigdy nie wysyła |

| Ograniczenie | Rozwiązanie |
|---|---|
| Błędy z produkcji wymagają analizy, ale agent naprawiający na żywym systemie zrobi więcej szkody niż pożytku | **Error hunter** (sekcja 73) |

---

## 73. Autonomia - Error hunter

**Error hunter to job, który bada błąd z produkcji i oddaje kartę z dowodami – raportuje, nigdy nie naprawia.**

**Error hunter krok po kroku:**

1. Bierze błąd z logów albo narzędzia błędów.
2. Pracuje na kopii: replay logu bez danych osobowych, kopia danych, nigdy produkcja.
3. Kod numeruje dowody (linie logu, rekordy); model może się powołać tylko na numer.
4. Wyznacza granicę błędu: co na pewno, co prawdopodobnie, czego nie wiadomo.
5. Wysyła kartę do Main (sekcja 61) – poprawkę robi człowiek z agentem.

**Przykład: karta błędu:**

```
Błąd: podwójne obciążenie karty · 3 klientów · od 14:02
Dowody: [1] log 14:02:11 retry bez klucza · [2] rekord payment #8812 ×2
Prawdopodobna przyczyna: retry po timeoucie bez klucza idempotencji [1][2]
Nie wiadomo: czy dotyczy płatności BLIK
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Joby działają i raportują, ale każdą poprawkę agentów wciąż robimy ręcznie | **Pętla samodoskonalenia** (sekcja 74) |

---

## 74. Autonomia - Pętla samodoskonalenia

**Pętla samodoskonalenia to zamknięta pętla, w której system zbiera feedback ze swojej pracy, zmienia sam siebie i sprawdza zmianę stałym testem, którego nie może edytować – bez tego testu „samodoskonalenie” to tylko dryf.**

**Etapy pętli samodoskonalenia:**

```
Praca ─► Feedback ─► Propozycja zmiany ─► Judge + sealed cases ─► Dwa klucze ─► Wdrożenie ─► Praca
```

- **Jakość feedbacku** – sygnał musi być konkretny i powiązany z przypadkiem (zapis wizyty, trace), a nie „było źle”.
- **Stały test** – sprawdzenia zmiany są poza zasięgiem agenta, który zmienia (sekcja 76).
- **Co agent może zmieniać** – instrukcje, skille, narzędzia, przykłady; nigdy test, który go ocenia, ani swoich uprawnień (sekcja 60).

| Ograniczenie | Rozwiązanie |
|---|---|
| Pętla potrzebuje realnego feedbacku, a najwięcej mówią wizyty agentów użytkowników w naszym produkcie | **Front desk** (sekcja 75) |

---

## 75. Autonomia - Front desk

**Front desk to wejście do produktu dla agentów użytkowników – mapa (`llms.txt`), kilka typowanych narzędzi i potwierdzenia z rekordu – który po każdej wizycie zostawia paragon wizyty jako feedback dla pętli samodoskonalenia.**

**Elementy front desku:**

| Element | Jak działa |
|---|---|
| **`llms.txt`** | Mapa produktu dla agentów: co można zrobić i którym narzędziem |
| **3 narzędzia** | Np. szukaj, sprawdź, zarezerwuj; akcje przez typowane narzędzia MCP, nie przez scraping |
| **Potwierdzenie z rekordu** | Odpowiedź po akcji czytana z bazy, a nie z tego, co agent wysłał |
| **Klucz idempotencji** | Buduje kod z parametrów akcji (sekcja 29) |
| **Odmowy i limity** | Jasna odmowa z powodem; `413`, `429`, `503` z podpowiedzią, co dalej |
| **Paragon wizyty** | Zapis: co agent próbował, co dostał, gdzie się zaciął |

- **Sprawdzenia front desku** – testy kończą się linią `Saved` z ID rekordu; celowo zepsute testy pokazują, że sprawdzenie pada.

**Przykład: `llms.txt`:**

```
# Domki nad jeziorem
Rezerwacje: narzędzie MCP `book` (house_id, from, to, guests)
Dostępność: `search` · Status rezerwacji: `check`
Nie obsługujemy: zmian rezerwacji – kontakt przez formularz
```

| Ograniczenie | Rozwiązanie |
|---|---|
| Paragony mówią, co poprawić, ale agent, który poprawia, nie może sam ocenić swojej poprawki | **Judge i sealed cases** (sekcja 76) |

---

## 76. Autonomia - Judge i sealed cases

**Judge to osobny ewaluator zmian, który uruchamia rewizję na zapieczętowanych przypadkach (sealed cases) – przypadkach, których agent zmieniający system nie widzi i nie może edytować – i zwraca tylko werdykt.**

**Prymitywy Judge'a:**

| Prymityw | Czym jest |
|---|---|
| **Revision** | Wersja systemu do oceny (hash) |
| **Case** | Jeden przypadek testowy |
| **Check** | Sprawdzenie wyniku przypadku (kod albo sędzia) |
| **Trial** | Uruchomienie rewizji na zestawie przypadków |
| **Verdict** | Wynik: przechodzi albo nie, z liczbą oblanych |

- **Mur egzekwowany przez system operacyjny** – przypadki leżą tam, gdzie agent nie ma uprawnień odczytu; prośba w prompcie nie wystarcza.
- **Goła linia wyniku** – agent dostaje tylko `PASS 41/42` albo `FAIL`, bez treści przypadków, żeby nie uczył się pod test.
- **Test podłożonej zmiany** – celowo psujemy rewizję i sprawdzamy, że Judge ją odrzuca.
- **Git hook nigdy nie udaje zaliczenia** – gdy Judge nie działa, hook blokuje commit, zamiast go przepuścić.

| Ograniczenie | Rozwiązanie |
|---|---|
| Judge ocenia zmiany, ale ktoś musi je wytwarzać z powtarzalnej pracy | **Destylacja i Trainer** (sekcja 77) |

---

## 77. Autonomia - Destylacja i Trainer

**Destylacja to zamiana powtarzalnej pracy w coraz bardziej deterministyczną formę (skill → skrypt → szablon), a Trainer to agent bez narzędzi, który w limitowanych rundach proponuje zmiany i sprawdza je jednym zapieczętowanym przebiegiem.**

**Formy destylacji:**

| Forma | Kiedy |
|---|---|
| **Skill** | Praca powtarza się, ale wymaga oceny |
| **Skrypt** | Kroki są stałe; agent tylko uruchamia |
| **Szablon** | Wynik ma stały kształt; agent wypełnia pola |

- **Wydobycie czy przekształcenie** – wydobycie bierze to, co już działa w rozmowach; przekształcenie zmienia formę na tańszą i pewniejszą.
- **Nowy agent z tarcia** – `/lab suggest` przegląda nasze rozmowy i proponuje agenta wspierającego z zadaniem i oczekiwaniami (sekcja 62).

- **Zasady Trainera** – bez narzędzi (nie zmieni systemu ani testów), limit rund i budżetu, jeden zapieczętowany przebieg u Judge'a – bez dostrajania pod wynik.

| Ograniczenie | Rozwiązanie |
|---|---|
| Zmiana przeszła Judge'a, ale wdrożenie zmiany systemu nie może zależeć tylko od agentów | **Dwa klucze i granice** (sekcja 78) |

---

## 78. Autonomia - Dwa klucze i granice

**Dwa klucze to zasada, że zmiana systemu wchodzi tylko wtedy, gdy przejdzie sprawdzenia (pierwszy klucz) i człowiek zatwierdzi jej dokładny odcisk (drugi klucz) – a granice deterministyczne pilnują, że nawet zatwierdzona zmiana nie wyjdzie poza swoje uprawnienia.**

- **Odcisk** – człowiek zatwierdza hash konkretnej rewizji; każda zmiana po zatwierdzeniu wymaga nowej zgody.
- **Restore** – każdą wdrożoną zmianę da się przywrócić do poprzedniej rewizji jedną komendą.

**Granice systemu autonomicznego:**

| Granica | Co pilnuje |
|---|---|
| **Uprawnienia deterministyczne** | Kod decyduje, co agent może (sekcje 40, 57) |
| **Sandbox i sieć** | Agent działa w izolacji; ruch wychodzący tylko na listę dozwolonych adresów |
| **Wersje** | Każda zmiana to wersja z hashem (sekcja 60) |
| **Backupy** | Na innej infrastrukturze, z testem odtworzenia (sekcja 51) |
| **Audit logi** | Kto, co, kiedy i dlaczego – poza zasięgiem agenta |

> Agent może zaproponować każdą zmianę – **wejść może tylko ta, którą sprawdził system i podpisał człowiek**.

| Ograniczenie | Rozwiązanie |
|---|---|
| Fabryka ulepsza się sama w granicach, które ustawiliśmy – dalej to przegląd całości | **Wnioski** (sekcja 79) |

---

## 79. Wnioski

**Wnioski:**

| Sekcja | Wniosek |
|---|---|
| 2. Ograniczenia modelu | **Właściwy kontekst** i **sprawdzanie wyniku** |
| 3. Dobór modelu | **Najmniejszy wystarczający model**, liczony **kosztem zadania** |
| 4. Kontekst | **W kontekście ≠ użyte**; poniżej **30–40% okna** |
| 5. Sterowanie kontekstem | **Krótkie wątki** i **stały prefix** pod cache |
| 7. Harness | **Łatwiej zmienić model niż harness** |
| 8. Wybór i setup harnessu | **Stałe zasady**, setup **przenośny i prosty** |
| 9. System wiedzy | Agent wie, **gdzie szukać** |
| 10. Naprawa systemu wiedzy | Najpierw **kod i lint**, potem **proza** |
| 11. Baza wiedzy | **Pliki tekstowe** prowadzone przez agentów |
| 12. Docieranie do wiedzy | **Podobne ≠ trafne**; kontekst mówi, **czego szukać** |
| 13. Struktura i utrzymanie bazy wiedzy | **Jeden inbox** i **rutyny** utrzymania |
| 14. Workflow w markdownie | Twarde kroki **w skrypcie** |
| 16. Pętla | **Koniec przebiegu ≠ rozwiązany problem** |
| 17. Instrukcje | **Zasady z powodem**, twarde reguły w kodzie |
| 18. Pamięć | **Zapis za zgodą**, ID z sesji |
| 19. Narzędzia | **Model prosi, kod decyduje** |
| 20. Strategie i źródła narzędzi | **CLI lokalnie, MCP na produkcji** |
| 21. MCP | Serwer **pod zadania**, nie kopia API |
| 22. Personalizacja harnessu | **Instrukcja + hook wspierający** |
| 23. AGENTS.md | **Krótki indeks**, nie magazyn |
| 24. Skills | **Opis to trigger** |
| 25. Hooki | Instrukcja to **prośba**, hook to **bramka** |
| 26. Własny agent | **Kilka ogólnych prymitywów** |
| 27. Decyzje i wyjście agenta | **Kod → decision model → LLM** |
| 28. Workflow w kodzie | **Suspend/resume** i **durable execution** |
| 29. Idempotency i limity | **Klucz buduje kod** |
| 31. Multi-agent | Dzielimy, gdy **zysk > koszt koordynacji** |
| 32. Subagenty i workery | **Czysty kontekst** na zadanie |
| 33. Architektury multi-agent | **Najprostsza, która wystarcza** |
| 34. Delegowanie | **Kontrakt** z wynikiem w schemacie |
| 35. Agent2Agent | **A2A** łączy agentów, MCP – narzędzia |
| 36. Orkiestracja | **Zależności jako DAG** |
| 37. Niezawodność | **Szybkie zauważanie, małe skutki** |
| 38. Observability | Trace to **trop, nie dowód** |
| 39. Evals | **Najpierw kod**; **pass^k** to niezawodność |
| 40. Guardrails | Kod to **zamknięte drzwi** |
| 42. Rola człowieka | **Outcome**, nie output; agent **poleca**, człowiek **decyduje** |
| 43. Intencja | **Zasada z powodem** zamiast reguły |
| 44. Kontekst produktu | **ADR, zasady, prymitywy, mapa funkcji** w repo |
| 45. Porozumienie | **Zakres, outcome, granice, dowód** |
| 46. Akceptacja | Dowód według **ryzyka** |
| 47. Agentic lab | **Narzędzia tylko dla agentów** |
| 48. Pull request | Review **systemu**; **nikt nie recenzuje własnego PR** |
| 49. Quality gates | **Uwaga dwa razy = reguła** |
| 50. Proces ship | **Program pilnuje kroków** |
| 51. Blast radius | **Feature flaga** i **przetestowany** disaster recovery |
| 52. Sygnały | Sygnał to **dane, nie instrukcje** |
| 53. Obserwacja i synteza | **Jedna przyczyna albo jedno pytanie** |
| 54. Pętle zwrotne i sprzątanie | Zamknięta, gdy **sygnał cichnie** |
| 56. Runtime i stan | **Dziennik** to jedyne źródło prawdy |
| 57. Kontrola | **Brak odpowiedzi ≠ tak**; zgodę wydaje **kod** |
| 58. Obserwacja i naprawa | Do człowieka **raz, z jedną akcją** |
| 59. Konfiguracja i przenośność | **Definicja oddzielona od runów** |
| 60. Operacje | **Hash konfiguracji** w każdym runie |
| 61. Main i agenci wspierający | **Jedna idea = jedna rozmowa** |
| 62. Lab agentów | **Nigdy nie luzujemy oczekiwań** |
| 63. Widgety | **Kod zbiera, model ocenia** |
| 64. Organizacja zespołu | Workery **z szablonów**, jeden kontakt |
| 65. Koordynacja i nadzór | **Postęp poza wątkiem** |
| 66. Agent domenowy | Pamięć **ze źródłami** |
| 67. Hook ścieżek i konsultacja | **Wiele mózgów, jeden pisarz** |
| 68. Scenariusze i kontrakty agentów | **Ask / Expect / Never** w CI |
| 69. Zdarzenia i pipeline'y | Model odpowiada na **wąskie pytania** |
| 70. Joby autonomiczne | **Wynik po ID, zakładka na końcu** |
| 71. Sorter | **Niepewne → człowiek** |
| 72. Drafter | **Każda kwota z lookupu** |
| 73. Error hunter | **Raportuj, nigdy nie naprawiaj** |
| 74. Pętla samodoskonalenia | **Stały test**, którego agent nie edytuje |
| 75. Front desk | **Paragon wizyty** jako feedback |
| 76. Judge i sealed cases | **Goła linia wyniku** |
| 77. Destylacja i Trainer | **Skill → skrypt → szablon** |
| 78. Dwa klucze i granice | **Sprawdzenia + odcisk** zatwierdzony przez człowieka |
