# ChemLab full-game multilingual localization QA — 2026-11-29

## Scope and architecture

The game supports 16 selectable languages: Ukrainian (original), English, Spanish, Brazilian Portuguese, Hindi, Indonesian, Turkish, Japanese, Korean, German, French, Arabic (RTL), Thai, Vietnamese, Simplified Chinese, and Russian.

- Static, bundled, language-specific dictionaries translate **1,205 source strings** per target language: 1,097 user-interface, chemistry, quest and city/story fragments, plus 108 additional element-name keys. All **118 chemical elements** have translated display names.
- Fifteen JSON dictionaries under dist/i18n and dist/lab/i18n provide **18,075** translated string entries. All are available without an internet connection via app-bundled resources and service-worker caching.
- Translation was machine-assisted at build time, with technical and English glossary corrections. **The game never calls an online translator while running**, and saved progress is not transmitted.
- The localization script handles dynamic counters, science notation, text nodes, settings values, aria labels, placeholders and attributes. The original Ukrainian is retained.

## Scientific safety

- Element symbols, atomic order, chemistry equations and PubChem facts remain unchanged.
- English names for all 118 chemical elements are taken verbatim from the reviewed PubChem-based game data.
- All 12 mission compounds and the original oxidation/valence constraints remain supported by game tests.
- Catalog validators protect NaCl, H₂O, CO₂, NH₃, SiO₂, FeO, Fe₂O₃, ionic charges and Roman-numeral valences from translation damage.
- Game logic never reads translated text to decide a chemical reaction or a player reward.

## Automated QA evidence

- 173 / 173 deterministic Node tests PASS.
- 16 / 16 languages on iPhone-size laboratory artifact screens PASS.
- 80 / 80 lab modals across 16 languages PASS: upgrades, daily quests, reactor, periodic table, settings.
- 6 / 6 full-game main/city smoke locales (English, Spanish, French, Arabic, Japanese, Russian): no untranslated Ukrainian UI in tested scenes.
- Arabic right-to-left UI preserves left-to-right formulas and lab geometry.
- Chrome mobile offline reload, isolated saves and no JavaScript errors: PASS.
- New GitHub multilingual QA workflow runs Node and real Chromium, including city-free offline tests.

## Release notes and remaining editorial review

- These are **machine-assisted translations with targeted technical corrections**, not individually certified professional translations in every language. Native-speaker review of long science lessons and culturally specific story phrasing is recommended before marketing them as fully editorially certified.
- TestFlight 1.2.1 (509) does not include the new full localization. A new signed internal build should be uploaded only from the merged, tested commit. A real iPhone acceptance test remains required.
- The standalone privacy policy is a legal document and needs reviewed legal translation before claiming multilingual legal coverage.
- No public App Store or Google Play submission occurs in this QA task; installed saves and player progression are preserved.
