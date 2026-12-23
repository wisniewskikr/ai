import config from "../../config.json" with { type: "json" };
import { escapeHtml } from "../utils/html.ts";

export function renderPage(greeting: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hello World</title>
  <style>
    :root { color-scheme: light dark; }
    body { font-family: system-ui, sans-serif; max-width: 30rem; margin: 20vh auto; padding: 0 1rem; text-align: center; }
    h1 { overflow-wrap: anywhere; }
    input, button { font: inherit; padding: 0.5rem 0.75rem; }
  </style>
</head>
<body>
  <h1>${escapeHtml(greeting)}</h1>
  <form>
    <input name="name" aria-label="Your name" placeholder="Your name" maxlength="${config.maxNameLength}" autofocus>
    <button>Say hello</button>
  </form>
</body>
</html>
`;
}
