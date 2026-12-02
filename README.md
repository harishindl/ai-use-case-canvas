# AI Use Case Canvas

Score and prioritise AI use cases in minutes – by **business value, feasibility, data readiness and risk** – with an **EU AI Act** risk-tier quick check and a priority matrix.

[![Version](https://img.shields.io/badge/version-1.0.0-0a8f86)](CHANGELOG.md) [![License: MIT](https://img.shields.io/badge/license-MIT-0d1321)](LICENSE) ![PWA](https://img.shields.io/badge/PWA-installable-5b4bdb) ![No dependencies](https://img.shields.io/badge/dependencies-none-0a8f86)

**▶ Open the app:** https://harishindl.github.io/ai-use-case-canvas/

![AI Use Case Canvas demo](docs/demo.gif)

## Why
Many AI pilots stay pilots: use cases are chosen by enthusiasm instead of value, data and risk. This canvas gives AI managers, product owners and transformation teams one shared, transparent way to decide what to build first.

## Features
- Rate each use case 1–5 on value, feasibility, data readiness and risk
- Adjustable weights → score 0–100 and a recommended next step (quick win, strategic bet, fix data first, park …)
- EU AI Act tier per use case (minimal, limited, high, prohibited) with guidance and a human-in-the-loop flag
- Priority matrix (value × feasibility, bubble size = data readiness, colour = risk tier)
- Export as Markdown table, CSV or JSON; import JSON
- Example set included

## Privacy
Everything runs in your browser. No server, no tracking, no data leaves your device – the state is kept in `localStorage` only.

## Install as an app
Open the link above in Chrome or Edge and click **⤓ Install app** (or the install icon in the address bar). On iPhone/iPad: Safari → Share → *Add to Home Screen*. The app then opens in its own window and works offline.

## Run locally
No build step and no dependencies – plain HTML, CSS and JavaScript.
```bash
git clone https://github.com/harishindl/ai-use-case-canvas.git
cd ai-use-case-canvas
python3 -m http.server 8000   # then open http://localhost:8000
```
Opening `index.html` directly also works (offline mode needs a web server).

## Project structure
```
ai-use-case-canvas/
├── index.html              # app shell and layout
├── css/styles.css          # design system
├── js/scoring.js           # scoring model, EU AI Act tiers, next-step logic
├── js/app.js               # state, rendering, matrix, exports, PWA install
├── manifest.webmanifest    # installable app metadata
├── sw.js                   # offline support (service worker)
├── assets/icons/           # app icons (SVG, 192, 512, maskable)
└── docs/                   # screenshot and demo
```

## Disclaimer
The EU AI Act tiers are a first orientation, not legal advice.

## Also by me
- [PM Pocket Kit](https://harishindl.github.io/pm-pocket-kit/) – risk register, EVM, RACI and stakeholder map

## Contributing
Ideas and pull requests are welcome – see [CONTRIBUTING.md](CONTRIBUTING.md).

## License
MIT © 2026 Harish Thotli
