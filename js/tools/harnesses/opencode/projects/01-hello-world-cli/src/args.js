/**
 * Parser argumentów wiersza poleceń
 */

/**
 * @typedef {Object} ParsedArgs
 * @property {string} name - Imię do powitania
 * @property {boolean} help - Czy wyświetlić pomoc
 * @property {boolean} version - Czy wyświetlić wersję
 * @property {boolean} uppercase - Czy wypisać wielkimi literami
 * @property {string} language - Język powitania (pl, en, de, es)
 */

/**
 * Parsuje argumenty wiersza poleceń
 * @param {string[]} argv - Tablica argumentów
 * @returns {ParsedArgs} Sparsowane argumenty
 */
export function parseArgs(argv) {
  const result = {
    name: 'World',
    help: false,
    version: false,
    uppercase: false,
    language: 'pl',
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];

    switch (arg) {
      case '-h':
      case '--help':
        result.help = true;
        break;

      case '-v':
      case '--version':
        result.version = true;
        break;

      case '-u':
      case '--uppercase':
        result.uppercase = true;
        break;

      case '-l':
      case '--language':
        if (i + 1 < argv.length) {
          result.language = argv[++i];
        }
        break;

      case '-n':
      case '--name':
        if (i + 1 < argv.length) {
          result.name = argv[++i];
        }
        break;

      default:
        // Argument pozycyjny (imię bez flagi)
        if (!arg.startsWith('-')) {
          result.name = arg;
        }
        break;
    }
  }

  return result;
}
