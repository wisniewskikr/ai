# Hello World

A small TypeScript web page that greets you by name. Built to try out working in [T3 Code](../README.md).

## Features

- Shows a greeting and a form for your name
- Logs every greeting to the console and to `logs/app.log`
- No framework and no build step: Node.js runs TypeScript directly

## Requirements

- Node.js 24 or newer

## Getting started

```bash
npm install
npm start
```

Open <http://localhost:3000> or go straight to <http://localhost:3000/?name=Chris>.

## Commands

| Command | Description |
|---|---|
| `npm start` | Starts the server |
| `npm run dev` | Starts the server and restarts it when files change |
| `npm run typecheck` | Checks types |

## Configuration

Settings are in `config.json`:

| Key | Default | Description |
|---|---|---|
| `host` | `localhost` | Server address |
| `port` | `3000` | Server port |
| `defaultName` | `World` | Name used when none is given |
| `maxNameLength` | `50` | Longer names are cut |
| `logFile` | `logs/app.log` | Log file path |

## Structure

```
hello-world/
├── src/
│   ├── index.ts             # HTTP server
│   ├── services/
│   │   ├── greeting.ts      # Greeting text
│   │   └── page.ts          # HTML page
│   └── utils/
│       ├── html.ts          # HTML escaping
│       └── logger.ts        # Console and file logging
├── logs/                    # Created on first start, not committed
├── config.json
├── package.json
└── tsconfig.json
```
