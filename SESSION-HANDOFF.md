# Song Leather Website — Session Handoff

**Date:** 2026-12-09  
**Workspace:** `c:\Users\msong\Projects\Song Leather`  
**Website Repo:** `c:\Users\msong\Projects\Song Leather\website` (`https://github.com/songleather/songleather.github.io.git`, live at `https://songleather.github.io`)  
**Local Dev Server:** Run `python -m http.server 8080 --directory "c:\Users\msong\Projects\Song Leather\website"` → `http://localhost:8080`

---

## 1. Completed in This Session

### Lineup & Assets Cleanup
- **Removed The Chord** from the active lineup docs:
  - Updated `product_naming_scheme.md`, `Designs/README.md`, and `designs/leather-goods/RENDER-PLAN.md`.
  - Deleted unused website assets `website/assets/renders/chord/` and `website/assets/photos/chord.jpg`.
  - Left the historical CAD/template archive in `designs/leather-goods/cardholders/chord/` intact.
- **Verified all Blender renders:** All 4 active wallets (`unison`, `cadence`, `duet`, `opus`) have complete 4-file sets (`front.png`, `back.png` at 1200×1500 RGBA; `hero_color.png`, `hero_outline.png` at 1600×1000 RGB). Today's updated Bandera **Belt** and corrected **Keychain** (chap snap + Line 24 snap + 32 mm split ring) renders are also complete and trimmed in `website/assets/trimmed/`.
- **Checked for real Duet photo:** No real photo of **The Duet** exists in `photos/` yet, so Duet currently uses its trimmed Blender renders (`assets/trimmed/duet-front.png` & `duet-back.png`). Once Max drops a real Duet photo into `photos/`, crop/remove the background and swap it in.

### Storefront Design, Copy & Layout Polish (`index.html`, `styles.css`, `app.js`)
- **Warm ivory bone palette:** Updated `--stone: #f6f0e4`, `--stone-deep: #ede4d3`, `--paper: #fbf7ef`, plus a subtle translucent scroll backdrop on `#topbar`.
- **Warmer, more inviting top typography:** Loaded **Fraunces** (soft optical serif) for the `Song Leather` wordmark & display headings and **Plus Jakarta Sans** for top nav links (`MENU · SEARCH · ACCOUNT · CART`), paired with **Cormorant Garamond** for editorial body/product copy.
- **Page flow updated (Top → Bottom):**
  1. Scroll-driven **The Opus** "being built" hero (`#craftHero`)
  2. **4 Wallets** side-by-side (`The Unison`, `The Cadence`, `The Duet`, `The Opus`)
  3. **Interlude 1:** *Handcrafted wallets, belts, and small leather goods made in Houston from full-grain Italian Buttero vegetable-tanned leather.*
  4. **Belts & Keychain** row (renamed to **`Belt`** and **`Keychain`**, updated Keychain specs to chap snap + Line 24 snap + 32 mm split ring)
  5. **Interlude 2:** *Honest folds, hand-finished edges, and everyday pieces built to age with you — backed by a five-year stitch warranty.*
  6. **Notebook Covers (Coming Soon)** teaser section (`#notebooks`) with minimal architectural SVG + `Notify Me When It Drops` button (opens `#subscribeModal`) + linked in `MENU` drawer.
  7. **Shift to Sustainability** manifesto (removed top border divider line and removed oversized `SHIFT TO SUSTAINABILITY` heading) → `Subscribe to Song Leather` → Footer.
- **Footer Contact Popup:** Footer `Contact` button now opens `#contactModal` (`Contact` on left, `✕` on right, workshop intro, email `songleatherworks@gmail.com`, Houston TX / US shipping, turnaround, Instagram/TikTok/Etsy links).
- **Spacing, alignment & cart polish:**
  - Product captions moved lower (`margin-top: 10px`; Belt caption `margin-top: 20px`).
  - Optical centering nudge (`+10px` right) applied to **The Unison** front cutout (`.hg-item.is-nudge-right`).
  - Smooth slide-in/fade animation for cart/menu drawers & backdrop; smaller superscript cart badge (`0.56rem`) with subtle bump animation.
  - Cart footer copy updated to *"Made to order · US shipping & tax calculated at checkout."* and *"Proceed to Checkout"* (removed "Stripe Checkout" mentions).

---

## 2. Paused Task — Finish the Scroll-Driven "Being Built" Hero

### User's Requirement
- **Larger, centered wallet** with **NO right-side text column**.
- As the user scrolls down, the wallet should feel like it is **being built**: panels coming together, leather **folding in on itself**, and waxed linen **saddle-stitches sewing along the seam**, settling into the finished wallet before handing off to the 4-wallet lineup below.
- Light, ephemeral floating craft notes can drift in/out delicately at key scroll beats without cluttering the wallet.

### Exact Progress Saved on Disk (Paused Mid-Render)
A subagent (`Scroll-Craft Hero Architect`) already implemented the frontend and began rendering the 96-frame transparent WebP sequence from `designs/leather-goods/bifolds/opus/blender/opus.blend` before the task was paused:

- **Frontend already wired (cache-busted at `?v=5`):**
  - `website/index.html`, `website/styles.css`, and `website/app.js` (`initCraftHero()`, lines ~475–600) are already updated to scrub **96 transparent WebP frames** (`assets/hero-opus/frame_000.webp` through `frame_095.webp`) onto `#craftCanvas`, with 4 ephemeral floating `.craft-note` callouts.
- **Rendered frames completed so far (37 / 96):**
  - `website/assets/hero-opus/frame_000.webp` through `frame_036.webp` are already rendered (~12–20 KB each).
  - **Missing:** `frame_037.webp` through `frame_095.webp` (59 frames remaining).
- **Preserved Blender render & verification scripts:**
  - Render script: `C:\Users\msong\.gemini\antigravity\brain\3aff055a-8658-46dd-ab96-07ba5f6dd23d\scratch\render_opus_hero.py`
  - Verification script: `C:\Users\msong\.gemini\antigravity\brain\3aff055a-8658-46dd-ab96-07ba5f6dd23d\scratch\verify_hero.py`
  - Storyboard/test frames (for reference): `C:\Users\msong\.gemini\antigravity\brain\3aff055a-8658-46dd-ab96-07ba5f6dd23d\scratch\storyboard_v2\`

### Next Steps to Resume & Finish the Hero
1. Inspect `render_opus_hero.py` and run it (skipping already-rendered `frame_000.webp`–`frame_036.webp` if supported, or adding a quick `if os.path.exists(out_path): continue` guard) to render `frame_037.webp`–`frame_095.webp` into `website/assets/hero-opus/`.
2. Spot-check key frames (e.g., `frame_000`, `frame_025`, `frame_055`, `frame_080`, `frame_095`) visually with `read_file` to verify that panel assembly, folding, stitching, transparency, and framing look clean on `#F6F0E4`.
3. Run `verify_hero.py` (or test at `http://localhost:8080`) to verify smooth 60fps scroll scrubbing, zero console/404 errors, proper mobile layout, and clean handoff into `#wallets`.
4. Clean up `website/assets/trimmed/opus-hero-color.png` and `website/assets/trimmed/opus-hero-outline.png` if no longer referenced by `index.html`.

---

## 3. Upcoming Items (After Hero is Finished)

1. **Duet Real Photo Cutout:** Once Max provides a real photo of The Duet, isolate/remove the background and replace `assets/trimmed/duet-front.png`.
2. **Finalize Footer Popup Copy:** Review/edit copy for `Contact`, `Privacy`, `Terms`, `Returns`, and `Warranty` with Max.
3. **Internal Catalog Website (Optional Next Project):** Max wants a separate private/local catalog site for his own use showing all wallets/models (active, prototype, retired), renders/photos, SKUs, specs, and status. Keep it outside the public `website/` repo (e.g., `catalog/` in the parent repo).
4. **Phase 4 — Checkout & Launch:** Wire Stripe Payment Links (`stripeUrl`) + Stripe Customer Portal + real email endpoint for `#subscribeForm`, then commit & push `website/` to `songleather.github.io` (remember: `website/` is its own nested git repo!).
