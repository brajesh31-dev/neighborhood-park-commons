# Neighborhood Park Commons
**Original hackathon-inspired fictional park-use allocation sandbox.**

![Original illustrated park noticeboard zone signs](site/assets/cover.svg)

Shared spaces produce limited-capacity choices. Neighborhood Park Commons is a self-contained educational web project showing how a transparent deterministic rule allocates fictional anonymous requests across abstract zones and slots. Reprioritize the sample queue and inspect the actual placements, capacity table and unplaced outcomes. This is not a real venue, permit system, booking engine or public policy recommendation. All examples are invented; no real location, group, contact details or external dataset.

## Contents
- [Scope and sample model](#scope-and-sample-model)
- [Run and edit](#run-and-edit)
- [Deterministic allocation](#deterministic-allocation)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Verification and deployment](#verification-and-deployment)
- [Provenance](#provenance)

## Scope and sample model
| Fictional zone | Capacity per abstract slot | Compatible category |
| --- | ---: | --- |
| Common Lawn | 8 | Quiet, Movement |
| Painted Court | 6 | Movement |
| Reading Nook | 4 | Quiet |

Four abstract slots are not times or dates. All six anonymous requests are entirely fixed examples; each requires two consecutive slots, all within one compatible zone.
| Request | Category | Sample places |
| --- | --- | ---: |
| A | Quiet | 4 |
| B | Movement | 6 |
| C | Quiet | 5 |
| D | Movement | 8 |
| E | Quiet | 4 |
| F | Movement | 6 |

![Original Common Lawn sign](site/assets/lawn.svg)

The original moss-green and terracotta noticeboard design provides three illustrated zone pages, a home page, local allocation sandbox, method, privacy and 404. The grid is a real semantic table with numerical capacity/progress readings, not a map or a static dashboard. Queue rows show actual allocation or a specific unplaced explanation.

## Run and edit
Python 3 generates deterministic HTML/CSS/JS and original vector artwork; Node.js runs pure model and actual app synthetic DOM tests. No dependency install, external runtime or bundler.
```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
```
Use an already installed Chrome executable via BROWSER and run `node tools/browser-check.mjs site` for actual browser checks. HTTP is needed for local project-prefix module resolution instead of file://. The loopback fixture verifies every generated file and versioned resource byte-for-byte. See [Editor](docs/EDITOR.md), [Design](docs/DESIGN.md), [Algorithm](docs/INTERACTION.md), [Accessibility](docs/ACCESSIBILITY.md), [Testing](docs/TESTING.md), [SEO](docs/SEO.md), and [Deployment](docs/DEPLOYMENT.md).

## Deterministic allocation
```mermaid
flowchart LR
    Queue[Ordered anonymous sample requests] --> Each[Read next request]
    Each --> Candidate[Enumerate earliest slot then zone order]
    Candidate --> Rule{Compatible type and capacity for both slots?}
    Rule -->|Yes| Place[Place and increment both slot loads]
    Rule -->|No candidate fits| Unplaced[Record unplaced result]
    Place --> Each
    Unplaced --> Each
    Place --> Table[Real capacity table and receipt]
    Unplaced --> Table
```
The algorithm starts from zero usage and reads requests in current queue order. It checks earliest contiguous start slots 1–2, 2–3, 3–4; for each, checks Lawn, Court, Nook in that order. Compatible categories can share slot space up to the synthetic capacity. Successful placement increments both slots. If no candidate fits, it records the request unplaced and proceeds. No request can be split or exceed capacity; reorder recomputes from scratch.
Default A,B,C,D: three placed, one unplaced, 30 used place-slots and 42 free of 72 modeled total. Moving D earlier changes the order A,B,D,C and now C is unplaced; used rises to 36. Adding E,F yields five placed and one unplaced, 56 used and 16 free. These are intentionally finite hypothetical examples, not a real-world fairness proof or an optimal solution. Free place-slots do not guarantee a compatible consecutive placement.

## Accessibility and privacy
Native select and Add/Remove/Earlier/Later buttons, truthful disabled states, a semantic table with caption and scoped headers, numerical values and native progress, status and actual ordered list provide equivalent information to visual occupancy. No map manipulation, moving animation or pointer-only approach. Empty queue displays a meaningful receipt. Mobile navigation supports Escape and focus return; cosmetic hover respects reduced motion. No account, user input beyond fixed IDs, real records, storage, analytics, uploads, downloads, contact, booking or external request. Known query can select a fictional request only.

## Verification and deployment
Local static and deterministic build verification: 9 pages, 8 canonicals, 111 local references, 5 original SVGs. Actual loopback verifies all 20 files and 3 content-versioned URLs byte-identically. Independent all 1,957 ordered-subset allocation cases and 23,484 adjacent priority transitions pass, along with membership and capacity matrix checks. Actual app synthetic DOM verifies visible result receipt, row ordering, matrix text/progress/fill, priority outcomes, empty/reset. Genuine existing-Chrome fixture covers 9 pages × three widths × both motion modes, actual native keyboard priority, pointer add/remove, touch add/reorder/reset, exact visible receipt and capacity matrix, actual versioned resource requests. Local Chrome was unavailable, but actual hosted Chrome and deployment subsequently passed at exact main `5a2d339a8e8ddf74f32774fd270ca25216201d50`: [Verify](https://github.com/brajesh31-dev/neighborhood-park-commons/actions/runs/52368219285), [CodeQL](https://github.com/brajesh31-dev/neighborhood-park-commons/actions/runs/52368219193) and [Pages](https://github.com/brajesh31-dev/neighborhood-park-commons/actions/runs/52368219045). Direct HTTP matched 30/30 routes/assets/versioned queries plus the exact custom404. The [live sandbox](https://brajesh31-dev.github.io/neighborhood-park-commons/bench/) independently verified the default 3/1/30/42/72 receipt, native Space Earlier moving D into Lawn slots3–4 while C became unplaced (36 used), E and F addition and exact capacity matrix, then original reset. See [Testing](docs/TESTING.md) for point-in-time evidence. No release or registry claim.

## Provenance
The public [Built for NYC: AI Hackathon at NYPL organizer brief](https://built-for-nyc.devpost.com/) identifies neighborhood park use as a possible challenge. Broad concept only; no participant project, asset, source, dataset, contest entry, affiliation or actual service. The original design, finite model, prose and graphics are independent. No license is granted by this draft. See [NOTICE](NOTICE.md).
