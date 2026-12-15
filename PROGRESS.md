# Song Leather Website & Launch Plan — Progress Tracker

**Live Testbed:** https://songleather.github.io  
**Repository:** https://github.com/songleather/songleather.github.io.git  
**Brand Guide:** [BRAND_IDENTITY.md](BRAND_IDENTITY.md)  
**Primary Design Inspiration:** [Hardgraft](https://www.hardgraft.com)

---

## Locked Business & Brand Spec

- **Business Model:** Lean, high-margin solo craft business (~1 piece/week, 100% Made to Order, 1–2 week turnaround).
- **Primary Leather:** **Conceria Walpier Buttero** (Italian full-grain vegetable-tanned leather).
- **Shipping & Warranty:** US-only shipping · **5-Year Stitch Warranty**.
- **Brand Identity:** `Song Leather` (Title Case, `Cormorant Garamond`, tight `0.01em` tracking), sharp miter-corner hourglass mark (`2.4–2.6` web/print, `3.2` physical leather stamp), washed-out warm cream ground (`#F4F1EA`), floating borderless header (brand left, nav right, cart hides `0`), outlined transparent buttons.
- **v1 Main Page Lineup:**
  - **Wallets (5):** **The Unison** ($45), **The Cadence** ($55), **The Duet** ($65), **The Opus** ($185), **The Verse** ($120); grid is 3 on top, 2 on the bottom
  - **Belts & Small Goods (2):** **Basic Veg-Tan Belt** ($75 MTO), **Leather Keychain** ($25)
  - **Separate Future Page:** Shell Cordovan Editions ($225+)
  - **Retired / Excluded:** The Solo (V1 & V2), The Chord, Artemis Carving Knife, Slip Sheaths.

---

## Phased Build & Launch Roadmap

### Phase 0 — Foundation & Repo Setup *(Complete)*
- [x] Clone `songleather.github.io` repo into `website/`
- [x] Ignore nested `website/` repo in parent `Song Leather/.gitignore`
- [x] Grant `max-song-04` collaborator access and push `main` live to GitHub Pages

### Phase 1 — Business, Pricing & Brand Identity *(Complete)*
- [x] Complete market research & lock high-margin pricing ladder (fast origami pieces + high-margin hand-stitched bifold)
- [x] Lock operations (Italian Buttero, 100% MTO ~1/week, US-only shipping, 5-Year Stitch Warranty)
- [x] Build interactive [brand-board.html](brand-board.html) and lock official [BRAND_IDENTITY.md](BRAND_IDENTITY.md)

### Phase 2 — Initial Visual Assets *(Complete)*
- [x] Generate transparent Blender renders (`front.png`, `back.png`) for wallets, belts, and keychain (trimmed cleanly into `assets/trimmed/`)
- [x] Isolate real Buttero product photos (`unison-cutout.png`, `cadence-cutout.png`, `opus-cutout.png`) with hands & backgrounds cleanly removed

### Phase 3 — Storefront Build & Editorial Polish *(Complete)*
- [x] Floating borderless header (sharp logo + smaller `Song Leather` left; `MENU · SEARCH · ACCOUNT · CART` right; cart hides `0`)
- [x] Real *Unison* photo hero with bottom-middle serif overlay (`The Unison` / `No-stitch origami wallet` / `Take a look`) and gentle scroll turn *(liquid reveal permanently removed)*
- [x] Hardgraft-inspired borderless 4-wallet row + 2-column Belts & Small Goods row (uniform baseline alignment, subtle 3D hover tilt, overlapping titles, clean `+` add-to-cart symbol, slanted keychain)
- [x] Rounded Quick-View modal with interactive **drag-to-rotate 3D preview**, clean serif **Features** list (*Materials, Capacity, Turnaround, Warranty*), and outlined transparent buttons
- [x] Editorial Buttero craft interlude, full **Shift to sustainability.** manifesto, monumental `SHIFT TO SUSTAINABILITY` closing statement, Subscribe modal, and simple footer (`© Song Leather 2026 · Contact · Privacy · Terms · Returns · Warranty`)

### Phase 4 — Stripe Checkout & Security *(Next Up)*
- [ ] Create Stripe account (business info, payout bank, US tax/shipping settings)
- [ ] Create **Stripe Payment Links** for all 6 v1 items (with custom fields: Waist Size for Belt, Leather Color for Wallets)
- [ ] Wire each `stripeUrl` into `PRODUCTS` in `app.js` + connect `Account` button to Stripe Customer Portal
- [ ] Connect Subscribe form to a simple free email list tool (e.g., Buttondown, MailerLite, or Formspree)
- [ ] Run end-to-end test purchase in Stripe Test Mode

### Phase 5 — Public Launch & Custom Domain
- [ ] Buy custom domain (`songleather.com` or preferred) and connect HTTPS hosting
- [ ] Link live storefront from Instagram, TikTok, and Etsy

### Phase 6 — Real-Photo-to-3D Upgrade & Lineup Expansion *(Future)*
- [ ] **Real-Photo-to-3D Capture Plan:**
  - Shoot **4–6 straight-on photos per piece** on matte white/cream paper next to an overcast window (Front, Back, Open Interior, 1 close-up Buttero grain + stitch macro, 1 edge/thickness shot)
  - Swap remaining render placeholders (*The Duet*, *Basic Veg-Tan Belt*, *Leather Keychain*) with 100% real isolated photo cutouts
  - Project real Buttero photo textures onto the products' CAD meshes (SolidCraft designs, `designs/leather-goods/*/*/solidcraft/*-solidcraft.glb`) in Blender (real grain + micro-bump + exact CAD geometry) and export lightweight Draco-compressed **`.glb`** files (< 2 MB each)
  - Drop `.glb` models into the Quick-View modal via `<model-viewer>` for true 360° real-leather spinning
- [ ] Add dedicated **Shell Cordovan Editions ($225+)** page
- [ ] Expand catalog with **Simple Notebook Covers**, **Valet Trays**, and **Keychain Add-Ons**

---

## Current Asset Status

| Product | Price | Grid Front | Reverse / Hover | Stripe Link |
|---|---:|---|---|---|
| **The Unison** | $45 | Real cutout (`unison-cutout.png`) | Trimmed render (`unison-back.png`) | Pending (Phase 4) |
| **The Cadence** | $55 | Real cutout (`cadence-cutout.png`) | Trimmed render (`cadence-back.png`) | Pending (Phase 4) |
| **The Duet** | $65 | Trimmed render (`duet-front.png`) | Trimmed render (`duet-back.png`) | Pending (Phase 4) |
| **The Opus** | $185 | Real cutout (`opus-cutout.png`) | Trimmed render (`opus-back.png`) | Pending (Phase 4) |
| **The Verse** | $120 | Trimmed render (`verse-front.png`) | Trimmed render (`verse-back.png`) | Pending (Phase 4) |
| **Basic Veg-Tan Belt** | $75 | Trimmed Bandera render (`belt-front.png`) | Trimmed render (`belt-back.png`) | Pending (Phase 4) |
| **Leather Keychain** | $25 | Corrected fold render (`keychain-front.png`) | Trimmed render (`keychain-back.png`) | Pending (Phase 4) |

### Accessory hardware revisions

- The Basic Belt uses the 1½-inch nickel Bandera 1652-03 mesh from the saved Fusion Hardware model. The front, side, top, and bottom views are saved with the belt design previews. [Tandy Bandera](https://tandyleather.com/products/bandera-buckles)
- The supplemental Masaka Belt uses the saved 30 mm Fusion Hardware model for the brass frame and tongue. Its four hardware views are saved with the belt design previews. [Masaka supplier reference](https://www.rmleathersupply.com/products/japan-brass-co-masaka-belt-buckle-solid-brass)
- The supplemental Nomad Belt uses both locking loops from the saved 35 mm nickel Fusion Hardware model. Its four hardware views are saved with the belt design previews. [Nomad supplier reference](https://www.rmleathersupply.com/products/belt-buckles-italian-nomad-over-under-solid-brass)
- The keychain has the chap-snap return tucked beneath the ring flap, with the 14.29 mm Line 24 cap facing outward. The cap and post, socket, and stud with rear eyelet are three separate installed parts. The raised 31.75 mm split ring clears the leather in the Blender mesh. [Tandy Chap Snap](https://tandyleather.com/products/chap-snaps) · [Tandy Line 24 snaps](https://tandyleather.com/products/1263-045-line-24-snaps-nickel-free)

All four updated hero pairs align at 0 px horizontal and vertical offset. The saved Fusion buckle models are reconstructions from supplier references. The keychain fold and snap fit were checked in Blender.

### CAD source (2026-12-10)

Song Leather's CAD moved from Fusion 360 to SolidCraft. Each product's design is now in `designs/leather-goods/<type>/<model>/solidcraft/` in the parent repo. The website's models and turntables are unchanged: they were already built from the same geometry. Each converted design matches Fusion, and the Key (145 mm strap) and Folio match the templates and the models shown here. The buckle hardware models mentioned above are still the earlier Fusion reconstructions, carried into the belts' SolidCraft designs as plain solids.


### Baked shadows and accessory updates (2026-12-14)

- The hero, the Chord, the four companion wallets, The Segno and The Folio now have a soft overhead contact shadow baked into their renders (`designs/leather-goods/blender/overhead_shadow.py`). The CSS `drop-shadow` is off for them. The Key, Quartet and Note keep the CSS shadow. Cards are sized at true scale from the leather's own box (`lx, ly, lw, lh` in each turn spec), so the shadow spills past the card.
- The Segno lies flat with its buckle forward. The Folio's closed cover shows the notebook pressing through, in the stills and in its 3D model.
- The Segno and Folio sit right under the "Handcrafted wallets…" line, above the three pillars.
- The Ensemble's opened flap rolls once out of the back panel instead of folding twice over the top edge, in the still and the 3D model.
- The Quartet is $20 for the set of four.
- The black, natural and whiskey versions under `assets/wallets/<colour>/` are updated to match.
