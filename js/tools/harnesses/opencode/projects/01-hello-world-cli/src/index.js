#!/usr/bin/env node

/**
 * Hello World CLI
 * Prosta aplikacja konsolowa demonstrująca podstawy Node.js CLI
 */

import { parseArgs } from './args.js';
import { greet } from './greeter.js';
import { showHelp, showVersion } from './help.js';

function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    showHelp();
    process.exit(0);
  }

  if (args.version) {
    showVersion();
    process.exit(0);
  }

  const message = greet(args.name, {
    uppercase: args.uppercase,
    language: args.language,
  });

  console.log(message);
}

main();
