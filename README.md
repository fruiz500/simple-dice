# Simple Dice

A fast, vibrant dice roller, shuffler, and deck drawer for phones (and desktops), part of the
[Simple Apps](https://simple-apps.org) family. Plain HTML/JS, no build step, no external
libraries, works offline, and can be installed to the Home Screen.

## Features

- **Single**: roll one value at a time from any range, or roll several dice (or coins) and add them up (1–100). With coins, Heads = 0 and Tails = 1, so the total is the number of tails.
- **Shuffle All**: put the whole range in random order, with a Copy List button.
- **Custom dice**: type your own faces, one per line (2 to 100, emoji work). Works in Single (several dice are listed), Deck and Shuffle All, and with loaded odds. Your list is remembered.
- **Bingo**: a 75-ball (American, B I N G O) or 90-ball (British) setup. Starts in Deck mode, so each ball comes up once.
- **Loaded odds**: for numeric ranges and coins in Single mode (up to 100 outcomes), type one probability per outcome in its own box (decimals, fractions like 1/3, or percentages). The total must be 1 or 100%.
- **Deck**: draw values one by one without repeats until the range is used up.
- **Presets**: Coin, d4, d6, d8, d10, d12, d20, d100, Hex (0–F), A–Z, and **Cards** with a deck list: Standard 52, Spanish 40 and 48 (Oros, Copas, Espadas, Bastos), Italian 40 (Denari, Coppe, Spade, Bastoni), Piquet/Skat 32, Jass/Durak 36, Euchre 24, Pinochle 48, Canasta 108 (4 jokers included) and Blackjack shoes of 2, 6 or 8 decks, optionally with 2 jokers where it makes sense. **Roulette** has a European (0–36) or American (0, 00, 1–36) wheel, showing each pocket's color, odd/even and low/high. The deck choice is remembered. To add a deck, add an entry to `CARD_DECKS` (and its key to `DECK_GROUPS`) in `index.html`.
- **History**: tap a shuffle in the history strip to reopen it (and copy it) later in the session.
- **Optional seed**: the same seed and range always give the same sequence.
- **Security**: RFC 8439 ChaCha20 rekeyed on every draw from a SHA-256 hash of operating-system
  randomness (`crypto.getRandomValues`) mixed with touch and key timing, which is collected
  automatically. Rejection sampling (no modulo bias) and Fisher–Yates shuffles.
- Two themes (Neon, the default, and Light), sound and animation toggles (remembered between visits).

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole app (HTML, CSS, JS) |
| `sw.js` | Service worker for offline use and updates |
| `manifest.json` | Install metadata (name, colors, icons) |
| `icons/` | SVG icon plus PNGs for Android, iOS, and maskable icons |
| `LICENSE` | GNU GPL v3 |

## Deploying to a web server

1. Upload the contents of this folder (not the folder itself) to the site root, for example
   `dice.simple-apps.org/`. Keep the `icons/` subfolder.
2. It must be served over **https** (or `localhost`) for offline use and installation to work.
3. If the host has a cache (e.g., SiteGround Dynamic Cache), flush it after uploading.

### Publishing an update

Change the version in **both** places, then upload:

- `sw.js`: `const CACHE_NAME = 'simple-dice-v1.16';`
- `index.html`: the `Simple Dice v1.16` line in the Help footer.

Installed copies download the new files in the background and show them on the next launch.

## Putting it on GitHub

```bash
cd simple-dice
git init
git add .
git commit -m "Simple Dice 1.16"
git branch -M main
git remote add origin https://github.com/<your-account>/simple-dice.git
git push -u origin main
```

To serve it from GitHub Pages instead, enable **Settings → Pages → Deploy from branch → main / root**.

## Testing locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## License

Copyright © 2026 Francisco Ruiz.
Released under the GNU General Public License v3.0 or later (GPL-3.0-or-later). See `LICENSE`.
