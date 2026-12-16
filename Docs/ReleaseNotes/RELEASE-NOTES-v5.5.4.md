# Release Notes — v5.5.4 — Fresh Chalk

**NewTon DC Tournament Manager v5.5.4 — December 16, 2026**

---

## Overview

v5.5.3 redesigned the Chalker, and on some phones and tablets the redesign never showed up: they kept the old Chalker, even after reinstalling it. This release makes sure every Chalker, and every page of the website, picks up a new version, this one and every one after it. And from the first use of the new look: a smaller keypad, and installing the Chalker on an Android phone works again.

---

## The Chalker updates reliably

- **The Chalker’s address now gets the Chalker’s own server settings.** Opening the Chalker at `/chalker/` was handled by a stricter rule meant for the website’s other pages. That rule blocked the small piece of code that keeps an installed Chalker up to date, so a Chalker opened that way never learned about new versions.
- **The browser checks with the server before using its own copy.** Without instructions, a browser keeps its own copy of a page for as long as it sees fit, sometimes days. The Chalker now tells it to ask the server first. When nothing has changed the answer is tiny, so it costs nothing at the board.
- **The update code no longer depends on the server’s rules.** It moved into the Chalker’s own script, so it works on any server, however strict.
- **The Chalker keeps to its own offline copy.** When it updated, it also cleared the offline copies of any other app on the same website. Now it only clears its own.

**On a phone or tablet that still shows the old Chalker:** open it in the browser and reload the page once (pull down to refresh). From then on it updates by itself. Your match history is kept; there is no need to clear anything.

---

## The whole website too

- **Every page checks for new files.** The same “ask the server first” rule now covers the whole site, the Tournament Manager’s own scripts and styles included. After a release, nobody runs a mix of old and new files for days.
- **The landing page’s new pictures arrive at once.** The brighter dartboard and the new Chalker screenshots from v5.5.3 got new addresses, so a phone that kept the old ones fetches the new ones straight away, and so do link previews on other sites.

---

## A smaller keypad

In use, the new keypad turned out simply too big, on a phone as well as on a tablet. The keys are smaller now (44 pixels tall on a phone, 52 on a tablet), still full width and easy to hit, and the room goes to the chalkboard: about one more row for the players to read.

---

## Installing on Android

- **Chrome’s toolbar stays.** On an Android phone, Chrome could hide its toolbar while you scored, with no way to bring it back, so its menu (and its Install option) was out of reach. The Chalker now only scrolls its own chalkboard, never the page, and the toolbar stays where it is.
- **The Install banner comes back.** Once the Chalker had been installed, its Install banner never showed again, even after the app was removed. Now only tapping the banner’s ✕ hides it, for 30 days.

---

## If you host it yourself

The fix is in the Docker image’s web server settings, so pulling v5.5.4 is all it takes. If you serve NewTon through your own web server instead, give its files a `Cache-Control: no-cache` header (at least everything under `/chalker/`), and if a reverse proxy sits in front, keep its asset caching off.

---

## Files Changed

- `docker/nginx-http.conf`, `docker/nginx-ssl.conf` — the Chalker’s settings for `/chalker/` itself, and `no-cache` for the whole site
- `chalker/index.html`, `chalker/js/chalker.js` — the update code moved into the Chalker’s script, the chalkboard scrolls on its own, the Install banner
- `chalker/styles/chalker.css` — the smaller keypad
- `chalker/sw.js` — clears only its own old offline copies
- `i-ching/sw.js` — the same for the other app on newtondarts.com
- `landing.html`, `landing-page.php`, `design-system.html` — new addresses for the files the landing page changed
- `releases/README.md` — the release checklist for the Chalker’s updates

---

## Migration

No migration required. Fully compatible with all existing tournament data, Chalker matches and match history. Nothing stored has changed.

This release moves `:latest` forward to v5.5.4. Installed Chalker apps refresh on their next online launch; one that still shows the old look needs a single reload.

---

*NewTon DC Tournament Manager v5.5.4 — Fresh Chalk*
