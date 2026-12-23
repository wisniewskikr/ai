/**
 * Testy parsera argumentów
 */

import { describe, it } from 'node:test';
import assert from 'node:assert';
import { parseArgs } from './args.js';

describe('parseArgs', () => {
  it('powinien zwrócić domyślne wartości dla pustych argumentów', () => {
    const result = parseArgs([]);
    assert.strictEqual(result.name, 'World');
    assert.strictEqual(result.help, false);
    assert.strictEqual(result.version, false);
    assert.strictEqual(result.uppercase, false);
    assert.strictEqual(result.language, 'pl');
  });

  it('powinien parsować argument pozycyjny jako imię', () => {
    const result = parseArgs(['Anna']);
    assert.strictEqual(result.name, 'Anna');
  });

  it('powinien parsować flagę --name', () => {
    const result = parseArgs(['--name', 'Jan']);
    assert.strictEqual(result.name, 'Jan');
  });

  it('powinien parsować krótką flagę -n', () => {
    const result = parseArgs(['-n', 'Maria']);
    assert.strictEqual(result.name, 'Maria');
  });

  it('powinien parsować flagę --help', () => {
    assert.strictEqual(parseArgs(['--help']).help, true);
    assert.strictEqual(parseArgs(['-h']).help, true);
  });

  it('powinien parsować flagę --version', () => {
    assert.strictEqual(parseArgs(['--version']).version, true);
    assert.strictEqual(parseArgs(['-v']).version, true);
  });

  it('powinien parsować flagę --uppercase', () => {
    assert.strictEqual(parseArgs(['--uppercase']).uppercase, true);
    assert.strictEqual(parseArgs(['-u']).uppercase, true);
  });

  it('powinien parsować flagę --language', () => {
    assert.strictEqual(parseArgs(['--language', 'en']).language, 'en');
    assert.strictEqual(parseArgs(['-l', 'de']).language, 'de');
  });

  it('powinien parsować wiele flag naraz', () => {
    const result = parseArgs(['-n', 'Bob', '-l', 'en', '-u']);
    assert.strictEqual(result.name, 'Bob');
    assert.strictEqual(result.language, 'en');
    assert.strictEqual(result.uppercase, true);
  });
});
