# Song Leather Website — Progress Tracker

**Target URL:** `https://songleather.github.io`  
**Repository:** `https://github.com/songleather/songleather.github.io.git`  
**Local Path:** `website/`

---

## Current Phase
- [x] Clone `songleather.github.io` repo into `website/`
- [x] Ignore nested `website/` repo in parent `Song Leather/.gitignore`
- [x] Audit existing wallet photos & Fusion 360 `.f3d` CAD assets
- [x] Create progress tracker (`PROGRESS.md`)
- [x] Build interactive animation mockup (`index.html`, `styles.css`, `app.js`)
- [ ] Review mockup & decide visual direction (layout, typography, colors, sections)
- [ ] Generate isolated Blender renders + pixel-aligned line-art outlines (via Blender agent)
- [ ] Swap placeholder/unisolated photos with Blender studio renders + real leather detail shots
- [ ] Finalize full site content (About / Origin Story, Etsy/checkout links, mobile polish)
- [ ] Push to `main` and verify live deployment at `https://songleather.github.io`

---

## Animation & Interaction Experiments (Mockup v0.1)

| Effect | Inspiration | Status | Notes |
|---|---|---|---|
| **Liquid Cursor Reveal** | Lando Norris (`landonorris.com`) | Prototype built | Hero canvas with organic metaball/fluid cursor trail revealing real leather photo beneath minimalist technical outline |
| **3D Cylindrical Carousel** | AniUI `Carousel3D` | Prototype built | 6-wallet 3D ring (`The Opus`, `The Solo`, `The Chord`, `The Unison`, `The Cadence`, `The Duet`) with drag, wheel, keyboard, and click-to-center |
| **3D Product Flip + Label Swap** | 3D product flip reel | Prototype built | Click active wallet (or Flip button) to rotate 180° in 3D and swap between front model name and back specs/pricing/material editions |

---

## Asset Status by Wallet Model

| Model | SKU | Real Photo (Unisolated) | Fusion `.f3d` CAD | Blender Studio Render (Front/Back) | Hero Outline + Reveal Pair |
|---|---|---|---|---|---|
| **The Opus** (Vertical Bifold) | `SL-BF-OPUS-V1` | `assets/photos/opus.jpg` | `Designs/leather-goods/bifolds/opus/cad/SL-OPUS-0001-P00-R01.f3d` | Pending | Pending |
| **The Solo** (3-Pocket Cardholder) | `SL-CH-SOLO-V2` | `assets/photos/solo.jpg` | — | Pending | Pending |
| **The Chord** (5-Pocket Cardholder) | `SL-CH-CHORD-V1` | `assets/photos/chord.jpg` | `Designs/leather-goods/cardholders/chord/cad/SL-CHORD-0001-P00-R01.f3d` | Pending | Pending |
| **The Unison** (No-Stitch Folding) | `SL-FW-UNISON-V1` | `assets/photos/unison.jpg` | `Designs/leather-goods/folding/unison/cad/SL-UNISON-0001-P00-R01.f3d` | Pending | Pending |
| **The Cadence** (One-Stitch Folding) | `SL-FW-CADENCE-V1` | `assets/photos/cadence.jpg` | `Designs/leather-goods/folding/cadence/cad/SL-CADENCE-0001-P00-R01.f3d` | Pending | Pending |
| **The Duet** (Double-Piece Folding) | `SL-FW-DUET-V1` | Blueprint placeholder | `Designs/leather-goods/folding/duet/cad/SL-DUET-0001-P00-R01.f3d` | Pending | Pending |

---

## Decision Log

- **2026-12-08:** Set up `website/` as a standalone GitHub Pages repo targeting `songleather.github.io`. Built static HTML/CSS/JS mockup first (zero build step) so all three signature animations can be felt directly in the browser before committing to full architecture and Blender asset production.
