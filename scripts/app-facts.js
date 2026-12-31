'use strict';
/* What is different about Fun Roulette, so the shared checks fit it. Each line is a decision, with its reason.
   Changing one changes what the checks allow, so say why in the pull request. */
module.exports = {
  // Every outside address the app may contact. It must match the policy in index.html exactly.
  // The weather, only when someone turns it on. Feedback and voting use Apps Script, which answers from a second address.
  hosts: ['https://api.open-meteo.com', 'https://script.google.com', 'https://script.googleusercontent.com'],
  // Where code may come from. Only the app itself.
  scripts: ["'self'"],
  // The app sets a few colors and places with style="…", such as each theme's sample. Scripts are still never allowed inline.
  inlineStyles: true,
  // The page itself has no styles in it.
  pageStyles: false,
  // Used by the phone only while installing, when there is a signal.
  notOffline: ['icon-maskable-512.png'],
  // Nothing here is other people's code.
  others: [],
  // Every note has a main line.
  noMainUpTo: ''
};
