# ChemLab — Scientific Accuracy & Pre-Release QA (2026-11-29)

## Evidence and scope

- Compared the game periodic dataset against NIH **PubChem Periodic Table** CSV (downloaded live on 2026-11-29): **118 elements × 7 fields = 826 exact matches**, **0 discrepancies**. Fields: atomic number, English element name, atomic mass value, *listed* oxidation states, standard state, family/group and electron configuration.
- PubChem reference: https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV
- IUPAC FAIR Chemistry Cookbook usage: https://iupac.github.io/WFChemCookbook/datasources/pubchem_ptable.html
- IUPAC atomic weight context: https://iupac.qmul.ac.uk/AtWt/index.html
- IUPAC oxidation state definition: https://goldbook.iupac.org/terms/view/O04365
- IUPAC valence context: https://www.degruyterbrill.com/document/doi/10.1515/pac-2023-0402/html

## Important chemistry distinctions

1. **Oxidation state is not valence**. PubChem reports oxidation states, not a universal valence for each element. The element card now labels PubChem's values as *source-listed and potentially incomplete*. School-level valence is presented only as a specific example tied to a named compound, with an ionic-bond qualifier where necessary.
2. **Nh (nihonium, 113)** has no oxidation states listed by the current PubChem CSV. We do not invent one.
3. **Xe (xenon, 54)** is listed as 0 by the PubChem table, but forms xenon fluorides such as XeF₂ (+2). Consequently, a list of listed states must not be treated as exhaustive. Background: https://chemed.chem.purdue.edu/genchem/topicreview/bp/ch10/raregas.php
4. The values for synthetic radioactive elements can be predicted or isotope-specific, not standard terrestrial atomic weights; readers are warned accordingly.

## Quest and reactor checks

- All **12** quest formulas have formula atom-count validation and oxidation-state neutrality tests, including **NaCl, H₂O, CO₂, NH₃, SiO₂, O₂, MgO, H₂, FeO, SO₂, N₂, O₃**.
- All **five real chemical equations** shown in the reactor now have atom-conservation tests. The `Na + Cl` lookup was broken because of symbol-order normalization; now both input orders return the scientific `2Na + Cl₂ → 2NaCl` equation.
- `NaCl` is an ionic **1:1 formula unit**, not a discrete molecule of the solid: https://pubchem.ncbi.nlm.nih.gov/compound/Sodium-chloride
- `FeO` represents iron(II) oxide / **wüstite**, not hematite. **Hematite = Fe₂O₃**. The existing internal mission id is preserved to avoid corrupting saved games. https://pubchem.ncbi.nlm.nih.gov/compound/Wustite

## Tests and release gate

- Run `npm test` for deterministic unit, UI integration and chemical-accuracy assertions.
- Run `npm run qa:science` for a **fresh, live** 118-element comparison with structured JSON evidence at `qa-output/science-reference.json`.
- Run `npm run qa:swarm` for 10,000 certified-playthrough simulations and deterministic failures.
- Run laboratory browser QA for mobile viewport, offline service worker, isolated saves, blocked city downloads and runtime errors.
- Run GitHub native iOS and Android CI after the PR merges, then a separate manual TestFlight upload *only after release approval*.
- Keep current TestFlight builds untouched until source, browser, localizations, offline packaging, native QA and App Store Connect processing are verified.

### Localization disclosure

The game currently supports multiple UI locales, but the long scientific paragraphs in element and mission lessons are still Ukrainian; they are **not** all editorially translated. This is a separate localization quality item and should not be marked as fully resolved by an English status/hint translation pass. Complete translations or explicit fallback policy are required before claiming full international localization QA.

### Current local results (source candidate)

- Deterministic tests: **163/163 PASS**
- Live source audit: **826/826 exact PubChem field matches**
- Mobile lab Playwright: **PASS** (offline reload, save isolation and runtime error checks)
- Native and long-duration automated checks: require the latest PR's GitHub CI runs to pass before merge.

The formula quests remain **puzzles modeling atomic composition**, not laboratory synthesis instructions.
