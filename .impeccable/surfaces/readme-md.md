---
version: 1
slug: "readme-md"
primary_target: "README.md"
related_targets: ["scripts/build-assets.mjs"]
---

# Surface Brief: OliviaR13 Profile README

- **Target:** [README.md](../../README.md) (generated assets via [scripts/build-assets.mjs](../../scripts/build-assets.mjs))
- **Mode:** Experience
- **Audience:** Developer and designer peers browsing GitHub, plus occasional clients and product users.
- **Job:** Understand OliviaR13's cross-discipline craft (web tools, native iOS, React motion, AI design skills) within seconds and click into a flagship repo to star it or follow `@OliviaR13`.
- **Proof:** 4 real, linkable repositories/live products (`MyLoon`, `ApplePickupTracker`, `react-micro-interactions`, `Claude Skills`) + preserved `github-readme-stats` overview and top-languages cards.
- **Constraints:** GitHub Markdown/HTML subset only; SVGs load via `<img>` (no external CSS/scripts, clickable links must live in Markdown/HTML outside SVGs); light/dark via `<picture>` + `prefers-color-scheme`; avoid dark-neon "coder profile" cliches, toy-like visuals, and tiring excessive motion; English primary with subtle Japanese/Chinese touches.

## Direction contract

- **THESIS:** The profile is a Tokyo Metro enamel route board (`OL` Olivia Line) where identity and all four flagship works share one schematic diagram, refusing the dark-neon glowing-orb "coder profile" template and generic equal-card grids.
- **OWN-WORLD:** Porcelain enamel white (`#F6F5F0` / `#FFFFFF`) in light mode and matte architectural charcoal (`#14181D` / `#1C2229`) in dark mode, with flat silkscreened transit line pigments (`#009B6B` Chiyoda Emerald, `#E4522C` Marunouchi Vermilion, `#0074BE` Tozai Cobalt, `#7A49E0` Hanzomon Violet), crisp 1.5px structural rules (`#D8D5CC` / `#2E3742`), double-ring Tokyo Metro station roundels (`OL-00`..`OL-04`), flush architectural fascia bays (`rx="8"`), and zero Gaussian blur halos, nested cards, or gradient text.
- **STORY:** A visiting developer or designer sees at a glance that OliviaR13 builds across web platforms, native iOS, tactile React motion, and AI design systems with the discipline of public transit signage, clicks the top station directory or asymmetric flagship/platform bays directly below, and stars a repository or follows `@OliviaR13`.
- **FIRST VIEWPORT:** A single unified 640×344 enamel signboard (`assets/header-{light,dark}.svg`, linked to `@OliviaR13`) whose upper fascia is the `OL-00 OliviaR13` station nameplate (`渋谷` / `秋葉原`, flush right-hand `Follow @OliviaR13` callout with no nested box or eyebrow) and whose lower deck is the complete 4-station `OL` route map (`OL-01 MyLoon`, `OL-02 ApplePickupTracker`, `OL-03 react-micro-interactions`, `OL-04 Claude Skills`) with one train indicator gliding station to station, immediately followed by clickable Markdown station links.
- **FORM:** Grounded candidate #1 (IMPECCABLE'S PICK: Tokyo Metro Line Map & Station Signage), `seed:ba0021d851654ca1`.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance".
