# Release Notes — v5.5.3 — You Know the Score

**NewTon DC Tournament Manager v5.5.3 — December 16, 2026**

---

## Overview

The Chalker is the screen people actually look at on a darts night: propped up on a tablet next to the board, read by two players from the oche and worked by a third person with a thumb. Its look was over a year old, and it showed: at our own club it felt clunky, and the circles around the tons had never quite worked.

This release gives the whole Chalker a new look, from the scoring screen to every dialog, Stats, Match complete and History. **It works exactly as before:** the same flows, the same buttons in the same order, the same QR codes, the same saved matches. It was designed for tablets in portrait first, and it works just as well on a phone.

---

## The Chalker, redesigned

One idea runs through it: the scoreboard and the chalkboard are for the players at the oche, read from a few metres away; the keypad is for the person scoring, and only needs to be big enough to hit.

- **A scoreboard, not a header.** The two players sit in a dark band as cards. The player to throw lights up with an orange border and a soft glow, the score in white; the other steps back. Names are in the club’s own typeface and end in “…” instead of wrapping.
- **The match score you can read across the room.** Each card shows legs won as a counter, like a TV scoreboard, and the three-dart average for the match so far. “Leg 2 of 5” sits at the top, right in the middle on a tablet.
- **Who started the leg** gets a small “1st” tag on their card, instead of a green name.
- **One circle for every ton.** 100 and up gets the traditional ring, and its colour climbs with the score: a dark ring for 100, a gold ring for 140, and a solid red circle with white figures for the 180. The ring is drawn by the cell itself, so it never wraps, clips or makes a row taller.
- **A quieter chalkboard.** The same five columns, with fine lines instead of a grid, To go bold and dark, Scored lighter, and the darts count as a light spine down the middle. The last three rounds before a tie-break still shade in. The score being typed sits in its own cell, framed in orange with a caret.
- **A keypad that stays out of the way.** Clear digits on white keys that sink a little when pressed, delete as a grey key with the ⌫ symbol, and OK as the one dark button. On a tablet it is more compact than before, which leaves more of the screen for the board.
- **New, Stats and History moved to the top.** They used to sit right above the digits, where a slip from the 1 could land on New in the middle of a match. Now they are in the top bar, away from the keys.
- **Lane and referee** show under the cards when the match came from the tournament, and disappear when there are none.

---

## Every screen in the same family

- **Dialogs** rise from the bottom on a phone and sit as a card in the middle of a tablet.
- **Checkout** names the player and the score (“Johan Berg, 90”) and asks how many darts it took, with three big answers.
- **New match** puts Rematch first and says what it repeats (the players, the starting score, the best of), with QR and Network side by side under “From the tournament”.
- **Match setup** has the common starting scores and best-ofs as buttons, one tap each, with Custom and More for anything else.
- **Starting player** shows the two names as big buttons, with Random underneath.
- **Stats, Match complete and History details** share one layout: the names either side of the score, the winner marked, then the numbers in three groups (Averages, Scoring, Finishing), with the better of the two values in bold and marked with an orange dot.
- **Every leg** is a card with its own small chalkboard, the same circles, a “1st” tag, and badges for a short leg (with its darts), a tie-break, or a leg still in progress. A checkout shows as “✓ 2”: done, in two darts.
- **History** is grouped by day (Today, Yesterday, then the date), with the winner in bold and the result large.

---

## Two Chalker fixes

- **Rematch after a finished match.** New offered Rematch only during a match and hid it once the match was over, which is exactly when a rematch is wanted. Now it is there after a finished match too.
- **The tie-break question comes back after a correction.** When both players reach the maximum rounds, the Chalker asks who won the tie-break. Cancel lets the scorer correct a score first, but after the correction the question never came back, and a full board had nowhere to go. Now a correction that still leaves both players at the limit asks again.

---

## The landing page

- **New Chalker screenshots** on the landing page and in its share image, in the new look.
- **The dartboard behind the hero is a little brighter.** It is still a dark background, but you can now make out the segments.

---

## NewTon DC club-specific changes

- **The season final’s cups are drawn with the A and D group winners in one half and B and C in the other:** A1 v B2, D1 v C2, C1 v D2, B1 v A2, and the B cup the same with the 3rd and 4th places. The groups are seeded, so A and B hold the two strongest players; now they can only meet in the final. Pointed out by the winner of the first season final. Only the club’s own installation has the season final, so nothing changes anywhere else.

---

## Files Changed

- `chalker/index.html`, `chalker/styles/chalker.css`, `chalker/js/chalker.js` — the redesign and the two fixes
- `chalker/fonts/Insignia-Regular.otf` (new), `chalker/sw.js`, `chalker/manifest.json` — the club’s typeface in the Chalker, offline cache, theme colour
- `chalker/README.md`, `userguide.html`, `Docs/CHALKER-PERSISTENCE.md` — the new layout described
- `Screenshots/chalker-scoreboard.jpg`, `Screenshots/th-chalker-scoreboard.jpg`, `Screenshots/newton-share.png`, `css/home.css` — the landing page
- `js/groups.js`, `js/bracket-rendering.js`, `js/results-config.js`, `js/clean-match-progression.js` (comment), `Docs/SEASON-FINAL.md` — the season final’s cup order
- `Docs/mockups/chalker-redesign.html` (new) — the design the redesign was built from

---

## Migration

No migration required. Fully compatible with all existing tournament data, Chalker matches and match history. Nothing stored has changed: a match in progress on a Chalker carries on in the new look.

This release moves `:latest` forward to v5.5.3. Installed Chalker apps refresh automatically on their next online launch.

---

*NewTon DC Tournament Manager v5.5.3 — You Know the Score*
