/**
 * Testy modułu greeter
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { greet, getAvailableLanguages } from './greeter.js';

describe('greet', () => {
  it('powinien zwrócić domyślne powitanie po polsku', () => {
    const result = greet('Jan');
    assert.strictEqual(result, 'Cześć, Jan!');
  });

  it('powinien obsługiwać różne języki', () => {
    assert.strictEqual(greet('John', { language: 'en' }), 'Hello, John!');
    assert.strictEqual(greet('Hans', { language: 'de' }), 'Hallo, Hans!');
    assert.strictEqual(greet('Juan', { language: 'es' }), 'Hola, Juan!');
  });

  it('powinien używać polskiego dla nieznanego języka', () => {
    const result = greet('Test', { language: 'xx' });
    assert.strictEqual(result, 'Cześć, Test!');
  });

  it('powinien konwertować na wielkie litery', () => {
    const result = greet('Anna', { uppercase: true });
    assert.strictEqual(result, 'CZEŚĆ, ANNA!');
  });

  it('powinien łączyć opcje', () => {
    const result = greet('Bob', { language: 'en', uppercase: true });
    assert.strictEqual(result, 'HELLO, BOB!');
  });
});

describe('getAvailableLanguages', () => {
  it('powinien zwrócić tablicę języków', () => {
    const languages = getAvailableLanguages();
    assert.ok(Array.isArray(languages));
    assert.ok(languages.includes('pl'));
    assert.ok(languages.includes('en'));
  });
});
