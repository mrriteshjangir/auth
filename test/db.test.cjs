const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function load(uri, fail = false) {
  const calls = [], errors = [], exits = [];
  const context = {
    module: { exports: {} },
    require(name) {
      assert.equal(name, 'mongoose');
      return { async connect(...args) {
        calls.push(args);
        if (fail) throw new Error('private connection details');
      } };
    },
    process: { env: uri === undefined ? {} : { MONGODB_URI: uri }, exit: c => exits.push(c) },
    console: { log() {}, error: message => errors.push(message) }
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'config', 'db.js'), 'utf8'), context);
  return { run: context.module.exports, calls, errors, exits };
}

test('missing or blank configuration fails before a connection attempt', async () => {
  for (const value of [undefined, '', '   ']) {
    const db = load(value);
    await db.run();
    assert.equal(db.calls.length, 0);
    assert.deepEqual(db.exits, [1]);
    assert.deepEqual(db.errors, ['MONGODB_URI must be configured']);
  }
});

test('configured URI reaches mongoose with existing connection options', async () => {
  const uri = 'mongodb://127.0.0.1:27017/example';
  const db = load(uri);
  await db.run();
  assert.equal(db.calls.length, 1);
  assert.equal(db.calls[0][0], uri);
  assert.equal(db.calls[0][1].useNewUrlParser, true);
  assert.deepEqual(db.exits, []);
});

test('connection failures do not print connection error details', async () => {
  const db = load('mongodb://127.0.0.1:27017/example', true);
  await db.run();
  assert.deepEqual(db.errors, ['Database connection failed']);
  assert.deepEqual(db.exits, [1]);
});
