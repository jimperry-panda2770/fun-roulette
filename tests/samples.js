'use strict';
// Made-up information for the tests. Never use a real person's. The day is Wednesday, January 6, 2027.
const NOON = '2027-01-06T12:00:00', SEEN = { samples: true, wizard: true, all: true, spin: true, things: true, fun: true, setup: true, exnote: true };
const settings = { warn: true, favs: false, weather: false, snow: true, goals: true, motion: 'off', sound: false, text: 'normal', look: 'playground', mode: 'phone', font: 'plain', contrast: false };
const thing = (id, name, more = {}) => ({ id, name, kind: 'play', place: 'any', times: [], note: '', pic: false, paused: false, sample: false, ...more });
const things = () => [
  thing('t-walk', 'Take a walk', { kind: 'move', place: 'out', times: [10, 20], note: 'Around the block.', usual: true }), thing('t-paint', 'Zoë’s "best" painting', { kind: 'make', place: 'in', times: [30] }),
  thing('t-tea', 'Tea on the step', { kind: 'relax', place: 'out', times: [5] }), thing('t-game', 'Made-up space game', { kind: 'screen', place: 'in', times: [30, 60], calm: true }), thing('t-kite', 'Fly a kite', { place: 'out', times: [15], paused: true }), thing('t-nap', 'Sit and look around', { kind: 'relax' })
];
const pick = (id, t, name, at, mins, like, kind, place) => ({ id, thing: t, name, at, mins, like, kind, place, sample: false });
const picks = () => [pick('p1', 't-walk', 'Take a walk', '2026-12-10T17:00:00.000Z', 20, 3, 'move', 'out'), pick('p2', 't-walk', 'Take a walk', '2027-01-04T17:00:00.000Z', 10, 3, 'move', 'out'), pick('p3', 't-game', 'Made-up space game', '2027-01-05T17:00:00.000Z', 60, 1, 'screen', 'in')];
// Exactly what version 1.5.0 keeps. Always a separate copy, so a test that changes its own can't change the next one's.
const data = (over = {}) => structuredClone({ v: 1, things: things(), picks: picks(), seen: SEEN, skip: { day: '', ids: [] }, settings, ...over });
const set = change => data({ settings: { ...settings, ...change } });
// The first version had no usual, no calm choice, and fewer settings.
const FIRST = (() => { const d = data(); for (const t of d.things) { delete t.usual; delete t.calm; } d.settings = { warn: true, favs: false, motion: 'off', sound: false, text: 'normal', look: 'playground', mode: 'phone', font: 'plain', contrast: false }; return d; })();
// A tiny real picture: one gray dot, as a JPEG file.
const DOT = '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AVN//2Q==';
const sky = (code, more = {}) => ({ current: { temperature_2m: 61.4, apparent_temperature: 60, weather_code: code, wind_gusts_10m: 5, ...more } });
const ideas = () => ({ ok: true, ideas: { limit: 2, now: [{ id: 'a', idea: 'A louder chime', group: 'Sounds' }, { id: 'b', idea: 'A bigger clock', group: 'Today', more: 'Shown at the top.' }, { id: 'c', idea: 'More pictures', group: 'Today' }], planned: [{ id: 'd', idea: 'A weekly look back', version: '9.0.0' }], live: [{ id: 'e', idea: 'A plain comment choice', version: '1.2.0' }] } });
module.exports = { NOON, SEEN, thing, data, set, FIRST, DOT, sky, ideas };
