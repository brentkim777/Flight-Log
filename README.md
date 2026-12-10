# Flight Log

A diary you write on your flight, replayed on theirs. It works offline after the first load.

## Put it online (free, GitHub Pages)
1. Create a **public** repository on github.com, for example `flight-log`.
2. Click "uploading an existing file" and drag in every file from this folder, then commit.
3. Go to Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`, and click Save.
4. After a minute or two the app is live at `https://YOUR-USERNAME.github.io/flight-log/`.

The repository only holds the app. Diary entries never leave the phones, so a public repo is fine.

## On each phone (with internet)
- Android (Chrome): open the link, then menu → "Add to Home screen" / "Install app".
- iPhone (Safari): open the link, then Share → "Add to Home Screen".
- Open it once from the new icon. After that it works in airplane mode.

## Using it
- **Him:** "I'm flying first: record". Tap Boarding / Wheels up / Landed as they happen and write entries any time. After landing: Send log → Share as a file (or Copy code).
- **Her:** "I'm getting the replay" → open the file or paste the code. On her flight, tap Boarding and Wheels up. His entries unlock at the same points in her flight. Under More she can enter her flight time so his messages stretch to fit a longer or shorter flight.
- **Test it first:** More → Practice run (1 minute = 1 hour).

## If you change a file later
Change `VERSION` in `sw.js` (for example to `flightlog-v2`) so phones pick up the new copy. Open the app twice to see the update.
