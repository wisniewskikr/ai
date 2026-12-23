/**
 * Moduł powitań w różnych językach
 */

const GREETINGS = {
  pl: 'Cześć',
  en: 'Hello',
  de: 'Hallo',
  es: 'Hola',
  fr: 'Bonjour',
  it: 'Ciao',
};

/**
 * @typedef {Object} GreetOptions
 * @property {boolean} [uppercase=false] - Czy zwrócić wielkimi literami
 * @property {string} [language='pl'] - Kod języka (pl, en, de, es, fr, it)
 */

/**
 * Generuje powitanie dla podanego imienia
 * @param {string} name - Imię do powitania
 * @param {GreetOptions} options - Opcje formatowania
 * @returns {string} Sformatowane powitanie
 */
export function greet(name, options = {}) {
  const { uppercase = false, language = 'pl' } = options;

  const greeting = GREETINGS[language] || GREETINGS.pl;
  let message = `${greeting}, ${name}!`;

  if (uppercase) {
    message = message.toUpperCase();
  }

  return message;
}

/**
 * Zwraca listę dostępnych języków
 * @returns {string[]} Kody dostępnych języków
 */
export function getAvailableLanguages() {
  return Object.keys(GREETINGS);
}
