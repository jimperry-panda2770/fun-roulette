// The ONE file to change for every update: raise "version" and add a note at the TOP of the list.
// "main" is the one line people see when an update is ready. "items" is the full list, shown under What's new.
self.APP = {
  id: 'fun-roulette',
  name: 'Fun Roulette',
  version: '1.6.0',
  url: 'https://jimperry-panda2770.github.io/fun-roulette/',
  // The address that receives feedback. It adds feedback and votes, and gives back only the ideas chosen for the voting list.
  inbox: 'https://script.google.com/macros/s/AKfycbxWFeZYZ_jLXmRfDBljal0DpfrA0Yle0DkfC4VlBH9cVe7kCep90bylw1IdiAhgvQhCvg/exec',
  // The page that lists all the apps. The menu and About this app link to it.
  more: 'https://jimperry-panda2770.github.io/app-list/',
  notes: [
    { version: '1.6.0', date: 'January 1, 2027', main: 'Short messages stay off the buttons, and the walkthrough is easier to follow.', items: [
      'Short messages now find a place where they don’t cover a button. Tap one to close it, or have it read aloud.',
      'In the walkthrough, Back and Next stay in the same place, and an X closes it.'
    ] },
    { version: '1.5.1', date: 'December 31, 2026', main: 'Bringing back a backup is safer, and the largest words fit on small phones.', items: [
      'If a backup doesn’t fit on your phone, the app says so and changes nothing. Before, it could say Restored, and your earlier photos were gone.',
      'With the largest words on a small phone, the menu at the bottom works from Activities again.',
      'Words stay inside their buttons. Where there isn’t room side by side, buttons sit below each other.',
      'The time left stays inside its ring on small phones, and the round choices are easier to tap.'
    ] },
    { version: '1.5.0', date: 'December 30, 2026', main: 'Pick your usual in one tap, and find calmer things for a hard day.', items: [
      'My usual is a new button on the Spin screen. It skips the wheel when you already know what you want to do.',
      'It’s what you do most. To choose it yourself, open Activities, tap the three dots, then Make this my usual.',
      'Something calm is a new choice under Spin. It starts with your Relax activities, and you can mark any other one as calm.',
      'The app doesn’t save or send how you feel.'
    ] },
    { version: '1.4.0', date: 'December 30, 2026', main: 'Your phone’s Back button works, and Feedback is on every screen.', items: [
      'Your phone’s Back button closes what’s open, or goes back one screen. It asks first if you typed something. On the Spin screen, press it twice to leave.',
      'The Feedback speech bubble is on every screen and pop-up, even during setup. It opens on top, so nothing you typed is lost, and you can send another.',
      'Feedback can say which screen you were on, and include a picture of it. You see both first. Words and photos are covered in the picture.',
      'Light and dark is now System, Light or Dark. System follows your phone, the same as Like my phone did.',
      'The Spin screen fits better: with the largest text, on small phones, and with your phone on its side.',
      'The five rating stars always stay on one row.'
    ] },
    { version: '1.3.0', date: 'December 30, 2026', main: 'Vote on what comes next.', items: [
      'Vote on ideas, under More: give a thumbs up or a thumbs down to ideas for the app. You have only a few thumbs up, so pick the ones you want most.',
      'The same screen shows what’s planned and what’s already here. The list can change every Sunday.',
      'Votes send your thumbs and a random number for your phone, so each phone counts once. No name or email.'
    ] },
    { version: '1.2.0', date: 'December 29, 2026', main: 'Feedback has a plain Comment choice.', items: [
      'Under Feedback, choose Comment when it isn’t an idea, a problem or a question.'
    ] },
    { version: '1.1.1', date: 'December 29, 2026', main: 'A damaged save is no longer lost without a word.', items: [
      'If a save is ever damaged, a copy is put aside and a message tells you.',
      'The feedback screen and Help now say that feedback includes a random number for your phone. It always did, and it isn’t your name or email.'
    ] },
    { version: '1.1.0', date: 'December 26, 2026', main: 'A clear message shows while the app is working.', items: [
      'Adding a photo, checking the weather, backups and feedback show a message until they’re finished.',
      'A message covers the screen until it’s finished, so an extra tap can’t do anything by mistake. Then it tells you what happened.'
    ] },
    { version: '1.0.3', date: 'December 26, 2026', main: 'Our other apps are easier to find.', items: [
      'More of our apps is now its own choice in the menu. It opens the list of all our apps.',
      'Credits is now called About this app. It still shows who made it.'
    ] },
    { version: '1.0.2', date: 'December 26, 2026', main: 'A clearer read aloud button.', items: [
      'The read aloud button is now a letter A with sound waves, so it doesn\u2019t look like a volume switch.'
    ] },
    { version: '1.0.1', date: 'December 26, 2026', main: 'A picture shows when you share the app.', items: [
      'Send someone a link to the app and the message now shows its picture, name and what it does.'
    ] },
    { version: '1.0.0', date: 'December 26, 2026', main: 'The first version.', items: [
      'Spin the wheel to land on something fun or relaxing to do, and for how long.',
      'The wheel has one color slice for each of your activities, so it grows with your list.',
      'Give each activity one time, a few times to be surprised by, or no time at all.',
      'Add a photo and a reminder, so you know what it is and where to find it.',
      'A big countdown with a heads-up before time runs out.',
      'Tell the wheel how much time you have, inside or outside, and whether screens are okay.',
      'Plan my hour lines up a few activities to fill the time you have.',
      'The weather check can leave out outside activities when it\u2019s wet, stormy or extreme.',
      'A Huzzah for new things, getting moving and breaks from screens, plus three little goals each week.',
      'My fun counts what you do and what you love.',
      'Six color themes, including Fantastic, with light, dark and high contrast.'
    ] }
  ]
};
