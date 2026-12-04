# Rule Road: Passport Patrol

A browser game by Street Anomaly. Each town has one strange rule. Check each traveler, then let them in or say no.

Play: https://streetanomaly.pages.dev

- 20 towns, a daily challenge, and one- or two-player games.
- Choose the timer, number of travelers, hints, rule changes and text size.
- Works on phones, tablets and computers, and offline after the first visit.

`index.html` is the whole game. There is no build step. Cloudflare Pages deploys every push to `main`.

Run it with `python3 -m http.server 8765`, then open http://localhost:8765.

To add pictures, save them in `img/travelers/` or `img/towns/` and list them in `ART` in `index.html`.

All towns, characters and rules are fiction.
