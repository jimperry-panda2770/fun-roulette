# Testing

## The commands

| Command | What it checks | Time |
| --- | --- | --- |
| `npm run check:syntax` | Every JavaScript and JSON file can be read | Seconds |
| `npm run lint` | Common code mistakes and unsafe habits (ESLint) | Seconds |
| `npm run check:pwa` | Manifest, icons, offline list, links, version, security policy | Seconds |
| `npm run check:kit` | This app doesn't use the shared kit yet. The check is ready for when it does | Seconds |
| `npm run check:production` | Secrets, leftovers and size | Seconds |
| `npm run test:unit` | Sorting what people type into kinds, and that the checks themselves work | Seconds |
| `npm run checks` | All of the above | About ten seconds |
| `npm run test:browser` | Browser tests in Chromium, at computer and phone sizes | About 20 minutes |
| `npm test` | Everything | About 20 minutes |

Run one file with `npx playwright test data`. Watch it happen with `npx playwright test data --headed --project=chromium`. After a failure, `npx playwright show-report` shows pictures and steps if you ran it with `--reporter=html`.

There is no build, so "production build" means: serve the real files in a folder the way GitHub Pages does, open the app, then open it again without a signal. Every browser test runs that way, at an address like `/fun-roulette/`. Nothing is served at the top address, so an app that only works there fails.

## What the browser tests cover

| File | Covers |
| --- | --- |
| `app.spec.js` | Spinning, activities, the countdown, planning, the weather with pretend answers, My fun, setup on a new phone, Help |
| `data.spec.js` | Saved information, the first version's, damage, a full phone, photos, backups, erasing |
| `standards.spec.js` | The Back button, System, feedback on every screen, exactly what is sent, and that the picture never shows a word someone typed |
| `vote.spec.js` | Voting on ideas, with a pretend list |
| `injection.spec.js` | Harmful code in names, reminders, backups, a saved plan, the weather's answer and messages. Also that the security policy blocks code that gets through |
| `offline.spec.js` | Offline files, opening without a signal, whether it can be installed |
| `update.spec.js` | Updates that wait, fail, or meet other apps' files |
| `layout.spec.js` | Five screen sizes, largest text, accessibility in each theme, button size |

The tests never reach the weather service, feedback or voting. Their activities, dates and places are made up, in `tests/samples.js`. The clock is set to Wednesday, January 6, 2027, so the results don't depend on today.

`tests/browser/site.js` helps: `site.open()` starts the app with saved information, `site.publish('99.1.0')` releases a pretend update, and `site.broken.add('app.js')` makes a download fail.

A new screen that shows words from people, files or a service belongs in `everyScreen` in `injection.spec.js`. Nothing adds it by itself.

## Known and not fixed yet

The tests found these in version 1.5.0. They are written down as known, so the checks can pass, and a test fails if one gets worse. When you fix one, take it out of the test and out of this list.

- **Bringing back a backup on a full phone says "Restored", but nothing was kept,** and the photos from before are already gone. `data.spec.js` marks this test as one that should fail.
- **On the smallest phones, 320 wide, with the largest words, the menu at the bottom doesn't work from Activities.** The list is wider than the screen, the page stretches, and a tap on My fun starts an activity instead. `layout.spec.js` marks this test as one that should fail on a phone.
- On phones up to 390 wide with the largest words, some words stick out of their button, and at 320 wide a few screens scroll a little sideways. At 320 wide with wide lettering, Activities in the bottom menu does too. `KNOWN` in `layout.spec.js` lists them, with how much.
- In the last step of setup, the round buttons for Wheel motion are smaller than 24 by 24 on a small phone. Tapping the words beside them works too.

## Which browser

The tests run in **Chromium**, the engine inside Chrome and Edge. It is the only engine our apps support. Each test runs twice: at a computer's size (`chromium`) and at a phone's size with touch (`phone`).

Firefox and Safari aren't tested, so they may break without anyone noticing. That includes every iPhone and iPad. If someone in the family uses an app there, try it by hand before a release.

## What automatic tests can't show

Try these on a real phone after changing `sw.js`, the manifest or icons:

- [ ] Android, Chrome: install it, and open it from its icon in airplane mode
- [ ] Computer, Chrome or Edge: install it, and open it from its icon
- [ ] Optional, if anyone uses an iPhone (not supported): Safari, **Add to Home Screen**, and open it from its icon in airplane mode
- [ ] The icon isn't cut off, and the name fits under it
- [ ] Publish a small update: the message shows, **Later** and **Update now** both work, and saved information is still there
- [ ] Save a backup file, and bring it back on another phone
- [ ] The camera: take a photo of a toy, and see it when the wheel lands on it
- [ ] The countdown ringing, and the right time after the app was closed
- [ ] The weather check, with the phone's real location
- [ ] Read aloud, with TalkBack turned on as well
- [ ] The phone's own largest text size

A phone-sized window on a computer isn't a phone. Never write that installing was tested on Android or iPhone unless someone did it.

## Good habits

- Fixing a bug? First write a test that fails because of it.
- After writing a test, break the app on purpose and see it fail.
- Never loosen a test just to make it pass. If it is wrong, say why in the pull request.
- Write down what wasn't tested.
