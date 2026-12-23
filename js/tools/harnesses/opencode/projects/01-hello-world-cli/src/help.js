/**
 * Moduł pomocy i informacji o wersji
 */

import { getAvailableLanguages } from './greeter.js';

const VERSION = '1.0.0';
const NAME = 'hello-world-cli';

/**
 * Wyświetla pomoc programu
 */
export function showHelp() {
  const languages = getAvailableLanguages().join(', ');

  console.log(`
${NAME} v${VERSION}

Prosta aplikacja konsolowa demonstrująca podstawy CLI w Node.js.

UŻYCIE:
  hello [opcje] [imię]

ARGUMENTY:
  imię                  Imię do powitania (domyślnie: World)

OPCJE:
  -n, --name <imię>     Imię do powitania (alternatywa dla argumentu)
  -l, --language <kod>  Język powitania: ${languages} (domyślnie: pl)
  -u, --uppercase       Wypisz wielkimi literami
  -h, --help            Wyświetl tę pomoc
  -v, --version         Wyświetl wersję

PRZYKŁADY:
  hello                 # Cześć, World!
  hello Anna            # Cześć, Anna!
  hello -n Jan -u       # CZEŚĆ, JAN!
  hello --language en   # Hello, World!
  hello Maria -l es     # Hola, Maria!
`.trim());
}

/**
 * Wyświetla wersję programu
 */
export function showVersion() {
  console.log(`${NAME} v${VERSION}`);
}
