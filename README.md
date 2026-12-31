# Fun Roulette

Can't decide what to do? Spin. List the things you like, from a 10-minute walk to Minecraft, and the wheel picks one and how long to do it.

**Open it:** https://jimperry-panda2770.github.io/fun-roulette/

## Install it

- **Android:** open the link in Chrome, tap the three dots, then **Add to Home screen** or **Install app**.
- **iPhone or iPad:** open the link in Safari, tap Share, then **Add to Home Screen**.
- **Computer:** open it in Chrome or Edge and click the install icon in the address bar.

## Privacy

Each phone keeps its own activities, photos and history. There are no accounts. The weather check is off until someone turns it on, and sends only a general area, rounded to about 7 miles, to Open-Meteo. Feedback sends stars, a comment, the app's version and a random number for that phone, never a name or email. It can also send the screen and settings in use, which people see and can untick, and a picture of the screen only when they tick it. Words and photos are covered in the picture. Clearing the browser's data erases everything, so save a backup in Settings now and then.

## Updating it

Raise `version` and add a note at the top of the list in `version.js`. Phones then show the old and new version with the main change, and people choose when to install it. Add the same version to `CHANGELOG.md`.

Every change goes on its own branch and through a pull request. Merging into `main` publishes the app.

## Checking it

With [Node.js](https://nodejs.org) 22 or newer: `npm ci`, then `npm run checks` for the quick checks, or `npm test` for everything. `npm start` opens it on your computer. See [Testing](docs/testing.md), [How it works](docs/how-it-works.md) and, for Claude, [CLAUDE.md](CLAUDE.md).

## Files

- `index.html`, `styles.css`, `app.js`: the app
- `version.js`: the version number, the What's new notes and the addresses the app uses
- `ideas.js`: the list of ideas, and the words that sort activities into kinds
- `saves.js`: warns when what was saved is damaged, and keeps a copy. The same in every app that has it
- `vote.js`, `vote.css`: vote on ideas. The list comes from the App Feedback script. The same in every app that has it
- `back.js`, `back.css`: the phone's Back button. From the shared kit in PWA-Template, unchanged
- `snapshot.js`: the covered picture for feedback. From the shared kit in PWA-Template, unchanged. Only parts marked `data-safe` show, so never mark anything a person typed
- `sw.js`: opens the app without a signal and handles updates
- `manifest.webmanifest`, the `icon-` files, `qr.svg`: installing and sharing
- `scripts/`, `tests/`, `docs/`, `.github/`, `.claude/`: checks and guides for the people working on it. The app never downloads them

## Credits

Made by Jim Perry and Claude, an AI made by Anthropic.

Weather: Open-Meteo, under CC BY 4.0. Its free service is for non-commercial use. Lettering: Atkinson Hyperlegible and Lexend, under the SIL Open Font License (`fonts-license.txt`). Halo, Minecraft and Xbox are trademarks of Microsoft. This app isn't connected with Microsoft.
