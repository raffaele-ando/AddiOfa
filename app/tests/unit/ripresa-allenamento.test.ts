// Ripresa di un allenamento dopo una ricarica: la domanda già risolta non si ripete e non conta due volte.
import test from 'node:test';
import assert from 'node:assert/strict';
import { indiceDiRipresa } from '../../src/lib/studio/ripresa';

test('ripresa: si riparte dalla prima domanda non ancora risolta', () => {
  const ids = ['a', 'b', 'c'];
  assert.equal(indiceDiRipresa(ids, [], 0), 0);
  assert.equal(indiceDiRipresa(ids, ['a'], 1), 1);
  assert.equal(indiceDiRipresa(ids, ['a', 'b'], 1), 2, 'ricarica dopo l\'esito di b, prima di «Avanti»');
  assert.equal(indiceDiRipresa(ids, ['a', 'b', 'c'], 2), 3, 'tutte fatte: riepilogo');
  assert.equal(indiceDiRipresa(ids, [], NaN), 0);
});
