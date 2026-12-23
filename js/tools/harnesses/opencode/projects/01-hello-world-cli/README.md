# Hello World CLI

Pierwszy projekt edukacyjny OpenCode - prosta aplikacja konsolowa w Node.js.

## Czego się nauczysz

- 📁 Struktura projektu Node.js CLI
- 🔧 Parsowanie argumentów wiersza poleceń
- 📦 Modularyzacja kodu (ES Modules)
- ✅ Testy jednostkowe (Node.js Test Runner)
- 📖 Dokumentacja JSDoc

## Struktura projektu

```
01-hello-world-cli/
├── package.json         # Konfiguracja projektu
├── README.md            # Ten plik
└── src/
    ├── index.js         # Punkt wejścia aplikacji
    ├── args.js          # Parser argumentów CLI
    ├── args.test.js     # Testy parsera
    ├── greeter.js       # Logika powitań
    ├── greeter.test.js  # Testy powitań
    └── help.js          # Pomoc i wersja
```

## Instalacja

```bash
cd projects/01-hello-world-cli
npm install
```

## Użycie

```bash
# Uruchom aplikację
npm start

# Z argumentami
node src/index.js Anna
node src/index.js --name Jan --language en --uppercase

# Wyświetl pomoc
node src/index.js --help
```

## Przykłady

```bash
$ node src/index.js
Cześć, World!

$ node src/index.js Anna
Cześć, Anna!

$ node src/index.js -n Jan -u
CZEŚĆ, JAN!

$ node src/index.js --language en
Hello, World!

$ node src/index.js Maria -l es
Hola, Maria!
```

## Testy

```bash
npm test
```

## Jak powstał ten projekt z OpenCode

Ten projekt demonstruje typowy przepływ pracy z OpenCode:

1. **Cel**: "Stwórz prostą aplikację CLI w Node.js"
2. **Agent Build** analizuje zadanie i tworzy strukturę plików
3. **Pętla agenta**: Agent iteracyjnie tworzy pliki, sprawdza błędy i poprawia kod
4. **Rezultat**: Działająca aplikacja z testami i dokumentacją

### Polecenia, które mógłbyś wydać agentowi:

```
Stwórz prostą aplikację CLI "hello world" w Node.js

Dodaj obsługę flag --help i --version

Dodaj możliwość powitania w różnych językach

Napisz testy jednostkowe dla modułu greeter

Dodaj komentarze JSDoc do wszystkich funkcji
```

## Następne kroki

Po opanowaniu tego projektu przejdź do:
- **Projekt 2**: REST API z Express
- **Projekt 5**: Automatyzacja testów
