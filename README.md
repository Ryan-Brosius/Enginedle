# Enginedle

A daily guessing game for game devs and gamers: guess today's game from its **engine**, release year, genre, view, studio country, team size and price. Play at **https://ryanbrosius.com/Enginedle/**.

Yellow on Engine means the same engine family (Unreal 3 vs Unreal 4, Source vs Source 2). The look is a dark game-engine editor: a toolbar, an Inspector panel and a Console that heckles you.

It uses the same structure as [Determindle](https://ryanbrosius.com/Determindle/) and [ReZerodle](https://ryanbrosius.com/ReZerodle/). It's plain HTML/CSS/JS with no build step, hosted on GitHub Pages.

## Run locally
```
python -m http.server 5520
```

## Data
All data is hand-compiled facts in `js/data.js`: no screenshots, logos or box art. See `DATA-NOTES.md` for the rules and the entries to double-check. Puzzle #1 is 3 Dec 2026. Adding or removing games reshuffles future days, so do it in batches.

## Turning on ads (Ryan only)
Ads are **off**. They're set in one place for all of Ryan's games: `site-config.js` in the [games hub repo](https://github.com/Ryan-Brosius/webgames). While `adsenseClient` is empty there, `js/ads.js` loads nothing and shows no empty boxes. (`js/ads.js` also adds one anonymous +1 visit per browser per day for the hub's visitor counter.)
1. Apply for AdSense with the site `ryanbrosius.com` (AdSense approves whole domains, not paths).
2. While you wait for approval, AdSense asks you to add its verification snippet or an `ads.txt` file. **`ads.txt` must sit at the domain root**, so it goes in the `Ryan-Brosius.github.io` repo, not here.
3. Once approved, create one display ad unit (horizontal, responsive) in AdSense → Ads → By ad unit.
4. Put your publisher ID (`ca-pub-...`) in `adsenseClient` and the ad unit ID in `adSlots.belowGame` in `site-config.js` in the webgames repo, then commit and push that repo. Every game picks it up.
5. For EEA/UK visitors, turn on Google's consent message (AdSense → Privacy & messaging → European regulations). AdSense needs a privacy policy page before approval: re-add a simple one when signing up.

Keep it light: one slot below the board. Don't put ads over the board or in popups.
