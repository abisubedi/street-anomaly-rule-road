```
# Rule Road 🛂

&gt; **A browser game from Street Anomaly.** Every town has one strange rule.

Live one day by the rule, find the catch, and collect passport stamps along the way.

🎮 **Play Live:** [streetanomaly.pages.dev](https://streetanomaly.pages.dev)

---

## 🌟 Highlights

- **The Anomaly Passport:** Travel through towns from the *"In This Town…"* series, each enforcing one absurd local regulation (e.g., *Leashville*, *Hatboro*, *Monarch Peak*).
- **Interactive Inspection Loop:** Screen travelers in real time—tap to inspect suspicious luggage, uncover disguises, and stamp passports with **APPROVED** or **DENIED**.
- **Multiple Game Modes:**
  - 🧸 **Junior Patrol:** Relaxed inspection with 3 hearts, interactive hints, and no timer pressure.
  - ⚡ **Border Rush:** Fast-paced adrenaline rush with a countdown fuse and streak combo multipliers.
  - 📅 **Daily Shift:** A synchronized daily rule challenge to compare scores with friends.
- **Collectible Sticker Book:** Complete shifts to unlock unique illustrated town stamps in your permanent passport.

---

## 🛠️ Architecture &amp; Tech Stack

Designed to be ultra-lightweight, zero-latency, and playable anywhere:

- **Zero Build Step:** Built entirely in static, vanilla HTML5, CSS3, and modern JavaScript (`index.html`).
- **Procedural Web Audio:** All sound effects (ink stamps, scan pops, chimes, and buzzers) are synthesized on the fly via the native Web Audio API—no external audio files to download.
- **Mobile First &amp; PWA Ready:** Locked to `100dvh` with safe-area padding, swipe gestures (Left to Reject, Right to Admit), and offline caching via Service Worker (`sw.js`).
- **Instant Deployment:** Automatically deployed by **Cloudflare Pages** from the `main` branch on every push.

---

## 🚀 Running Locally

No `npm install`, dependencies, or build tools required:

```bash
# Clone the repository
git clone [suspicious link removed]
cd street-anomaly-rule-road

# Open directly in any modern browser
open index.html

```

---

## ⚖️ Disclaimer

All towns, characters, and local regulations depicted in this game are entirely works of fiction. Any conceptual takeaways are general narrative ideas and do not constitute financial, legal, or professional advice.
