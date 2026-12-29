# alexgames.net

Marketing site for **AlexGames** — a hub page plus one page per game.
Doubles as the App Store **Support URL** and hosts the **Privacy Policy**.

## Contents
```
index.html            AlexGames hub — masthead, featured carousel, one card per game
starbob.html          Starbob game page
starfighter.html      Starfighter-SGL-MK3 game page
auxano.html           The Auxano Project game page (in development; announced on the hub)
privacy-policy.html   Privacy policy, covers all games (App Store requires a public URL)
styles.css            Site styles (dark arcade theme), shared by every page
stars.js              Twinkling starfield background (reduced-motion aware)
carousel.js           Hub carousel: auto-advance, arrows, dots. ENHANCEMENT ONLY —
                      the scroller itself is CSS scroll-snap and works without it
assets/               Label icons + game art
  icon-512.png        AlexGames label mark (A/G buttons) — favicon, hub hero
  icon-192.png        Same mark at 192px — header brand, small favicon
  apple-touch-icon.png Same mark at 180px
  starbob-icon-512.png Starbob's app icon, kept for reference (not currently used)
  title-v.png         Starbob hero art (portrait)
  title-h.jpg         Starbob landscape art (social/OG card)
  screens/            Starbob gameplay frames
  auxano/             The Auxano Project: title-v.png (poster), title-h.png (banner / OG card), screens/01–06.png
  starfighter/        Starfighter-SGL-MK3 art
    title-v.png       Hero art (portrait) + hub card image
    title-h.png       Landscape art (social/OG card)
    screens/          01.png … 06.png, one per boss, 800x448 (the playfield at 2x)
    clips/            Four looping MP4s + poster JPGs for the "In motion" section
```

**Watch the repo size.** `assets/starfighter/clips/` is ~13MB and is the only part
of this site that can grow dangerously. GitHub Pages has a soft ~1GB repo limit and
a 100MB per-file cap; video is the thing that gets you there. Compress hard, keep
clips short, and ask whether a fifth one earns its place.

## Preview locally
Any static file server works, e.g.:
```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Deploy (self-contained static site)
No build step — upload the folder as-is.

- **Cloudflare Pages** — connect the repo (or drag-drop the folder). Build command: *none*. Output directory: `/`.
- **Netlify** — drag the folder onto the dashboard, or `netlify deploy --dir=.`.
- **GitHub Pages** — push to a repo, enable Pages on the branch root.

Point `alexgames.net` at the host and you're live.

## The label mark
`assets/icon-*.png` is the AlexGames logo — a zoomed, tilted gamepad corner with
gold **A** and red **G** buttons. Source generations live in `art-src/logo/`
(`alexgames-logo-v3-2.png` is the one in use); `art-src/` is working art and is
not needed to serve the site. The mark is deliberately two-coloured so the buttons
stay distinguishable at favicon size, where the letters stop being legible.

## The hub's featured carousel

`index.html` opens with a compact masthead and a three-slide carousel. It replaced a
full-screen label hero in 2026-12 — a 512px mark, a wordmark, a tagline and a
paragraph that pushed the first game 2000px down a 1440x900 laptop screen. Nobody
arrives at a label's page to read the label.

**The scroller is CSS, not JavaScript.** `.car-track` is a flex row with
`scroll-snap-type: x mandatory`, so swipe, trackpad, keyboard and the scrollbar all
work with `carousel.js` absent. The script only adds auto-advance (7s, pausing on
hover, focus, pointer-down and a hidden tab, and off entirely under
`prefers-reduced-motion`), the arrows and the dots — which is why those ship with
`hidden` in the HTML and are revealed by the script. A control that does nothing
because a script failed to load is worse than no control at all.

**To add or reorder a slide:** copy an `<article class="car-slide">` block. Nothing
else needs touching — the dots are generated from the slides and the `aria-label`
on each slide is what the dot announces, so keep its "N of M" current.

### Three layout traps, all found by measuring rather than looking

Each of these rendered plausibly in a screenshot and was wrong.

- **`aspect-ratio` on a *stretched* grid item computes the WIDTH from the row
  height.** The art came out 615px wide in a 548px column and spilled under the
  text. `.car-art` uses `align-self:center`, which makes the width definite (the
  column) and the height derived.
- **An in-flow `<img>` with `height:100%` in an indefinite-height box falls back to
  its INTRINSIC height.** Starbob's 556x1024 portrait poster made its slide 1009px
  tall and, because the track is one flex row, dragged the other two with it. The
  art is `position:absolute; inset:0` so it contributes no height at all.
- **A `z-index` added for one reason breaks something else.** `.car-body` carries
  `z-index:1` to keep art off the words; that also put it over the arrows, and the
  next arrow's clicks landed on the slide instead. `.car-nav` needs `z-index:3`.

The lesson is the method, not the three facts: open the page in a headless browser
and print `getBoundingClientRect()` for the boxes you think you understand.

## Adding a game
1. Copy an existing game page (`starbob.html`) to `<game>.html` and rewrite the copy.
2. Drop its art in `assets/<game>/`.
3. Add a `.game-card` block to the `.game-grid` in `index.html`.
4. Add an `<article class="car-slide">` to the carousel, and renumber the
   `aria-label="N of M"` on every slide.
5. Name the game in `privacy-policy.html` if it stores anything.

## Before you ship
- **Google Play link:** `starbob.html`'s Play badge is a non-clickable
  `.googleplay.is-soon` span, because `org.alexgames.starbob` is not published on
  Play yet. Once it is, make it an `<a href>` — the URL is deterministic from the
  package name: `https://play.google.com/store/apps/details?id=org.alexgames.starbob`
- **Store badge artwork:** both badges are hand-drawn inline SVG matching the site
  style. Apple and Google both require their *official* badge artwork in shipped
  marketing — swap these for the official assets before any paid promotion.
- **Privacy policy:** carries a `TODO(legal)` on the Google Play Games paragraph —
  confirm it once the Android builds exist.
- **URLs for App Store Connect** (per game, so support lands on the right page):
  - Starbob Support URL → `https://alexgames.net/starbob.html`
  - Starfighter Support URL → `https://alexgames.net/starfighter.html`
  - Privacy Policy URL → `https://alexgames.net/privacy-policy.html`

## Platforms
- **Starbob** — **out now on the App Store**, $0.99, Apple ID `6790853192`
  (`https://apps.apple.com/app/id6790853192`, bundle `org.alexgames.starbob`,
  released 2026-08-06). Android not published yet.
  Tip: `curl -s "https://itunes.apple.com/lookup?bundleId=org.alexgames.starbob"`
  confirms live status and the store URL without opening a browser.
- **Starfighter SGL MK-3** — **submitted to the App Store 2026-12-28** (v1.0, build
  21), awaiting review, with the Full Campaign in-app purchase and a Game Center
  leaderboard in the same submission. The site says "Coming soon" and should stay
  that way until it is actually approved. Being sold on the stores, so the site no
  longer links the browser build; it still runs at
  `https://starfighter-sgl-mk3.alexgames.net` for anyone with the direct link, but
  don't re-add it to the pages.
- **The Auxano Project** — in development, playable at `auxano.alexgames.net`.

## Where the Starfighter media comes from
Neither the stills nor the clips are hand-captured. Both are made from the running
game in the Starfighter repo (`/Users/alex/Desktop/Claude/Code/Starfighter-SGL-MK3`):

- `tools/store-shots.js` drives the game headlessly and takes the screenshot set.
  The site's six are the 800x448 pass — an exact 2x of the 400x224 playfield, so no
  resampling is needed and the pixel art stays crisp.
- `tools/clip-capture.js` records the clips frame by frame.
- `marketing/README.md` there carries the full recipe and the capture traps.

This matters because the first set of site screenshots went stale: they were
hand-made in 2026-08, showed bosses that no longer exist and three stages when there
are nine, and nobody could remake them without redoing the afternoon. Anything on
this site that pictures a game should be reproducible by a command.

The one external dependency is the *Press Start 2P* webfont from Google Fonts (used
sparingly for headings). It degrades gracefully to a monospace fallback if blocked.
