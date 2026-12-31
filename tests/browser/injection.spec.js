'use strict';
// Script and HTML injection: words from people, files and other services must be shown as words. They may never become part of the page.
const { test, expect, saved, sheet, press, tab, more, setting, answer } = require('./site.js'), { data, ideas } = require('../samples.js');
const INBOX = 'https://script.google.com/';
// Each one would leave "data-evil" behind.
const TAG = '<img src=x data-evil onerror="window.evil=1">', SHORT = '<i data-evil>x</i>', QUOTE = '" data-evil x="';
const AWFUL = { 'a picture that runs code': TAG, 'a short tag': SHORT, 'breaking out of a label': QUOTE, 'breaking out of a label with the other quote': "' data-evil x='" };
const harmless = async (page, where) => { expect(await page.evaluate(() => [...document.querySelectorAll('[data-evil], #app script, dialog script, iframe, object, embed')].map(e => e.outerHTML)), where).toEqual([]); expect(await page.evaluate(() => window.evil), where).toBeUndefined(); };

// Harmful words in every place that holds words.
const poison = bad => { const d = data(); for (const t of d.things) Object.assign(t, { name: `${bad} ${t.id}`, note: bad }); for (const p of d.picks) p.name = `${bad} ${p.thing}`; return d; };
async function everyScreen(page) {
  const shut = async () => { await page.keyboard.press('Escape'); await expect(sheet(page)).toBeHidden(); };
  for (const name of ['Spin', 'Activities', 'My fun']) { await tab(page, name); await harmless(page, name); } await page.getByRole('button', { name: 'See every time' }).click(); await harmless(page, 'every time'); await shut();
  await tab(page, 'Activities'); for (const b of ['Edit', 'Remove']) { await page.locator('main .dots').first().click(); await harmless(page, 'an activity'); await press(page, b); await harmless(page, b); await shut(); } await page.locator('main .dots').first().click(); await press(page, 'Make this my usual'); await harmless(page, 'the message'); await tab(page, 'Spin'); await harmless(page, 'my usual');
  await page.locator('main .btn.main').click(); await expect(page.locator('h1.result')).toBeVisible(); await harmless(page, 'the answer'); await page.getByRole('button', { name: 'Let\'s do it' }).click(); await harmless(page, 'starting'); await shut(); await page.getByRole('button', { name: 'Not today' }).click(); await harmless(page, 'not today');
  await tab(page, 'Spin'); await page.getByRole('button', { name: 'Plan my hour' }).click(); await harmless(page, 'plan'); await sheet(page).locator('[data-do=planstart]').click(); await harmless(page, 'countdown'); await shut(); await harmless(page, 'the bar at the top'); await tab(page, 'Activities'); await page.getByRole('button', { name: /^Do it/ }).first().click(); await harmless(page, 'finish the first'); await shut(); await page.reload(); await harmless(page, 'opened again'); await press(page, 'I\'m done'); await harmless(page, 'done'); await sheet(page).getByRole('button', { name: 'Loved it' }).click(); await harmless(page, 'next up'); await page.keyboard.press('Escape');
}

for (const [how, bad] of Object.entries(AWFUL)) test(`harmful words are only words on every screen (${how})`, async ({ page, site }) => { test.setTimeout(90_000); await site.open(page, poison(bad)); await tab(page, 'Activities'); await expect(page.locator('.ledger h2').first()).toContainText(bad.trim()); await everyScreen(page); });

for (const [how, bad] of Object.entries(AWFUL)) test(`a harmful backup does nothing (${how})`, async ({ page, site }) => {
  const d = poison(bad); Object.assign(d.things[0], { id: bad, kind: bad, place: bad, times: [bad], pic: bad, sample: bad }); Object.assign(d.things[1], { pic: true }); Object.assign(d.picks[0], { id: bad, thing: bad, mins: bad, like: bad, kind: bad, place: bad }); Object.assign(d.settings, { look: bad, text: bad, mode: bad, font: bad, motion: bad }); d.skip = { day: bad, ids: [bad] }; await site.open(page); await setting(page, 'Backup and erase');
  await page.locator('#restore').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ app: 'fun-roulette', version: bad, data: d, photos: { 't-paint': `data:image/svg+xml;base64,${Buffer.from('<svg onload="window.evil=1"/>').toString('base64')}` } })) }); await press(page, 'Restore'); await expect(sheet(page)).toBeHidden(); await harmless(page, 'after restoring'); const now = await saved(page), t = now.things[0]; expect(t.id).toMatch(/^[\w-]*$/); expect([t.kind, t.place, t.times, t.pic]).toEqual(['play', 'any', [], false]); expect(now.things[1].pic).toBe(false); expect(now.settings).toMatchObject({ look: 'playground', text: 'normal', mode: 'phone', font: 'plain', motion: 'phone' }); await page.reload(); await expect(page.locator('main h1')).toBeVisible(); await harmless(page, 'after reloading');
});

test('harmful words that someone types do nothing', async ({ page, site }) => { await site.open(page); await tab(page, 'Add'); await sheet(page).locator('#have').fill(SHORT); await press(page, 'Add'); await expect(sheet(page).getByRole('status')).toContainText(SHORT); await harmless(page, 'added'); await press(page, 'Add with a photo or reminder'); await sheet(page).locator('#name').fill(QUOTE); await sheet(page).getByLabel('Reminder').fill(TAG); await press(page, 'Save'); await harmless(page, 'saved'); });

test('a harmful countdown or plan already on the phone does nothing', async ({ page, site }) => { await site.open(page, data(), { more: { 'fun-roulette.run': JSON.stringify({ pick: 'p1', thing: TAG, name: TAG, total: 0, end: 0, left: null, began: TAG, rung: false, plan: true }), 'fun-roulette.plan': JSON.stringify({ steps: [{ id: 't-walk', name: TAG, kind: TAG, mins: 5 }, { id: 't-tea', name: TAG, mins: 5 }], i: 0, done: [] }) } }); await expect(sheet(page)).toContainText(TAG); await harmless(page, 'countdown'); await page.keyboard.press('Escape'); await harmless(page, 'the bar'); });

test('a harmful answer about the weather does nothing', async ({ page, context, site }) => { await context.grantPermissions(['geolocation']); await context.setGeolocation({ latitude: 40, longitude: -100 }); await answer(page, 'https://api.open-meteo.com/', () => ({ current: { temperature_2m: TAG, apparent_temperature: TAG, weather_code: TAG, wind_gusts_10m: TAG } })); await site.open(page); await setting(page, 'Weather check'); await sheet(page).getByRole('checkbox', { name: 'Check the weather' }).check(); await expect(page.locator('dialog.working')).toContainText('Couldn\'t get the weather'); await harmless(page, 'the weather'); });

test('a harmful message from the voting script does nothing', async ({ page, site }) => { await answer(page, INBOX, n => (n === 1 ? ideas() : { ok: false, error: TAG })); await site.open(page); await more(page, 'Vote on ideas'); await sheet(page).getByRole('button', { name: 'Thumbs up' }).first().click(); await sheet(page).getByRole('button', { name: 'Send my votes' }).click(); await expect(page.locator('dialog.working')).toContainText(TAG); await harmless(page, 'the message'); });

test('the address can’t add anything to the page', async ({ page, site }) => { await site.open(page); await page.goto(`${site.url}?from=${encodeURIComponent(TAG)}#${encodeURIComponent(QUOTE)}`); await expect(page.locator('main h1')).toBeVisible(); await harmless(page, 'the address'); });

// The second safety net. If a screen ever forgets to protect its words, the policy in index.html still has to stop the code.
test('code that gets onto the page anyway is blocked from running', async ({ page, site, errors }) => {
  await site.open(page); const blocked = await page.evaluate(async () => {
    const ways = ['ev' + 'al', 'Func' + 'tion'], seen = []; document.addEventListener('securitypolicyviolation', e => seen.push(e.effectiveDirective)); const add = make => { const e = make(); document.body.append(e); };
    document.body.insertAdjacentHTML('beforeend', '<img src="data:," onerror="window.evil=1"><button id="t" onclick="window.evil=1">x</button><a id="j" href="javascript:window.evil=1">x</a>'); document.querySelector('#t').click(); document.querySelector('#j').click();
    add(() => Object.assign(document.createElement('script'), { textContent: 'window.evil = 1' })); add(() => Object.assign(document.createElement('script'), { src: 'https://example.com/x.js' })); setTimeout(() => { for (const run of [() => window[ways[0]]('window.evil = 1'), () => Reflect.construct(window[ways[1]], ['window.evil = 1'])()]) try { run(); } catch { /* blocked */ } }); // later, because the test tool itself is allowed to do this
    add(() => Object.assign(document.createElement('iframe'), { src: 'https://example.com/' }));
    await fetch('https://example.com/', { method: 'POST', body: 'x' }).catch(() => {}); await new Promise(done => setTimeout(done, 300)); return { evil: window.evil, seen };
  }); expect(blocked.evil).toBeUndefined(); for (const rule of ['script-src-attr', 'script-src-elem', 'connect-src', 'frame-src']) expect(blocked.seen, rule).toContain(rule); expect(site.outside).toEqual([]); errors.length = 0; // the browser reports each one it blocks as an error
});
