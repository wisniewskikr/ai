# Kody

Wspólne zaplecze dla agentów AI (np. Claude Code, Cursor, ChatGPT). Trzyma w jednym miejscu pamięć, dane logowania, narzędzia i automatyzacje. Konfigurujesz raz, a każdy agent podłącza się przez MCP.

Autor: Kent C. Dodds. Stan na: 2026-12-29.

## Jak działa

1. Podłączasz agenta do Kody przez MCP.
2. `search` znajduje narzędzie.
3. `execute` je uruchamia.

## Skąd biorą się narzędzia

| Źródło | Przykład |
|---|---|
| Wbudowane | Pamięć, dane logowania, e-mail, harmonogramy, webhooki |
| Twoje pakiety | Własny kod zapisany w Kody |
| Pakiety innych osób | Publiczny katalog |
| Inne serwery MCP | Np. PostHog podłączony do Kody |

## Korzyści i wady

| Korzyści | Wady |
|---|---|
| Jedna konfiguracja dla wielu agentów | Kolejna usługa, od której zależysz |
| Zadania działają przy wyłączonym komputerze | W wersji w chmurze Twoje dane są u zewnętrznej firmy |
| Mniej opisów narzędzi w kontekście | Cudze pakiety to cudzy kod, trzeba go przejrzeć |

## Skille

- Kody w chmurze: skill leży w pakiecie jako `skills/<nazwa>/SKILL.md`.
- Automatyczne udostępnianie wymaga aplikacji z obsługą „Skills over MCP”. Claude Desktop, claude.ai i Cursor jej nie mają.
- W pozostałych aplikacjach agent czyta skill przez `search`.
- kody-celld: nie znaleziono obsługi skilli.

## Wersje

| | Kody w chmurze | kody-celld |
|---|---|---|
| Gdzie działa | [kody.codes](https://kody.codes) | Własny serwer, np. VPS |
| Utrzymanie | Po stronie Kody | Po Twojej stronie: aktualizacje, kopie, HTTPS |
| Wymagania | Konto | Docker 24+, 1 rdzeń (64-bit), ok. 1 GB RAM |

Podłączenie kody-celld do Claude Code:

```sh
claude mcp add --transport http kody https://twoj-adres/mcp
```

## Licencja

- Kod jest publiczny, ale to *source-available*, nie open source.
- Za darmo: użytek osobisty, rodzinny, non-profit i edukacyjny.
- Użytek firmowy wymaga licencji od autorów.
- Każda wersja przechodzi na Apache 2.0 po 2 latach.

## Co wybrać

| Sytuacja | Wybór |
|---|---|
| Tylko Claude Code | GitHub + lokalne skille |
| Kilka agentów i własny VPS | kody-celld + GitHub na skille |
| Kilka agentów, bez administrowania | Kody w chmurze |
| Użytek firmowy | Własne rozwiązanie lub licencja |

## Źródła

- [Repozytorium Kody](https://github.com/kentcdodds/kody)
- [What is Kody?](https://kody.codes/docs/what-is-kody)
- [Package skills](https://github.com/kentcdodds/kody/blob/HEAD/docs/guides/package-skills.md)
- [Repozytorium kody-celld](https://github.com/kody-hq/kody-celld)
