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
- **Excluded from v1:** The Chord, Solo V2, Artemis Carving Knife, V1/V2 Slip Sheaths.

### Final v1 Product Lineup & Pricing

| Product | Category | Construction | SKU | Price |
|---|---|---|---|---:|
| **The Unison** | Origami / Folding *(Focus)* | No-stitch single-piece fold (Buttero) | `SL-FW-UNISON-V1` | **$45** |
| **The Cadence** | Origami / Folding *(Focus)* | One-stitch fold (Buttero) | `SL-FW-CADENCE-V1` | **$55** |
| **The Duet** | Origami / Folding *(Focus)* | Two-piece interlocking fold (Buttero) | `SL-FW-DUET-V1` | **$65** |
| **The Solo** | Cardholder *(High-Margin Stitched)* | V1 three-pocket hand saddle-stitched (Buttero) | `SL-CH-SOLO-V1` | **$95** |
| **The Opus** | Bifold *(High-Margin Stitched)* | Flagship vertical bifold, hand-stitched (Buttero) | `SL-BF-OPUS-V1` | **$185** |
| **Shell Cordovan Edition** | MTO Upgrade | Premium Shell Cordovan | `SL-MTO-CORDOVAN` | **$225** |
| **Basic Veg-Tan Belt** | Belt (MTO) | Custom waist size, basic buckle | `SL-BELT-0001` | **$75** |
| **Leather Keychain** | Small Item | Handcrafted Buttero keychain | `SL-SM-KEYCHAIN-V1` | **$25** |

---

## Phased Build & Launch Roadmap

### Phase 0 — Foundation & Mockup
- [x] Clone `songleather.github.io` repo into `website/`
- [x] Ignore nested `website/` repo in parent `Song Leather/.gitignore`
- [x] Build interactive animation mockup v0.1 (`index.html`, `styles.css`, `app.js`)
- [ ] Grant `max-song-04` collaborator access on `songleather/songleather.github.io` and push `main`

### Phase 1 — Business & Catalog Lock *(Complete)*
- [x] Lock product lineup (5 wallets: Unison, Cadence, Duet, Solo V1, Opus; remove Chord & Solo V2; keep Basic Belt & Keychain; ignore Knife & Sheaths)
- [x] Lock primary leather (**Buttero**), MTO fulfillment (~1/week), US-only shipping, **5-Year Stitch Warranty**
- [x] Lock high-margin pricing ladder (accessible origami folds, premium hand-stitched tiers, $75 belt, $25 keychain, $225 Shell Cordovan)
- [x] Curate award-winning product website inspiration links

### Phase 2 — Visual Assets *(In Progress — Parallel Blender Session)*
- [ ] Isolated Blender studio renders (`front.png`, `back.png`) + pixel-aligned hero pairs (`hero_color.png`, `hero_outline.png`) for the 5 wallets
- [ ] Clean product visuals for Basic Veg-Tan Belt and Leather Keychain
- [ ] Pair renders with 1–2 real Buttero macro/patina photos

### Phase 3 — Production Site Build (`website/`)
- [ ] Review Phase 2 Blender outputs & integrate into Hero (Liquid Cursor Reveal)
- [ ] Refine 5-Wallet 3D Cylindrical Carousel + 3D Product Flip + Label Swap
- [ ] Add Basic MTO Belt section (wide layout + waist-size guide) + Keychain card
- [ ] Add Origin Story, Buttero Craft, 5-Year Stitch Warranty & Shell Cordovan ($225) MTO inquiry
- [ ] Mobile/touch polish & image optimization (WebP)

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
| **The Unison** | `SL-FW-UNISON-V1` | `assets/photos/unison.jpg` | Yes | In progress | Pending |
| **The Cadence** | `SL-FW-CADENCE-V1` | `assets/photos/cadence.jpg` | Yes | In progress | Pending |
| **The Duet** | `SL-FW-DUET-V1` | Pending | Yes | In progress | Pending |
| **The Solo (V1)** | `SL-CH-SOLO-V1` | `assets/photos/solo.jpg` | — | In progress | Pending |
| **The Opus** | `SL-BF-OPUS-V1` | `assets/photos/opus.jpg` | Yes | In progress | Pending |
| **Basic Veg-Tan Belt** | `SL-BELT-0001` | Pending | Yes | Pending | Pending |
| **Leather Keychain** | `SL-SM-KEYCHAIN-V1` | `photos/small-item_keychain_02.jpg` | Yes | Pending | Pending |
