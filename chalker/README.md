# Chalker

A mobile-first darts scoring app designed for quick, reliable match tracking.

**Live version:** [darts.skrodahl.net/chalker](https://darts.skrodahl.net/chalker/)

## Install as App

Chalker is a **Progressive Web App (PWA)** - install it on your phone or tablet for the best experience:

1. Visit [darts.skrodahl.net/chalker](https://darts.skrodahl.net/chalker/) in Safari (iOS) or Chrome (Android)
2. Tap "Add to Home Screen"
3. Launch from your home screen like a native app

Once installed, Chalker works **completely offline** with no internet required.

## Features

### Scoreboard and Chalkboard
- A scoreboard band with both players: the thrower's card lit, each with the match average and legs won
- Traditional darts chalkboard layout, readable from the oche
- Tons circled, the colour climbing with the score: 100 a dark ring, 140 a gold ring, 180 a solid red circle
- A compact keypad with large touch targets for the person scoring

### Crash-Proof Persistence
- Match survives page reload, app restart, or phone reboot
- Settings remembered between sessions
- Full match history stored locally (up to 1000 matches)

### Flexible Match Setup
- Starting scores: 101 to 1001, or a custom score
- Best-of format: 1 to 21 legs
- Configurable max rounds with tiebreak

### Score Editing
- Tap any score to edit
- Delete last visit by submitting empty edit
- Validation prevents invalid game states

### Match Statistics
- Live stats during play
- Tons, 140+, 180s tracking
- Short legs and high checkouts
- First 9 and match averages
- Leg-by-leg scoresheets

### Visual Cues
- Tiebreak warning gradient on final rounds
- Active player highlighting, and a "1st" tag for who started the leg
- Checkout prompts with dart count

## Quick Start

1. Tap **New** (top left) to configure a match
2. Enter player names and settings
3. Start scoring - tap numbers, then **OK**
4. On checkout, select darts used
5. View stats anytime with **Stats** (top right)
6. Browse past matches with **History** (top right)

## Technical

- Pure HTML, CSS, JavaScript - no frameworks
- IndexedDB for persistent storage
- Service Worker for offline capability
- No server or internet connection needed

---

Part of [NewTon DC Tournament Manager](../README.md)
