# Song Leather Website & Launch Plan — Progress Tracker

**Target URL:** `https://songleather.github.io` *(testbed; custom domain later)*  
**Repository:** `https://github.com/songleather/songleather.github.io.git`  
**Local Path:** `website/`

---

## Locked Business & Catalog Spec (Phase 1 Complete)

- **Business Model:** Lean, high-margin side craft business (~1 piece/week capacity).
- **Fulfillment:** 100% Made-to-Order (MTO), 1–2 week turnaround while gauging demand.
- **Primary Leather:** **Conceria Walpier Buttero** (Italian full-grain vegetable-tanned leather).
- **Pricing Strategy:** Accessible pricing on fast origami/folding pieces + high premium pricing on hand-stitched pieces so every stitched order pays generously for time.
- **Shipping:** US-only.
- **Warranty:** **5-Year Stitch Warranty**.
- **Excluded from v1:** The Solo (V1 & V2), The Chord, Artemis Carving Knife, V1/V2 Slip Sheaths.
- **Future Product Expansion (Post-v1):** Simple Notebook Covers, Valet Trays, Keychain Add-Ons & Small Carry Accessories.

### Locked Brand Identity (See `BRAND_IDENTITY.md`)
- **Wordmark & Logo:** `Song Leather` (Title Case, `Cormorant Garamond`, tight `0.01em` tracking) paired with Bold (`2.6`) hourglass mark on web/print and Heavy (`3.2`) mark for physical leather stamps.
- **Palette:** Washed-out warm cream (`#F4F1EA`) primary ground with barely-tinted surfaces (`#FAF8F4` / `#EDE9E0`) and espresso ink (`#191715`).
- **Header:** Floating borderless text (`MENU` · `SEARCH` | `Song Leather` | `ACCOUNT` · `CART`) — no solid top bar.
- **Hero:** Clean scroll-turning centerpiece wallet floating over the tucked serif model name *(liquid cursor reveal permanently removed)*.
- **Photography Plan:** Real Italian Buttero flat-lay photos with clean transparent backgrounds (using Blender renders only as clean temporary placeholders until final photos are retaken & cut out).

### Final v1 Product Lineup & Pricing

| Product | Category | Construction | SKU | Price |
|---|---|---|---|---:|
| **The Unison** | Origami / Folding *(Focus)* | No-stitch single-piece fold (Buttero) | `SL-FW-UNISON-V1` | **$45** |
| **The Cadence** | Origami / Folding *(Focus)* | One-stitch fold (Buttero) | `SL-FW-CADENCE-V1` | **$55** |
| **The Duet** | Origami / Folding *(Focus)* | Two-piece interlocking fold (Buttero) | `SL-FW-DUET-V1` | **$65** |
| **The Opus** | Bifold *(High-Margin Stitched)* | Flagship vertical bifold, hand-stitched (Buttero) | `SL-BF-OPUS-V1` | **$185** |
| **Shell Cordovan Edition** | MTO Upgrade | Premium Shell Cordovan | `SL-MTO-CORDOVAN` | **$225** |
| **Basic Veg-Tan Belt** | Belt (MTO) | Custom waist size, basic buckle | `SL-BELT-0001` | **$75** |
| **Leather Keychain** | Small Item | Handcrafted Buttero keychain | `SL-SM-KEYCHAIN-V1` | **$25** |

---

## Phased Build & Launch Roadmap

### Phase 0 — Foundation & Mockup *(Complete)*
- [x] Clone `songleather.github.io` repo into `website/`
- [x] Ignore nested `website/` repo in parent `Song Leather/.gitignore`
- [x] Build interactive animation mockup v0.1 (`index.html`, `styles.css`, `app.js`)
- [x] Grant `max-song-04` collaborator access on `songleather/songleather.github.io` and push `main`

### Phase 1 — Business & Catalog Lock *(Complete)*
- [x] Lock product lineup (5 wallets: Unison, Cadence, Duet, Solo V1, Opus; remove Chord & Solo V2; keep Basic Belt & Keychain; ignore Knife & Sheaths)
- [x] Lock primary leather (**Buttero**), MTO fulfillment (~1/week), US-only shipping, **5-Year Stitch Warranty**
- [x] Lock high-margin pricing ladder (accessible origami folds, premium hand-stitched tiers, $75 belt, $25 keychain, $225 Shell Cordovan)
- [x] Curate award-winning product website inspiration links

### Phase 2 — Visual Assets *(In Progress — Parallel Blender Session)*
- [x] Isolated Blender studio renders (`front.png`, `back.png`) + pixel-aligned hero pairs (`hero_color.png`, `hero_outline.png`) for the 5 wallets
- [x] Clean product visuals for Basic Veg-Tan Belt and Leather Keychain
- [ ] Pair renders with 1–2 real Buttero macro/patina photos

### Phase 3 — Production Site Build (`website/`) *(Complete)*
- [x] Review Phase 2 Blender outputs & integrate into Hero (Scroll-rotate + Tucked Name + 2-texture WebGL Liquid Cursor Reveal)
- [x] Refine 5-Wallet 3D Cylindrical Carousel + Real Blender Front/Back 3D Product Flip + Label Swap
- [x] Add Hardgraft-style borderless product grid (All 5 Wallets + Shell Cordovan + Basic MTO Belt + Keychain) + Search & Cart drawer
- [x] Add Editorial Interludes, Origin Story, Buttero Craft, 5-Year Stitch Warranty & US MTO policies
- [x] Add the belt and keychain studio views to their product cards and detail views
- [ ] Optional: WebP optimization

### Phase 4 — Stripe Checkout & Security
- [ ] Set up Stripe account & create **Stripe Payment Links** for each item (with Waist Size & Leather Color custom fields)
- [ ] Wire "Buy Now" buttons (zero secret keys in repo; 100% Stripe-hosted PCI-compliant checkout)
- [ ] Add Shipping (US-only), 5-Year Stitch Warranty, Returns & Privacy footer
- [ ] End-to-end test purchase in Stripe Test Mode

### Phase 5 — Launch & Custom Domain
- [ ] Push live to `https://songleather.github.io` to verify everything in production
- [ ] Buy custom domain (`songleather.com` or preferred) and connect HTTPS hosting
- [ ] Link from Instagram, TikTok, and Etsy

---

## Asset Status by Product

| Product | SKU | Photo | CAD (`.f3d`) | Blender Renders | Stripe Link |
|---|---|---|---|---|---|
| **The Unison** | `SL-FW-UNISON-V1` | `assets/photos/unison.jpg` | Yes | Verified · [Front](assets/renders/unison/front.png) / [interior](assets/renders/unison/back.png) · [Hero color](assets/renders/unison/hero_color.png) / [outline](assets/renders/unison/hero_outline.png) | Pending |
| **The Cadence** | `SL-FW-CADENCE-V1` | `assets/photos/cadence.jpg` | Yes | Verified · [Front](assets/renders/cadence/front.png) / [reverse](assets/renders/cadence/back.png) · [Hero color](assets/renders/cadence/hero_color.png) / [outline](assets/renders/cadence/hero_outline.png) | Pending |
| **The Duet** | `SL-FW-DUET-V1` | Pending | Yes | Verified · [Front](assets/renders/duet/front.png) / [reverse](assets/renders/duet/back.png) · [Hero color](assets/renders/duet/hero_color.png) / [outline](assets/renders/duet/hero_outline.png) | Pending |
| **The Solo (V1)** | `SL-CH-SOLO-V1` | `assets/photos/solo.jpg` | — | Render verified (V1 reconstruction) · [Front](assets/renders/solo/front.png) / [reverse](assets/renders/solo/back.png) · [Hero color](assets/renders/solo/hero_color.png) / [outline](assets/renders/solo/hero_outline.png) | Pending |
| **The Opus** | `SL-BF-OPUS-V1` | `assets/photos/opus.jpg` | Yes | Verified · [Front](assets/renders/opus/front.png) / [interior](assets/renders/opus/back.png) · [Hero color](assets/renders/opus/hero_color.png) / [outline](assets/renders/opus/hero_outline.png) | Pending |
| **Basic Veg-Tan Belt** | `SL-BELT-0001` | Pending | Yes | Verified · [Front](assets/renders/belt/front.png) / [alternate view](assets/renders/belt/back.png) · [Hero color](assets/renders/belt/hero_color.png) / [outline](assets/renders/belt/hero_outline.png) | Pending |
| **Leather Keychain** | `SL-SM-KEYCHAIN-V1` | `assets/photos/keychain.jpg` | Yes | Verified · [Front](assets/renders/keychain/front.png) / [reverse](assets/renders/keychain/back.png) · [Hero color](assets/renders/keychain/hero_color.png) / [outline](assets/renders/keychain/hero_outline.png) | Pending |

### Supplemental render sets

The Chord (SL-CH-CHORD-V1) · Verified · [Front](assets/renders/chord/front.png) / [reverse](assets/renders/chord/back.png) · [Hero color](assets/renders/chord/hero_color.png) / [outline](assets/renders/chord/hero_outline.png)

Masaka Belt (SL-BELT-0002) · Verified · [Front](assets/renders/masaka-belt/front.png) / [alternate view](assets/renders/masaka-belt/back.png) · [Hero color](assets/renders/masaka-belt/hero_color.png) / [outline](assets/renders/masaka-belt/hero_outline.png)

Nomad Belt (SL-BELT-0003) · Verified · [Front](assets/renders/nomad-belt/front.png) / [alternate view](assets/renders/nomad-belt/back.png) · [Hero color](assets/renders/nomad-belt/hero_color.png) / [outline](assets/renders/nomad-belt/hero_outline.png)

### Render and source notes

All six wallet sets and four accessory sets passed the RGBA transparency and 1600 × 1000 hero background checks. The wallet and keychain detail views are 1200 × 1500. The belt views are 1400 × 1100. Each hero pair shared the same camera and pose. Native-resolution silhouette comparisons found a 0 px horizontal and vertical offset in every pair. Background borders matched `#F6F3EE`, and the line art used `#2B241E` strokes.

- Opus now uses a single shared stitch hole at each sewn corner, with approximately 2.7 mm spacing along both legs of the seam.
- Solo V1 is a photo-based reconstruction. The front reference's revision, physical dimensions, and reverse pocket shape are unconfirmed.
- Chord and Cadence use the studio's natural veg-tan material. Cadence depicts one stitch line along the bottom.
- Unison and Duet use the extracted Fusion profiles and folded CAD previews. The posed folds and layer clearances were set in Blender. Duet uses a two-tone finish.
- The belts use the extracted strap profiles, with coiled display poses and approximated hardware. The keychain uses the extracted S-fold strap and a rebuilt [Tandy nickel-plated chap snap](https://tandyleather.com/products/chap-snaps), SKU `1164-00`. Its 19.05 mm strap opening sets the scale. The remaining clip dimensions are estimated from photos. Orthographic front, side, bottom, and top renders are saved with the keychain design previews.
- The existing belt and keychain tracing files passed local geometry and format checks. The STL meshes are closed and 1.5 mm thick. The 3MF files specify millimeters, and the DXFs contain CUT and EMBOSS layers. Solo V1 lacks a verified tracing pattern.
