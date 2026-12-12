---
name: OliviaR13 Profile
description: "Tokyo Metro enamel route-map design system for the @OliviaR13 GitHub profile: 640px porcelain and charcoal signboards, four transit line pigments, double-ring station roundels, and flat architectural bays."
colors:
  primary: "#009B6B"
  primary-text-light: "#007A54"
  secondary-cobalt: "#0074BE"
  tertiary-violet: "#7A49E0"
  accent-vermilion: "#E4522C"
  neutral-ground: "#F6F5F0"
  neutral-surface: "#FFFFFF"
  neutral-surface-alt: "#ECEAE2"
  neutral-ink: "#14181D"
  neutral-muted: "#47525E"
  neutral-faint: "#5A6572"
  neutral-rule: "#D8D5CC"
  dark-ground: "#14181D"
  dark-surface: "#1C2229"
  dark-surface-alt: "#232A33"
  dark-ink: "#F4F5F0"
  dark-muted: "#B4BEC8"
  dark-faint: "#8C98A4"
  dark-rule: "#2E3742"
  dark-emerald: "#19B885"
  dark-cobalt: "#3898EC"
  dark-violet: "#9D7AF2"
  dark-vermilion: "#F06A47"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Hiragino Kaku Gothic ProN, Noto Sans CJK JP, Noto Sans JP, Helvetica Neue, Arial, sans-serif"
    fontSize: "44px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Schibsted Grotesk, Hiragino Kaku Gothic ProN, Noto Sans CJK JP, Noto Sans JP, Helvetica Neue, Arial, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, Hiragino Kaku Gothic ProN, Noto Sans CJK JP, Noto Sans JP, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Schibsted Grotesk, Hiragino Kaku Gothic ProN, Noto Sans CJK JP, Noto Sans JP, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  label-mono:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.03em"
    fontFeature: "tnum"
rounded:
  sm: "4px"
  md: "8px"
  roundel: "9999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  lg: "24px"
components:
  station-board:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-ink}"
    typography: "display"
    rounded: "{rounded.md}"
    padding: "24px"
    width: "640px"
    height: "344px"
  flagship-bay:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-ink}"
    typography: "headline"
    rounded: "{rounded.md}"
    padding: "24px"
    width: "640px"
    height: "224px"
  platform-strip:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-ink}"
    typography: "headline"
    rounded: "{rounded.md}"
    padding: "20px 23px"
    width: "640px"
    height: "184px"
  transfer-chip:
    backgroundColor: "{colors.neutral-ground}"
    textColor: "{colors.neutral-ink}"
    typography: "body"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
    height: "28px"
  station-roundel:
    backgroundColor: "{colors.neutral-surface}"
    textColor: "{colors.neutral-ink}"
    typography: "label-mono"
    rounded: "{rounded.roundel}"
    size: "42px"
---

# Design System: OliviaR13 Profile

## Overview
**Creative North Star: "The Tokyo Metro Enamel Route Board"**

The `@OliviaR13` profile system renders GitHub profile assets as architectural Tokyo Metro station signage: crisp porcelain enamel in light mode and matte charcoal plaques in dark mode, linked along a unified `OL` (Olivia Line) transit spine. Identity and shipped software appear inside one schematic diagram rather than scattered decorative badges.

Surface hierarchy comes from flat silkscreened line pigments, calibrated `1.2px–1.5px` structural rules, double-ring station roundels (`OL-00` through `OL-04`), and asymmetric `640px` bay proportions. Dark-neon glowing orbs, soft drop shadows, gradient text, vertical accent sidebars, and uniform icon-card grids are explicitly rejected across every board and Markdown container.

**Key Characteristics:**
- Dual-polarity porcelain (`#F6F5F0` / `#FFFFFF`) and charcoal (`#14181D` / `#1C2229`) enamel planes synchronized via `<picture>` and `prefers-color-scheme`.
- Four silkscreened transit line pigments—Chiyoda Emerald, Tozai Cobalt, Hanzomon Violet, and Marunouchi Vermilion—with elevated dark-mode counterparts.
- Double-ring circular station roundels (`OL-00`–`OL-04`) using tabular `JetBrains Mono` strictly for station codes, paired with `Schibsted Grotesk` plus CJK fallbacks everywhere else.
- Fixed `640px` SVG architecture dividing an asymmetric `224px` flagship bay from `184px` platform timetable strips and a `96px` four-line terminal footer.
- Single calm horizontal `metroRide` train animation (`18s`) honoring `prefers-reduced-motion: reduce`.

## Colors
Silkscreened Tokyo Metro pigments sit cleanly against matte porcelain and architectural charcoal grounds, shifting luminance in dark mode and dropping emerald text to `#007A54` in light stats titles to hold WCAG contrast across both themes.

### Primary
- **Chiyoda Emerald (`primary`)** (`#009B6B`): Primary identity line for `OL-00` and `OL-01 MyLoon` roundel rings, leading route track segments, header top fascia, flagship schematic boxes, and light-mode train stripe.
- **Accessible Emerald (`primary-text-light`)** (`#007A54`): Deepened emerald (`5.37:1` on `#FFFFFF`) dedicated to light-mode `github-readme-stats` titles where graphic emerald (`#009B6B`, `3.56:1`) is restricted to graphical strokes.
- **Dark Mode Emerald Line (`dark-emerald`)** (`#19B885`): Luminance-lifted Chiyoda Emerald (`6.29:1` on `#1C2229`) for dark-mode roundel rings, fascia strips, schematic borders, and stats titles.

### Secondary
- **Tozai Cobalt (`secondary-cobalt`)** (`#0074BE`): Secondary transit pigment (`4.95:1` on `#FFFFFF`) for `OL-02 ApplePickupTracker` roundels, route segments, platform fascia, track motifs, and light-mode stats icons.
- **Dark Mode Cobalt Line (`dark-cobalt`)** (`#3898EC`): Elevated cobalt (`5.24:1` on `#1C2229`) for dark-mode `OL-02` station components and stats icon accents.

### Tertiary
- **Hanzomon Violet (`tertiary-violet`)** (`#7A49E0`): Tertiary transit pigment (`5.44:1` on `#FFFFFF`) assigned to `OL-03 react-micro-interactions` roundels, route segments, platform fascia, and toggle switch motifs.
- **Dark Mode Violet Line (`dark-violet`)** (`#9D7AF2`): Brightened violet (`4.96:1` on `#1C2229`) maintaining dark-surface contrast on `OL-03` plaques.
- **Marunouchi Vermilion (`accent-vermilion`)** (`#E4522C`): High-visibility accent (`3.79:1` graphical on `#FFFFFF`) reserved strictly for graphic marks—`OL-04 Claude Skills` roundels, route end arrows, matrix motifs, and the header vector star.
- **Dark Mode Vermilion Line (`dark-vermilion`)** (`#F06A47`): Softened coral-vermilion (`5.23:1` on `#1C2229`) for dark-mode `OL-04` plaques and header star marks.

### Neutral
- **Porcelain Enamel Ground (`neutral-ground`)** (`#F6F5F0`): Warm off-white enamel base for the header upper nameplate fascia, flagship schematic container, and light-mode transfer stop chips.
- **Signboard Surface (`neutral-surface`)** (`#FFFFFF`): Crisp pure-white base surface for light-mode SVG cards, roundel interiors, and `github-readme-stats` frames.
- **Recessed Destination Strip (`neutral-surface-alt`)** (`#ECEAE2`): Subtle recessed tonal step (`#ECEAE2`) reserved for the flagship bay live-URL bar (`olivia-loon-box.pages.dev`).
- **Architectural Sign Black (`neutral-ink`)** (`#14181D`): Primary light-mode ink (`17.82:1` on `#FFFFFF`) for display handles, station headings, roundel numerals, chip labels, and the train silhouette.
- **Secondary Slate Ink (`neutral-muted`)** (`#47525E`): Mid-slate (`7.97:1` on `#FFFFFF`) for descriptions, subtitles, Japanese line captions, roundel `OL` prefixes, and adjacent station arrows.
- **Supporting Caption Slate (`neutral-faint`)** (`#5A6572`): Muted slate (`5.93:1` on `#FFFFFF`) for secondary English adjacent names, tagline copy, and route-map station summaries.
- **Enamel Rule Border (`neutral-rule`)** (`#D8D5CC`): Crisp `1.2px–1.5px` light-mode structural border framing boards, internal dividers, chips, and stats cards.
- **Architectural Charcoal Ground (`dark-ground`)** (`#14181D`): Deep matte charcoal ground for the dark-mode header upper fascia, schematic panels, center rail core, and dark-mode transfer chips.
- **Charcoal Plaque Surface (`dark-surface`)** (`#1C2229`): Primary dark-mode surface for SVG signboards, roundel interiors, and `github-readme-stats` containers.
- **Charcoal Destination Strip (`dark-surface-alt`)** (`#232A33`): Slightly lifted dark charcoal step for the flagship live-URL readout bar.
- **Luminous Enamel White Ink (`dark-ink`)** (`#F4F5F0`): Warm enamel white (`14.63:1` on `#1C2229`) for dark-mode primary titles, station codes, chip labels, and the train silhouette.
- **Dark Secondary Slate (`dark-muted`)** (`#B4BEC8`): Cool slate (`8.50:1` on `#1C2229`) for dark-mode card descriptions, roundel prefixes, and adjacent station labels.
- **Dark Supporting Caption (`dark-faint`)** (`#8C98A4`): Muted charcoal slate (`5.45:1` on `#1C2229`) for dark-mode lead taglines and route metadata.
- **Charcoal Structural Rule (`dark-rule`)** (`#2E3742`): Crisp `1.2px–1.5px` charcoal rule framing dark-mode signboards, dividers, chips, and stats cards.

*Internal SVG-only structural tones derived in `scripts/build-assets.mjs` include route track casings (`#E2DFD5` light / `#2A333D` dark), `0.7`-opacity rail cores (`#FFFFFF` / `#14181D`), and low-chroma schematic fills (`#E6F5EF` / `#162D27`, `#E6F1FA` / `#162839`, `#F0EBFC` / `#23203A`, `#FCECE7` / `#33201B`).*

### Named Rules
**The Silkscreened Line Rule.** Every station board and project bay owns exactly one Tokyo Metro line pigment across its roundel ring, route segment, top fascia band, and schematic motif (`#009B6B`/`#19B885` for `OL-00` and `OL-01`, `#0074BE`/`#3898EC` for `OL-02`, `#7A49E0`/`#9D7AF2` for `OL-03`, and `#E4522C`/`#F06A47` for `OL-04`), never mixing accent colors inside a single station plaque.

**The Porcelain & Charcoal Polarity Rule.** Light surfaces maintain architectural ink (`#14181D`) on porcelain (`#F6F5F0`/`#FFFFFF`) while dark surfaces switch to luminous white (`#F4F5F0`) on charcoal (`#14181D`/`#1C2229`) with lifted line pigments so text meets `≥4.9:1` contrast and light stats titles step down to Accessible Emerald (`#007A54`).

## Typography
**Display / Body / Label-Mono Fonts:** `Schibsted Grotesk` (embedded base64 WOFF2 for Latin glyphs) paired with system CJK fallbacks (`Hiragino Kaku Gothic ProN`, `Noto Sans CJK JP`, `Noto Sans JP`, `Helvetica Neue`, `Arial`, sans-serif) drives all display handles, prose, bilingual subtitles, and chip labels; `JetBrains Mono` (embedded base64 WOFF2 with `tabular-nums`) is reserved exclusively for station codes.

### Hierarchy
- **Display** (`800`, `44px`, `1.05` line-height, `-0.025em` tracking): Primary `@OliviaR13` station nameplate handle in the header board.
- **Headline** (`800`, `24px` flagship / `22px` & `20px` long-title platform strips / `18.5px` weight `700` footer / `20px` weight `600` Markdown H2, `1.2` line-height, `-0.02em` tracking): Primary project and terminal headings anchored beside station roundels.
- **Title** (`700`, `16.5px` header follow callout / `16px` & `15px` long route labels / `15px` weight `600` identity subtitle, `1.25` line-height, `-0.015em` tracking): Route-map station names, callout actions, and secondary station headers.
- **Body** (`400–600`, `15px` flagship prose at `1.4` line-height / `15px` strip prose at `1.33` line-height / `14.5px` lead & bilingual subtitles / `14px`–`13.5px` chip labels and route captions / `13px`–`12.5px` schematic labels, `0em` tracking): Greedy-wrapped prose (`21px` leading max 4 lines in flagship bay; `20px` leading max 3 lines in strips) plus bilingual descriptors.
- **Label-Mono** (`700`, `13px` station digits at `r=21`, `12px` at `r=20`, and `16px` at `r=25`, `1.0` line-height, `0.03em` tracking, `tnum`): Double-ring roundel codes (`OL` over `00`–`04`) and Markdown station badges; compact `OL` badge prefixes scale proportionally (`8px` at `r=20`, `9px` at `r=21`, `11px` at `r=25`) strictly inside SVG roundels and never appear as general UI text.

### Named Rules
**The Station-Code-Only Mono Rule.** Restrict `JetBrains Mono` (`tabular-nums`) exclusively to Tokyo Metro station codes (`OL-00`–`OL-04`) inside roundels and inline Markdown route badges; titles, prose summaries, live URLs, and technology tags stay in `Schibsted Grotesk`.

## Layout
All generated boards share a fixed `640px` SVG coordinate width scaled smoothly inside GitHub's README column (`640px` native canvas, `896px` max desktop preview frame, `390px` mobile flow) with `width="100%"` and HTML `<picture>` theme switching. Vertical composition reads as one continuous transit itinerary:
1. **Header Route Board** (`640×344px`) combining an asymmetric `166px` nameplate fascia (divided at `x=442` with a flush right follow bay) and a `172px` four-station route diagram (`xs = [68, 198, 396, 568]` on track `y=242`), immediately followed by centered Markdown station links.
2. **Flagship Terminus Bay** (`640×224px`) showcasing `OL-01 MyLoon` in a `408px` left content column paired with a `232px` right column containing a `196×118px` routing schematic and a `196×36px` destination strip at `x=422`.
3. **Platform Timetable Strips** (`640×184px`) stacked below for `OL-02`–`OL-04`, divided at `x=488` between a left column (roundel, stacked title + Japanese subtitle, 3-line max description, single horizontal row of `26px` transfer chips at `y=142`) and a `152px`-wide right bay (`x=488..640`) holding a `1.12×` scaled project motif.
4. **Stack Table, Stats Pair & Terminal Footer**: Standard GitHub Markdown table (`Stack & Craft`), two `168px`-tall `github-readme-stats` cards (`border_radius=8`) flowing side-by-side on desktop and stacking below `640px`, and a `640×96px` four-line terminal signboard.

Observed spacing rhythm anchors on `xs: 6px` (`6px` fascia bars), `sm: 8px` (chip horizontal gaps in both flagship bay and platform strips, header top fascia, and track scale), `md: 16px` (inter-card vertical rhythm and mobile container padding), and `lg: 24px` (board outer horizontal inset `x=24` and review container padding).

### Named Rules
**The Single-Board Asymmetric Rhythm Rule.** Anchor the primary flagship work (`OL-01`) inside a taller split-schematic bay (`224px`) while compacting subsequent works (`OL-02`–`OL-04`) into `184px` horizontal timetable strips with dedicated right-hand vector motifs—never flatten distinct hierarchy tiers into an equal-sized card grid.

## Elevation & Depth
This design system uses flat enamel architecture with **no blurred drop shadows**, **no zero-offset colored glows**, and **no surface gradients**. Perceived depth relies strictly on crisp `1.2px–1.5px` structural rules (`#D8D5CC` / `#2E3742`), contrasting ground-to-surface tonal planes (`#F6F5F0` vs `#FFFFFF` in light; `#14181D` vs `#1C2229` in dark), recessed destination strips (`#ECEAE2` / `#232A33`), and full-width horizontal transit fascia bars (`5px–8px`).

**Shadow Vocabulary:** None (`box-shadow: none` across all SVG boards, chips, roundels, and stats cards).

### Named Rules
**The Zero-Shadow Enamel Plane Rule.** Separate foreground plaques from background grounds solely through `1.2px–1.5px` solid structural borders and calibrated surface-to-ground tonal shifts—never introduce `box-shadow` blur, translucent halos, or nested drop-shadow cards.

## Shapes
Corner geometry balances crisp enamel framing with transit badge clarity:
- **`sm` (`4px`)**: Applied to transfer stop chips (`28px` flagship and `26px` strip height), the `.train-car` body (`36×13px`), and inner schematic module nodes (`rx="4"`).
- **`md` (`8px`)**: Applied uniformly to all four signboard outer frames (`clipPath` `rx="8"` paired with `rx="7.25"` for the `1.5px` stroke at `0.75px` inset) and `github-readme-stats` frames (`border_radius=8`). Inner schematic containers (`rx="6"`), destination bars (`rx="5"`), and grid motif tiles (`rx="3"`) step slightly sharper inside `8px` parent frames.
- **`roundel` (`9999px`)**: Pure circular geometry (`<circle>`) for all Tokyo Metro double-ring station roundels (`OL-00`–`OL-04`), chip dot indicators (`r=3.2`–`3.5`), and the `toggle` motif track (`rx="14"` on `28px` height).

All color coding along card frames sits on full-bleed horizontal top fascia bars (`8px` on header, `6px` on header divider and flagship bay, `5px` on platform strips and footer) clipped cleanly to the `8px` frame radius, paired with five-point geometric vector stars (`vectorStar`) and round-cap directional chevrons rather than Unicode glyphs.

### Named Rules
**The Top-Fascia-Not-Sidebar Rule.** Signal station line identity exclusively through horizontal top transit fascia bands (`5px–8px` clipped to `8px` corners) and circular double-ring roundels—never place vertical colored accent stripes along a left box edge.

## Components

### Station Board (`station-board`)
Architectural top-level signboard uniting `@OliviaR13` identity and the four-station `OL` route map in one `640×344px` plaque.
- **Shape & Padding:** `8px` outer radius with `1.5px` rule border (`#D8D5CC` / `#2E3742`), `24px` outer horizontal margin (`x=24`), upper `166px` ground fascia (`#F6F5F0` / `#14181D`) capped by an `8px` Chiyoda Emerald top strip and bisected by a `1.2px` vertical rule at `x=442`, a `6px` four-segment color divider bar at `y=164`, and a lower `surface` (`#FFFFFF` / `#1C2229`) route deck with `13px` track casing (`#E2DFD5` / `#2A333D`), `7.5px` colored line segments, and four `40px` (`r=20`) roundels at `[68, 198, 396, 568]`.
- **Colors & Typography:** `44px` (`800`) display handle in `ink`, `15px` (`600`) subtitle in `muted`, `14.5px` (`400`) lead in `faint`, `16.5px` (`700`) right-bay follow callout beside a `15px`-diameter Vermilion five-point vector star.
- **States & Motion:** Inside GitHub README `<img>`, the entire board wraps in a single `<a href="https://github.com/OliviaR13">` (external CSS/JS forbidden by GitHub). A single `.train-car` indicator runs `metroRide 18s cubic-bezier(0.22, 1, 0.36, 1) infinite`, pausing cleanly at `OL-01`–`OL-04` and suppressed completely by `@media (prefers-reduced-motion: reduce)`. In interactive web contexts, focus uses a `2px solid #0074BE` outline (`2px` offset) and interactive controls underline or shift border contrast on hover.

### Flagship Terminus Bay (`flagship-bay`)
Asymmetric hero project bay reserved for `OL-01 MyLoon` (`640×224px`), balancing long-form context against an operational system schematic.
- **Shape & Padding:** `8px` outer radius (`1.5px` rule border), `6px` Chiyoda Emerald top fascia, `24px` left inset, `1.2px` vertical architectural divider at `x=408`, right-hand `196×118px` (`rx="6"`) plugin-to-install-box schematic at `translate(422 24)`, and `196×36px` (`rx="5"`) destination readout bar at `translate(422 166)`.
- **Colors & Typography:** `surface` plaque (`#FFFFFF` / `#1C2229`), `42px` (`r=21`) Emerald `OL-01` roundel at `(44, 46)`, `24px` (`800`) `ink` title, `14.5px` (`500`) `muted` bilingual subtitle, up to 4 lines of `15px` (`400`) `muted` description (`21px` leading), `28px` transfer chips at `8px` spacing (`y=178`), and `surfaceAlt` (`#ECEAE2` / `#232A33`) destination bar (`12.5px` label).
- **States:** Linked at the plaque level to the repository on GitHub, paired immediately below with explicit Markdown text links (`Open live site · Star MyLoon on GitHub`); interactive variants support border contrast intensification on `:hover`, `2px` focus ring on `:focus-visible`, and subtle `surfaceAlt` press states.

### Platform Timetable Strip (`platform-strip`)
Dense horizontal project strip (`640×184px`) stacked sequentially for `OL-02`, `OL-03`, and `OL-04`.
- **Shape & Padding:** `8px` outer radius (`1.5px` rule border), `5px` line-colored top fascia, `42px` roundel anchored at `(44, 50)` (`23px` left margin), `1.2px` vertical divider at `x=488` (`y=20..164`), single-row `26px` transfer chips at `y=142` (`x=76`, `8px` gap), and a `152px` right schematic bay hosting a `1.12×`-scaled `track`/`toggle`/`grid` vector motif at `(509, 64)`.
- **Colors & Typography:** `surface` plaque (`#FFFFFF` / `#1C2229`), `22px` (`20px` when title > 20 chars, `800`) `ink` heading, stacked `14.5px` (`500`) `muted` bilingual subtitle, and max-3-line `15px` (`400`) `muted` summary (`20px` leading).
- **States:** Plaque wraps in a repository link with accessible action links underneath (`Star`, `Releases`, or skill sub-links) following web `:hover` underline and `2px` `:focus-visible` ring behavior.

### Transfer Stop Chip (`transfer-chip`)
Compact architectural pill tagging platform technologies and project domains (`28px` tall in flagship bay, `26px` tall in platform strips).
- **Shape & Padding:** `4px` corner radius (`sm`), `1.2px` solid `rule` border (`#D8D5CC` / `#2E3742`), `4px 10px` flagship padding (`3px 9px` compact strip), leading circular line-pigment dot (`r=3.5` flagship / `r=3.2` compact strip).
- **Colors & Typography:** `ground` background (`#F6F5F0` / `#14181D`), `ink` text (`#14181D` / `#F4F5F0`), `14px` flagship / `13.5px` strip `Schibsted Grotesk` at weight `600`.
- **States:** Static inside README SVGs; interactive web equivalents shift border color to the station line accent on `:hover`, show a `2px` focus ring (`2px` offset) on `:focus-visible`, and recess background to `surfaceAlt` (`#ECEAE2` / `#232A33`) on `:active`.

### Station Roundel (`station-roundel`)
Authentic Tokyo Metro double-ring station identifier anchoring every board and route node (`OL-00`–`OL-04`).
- **Shape & Size:** `9999px` circle (`42px` / `r=21` bay and strip badge with `5px` ring stroke; `40px` / `r=20` route-map node with `5px` stroke; `50px` / `r=25` primary `OL-00` nameplate badge with `6px` stroke, computed as `max(4, round(r * 0.23))`).
- **Colors & Typography:** `surface` (`#FFFFFF` / `#1C2229`) interior fill surrounded by the station's line-colored outer ring, containing two centered `JetBrains Mono` (`700`, `tabular-nums`) rows: `OL` prefix in `muted` above the two-digit code (`00`–`04`) in `ink`.
- **States:** Static vector mark in SVGs; interactive directory previews reinforce ring contrast on `:hover`, show a `2px` circular `:focus-visible` outline (`3px` offset), and slightly scale or tint background on `:active`.

## Do's and Don'ts

### Do:
- **Do** generate all profile SVGs strictly from `scripts/build-assets.mjs` (`npm run build`) so light (`#F6F5F0` / `#FFFFFF`) and dark (`#14181D` / `#1C2229`) assets share exact `640px` tokens, coordinates, and embedded base64 WOFF2 fonts.
- **Do** pair every SVG with GitHub `<picture>` `prefers-color-scheme` sources, descriptive `alt` text, and real clickable Markdown links outside `<img>`.
- **Do** assign each project exactly one Tokyo Metro line pigment (`#009B6B`/`#19B885`, `#0074BE`/`#3898EC`, `#7A49E0`/`#9D7AF2`, `#E4522C`/`#F06A47`) across its roundel, top fascia strip, schematic diagram, and chip dots.
- **Do** use Accessible Emerald (`#007A54`) for light-mode `github-readme-stats` titles to preserve `5.37:1` text contrast while retaining Chiyoda Emerald (`#009B6B`) for graphical lines and roundel strokes.
- **Do** wrap all SVG keyframe motion (`metroRide`) in `@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }` and limit motion to the single train indicator.
- **Do** reserve `JetBrains Mono` strictly for station codes (`OL-00`–`OL-04`) and route badges while keeping headings, descriptions, URLs, and tags in `Schibsted Grotesk`.

### Don't:
- **Don't** introduce blurred `box-shadow` elevations, glowing dark-neon orbs, or gradient fills anywhere on boards, chips, or stats frames—containment comes solely from `1.2px–1.5px` structural rules and tonal planes.
- **Don't** place vertical colored accent stripes down the left side of a rounded card; line color belongs strictly on full-width top fascia bands (`5px–8px`) and circular roundels.
- **Don't** substitute Unicode emoji or star characters (`★`) for vector geometry—always draw icons with crisp SVG paths or `vectorStar` polygons.
- **Don't** arrange `OL-01` through `OL-04` in an equal-height card grid or nest bordered cards inside other cards; keep the `224px` split-schematic flagship bay distinct from `184px` timetable strips.
- **Don't** set general UI copy or labels below `12px` (the `8px`–`11px` `OL` glyph inside circular roundels is specialized badge geometry, not a body or label scale).
- **Don't** link external font stylesheets or inline clickable `<a href>` elements inside README SVGs, since GitHub renders them inside `<img>` sandboxes.
