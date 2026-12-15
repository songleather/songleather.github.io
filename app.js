// Song Leather storefront. The catalog contains one entry per product.
const PRODUCTS = [
  {
    id: "unison",
    name: "The Ensemble",
    type: "Origami Wallet",
    subtitle: "No-stitch origami wallet",
    materials: "Full-grain Italian Buttero veg-tan",
    section: "wallets",
    turn: { frames: 8, w: 503, h: 435, mmPerPx: 0.264000, lx: 144, ly: 12, lw: 216, lh: 374 }, // Blender turntable (assets/turn/unison), from its back pose; baked overhead shadow, l*: leather box
    price: 45,
    capacity: "4–6 cards + folded bills",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Craft Guarantee",
    story: "Every part playing together — an outer sleeve and an inner wrap of vegetable-tanned leather, their folds locking into each other with zero thread.",
    photo: "assets/photos/unison-cutout.png",
    inside: "assets/trimmed/unison-open.png?v=18",
    front: "assets/trimmed/unison-back.png?v=16", // the plain side, as the card and the 3D view show it
    back: "assets/trimmed/unison-front.png?v=16",
    photoYaw: 24,
    model: "assets/models/unison.glb?v=13",
    modelOpen: "assets/models/unison-open.glb?v=18", // the top flap lifted, one soft roll from the back panel (build_unison.py)
    viewYaw: 24, // the tucked tab and slit only read at an angle
    flip: true, // the model was built with its back toward the camera
    stripeUrl: null,
  },
  {
    id: "cadence",
    name: "The Staccato",
    type: "Origami Wallet",
    subtitle: "One-stitch origami wallet",
    materials: "Full-grain Italian Buttero, waxed linen thread",
    section: "wallets",
    turn: { frames: 8, w: 542, h: 452, mmPerPx: 0.264000, lx: 162, ly: 12, lw: 229, lh: 391 }, // Blender turntable (assets/turn/cadence), from its back pose; baked overhead shadow, l*: leather box
    price: 55,
    capacity: "4–7 cards + quick thumb slot",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "One short, crisp note — an origami fold anchored by a single hand-stitched seam.",
    photo: "assets/photos/cadence-cutout.png",
    front: "assets/trimmed/cadence-back.png?v=16", // diagonal-pocket side, as the card and the 3D view show it
    back: "assets/trimmed/cadence-front.png?v=16",
    photoYaw: 6,
    model: "assets/models/cadence.glb?v=14",
    leather: "cognac", // modelled in natural; shown in cognac like the rest
    flip: true, // diagonal-pocket side forward
    stripeUrl: null,
  },
  {
    id: "duet",
    name: "The Duet",
    type: "Folding Wallet",
    subtitle: "Two-piece folding wallet",
    materials: "Full-grain Italian Buttero, waxed linen thread",
    section: "wallets",
    turn: { frames: 8, w: 515, h: 311, mmPerPx: 0.264000, lx: 89, ly: 12, lw: 336, lh: 267 }, // Blender turntable (assets/turn/duet), baked overhead shadow, l*: leather box
    price: 65,
    capacity: "6–8 cards + folded cash",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "Two pieces playing as one — a compact two-piece folding structure in a single tone of vegetable-tanned Buttero.",
    front: "assets/trimmed/duet-front.png?v=16",
    back: "assets/trimmed/duet-back.png?v=16",
    isRender: true,
    isWide: true,
    photoYaw: 6,
    model: "assets/models/duet.glb?v=13",
    stripeUrl: null,
  },
  {
    id: "verse",
    name: "The Motif",
    type: "Vertical Bifold",
    subtitle: "Slim vertical bifold",
    materials: "Full-grain Italian Buttero, hand saddle-stitched",
    section: "wallets-2",
    turn: { frames: 8, w: 558, h: 439, mmPerPx: 0.264000, lx: 156, ly: 12, lw: 244, lh: 376 }, // Blender turntable (assets/turn/verse), baked overhead shadow, l*: leather box
    price: 120,
    capacity: "6–8 cards + folded cash",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "A familiar theme, played our way — a slim vertical bifold with stepped, chamfered card pockets, in one tone of Buttero inside and out.",
    front: "assets/trimmed/verse-front.png?v=16",
    back: "assets/trimmed/verse-back.png?v=16",
    isRender: true,
    photoYaw: 6,
    model: "assets/models/verse.glb?v=13",
    modelOpen: "assets/models/verse-open.glb?v=13",
    stripeUrl: null,
  },
  {
    id: "opus",
    name: "The Chord",
    type: "Vertical Bifold",
    subtitle: "Vertical bifold",
    materials: "Full-grain Italian Buttero, hand saddle-stitched",
    section: "wallets-2", // second row: The Chord and The Motif
    turn: { frames: 8, w: 534, h: 475, mmPerPx: 0.264000, lx: 144, ly: 12, lw: 253, lh: 415 }, // Blender turntable (assets/turn/opus), baked overhead shadow, l*: leather box
    price: 185,
    capacity: "10–12 cards + folded cash",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "Many notes struck as one — our flagship vertical bifold, hand-stitched to order with full everyday capacity.",
    photo: "assets/photos/opus-cutout.png",
    front: "assets/trimmed/opus-front.png?v=16",
    photoYaw: 6,
    leather: "cognac",
    back: "assets/trimmed/opus-back.png?v=16",
    model: "assets/models/opus.glb?v=13",
    modelOpen: "assets/models/opus-open.glb?v=13",
    stripeUrl: null,
  },
  {
    id: "belt",
    name: "The Segno",
    type: "Belt",
    subtitle: "Custom waist size · Made to order",
    materials: "Heavy full-grain veg-tan strap, solid hardware",
    section: "belts-small",
    turn: { frames: 8, w: 537, h: 368, mmPerPx: 0.36267, lx: 58, ly: 12, lw: 420, lh: 319 }, // Blender turntable (assets/turn/belt), lying flat, buckle forward; baked overhead shadow, l*: leather box
    price: 75,
    capacity: "Custom fitted waist size (28″–44″)",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Hardware & Craft Warranty",
    story: "Like the sign that sends the music back around, it loops back to its buckle. Cut to your exact waist from thick full-grain vegetable-tanned leather with hand-burnished edges.",
    front: "assets/trimmed/belt-front.png?v=17",
    back: "assets/trimmed/belt-back.png?v=17",
    isRender: true,
    isBelt: true,
    photoYaw: -28,
    model: "assets/models/belt.glb?v=13",
    leather: "cognac",
    stripeUrl: null,
  },
  {
    id: "keychain",
    name: "The Key",
    type: "Keychain",
    subtitle: "Everyday carry key loop",
    materials: "Italian Buttero, chap snap & Line 24 snap",
    section: "small-goods",
    turn: { frames: 8, w: 176, h: 560, mmPerPx: 0.19333333333333333 }, // Blender turntable (assets/turn/keychain)
    leather: "cognac", // cognac in the 3D viewer, nickel hardware, matching its card
    price: 25,
    capacity: "Chap snap hook + 32 mm split ring",
    turnaround: "Made to order · 1 week",
    warranty: "5-Year Craft Guarantee",
    story: "A clean, pocket-friendly leather key loop with a tucked chap-snap fold and solid split ring, designed to age alongside your wallet and belt.",
    front: "assets/trimmed/keychain-front.png?v=13",
    back: "assets/trimmed/keychain-back.png?v=13",
    isRender: true,
    isSlanted: true,
    photoYaw: 28,
    model: "assets/models/keychain.glb?v=13",
    stripeUrl: null,
  },
  {
    id: "notebook-cover",
    name: "The Folio",
    type: "A5 Notebook Cover",
    subtitle: "One-piece cover with tapered sleeves",
    materials: "Full-grain Italian Buttero, waxed linen thread",
    section: "belts-small",
    turn: { frames: 8, w: 575, h: 630, mmPerPx: 0.41333, lx: 121, ly: 11, lw: 336, lh: 557 }, // Blender turntable (assets/turn/notebook-cover), closed with the notebook pressing through; baked overhead shadow, l*: leather box
    price: 85,
    capacity: "A5 pages (148 × 210 mm) with 202 mm insert covers",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "Cut from a single piece of Buttero. Tapered sleeves fold inside to hold your notebook, hand-stitched along the top and bottom, made to carry your sketches and notes for years.",
    loaded: "assets/trimmed/notebook-cover-loaded.png?v=18",
    closedLoaded: "assets/trimmed/notebook-cover-closed-loaded.png?v=18",
    modelLoaded: "assets/models/notebook-cover-loaded.glb?v=17",
    front: "assets/trimmed/notebook-cover-front.png?v=18",
    back: "assets/trimmed/notebook-cover-back.png?v=18",
    isRender: true,
    photoYaw: 6,
    model: "assets/models/notebook-cover.glb?v=18",
    stripeUrl: null,
  },
  {
    id: "quartet",
    name: "The Quartet",
    type: "Coasters",
    subtitle: "Set of four leather coasters",
    materials: "Thick 8–10 oz full-grain veg-tan, water-resistant top coat",
    section: "small-goods",
    turn: { frames: 8, w: 440, h: 494, mmPerPx: 0.2613333333333333 }, // Blender turntable (assets/turn/quartet)
    leather: "cognac", // cognac in the 3D viewer, nickel hardware, matching its card
    displayScale: 0.62, // shown smaller, closer to its real size beside the keychain
    price: 20, // the set of four
    capacity: "Four 100 × 100 mm coasters",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Craft Guarantee",
    story: "Four voices, one set. Heavy veg-tan cut square with softly rounded corners, beveled and burnished edges, and a top coat that shrugs off rings.",
    single: "assets/trimmed/quartet-single.png?v=14",
    modelSingle: "assets/models/quartet-single.glb?v=14",
    front: "assets/trimmed/quartet-front.png?v=13",
    back: "assets/trimmed/quartet-back.png?v=13",
    isRender: true,
    photoYaw: 24,
    model: "assets/models/quartet.glb?v=13",
    stripeUrl: null,
  },
  {
    id: "note",
    name: "The Note",
    type: "Key Fob",
    subtitle: "Folded key fob",
    materials: "Full-grain veg-tan, solid brass rivet & split ring",
    section: "small-goods",
    turn: { frames: 8, w: 145, h: 579, mmPerPx: 0.19333333333333333 }, // Blender turntable (assets/turn/note)
    leather: "cognac", // cognac in the 3D viewer, nickel hardware, matching its card
    displayScale: 0.72, // shown smaller, closer to its real size beside the keychain
    price: 15,
    capacity: "25 mm brass split ring",
    turnaround: "Made to order · 1 week",
    warranty: "5-Year Craft Guarantee",
    story: "A single note: one folded strap of veg-tan closed with a solid brass rivet around a 25 mm brass ring. Simple, and built to last.",
    front: "assets/trimmed/note-front.png?v=13",
    back: "assets/trimmed/note-back.png?v=13",
    isRender: true,
    photoYaw: 6,
    model: "assets/models/note.glb?v=13",
    stripeUrl: null,
  },
];

// On the bifolds and Folio the second still is the open view.
for (const p of PRODUCTS) {
  if (p.modelOpen || p.modelLoaded) p.inside ??= p.back;
}
// Keep a usable image if a studio file or a card's first frame is missing.
document.addEventListener("error", event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement)) return;
  const id = img.dataset.turn || img.dataset.product;
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;
  const src = img.getAttribute("src");
  const sequence = [...new Set([p.front, p.photo, turnFrame(p, 0)].filter(Boolean))];
  const visited = new Set((img.dataset.failed || "").split(" "));
  visited.add(src);
  img.dataset.failed = [...visited].join(" ");
  const next = sequence.find(url => !visited.has(url));
  if (next) img.src = next;
}, true);

const POLICIES = {
  privacy: {
    title: "Privacy",
    body: "We only collect the shipping and contact information required to fulfill your order or send occasional studio updates if you subscribe. Payments are processed directly by Stripe — Song Leather never sees or stores your card details.",
  },
  terms: {
    title: "Terms",
    body: "Every Song Leather piece is handcrafted to order in Houston, Texas from natural full-grain vegetable-tanned leather. Subtle variations in grain and tone are natural marks of authentic hide and will deepen into a unique patina over time.",
  },
  returns: {
    title: "Returns",
    body: "Because every piece is made to order (including custom-sized belts), unused standard pieces may be returned within 14 days of delivery. Reach out to songleatherworks@gmail.com and we will take care of you.",
  },
  warranty: {
    title: "5-Year Stitch Warranty",
    body: "Every stitched piece is backed by a 5-year stitch warranty. If a saddle stitch ever comes loose under normal everyday carry, email songleatherworks@gmail.com and we will restitch it free of charge.",
  },
};

const formatUSD = (n) => `$${n.toFixed(2)} USD`;

/* =========================================================
   OVERLAYS & CART (Cart hides 0; displays count only when >= 1)
   ========================================================= */
let cart = [];
const backdrop = document.getElementById("backdrop");
const menuDrawer = document.getElementById("menuDrawer");
const cartDrawer = document.getElementById("cartDrawer");
const searchOverlay = document.getElementById("searchOverlay");
const detailModal = document.getElementById("detailModal");
const accountModal = document.getElementById("accountModal");
const subscribeModal = document.getElementById("subscribeModal");
const contactModal = document.getElementById("contactModal");
const policyModal = document.getElementById("policyModal");

let closeOverlayTimer = null;
let overlay = null;
let returnFocus = null;

function stopDetail() {
  ++modelRequest;
  window.SLViewer?.stop();
  detailViewer.classList.remove("is-3d");
}

function focusables(panel) {
  return [...panel.querySelectorAll("button, input, a[href]")]
    .filter(el => !el.disabled && el.getClientRects().length);
}

function closeAllOverlays() {
  if (overlay === detailModal) stopDetail();
  overlay = null;
  document.getElementById("searchOpenBtn").setAttribute("aria-expanded", "false");
  returnFocus?.focus({preventScroll: true});
  returnFocus = null;
  if (closeOverlayTimer) {
    clearTimeout(closeOverlayTimer);
    closeOverlayTimer = null;
  }
  backdrop.classList.remove("is-open");
  [menuDrawer, cartDrawer].forEach((d) => {
    if (d) d.classList.remove("is-open");
  });
  [searchOverlay, detailModal, accountModal, subscribeModal, contactModal, policyModal].forEach((el) => {
    if (el) el.hidden = true;
  });
  document.body.style.overflow = "";
  closeOverlayTimer = setTimeout(() => {
    [menuDrawer, cartDrawer].forEach((d) => {
      if (d && !d.classList.contains("is-open")) d.hidden = true;
    });
    if (!backdrop.classList.contains("is-open")) backdrop.hidden = true;
  }, 360);
}

function openOverlay(el) {
  if (!overlay) returnFocus = document.activeElement;
  if (overlay === detailModal && el !== detailModal) stopDetail();
  overlay = el;
  document.getElementById("searchOpenBtn").setAttribute("aria-expanded", String(el === searchOverlay));
  if (closeOverlayTimer) {
    clearTimeout(closeOverlayTimer);
    closeOverlayTimer = null;
  }
  [menuDrawer, cartDrawer, searchOverlay, detailModal, accountModal, subscribeModal, contactModal, policyModal].forEach((other) => {
    if (other && other !== el) {
      other.classList.remove("is-open");
      other.hidden = true;
    }
  });
  backdrop.hidden = false;
  el.hidden = false;
  document.body.style.overflow = "hidden";
  const sheet = el.querySelector(".detail-sheet, .search-box");
  if (sheet) sheet.scrollTop = 0;
  focusables(el)[0]?.focus({preventScroll: true});
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (overlay !== el) return;
      backdrop.classList.add("is-open");
      if (el.classList.contains("drawer")) el.classList.add("is-open");
    });
  });
}

backdrop.addEventListener("click", closeAllOverlays);
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", closeAllOverlays);
});
window.addEventListener("keydown", (e) => {
  if (!overlay) return;
  if (e.key === "Escape") closeAllOverlays();
  if (e.key !== "Tab" || !overlay) return;
  const items = focusables(overlay);
  const first = items[0], last = items.at(-1);
  if (!items.includes(document.activeElement) || document.activeElement === (e.shiftKey ? first : last)) {
    e.preventDefault();
    (e.shiftKey ? last : first)?.focus();
  }
});

document.getElementById("menuOpenBtn")?.addEventListener("click", () => openOverlay(menuDrawer));
document.getElementById("cartOpenBtn").addEventListener("click", () => {
  renderCart();
  openOverlay(cartDrawer);
});
document.getElementById("accountOpenBtn").addEventListener("click", () => openOverlay(accountModal));
document.getElementById("contactOpenBtn").addEventListener("click", () => openOverlay(contactModal));
document.getElementById("subscribeOpenBtn").addEventListener("click", () => {
  document.getElementById("subscribeStatus").hidden = true;
  openOverlay(subscribeModal);
});
document.getElementById("searchOpenBtn").addEventListener("click", () => {
  openOverlay(searchOverlay);
  const input = document.getElementById("searchInput");
  input.value = "";
  renderSearchResults("");
  input.focus();
});

document.querySelectorAll("[data-policy]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const info = POLICIES[btn.dataset.policy];
    if (!info) return;
    document.getElementById("policyTitle").textContent = info.title;
    document.getElementById("policyBody").textContent = info.body;
    openOverlay(policyModal);
  });
});

document.getElementById("subscribeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const status = document.getElementById("subscribeStatus");
  status.hidden = false;
  status.textContent = "Thank you — you're on the list for small-batch Song Leather drops.";
  document.getElementById("subscribeEmail").value = "";
});

/* =========================================================
   CART LOGIC
   ========================================================= */
function updateCartBadge() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById("cartCount");
  if (total > 0) {
    badge.textContent = String(total);
    badge.hidden = false;
    badge.classList.remove("is-bump");
    void badge.offsetWidth;
    badge.classList.add("is-bump");
    setTimeout(() => badge.classList.remove("is-bump"), 280);
  } else {
    badge.textContent = "";
    badge.hidden = true;
  }
}

function addToCart(productId, openDrawer = true) {
  const prod = PRODUCTS.find((p) => p.id === productId);
  if (!prod) return;
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ id: productId, qty: 1 });
  updateCartBadge();
  renderCart();
  if (openDrawer) openOverlay(cartDrawer);
}

function updateQty(productId, delta) {
  const idx = cart.findIndex((i) => i.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartBadge();
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");
  const statusEl = document.getElementById("checkoutStatus");
  statusEl.hidden = true;

  if (cart.length === 0) {
    container.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;
    subtotalEl.textContent = "$0.00 USD";
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart
    .map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      subtotal += p.price * item.qty;
      return `
        <div class="cart-row">
          <img class="cart-thumb" data-product="${p.id}" src="${p.front}" alt="${p.name}" />
          <div>
            <p class="cart-row-title">${p.name}</p>
            <p class="cart-row-meta">${formatUSD(p.price)}</p>
          </div>
          <div class="cart-qty">
            <button class="qty-btn" data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity of ${p.name}" type="button">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-qty="${p.id}" data-delta="1" aria-label="Increase quantity of ${p.name}" type="button">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  subtotalEl.textContent = formatUSD(subtotal);

  container.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const {qty, delta} = btn.dataset;
      updateQty(qty, Number(delta));
      const next = container.querySelector(`[data-qty="${qty}"][data-delta="${delta}"]`);
      (next || container.querySelector(".qty-btn") || cartDrawer.querySelector("[data-close]")).focus();
    });
  });
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  const statusEl = document.getElementById("checkoutStatus");
  if (cart.length === 0) return;
  const firstProd = PRODUCTS.find((p) => p.id === cart[0].id);
  if (cart.length === 1 && firstProd.stripeUrl) {
    window.open(firstProd.stripeUrl, "_blank", "noopener");
    return;
  }
  statusEl.hidden = false;
  statusEl.textContent =
    "Online checkout will be live shortly — email songleatherworks@gmail.com for early orders.";
});

/* =========================================================
   SEARCH OVERLAY
   ========================================================= */
// Extra words people might type for each piece (style, use, construction).
const SEARCH_TAGS = {
  unison: "ensemble unison slim minimal minimalist origami stitchless front-pocket cardholder card-holder gift",
  cadence: "staccato cadence slim minimal origami cardholder card-holder thumb-slot natural light one-stitch gift",
  duet: "cardholder card-holder slim two-piece stitched gift",
  opus: "chord opus bifold vertical cash bills flagship full-size everyday hand-stitched saddle-stitch",
  verse: "motif verse bifold vertical slim cash bills stitched saddle-stitch",
  belt: "segno measure belt custom sized fitted buckle hardware gift",
  keychain: "key keys keychain key-loop snap accessory gift",
};
const SEARCH_SUGGESTIONS = ["Slim", "No stitching", "10+ cards", "Under $60", "Bifold", "Gift"];
const SEARCH_STOP = new Set(["a", "an", "the", "for", "with", "and", "of", "in", "to", "leather", "hold", "holds", "that", "my"]);

function maxCards(p) {
  const m = p.capacity.match(/(\d+)\s*(?:–|-)?\s*(\d+)?\s*cards?/i);
  return m ? Number(m[2] || m[1]) : 0;
}

// Turn the query into hard filters (price, card count) plus free-text words.
function parseSearch(query) {
  let q = ` ${query.toLowerCase()} `;
  const filters = {};
  q = q.replace(/(?:under|below|less than|<)\s*\$?\s*(\d+)/g, (_, n) => ((filters.maxPrice = Number(n)), " "));
  q = q.replace(/(?:over|above|more than|>)\s*\$?\s*(\d+)/g, (_, n) => ((filters.minPrice = Number(n)), " "));
  q = q.replace(/(\d+)\s*\+?\s*cards?/g, (_, n) => ((filters.minCards = Number(n)), " "));
  q = q
    .replace(/no[\s-]?stitch\w*|stitch[\s-]?free|without stitch\w*/g, " stitchless ")
    .replace(/card[\s-]holders?/g, " cardholder ")
    .replace(/bi[\s-]fold/g, " bifold ")
    .replace(/key[\s-]?chains?|key[\s-]?rings?/g, " keychain ");
  const words = q
    .split(/[^a-z0-9$-]+/)
    .map((w) => w.replace(/^\$/, ""))
    .filter((w) => w && !SEARCH_STOP.has(w))
    .map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w));
  return { filters, words };
}

function searchProducts(query) {
  const { filters, words } = parseSearch(query);
  const results = [];
  for (const p of PRODUCTS) {
    if (filters.maxPrice != null && p.price > filters.maxPrice) continue;
    if (filters.minPrice != null && p.price < filters.minPrice) continue;
    if (filters.minCards != null && maxCards(p) < filters.minCards) continue;
    const kind = p.section.startsWith("wallets") ? "wallet" : p.id;
    const fields = [
      [p.name.toLowerCase(), 6],
      [`${SEARCH_TAGS[p.id] || ""} ${kind}`, 4],
      [p.subtitle.toLowerCase(), 3],
      [p.materials.toLowerCase(), 2],
      [`${p.capacity} ${p.story}`.toLowerCase(), 1],
    ];
    let score = 0;
    let allMatched = true;
    for (const w of words) {
      const best = Math.max(0, ...fields.map(([text, wgt]) => (text.includes(w) ? wgt : 0)));
      if (!best) {
        allMatched = false;
        break;
      }
      score += best;
    }
    if (allMatched) results.push({ p, score, order: results.length });
  }
  // best match first; ties keep shop order (wallets, then belt & keychain)
  results.sort((a, b) => b.score - a.score || a.order - b.order);
  return results.map((r) => r.p);
}

let searchActive = 0;

function renderSearchResults(query) {
  const matches = searchProducts(query);
  const wrap = document.getElementById("searchResults");
  const hint = document.getElementById("searchHint");
  const q = query.trim();
  searchActive = 0;

  hint.textContent = !q
    ? "Every piece is made to order in Houston."
    : matches.length
    ? `${matches.length} ${matches.length === 1 ? "piece" : "pieces"}`
    : "";

  if (matches.length === 0) {
    wrap.innerHTML = `<p class="search-empty">Nothing matches “${q.replace(/[<>&"]/g, "")}”. Try <button type="button" data-suggest="Slim">slim</button>, <button type="button" data-suggest="Under $60">under $60</button> or <button type="button" data-suggest="10+ cards">10+ cards</button>.</p>`;
    wrap.querySelectorAll("[data-suggest]").forEach((b) =>
      b.addEventListener("click", () => applySearchSuggestion(b.dataset.suggest))
    );
    return;
  }

  wrap.innerHTML = matches
    .map(
      (p, i) => `
      <button type="button" class="search-card${i === 0 ? " is-active" : ""}" role="option" data-open-detail="${p.id}">
        <span class="search-card-media"><img${baked(p) ? ' class="is-baked"' : ""} data-product="${p.id}" src="${p.front}" alt="" loading="lazy" /></span>
        <span class="search-card-name">${p.name}</span>
        <span class="search-card-sub">${p.subtitle}</span>
        <span class="search-card-price">${formatUSD(p.price)}</span>
      </button>`
    )
    .join("");

  wrap.querySelectorAll("[data-open-detail]").forEach((card) => {
    card.addEventListener("click", () => openProductDetail(card.dataset.openDetail));
  });
}

function applySearchSuggestion(text) {
  const input = document.getElementById("searchInput");
  input.value = text;
  renderSearchResults(text);
  input.focus();
}

document.getElementById("searchSuggest").innerHTML = SEARCH_SUGGESTIONS.map(
  (t) => `<button type="button" class="search-chip" data-suggest="${t}">${t}</button>`
).join("");
document.querySelectorAll("#searchSuggest [data-suggest]").forEach((b) =>
  b.addEventListener("click", () => applySearchSuggestion(b.dataset.suggest))
);

document.getElementById("searchInput").addEventListener("input", (e) => {
  renderSearchResults(e.target.value);
});

// Arrow keys move through results, Enter opens the highlighted piece.
document.getElementById("searchInput").addEventListener("keydown", (e) => {
  const cards = Array.from(document.querySelectorAll("#searchResults .search-card"));
  if (!cards.length) return;
  if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowLeft") {
    if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && e.target.value) return; // keep caret movement
    e.preventDefault();
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    searchActive = (searchActive + step + cards.length) % cards.length;
    cards.forEach((c, i) => c.classList.toggle("is-active", i === searchActive));
    cards[searchActive].scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter") {
    e.preventDefault();
    openProductDetail(cards[searchActive].dataset.openDetail);
  }
});

/* =========================================================
   PRODUCT QUICK-VIEW MODAL + 3D VIEWER
   ========================================================= */
let currentDetailId = null;

const detailViewer = document.getElementById("detailViewer");
const detailFallback = document.getElementById("detailFallback");
const detailFoldBtn = document.getElementById("detailFoldBtn");
// The active pose affects display only. The catalog, price and cart always
// represent the same product, including the full four-piece Quartet.
const notebookBtn = document.getElementById("notebookBtn");
const coastersBtn = document.getElementById("coastersBtn");
let pose = "front";
let modelRequest = 0;

function describe(button, visible, pressed, label) {
  button.hidden = !visible;
  button.setAttribute("aria-pressed", String(pressed));
  button.setAttribute("aria-label", label);
  button.title = label;
}

// Each control changes just one axis, including during an outstanding load.
const hasInsert = view => view === "loaded" || view === "closedLoaded";
const isSpread = view => view === "inside" || view === "loaded";
function folioPose(open, inserted) {
  return inserted ? (open ? "loaded" : "closedLoaded") : (open ? "inside" : "front");
}

function renderPose(p, next, toggle = false) {
  const sameInsert = hasInsert(pose) === hasInsert(next);
  pose = next;
  const folio = !!p.modelLoaded;
  const single = !!p.modelSingle && pose === "front";
  const loaded = hasInsert(pose);
  const opened = isSpread(pose);
  const url = loaded ? p.modelLoaded : single ? p.modelSingle : p.model;
  const image = single ? p.single : pose === "set" ? p.front : p[pose];
  const description = single ? "One coaster" : pose === "set" ? "Four coasters" :
    folio ? (opened ? "Open" : "Closed") + (loaded ? " with notebook" : " without notebook") :
    opened ? "Open" : "Front";
  describe(detailFoldBtn, folio || !!p.modelOpen, opened, (opened ? "Close " : "Open ") + p.name);
  describe(notebookBtn, folio, loaded, loaded ? "Remove notebook" : "Add notebook");
  describe(coastersBtn, !!p.modelSingle, !single, single ? "Show four coasters" : "Show one coaster");
  detailFallback.alt = p.name + " — " + description;
  detailFallback.src = image;
  detailFallback.classList.toggle("is-baked", baked(p));
  detailViewer.setAttribute("aria-label", detailFallback.alt);
  if (toggle && sameInsert && !p.modelSingle &&
      detailViewer.classList.contains("is-3d")) {
    window.SLViewer.setOpen(opened);
    detailViewer.setAttribute("aria-label", detailFallback.alt + ". Drag to rotate, scroll or pinch to zoom.");
    return;
  }

  stopDetail();
  const request = modelRequest;
  const active = () => request === modelRequest && currentDetailId === p.id;
  const fallback = () => {
    if (!active()) return;
    stopDetail();
    detailViewer.setAttribute("aria-label", detailFallback.alt);
  };
  async function start() {
    await Promise.all([
      import("./viewer.js?v=24"),
      Promise.race([detailFallback.decode().catch(() => {}), new Promise(ok => setTimeout(ok, 350))])
    ]);
    if (!active()) return;
    await window.SLViewer.show(detailViewer, url, {
      initiallyOpen: opened,
      finish: "fine",
      leather: p.leather || "cognac",
      photo: detailFallback,
      photoYaw: loaded ? (opened ? -18 : 38) : p.photoYaw,
      flip: p.flip,
      openUrl: p.modelOpen,
      viewYaw: p.viewYaw,
      onError: fallback,
      onReady: () => {
        if (!active()) return;
        detailViewer.classList.add("is-3d");
        detailViewer.setAttribute("aria-label", detailFallback.alt + ". Drag to rotate, scroll or pinch to zoom.");
      },
    });
  }
  start().catch(fallback);
}

function changePose(next) {
  const p = PRODUCTS.find(item => item.id === currentDetailId);
  if (p && !detailModal.hidden) renderPose(p, next, true);
}
detailFoldBtn.addEventListener("click", () => changePose(folioPose(!isSpread(pose), hasInsert(pose))));
notebookBtn.addEventListener("click", () => changePose(folioPose(isSpread(pose), !hasInsert(pose))));
coastersBtn.addEventListener("click", () => changePose(pose === "front" ? "set" : "front"));

function openProductDetail(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  if (overlay === detailModal) stopDetail();
  currentDetailId = productId;
  detailFallback.dataset.product = p.id;
  detailFallback.dataset.failed = "";
  renderPose(p, "front");

  document.getElementById("detailTitle").textContent = p.name;
  document.getElementById("detailPrice").textContent = formatUSD(p.price);
  document.getElementById("detailStory").textContent = p.story;

  document.getElementById("detailSpecs").innerHTML = `
    <li><span>Materials</span><span>${p.materials}</span></li>
    <li><span>Capacity</span><span>${p.capacity}</span></li>
    <li><span>Turnaround</span><span>${p.turnaround}</span></li>
    <li><span>Warranty</span><span>${p.warranty}</span></li>
  `;

  const stripeBtn = document.getElementById("detailStripeBtn");
  if (p.stripeUrl) {
    stripeBtn.href = p.stripeUrl;
    stripeBtn.textContent = `Buy Now — ${formatUSD(p.price)}`;
  } else {
    stripeBtn.href = "#craft";
    stripeBtn.textContent = "Checkout";
  }

  openOverlay(detailModal);
}

document.getElementById("detailAddCartBtn").addEventListener("click", () => {
  if (currentDetailId) addToCart(currentDetailId, true);
});

/* =========================================================
   SCROLL-CRAFT HERO: 60fps Transparent Frame-Sequence Bench-to-Chord (the Opus model)
   ========================================================= */
(function initCraftHero() {
  const hero = document.getElementById("craftHero");
  const canvas = document.getElementById("craftCanvas");
  const visualBtn = document.getElementById("craftVisual");
  const ctaBtn = document.getElementById("craftHeroCta");
  const threadRail = document.getElementById("craftThreadRail");
  const progressFill = document.getElementById("craftProgressFill");

  if (!hero || !canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const TOTAL_FRAMES = 160;
  const frames = new Array(TOTAL_FRAMES);
  const loaded = new Array(TOTAL_FRAMES).fill(false);

  const frameUrl = (idx) => `assets/hero-opus-fine/frame_${String(idx).padStart(3, "0")}.webp?v=16`;

  let targetP = 0;
  let currentP = 0;
  let lastDrawnIdx = -1;
  let rafId = null;
  let tiltX = 0;
  let tiltY = 0;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // the animation itself is not clickable; only a button would open the piece (The Chord)
  if (ctaBtn) ctaBtn.addEventListener("click", () => openProductDetail("opus"));

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function smooth01(a, b, x) {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  }

  function findNearestLoaded(desired) {
    if (loaded[desired]) return desired;
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      if (desired - offset >= 0 && loaded[desired - offset]) return desired - offset;
      if (desired + offset < TOTAL_FRAMES && loaded[desired + offset]) return desired + offset;
    }
    return -1;
  }

  function drawFrameForProgress(p) {
    const desired = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(p * (TOTAL_FRAMES - 1))));
    const actual = findNearestLoaded(desired);
    if (actual === -1) return;
    if (actual === lastDrawnIdx && loaded[actual]) return;

    const img = frames[actual];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Fit the wide frame to the full page width (transparent edges, so no letterbox shows).
    // On tall/narrow screens, scale up and let the edges crop so the wallet stays a good size.
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    let scale = Math.min(cw / iw, ch / ih);
    if (cw < ch) scale = Math.min(ch / ih, (cw * 1.8) / iw);
    // Split-screen / narrow desktop windows: size the frames to the window's height so the
    // finished wallet (about a quarter of the frame wide, two thirds tall) stays big. The
    // pieces flying in at the start may run past the edges, which is fine.
    const cssW = canvas.clientWidth;
    if (cssW >= 700 && cw / ch < 1.75) {
      scale = Math.max(scale, Math.min(ch / ih, (cw * 0.62) / (iw * 0.25)));
    }
    // Keep all six pieces in view until they have reached the shell.
    const arrival = smooth01(0.17, 0.36, actual / (TOTAL_FRAMES - 1));
    scale = Math.min(scale, cw / iw * (1.02 + arrival * .88));
    if(cw < ch) scale = Math.min(ch / ih, scale * (1 + .28 * smooth01(.40, .55, actual / (TOTAL_FRAMES - 1))));
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    lastDrawnIdx = actual;
    canvas.dataset.frame = String(actual);
  }

  function sizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
      canvas.width = w;
      canvas.height = h;
      lastDrawnIdx = -1;
      drawFrameForProgress(currentP);
    }
  }

  function updateUI(p) {
    drawFrameForProgress(p);



    if (progressFill) {
      progressFill.style.width = `${(p * 100).toFixed(1)}%`;
    }

    if (threadRail) {
      threadRail.style.opacity = p > 0.94 ? clamp01(1 - (p - 0.94) / 0.06).toFixed(3) : "1";
    }

    const settled = p >= 0.97;
    if (visualBtn) {
      visualBtn.classList.toggle("is-settled", settled);
      const lift = (1 - p) * 6;
      visualBtn.style.transform = `translateY(${lift.toFixed(1)}px)`;
    }

    if (settled && (tiltX !== 0 || tiltY !== 0)) {
      canvas.style.transform = `perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(1.015)`;
    } else {
      canvas.style.transform = "";
    }

    if (ctaBtn) {
      // hide once the hero is scrolling off (e.g. after jumping to SHOP)
      const heroOnScreen = hero.getBoundingClientRect().bottom > window.innerHeight * 0.6;
      ctaBtn.classList.toggle("is-visible", settled && heroOnScreen);
    }
  }

  function tick() {
    if (prefersReducedMotion) {
      currentP = targetP;
    } else {
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.0006) {
        currentP = targetP;
      } else {
        currentP += diff * 0.18;
      }
    }

    updateUI(currentP);

    if (Math.abs(targetP - currentP) >= 0.0006) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function readScrollTarget() {
    const rect = hero.getBoundingClientRect();
    const scrollable = Math.max(1, hero.offsetHeight - window.innerHeight);
    targetP = prefersReducedMotion ? 1 : clamp01(-rect.top / scrollable);
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  // Subtle interactive pointer tilt when settled
  if (visualBtn && !prefersReducedMotion) {
    visualBtn.addEventListener("pointermove", (e) => {
      if (currentP < 0.97) return;
      const r = visualBtn.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      tiltY = nx * 6.5;
      tiltX = -ny * 4.5;
      updateUI(currentP);
    });

    visualBtn.addEventListener("pointerleave", () => {
      tiltX = 0;
      tiltY = 0;
      updateUI(currentP);
    });
  }

  // Progressive frame loader: prioritize frame 0, then key beats, then fill in batches
  function loadFrame(idx) {
    return new Promise((resolve) => {
      if (frames[idx]) {
        resolve();
        return;
      }
      const img = new Image();
      img.decoding = "async";
      if (idx !== 0 && !prefersReducedMotion) img.fetchPriority = "low";
      img.onload = () => {
        loaded[idx] = true;
        const desired = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentP * (TOTAL_FRAMES - 1))));
        const closer = Math.abs(idx - desired) < Math.abs(lastDrawnIdx - desired);
        if (lastDrawnIdx === -1 || closer) {
          lastDrawnIdx = -1;
          drawFrameForProgress(currentP);
        }
        resolve();
      };
      img.onerror = resolve;
      frames[idx] = img;
      img.src = frameUrl(idx);
    });
  }

  async function preloadSequence() {
    if (prefersReducedMotion) {
      currentP=targetP=1;
      await loadFrame(TOTAL_FRAMES-1);
      if (!loaded[TOTAL_FRAMES-1]) await loadFrame(TOTAL_FRAMES-2);
      return;
    }
    // Prioritize milestones, then fill gaps. One slow frame cannot stall the queue.
    const queue = [0, 159, 14, 28, 42, 54, 70, 83, 106, 120, 134, 147];
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      if (!queue.includes(i)) queue.push(i);
    }
    async function loadNext() {
      while (queue.length) await loadFrame(queue.shift());
    }
    await Promise.all(Array.from({length: 8}, loadNext));
  }

  preloadSequence();
  readScrollTarget();
  window.addEventListener("scroll", readScrollTarget, { passive: true });
  window.addEventListener("resize", readScrollTarget, { passive: true });
  sizeCanvas();
  window.addEventListener("resize", sizeCanvas, { passive: true });
})();

/* =========================================================
   SUBTLE TOPBAR SCROLL BACKDROP
   ========================================================= */
(function initTopbarScroll() {
  const topbar = document.getElementById("topbar");
  if (!topbar) return;
  const onScroll = () => {
    topbar.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();

/* =========================================================
   RENDER 2 CLEAN SECTIONS: WALLETS + BELTS & SMALL GOODS
   ========================================================= */
function renderSectionGrid(containerId, sectionName) {
  const grid = document.getElementById(containerId);
  const items = PRODUCTS.filter((p) => p.section === sectionName);

  grid.innerHTML = items
    .map(
      (p) => `
      <article class="hg-item ${p.isSlanted ? "is-slanted" : ""} ${p.isWide ? "is-wide" : ""} ${p.isNudgeRight ? "is-nudge-right" : ""} ${p.isBelt ? "is-belt" : ""} ${p.tiltOnly ? "is-tilt-only" : ""} ${p.turn ? "is-turn" : ""}" data-id="${p.id}">
        <button type="button" aria-label="View ${p.name}" aria-haspopup="dialog" class="hg-media-wrap" data-detail="${p.id}"${p.displayScale ? ` style="--display-scale:${p.displayScale}"` : ""}>
          <span class="hg-media-inner">
            ${p.turn
              ? `<img class="hg-img hg-turn${baked(p) ? " is-baked" : ""}" src="${turnFrame(p, 0)}" width="${p.turn.w}" height="${p.turn.h}" alt="${p.name}" loading="lazy" data-turn="${p.id}" />`
              : `<img class="hg-img hg-img-front ${p.isRender ? "is-render" : ""}" data-product="${p.id}" src="${p.front}" alt="${p.name}" loading="lazy" />
            ${p.tiltOnly ? "" : `<img class="hg-img hg-img-back ${p.isRender ? "is-render" : ""}" src="${p.back}" alt="${p.name} reverse view" loading="lazy" />`}`}
          </span>
        </button>
        <div class="hg-caption" data-detail="${p.id}">
          <h3 class="hg-title">${p.name}</h3>
          ${p.type ? `<p class="hg-type">${p.type}</p>` : ""}
          <p class="hg-price">${formatUSD(p.price)}</p>
          <button class="hg-plus-btn" data-add="${p.id}" type="button" aria-label="Add ${p.name} to cart" title="Add to cart">+</button>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(btn.dataset.add, true);
    });
  });

  grid.querySelectorAll("[data-detail]").forEach((el) => {
    el.addEventListener("click", () => openProductDetail(el.dataset.detail));
  });

  grid.querySelectorAll("img[data-turn]").forEach(setupTurn);
}

/* ---------- Turntable cards: Blender frames of the real model, so the leather keeps its
   thickness as it turns (a flat photo tilted in CSS looks paper-thin) ---------- */
const TURN_V = 17;
function turnFrame(p, i) {
  return "assets/turn/"+p.id+"/f"+String(i).padStart(2,"0")+".webp?v="+TURN_V;
}

function setupTurn(img) {
  const p = PRODUCTS.find((x) => x.id === img.dataset.turn);
  const wrap = img.closest(".hg-media-wrap");
  const n = p.turn.frames;
  let cache = null;
  let pos = 0; // 0 = resting, 1 = turned a little further (18 degrees)
  let target = 0;
  let raf = null;
  let last = 0;
  const preload = () => {
    if (cache) return;
    cache = [];
    for (let i = 0; i < n; i++) {
      const im = new Image();
      im.onload = () => {
        if (i === target * (n - 1) && pos === target) img.src = im.src;
      };
      im.src = turnFrame(p, i);
      cache.push(im);
    }
  };
  const step = (t) => {
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016;
    last = t;
    const speed = 1 / 0.35; // the slight hover turn takes 0.35 s
    pos = target > pos ? Math.min(target, pos + dt * speed) : Math.max(target, pos - dt * speed);
    const e = pos * pos * (3 - 2 * pos);
    const i = Math.round(e * (n - 1));
    const im = cache && cache[i];
    if (im && im.complete && im.naturalWidth) img.src = im.src;
    if (pos !== target) raf = requestAnimationFrame(step);
    else { raf = null; last = 0; }
  };
  const go = (to) => {
    if (!cache && !to) return;
    preload();
    target = to;
    if (!raf) raf = requestAnimationFrame(step);
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  wrap.addEventListener("mouseenter", () => go(1));
  wrap.addEventListener("mouseleave", () => go(0));
  wrap.addEventListener("focusin", () => { if (wrap.matches(":focus-visible")) go(1); });
  wrap.addEventListener("focusout", () => go(0));
}

/* ---------- True-scale cards: within a row group every piece is drawn at the same
   pixels-per-millimetre, so a small wallet looks small next to a big one ---------- */
const SCALE_GROUPS = [
  ["walletsGrid", "walletsGrid2"],
  ["beltsSmallGrid"],
  ["smallGoodsGrid"],
];
// Renders with a baked overhead shadow carry their leather box (lx, ly, lw, lh, frame px):
// true scale comes from the leather alone, and the shadow spills past the card.
function baked(p) {
  return !!(p.turn && p.turn.lw);
}
function realSize(p) {
  if (baked(p)) return [p.turn.lw * p.turn.mmPerPx, p.turn.lh * p.turn.mmPerPx];
  if (p.turn) return [p.turn.w * p.turn.mmPerPx, p.turn.h * p.turn.mmPerPx];
  return p.realSizeMm || null;
}
function sizeCardsToScale() {
  SCALE_GROUPS.forEach((ids) => {
    const items = [];
    ids.forEach((id) => {
      const g = document.getElementById(id);
      if (!g) return;
      g.querySelectorAll(".hg-item[data-id]").forEach((el) => {
        const p = PRODUCTS.find((x) => x.id === el.dataset.id);
        const mm = p && realSize(p);
        const wrap = el.querySelector(".hg-media-wrap");
        if (mm && wrap) items.push({ el, wrap, mm, p });
      });
    });
    if (!items.length) return;
    // one px-per-mm for the whole group: the largest that lets every piece fit its card
    let k = Infinity;
    items.forEach(({ wrap, mm }) => {
      const r = wrap.getBoundingClientRect();
      if (r.width && r.height) k = Math.min(k, (r.width * 0.94) / mm[0], (r.height * 0.96) / mm[1]);
    });
    if (!isFinite(k)) return;
    items.forEach(({ el, mm, p }) => {
      el.querySelectorAll(".hg-img").forEach((im) => {
        if (baked(p) && im.classList.contains("hg-turn")) {
          // Scale the whole frame so its leather is true size, then centre the leather
          // on the card and stand it on the shelf; the soft shadow overflows the card.
          const t = p.turn, px = t.mmPerPx * k;
          im.style.width = `${(t.w * px).toFixed(1)}px`;
          im.style.left = `${((t.w / 2 - (t.lx + t.lw / 2)) * px).toFixed(1)}px`;
          im.style.top = `${((t.h - (t.ly + t.lh)) * px).toFixed(1)}px`;
        } else {
          im.style.width = `${(mm[0] * k).toFixed(1)}px`;
        }
        im.style.height = "auto";
      });
    });
  });
}
window.addEventListener("resize", sizeCardsToScale);

renderSectionGrid("walletsGrid", "wallets");
renderSectionGrid("walletsGrid2", "wallets-2");
renderSectionGrid("beltsSmallGrid", "belts-small");
renderSectionGrid("smallGoodsGrid", "small-goods");
sizeCardsToScale();
