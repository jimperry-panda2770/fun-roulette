'use strict';
// Sorting what people type, and the list of ideas.
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const box = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', '..', 'ideas.js'), 'utf8'), box); const { FUN_IDEAS, guessFun } = box.window, guess = n => ({ ...guessFun(n) });

test('every idea has a kind, a place and sensible minutes, and no name comes twice', () => { const names = new Set(); for (const [name, kind, place, times] of FUN_IDEAS) { assert.ok(name && name.length <= 60); assert.ok(['move', 'play', 'make', 'relax', 'home', 'screen'].includes(kind), name); assert.ok(['in', 'out', 'any'].includes(place), name); assert.ok(times.length <= 8 && times.every((t, i) => Number.isInteger(t) && t > 0 && t <= 480 && (!i || t > times[i - 1])), name); names.add(name.toLowerCase()); } assert.equal(names.size, FUN_IDEAS.length); });
test('an idea typed by hand gets the idea’s own kind and place', () => { for (const [name, kind, place] of FUN_IDEAS) assert.deepEqual(guess(` ${name.toUpperCase()} `), { kind, place }); });
test('other words are sorted sensibly', () => { assert.deepEqual(guess('Roblox with a friend'), { kind: 'screen', place: 'in' }); assert.deepEqual(guess('Weed the garden'), { kind: 'home', place: 'out' }); assert.equal(guess('Swim laps').kind, 'move'); assert.equal(guess('Take a nap').kind, 'relax'); });
test('anything at all gets an answer', () => { for (const x of ['', null, undefined, 7, '<b>', 'zzz', '🎈']) assert.deepEqual(guess(x), { kind: 'play', place: 'any' }); });
