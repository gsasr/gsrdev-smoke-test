const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

test('SMOKE.md existe e tem cabecalho', () => {
  const txt = fs.readFileSync(path.join(__dirname, '..', 'SMOKE.md'), 'utf8');
  assert.match(txt, /^# Registro de smoke tests/);
});
