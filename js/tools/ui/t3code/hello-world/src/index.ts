import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import config from "../config.json" with { type: "json" };
import { createGreeting, normalizeName } from "./services/greeting.ts";
import { renderPage } from "./services/page.ts";
import { log } from "./utils/logger.ts";

const baseUrl = `http://${config.host}:${config.port}`;

function handleRequest(request: IncomingMessage, response: ServerResponse): void {
  const [path, query] = (request.url ?? "/").split("?");

  if (request.method !== "GET" || path !== "/") {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const name = normalizeName(new URLSearchParams(query).get("name"));
  const greeting = createGreeting(name);

  log("INFO", `Greeting shown: ${greeting}`);
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(renderPage(greeting));
}

const server = createServer(handleRequest);

server.on("error", (error) => {
  log("ERROR", `Server failed: ${error.message}`);
  process.exitCode = 1;
});

server.listen(config.port, config.host, () => {
  log("INFO", `Server is running at ${baseUrl}`);
});
