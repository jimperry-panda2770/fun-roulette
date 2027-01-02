# Changelog

What changed in each version, for developers. People using the app see the notes in `version.js` instead.
The newest version is first, and must match `version` in `version.js`. The checks fail if it doesn't.

Use these headings when they apply: Added, Changed, Fixed, Removed, Security, **Saved data** (any change to what is stored, and how it is upgraded).

Versions up to 1.5.0 were copied from `version.js` when this file was started.

## [1.6.0] - 2027-01-01

### Added
- Short messages close with a tap or Escape, and can be read aloud.
- `npm run check:standards`, with this app's answers in `scripts/standards-here.json`. It only warns. The workflow and skills use it.

### Changed
- The walkthrough still points at the real parts of the screen. Its box keeps one height, with Back, the step number and Next at the bottom, and read aloud, Feedback and an X at the top.
- `back.js`, `back.css` and `snapshot.js` are the ones from shared kit 2.3.1.

### Fixed
- Short messages covered My usual, and with the largest text also Spin. `place()` in `app.js` now looks for a place without buttons, also for "Press back again to leave".

### Saved data
- No change.

## [1.5.1] - 2026-12-31

### Fixed
- `restore()` now puts in the photos and the information as one step (`photos.replace()`). When either can't be kept, everything stays as it was, and the person is told. Before, it said Restored on a full phone, and the earlier photos were already removed.
- A browser that can't keep photos at all still brings back the rest, and says how many photos it couldn't.
- With the two largest text sizes on phones up to 480 wide: list rows wrap, so the page is no longer wider than the screen and the menu at the bottom can be tapped. Buttons in pairs, tiles, faces and the bottom of pop-ups go below each other when they don't fit.
- The time left stays inside its ring on narrow phones.
- Round choices are at least 24 by 24.

### Saved data
- Nothing changed in what is kept.

## [1.5.0] - 2026-12-30

### Changed
- My usual is a new button on the Spin screen. It skips the wheel when you already know what you want to do.
- It’s what you do most. To choose it yourself, open Activities, tap the three dots, then Make this my usual.
- Something calm is a new choice under Spin. It starts with your Relax activities, and you can mark any other one as calm.
- The app doesn’t save or send how you feel.
- For developers: rules, automatic checks and tests. No file that people download changed for this.

## [1.4.0] - 2026-12-30

### Changed
- Your phone’s Back button closes what’s open, or goes back one screen. It asks first if you typed something. On the Spin screen, press it twice to leave.
- The Feedback speech bubble is on every screen and pop-up, even during setup. It opens on top, so nothing you typed is lost, and you can send another.
- Feedback can say which screen you were on, and include a picture of it. You see both first. Words and photos are covered in the picture.
- Light and dark is now System, Light or Dark. System follows your phone, the same as Like my phone did.
- The Spin screen fits better: with the largest text, on small phones, and with your phone on its side.
- The five rating stars always stay on one row.

## [1.3.0] - 2026-12-30

### Changed
- Vote on ideas, under More: give a thumbs up or a thumbs down to ideas for the app. You have only a few thumbs up, so pick the ones you want most.
- The same screen shows what’s planned and what’s already here. The list can change every Sunday.
- Votes send your thumbs and a random number for your phone, so each phone counts once. No name or email.

## [1.2.0] - 2026-12-29

### Changed
- Under Feedback, choose Comment when it isn’t an idea, a problem or a question.

## [1.1.1] - 2026-12-29

### Changed
- If a save is ever damaged, a copy is put aside and a message tells you.
- The feedback screen and Help now say that feedback includes a random number for your phone. It always did, and it isn’t your name or email.

## [1.1.0] - 2026-12-26

### Changed
- Adding a photo, checking the weather, backups and feedback show a message until they’re finished.
- A message covers the screen until it’s finished, so an extra tap can’t do anything by mistake. Then it tells you what happened.

## [1.0.3] - 2026-12-26

### Changed
- More of our apps is now its own choice in the menu. It opens the list of all our apps.
- Credits is now called About this app. It still shows who made it.

## [1.0.2] - 2026-12-26

### Changed
- The read aloud button is now a letter A with sound waves, so it doesn’t look like a volume switch.

## [1.0.1] - 2026-12-26

### Changed
- Send someone a link to the app and the message now shows its picture, name and what it does.

## [1.0.0] - 2026-12-26

### Changed
- Spin the wheel to land on something fun or relaxing to do, and for how long.
- The wheel has one color slice for each of your activities, so it grows with your list.
- Give each activity one time, a few times to be surprised by, or no time at all.
- Add a photo and a reminder, so you know what it is and where to find it.
- A big countdown with a heads-up before time runs out.
- Tell the wheel how much time you have, inside or outside, and whether screens are okay.
- Plan my hour lines up a few activities to fill the time you have.
- The weather check can leave out outside activities when it’s wet, stormy or extreme.
- A Huzzah for new things, getting moving and breaks from screens, plus three little goals each week.
- My fun counts what you do and what you love.
- Six color themes, including Fantastic, with light, dark and high contrast.
