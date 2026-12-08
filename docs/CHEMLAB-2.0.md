# ChemLab 2.0 — Scientist & Lab Evolution (development candidate)

## Implemented
- Character selection, first-lab onboarding, reversible scientist selection.
- Eight cosmetic upgrade slots, five tiers each (32 purchases), five career ranks, existing earned coins.
- Lab scene changes with purchased coat, goggles, furniture, lighting, shelves, reactor, glassware and spectrometer.
- Daily seeded puzzle, UTC day rollover, seven-day bonus, separate special puzzle unlocked after each tenth completed main level, hidden layers.
- Reactor and spectrometer increase special challenge rewards by 5 coins per purchased tier.
- Existing formula missions, reaction data, atlas, equipment modules, liquid rendering and game save keys retained.
- Career is stored atomically in the existing core save and included in existing backup flow. Career transactions account for undo snapshots; challenge reward is claim-once.
- All 16 UI locales have new career strings. Native-speaker editorial review is still recommended.

## Run the preview
From repository root with Node 22+: npm run build:lab, then npm run dev -- --host 127.0.0.1 --port 4173.
Open http://127.0.0.1:4173/lab/ in a browser. Use a new browser profile for a fresh career.
The web preview is isolated on this branch and not deployed to public GitHub Pages.

## Verification
Local Node regression suite on HP: 179/179 including six career-specific cases. Windows CRLF was temporarily normalized for legacy VM tests, then original checkout bytes restored.
Browser QA: 390x844 real Chromium; onboarding, avatar switching, coin purchases, both challenges, persistence, no page errors; each of 16 locale hubs rendered. QA snapshots use synthetic local balances, not real player data.
Reproduce browser test: install Playwright in the test environment, run npx playwright install chromium, then node scripts/qa-career-browser.mjs. Optional PLAYWRIGHT_MODULE and CHROME_PATH allow external Playwright installation and browser.

## Release gate
This is a playable development candidate, not a signed or published 2.0 store release. Before release: premium character/scene asset and animation review, main-game physical-device QA including 1.x save migration and accessibility, native iOS and Android builds, all-language editorial/visual review, store version and build-number reconciliation, App Store/TestFlight and Play review. Advanced chain-reaction game mode, seasonal collections, analytics integration and social/game center are deferred; no SDK or data collection was added. No changes to the current production branch or store submission.
