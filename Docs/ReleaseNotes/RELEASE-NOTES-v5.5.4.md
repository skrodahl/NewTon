# Release Notes — v5.5.4 — Fresh Chalk

**NewTon DC Tournament Manager v5.5.4 — December 16, 2026**

---

## Overview

v5.5.3 redesigned the Chalker, and on some phones and tablets the redesign never showed up: they kept the old Chalker, even after reinstalling it. This release makes sure every Chalker picks up a new version, this one and every one after it. If you saw the new look already, nothing changes for you.

---

## The Chalker updates reliably

- **The Chalker’s address now gets the Chalker’s own server settings.** Opening the Chalker at `/chalker/` was handled by a stricter rule meant for the website’s other pages. That rule blocked the small piece of code that keeps an installed Chalker up to date, so a Chalker opened that way never learned about new versions.
- **The browser checks with the server before using its own copy.** Without instructions, a browser keeps its own copy of a page for as long as it sees fit, sometimes days. The Chalker now tells it to ask the server first. When nothing has changed the answer is tiny, so it costs nothing at the board.
- **The update code no longer depends on the server’s rules.** It moved into the Chalker’s own script, so it works on any server, however strict.
- **The Chalker keeps to its own offline copy.** When it updated, it also cleared the offline copies of any other app on the same website. Now it only clears its own.

**On a phone or tablet that still shows the old Chalker:** open it in the browser and reload the page once (pull down to refresh). From then on it updates by itself. Your match history is kept; there is no need to clear anything.

---

## If you host it yourself

The fix is in the Docker image’s web server settings, so pulling v5.5.4 is all it takes. If you serve NewTon through your own web server instead, give `/chalker/` a `Cache-Control: no-cache` header, and if a reverse proxy sits in front, keep its asset caching off for the Chalker.

---

## Files Changed

- `docker/nginx-http.conf`, `docker/nginx-ssl.conf` — the Chalker’s settings for `/chalker/` itself, and `no-cache`
- `chalker/index.html`, `chalker/js/chalker.js` — the update code moved into the Chalker’s script
- `chalker/sw.js` — clears only its own old offline copies
- `releases/README.md` — the release checklist for the Chalker’s updates

---

## Migration

No migration required. Fully compatible with all existing tournament data, Chalker matches and match history. Nothing stored has changed.

This release moves `:latest` forward to v5.5.4. Installed Chalker apps refresh on their next online launch; one that still shows the old look needs a single reload.

---

*NewTon DC Tournament Manager v5.5.4 — Fresh Chalk*
