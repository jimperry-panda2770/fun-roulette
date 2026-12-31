# How Fun Roulette works

General guides, such as branches, versions, publishing and recovery, are in [PWA-Template](https://github.com/jimperry-panda2770/PWA-Template/tree/main/docs). This page covers only what is particular to this app.

## What is saved, and where

Everything is on this device. There are no accounts and no copy anywhere else. **Only a backup file survives clearing the browser's data.**

| Name | Holds |
| --- | --- |
| `fun-roulette.data` | Everything people enter: activities, times done, what is off today, settings |
| `fun-roulette.damaged` | A copy of information that couldn't be read, so it isn't lost |
| `fun-roulette` (IndexedDB), `photos` | Small copies of photos, each under its activity's `id` |
| `fun-roulette.run` | The countdown that is going |
| `fun-roulette.plan` | The plan that is being done |
| `fun-roulette.sky` | The last weather, without the place. It counts for an hour |
| `fun-roulette.version` | The version last opened, to say "Updated to version X" once |
| `fun-roulette.stars`, `fun-roulette.phone`, `fun-roulette.outbox` | The last rating, a random number for this device, and feedback waiting to be sent |
| `fun-roulette.voter`, `fun-roulette.votes`, `fun-roulette.votes.draft`, `fun-roulette.votes.wait`, `fun-roulette.ideas` | Voting |

All our apps share one web address and one storage area, so the beginning of each name keeps them apart.

### The shape

```
{ v: 1, things, picks, seen, skip, settings }
```

- `things` holds activities: `id, name, kind, place, times, note, pic, paused, sample`, and sometimes `usual` and `calm`. `pic` says there is a photo.
- `picks` holds each time something was started: `id, thing, name, at, mins, like, kind, place, sample`. It keeps its own name, so it stays when the activity is removed.
- `skip` holds what is off until tomorrow, and for which day.
- `sample` marks the examples. Editing one makes it the person's own.
- `v` has always been 1. Nothing reads it yet.

### Changing it is high risk

There are no upgrade steps. Each time the app opens, `tidy()` in `app.js` checks each part and fills in what is missing. A part of an activity or a time done that it doesn't know is left out, and is gone at the next save. Before any change here:

1. Add a test that opens information saved by the published version, and see it fail.
2. Teach `tidy()` the new part. Keep reading the old one.
3. Compare every activity, time done and photo afterward, not just how many there are.

### Backups

A backup is one file with everything in `fun-roulette.data` and the photos. Bringing one back goes through `tidy()` too, and only JPEG photos are let in. It replaces what is on the device, after a yes. A countdown or plan that is going isn't in it.

## What leaves the device

| To | When | What is sent |
| --- | --- | --- |
| Open-Meteo | Only when someone turned on the weather check, at most once an hour | The place, rounded to one decimal, about 7 miles |
| The App Feedback script (Google) | When someone presses Send | Stars, kind, comment, the app's version, a random number for the device and one for the message. Which screen and settings, unless that is unticked. A picture with typed words and photos covered, only when it is ticked |
| The App Feedback script (Google) | When someone opens or sends Vote on ideas | To open it, only the app's name. To vote, the thumbs and a random number of their own |

The tests check all three. A new address needs Jim's approval, and goes in both `hosts` in `scripts/app-facts.js` and the policy in `index.html`.

## Offline use and updates

`sw.js` keeps a copy of the app under its version. A new version downloads in the background and waits for **Update now**. If the app is fully closed first, the update may finish then, and the app says so. A download that fails is dropped, and the old version keeps working.

Any change to a file people download needs a higher version. Otherwise it never reaches their devices.
