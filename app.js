/* =========================================================
   Song Leather — Minimalist Storefront
   - Left floating brand, Right floating nav (Cart hides 0)
   - High, large real Unison hero with serif overlay
   - 2 clean borderless sections: Wallets & Belts/Small Goods
   ========================================================= */

const PRODUCTS = [
  {
    id: "unison",
    name: "The Unison",
    subtitle: "No-stitch origami wallet",
    material: "Buttero",
    section: "wallets",
    categoryLabel: "ORIGAMI FOLD",
    sku: "SL-FW-UNISON-V1",
    price: 45,
    capacity: "4–6 cards + folded bills",
    construction: "Zero-thread single-piece fold",
    leadTime: "Made to order · 1–2 weeks",
    warranty: "5-Year Craft Guarantee",
    story: "One single, unbroken voice — ultra-minimalist single piece of Italian Buttero folded cleanly with zero thread.",
    front: "assets/renders/unison/front.png",
    back: "assets/renders/unison/back.png",
    stripeUrl: null,
  },
  {
    id: "cadence",
    name: "The Cadence",
    subtitle: "One-stitch origami wallet",
    material: "Buttero",
    section: "wallets",
    categoryLabel: "ORIGAMI FOLD",
    sku: "SL-FW-CADENCE-V1",
    price: 55,
    capacity: "4–7 cards + thumb slot",
    construction: "Origami fold + single bottom stitch",
    leadTime: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "The resolving point that brings a phrase to rest — an origami Buttero fold anchored by one crisp saddle-stitch line.",
    front: "assets/renders/cadence/front.png",
    back: "assets/renders/cadence/back.png",
    stripeUrl: null,
  },
  {
    id: "duet",
    name: "The Duet",
    subtitle: "Two-piece folding wallet",
    material: "Two-Tone Buttero",
    section: "wallets",
    categoryLabel: "ORIGAMI FOLD",
    sku: "SL-FW-DUET-V1",
    price: 65,
    capacity: "6–8 cards + folded cash",
    construction: "Two interlocking Buttero pieces",
    leadTime: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "Two distinct leather tones woven into one — compact two-piece folding structure crafted in Italian Buttero.",
    front: "assets/renders/duet/front.png",
    back: "assets/renders/duet/back.png",
    stripeUrl: null,
  },
  {
    id: "opus",
    name: "The Opus",
    subtitle: "Vertical Bifold",
    material: "Buttero",
    section: "wallets",
    categoryLabel: "HAND-STITCHED FLAGSHIP",
    sku: "SL-BF-OPUS-V1",
    price: 185,
    capacity: "10–12 cards + folded cash",
    construction: "Full hand saddle-stitched bifold",
    leadTime: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "A composer's signature work — flagship vertical bifold hand-stitched in Italian Buttero with full everyday capacity.",
    front: "assets/renders/opus/front.png",
    back: "assets/renders/opus/back.png",
    stripeUrl: null,
  },
  {
    id: "cordovan",
    name: "Shell Cordovan Edition",
    subtitle: "Made-to-Order Upgrade",
    material: "Shell Cordovan",
    section: "wallets",
    categoryLabel: "MTO LUXURY EDITION",
    sku: "SL-MTO-CORDOVAN",
    price: 225,
    capacity: "Available on any wallet model",
    construction: "Premium horsehide shell · Hand-finished",
    leadTime: "Made to order · 2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "Crafted to order in heirloom Shell Cordovan — prized for its dense, poreless grain and deep glassy patina.",
    front: "assets/renders/opus/front.png",
    back: "assets/renders/opus/back.png",
    stripeUrl: null,
  },
  {
    id: "belt",
    name: "Basic Veg-Tan Belt",
    subtitle: "Custom Waist Size · MTO",
    material: "Full-Grain Veg-Tan",
    section: "belts-small",
    categoryLabel: "MADE-TO-ORDER BELT",
    sku: "SL-BELT-0001",
    price: 75,
    capacity: "Custom fitted waist size (28″–44″)",
    construction: "Single-piece 1.5″ strap + solid hardware",
    leadTime: "Made to order · 1–2 weeks",
    warranty: "5-Year Hardware & Craft Warranty",
    story: "Cut to your exact waist measurement from thick full-grain vegetable-tanned leather with hand-burnished edges and a classic buckle.",
    front: "assets/renders/belt/front.png",
    back: "assets/renders/belt/back.png",
    stripeUrl: null,
  },
  {
    id: "keychain",
    name: "Leather Keychain",
    subtitle: "Everyday Carry Key Loop",
    material: "Buttero",
    section: "belts-small",
    categoryLabel: "SMALL GOODS",
    sku: "SL-SM-KEYCHAIN-V1",
    price: 25,
    capacity: "Solid swivel clasp + key ring",
    construction: "Italian Buttero + solid metal hardware",
    leadTime: "Made to order · 1 week",
    warranty: "5-Year Craft Guarantee",
    story: "A clean, pocket-friendly Buttero key loop designed to age alongside your wallet and belt.",
    front: "assets/renders/keychain/front.png",
    back: "assets/renders/keychain/back.png",
    stripeUrl: null,
  },
];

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

function closeAllOverlays() {
  [menuDrawer, cartDrawer, searchOverlay, detailModal, accountModal].forEach((el) => {
    el.hidden = true;
  });
  backdrop.hidden = true;
  document.body.style.overflow = "";
}

function openOverlay(el) {
  closeAllOverlays();
  backdrop.hidden = false;
  el.hidden = false;
  document.body.style.overflow = "hidden";
}

backdrop.addEventListener("click", closeAllOverlays);
document.querySelectorAll("[data-close]").forEach((btn) => {
  btn.addEventListener("click", closeAllOverlays);
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllOverlays();
});

document.getElementById("menuOpenBtn").addEventListener("click", () => openOverlay(menuDrawer));
document.getElementById("cartOpenBtn").addEventListener("click", () => {
  renderCart();
  openOverlay(cartDrawer);
});
document.getElementById("accountOpenBtn").addEventListener("click", () => openOverlay(accountModal));
document.getElementById("searchOpenBtn").addEventListener("click", () => {
  openOverlay(searchOverlay);
  const input = document.getElementById("searchInput");
  input.value = "";
  renderSearchResults("");
  setTimeout(() => input.focus(), 40);
});

function updateCartBadge() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById("cartCount");
  if (total > 0) {
    badge.textContent = String(total);
    badge.hidden = false;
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
          <img class="cart-thumb" src="${p.front}" alt="${p.name}" />
          <div>
            <p class="cart-row-title">${p.name}</p>
            <p class="cart-row-meta">${p.material} · ${formatUSD(p.price)}</p>
          </div>
          <div class="cart-qty">
            <button class="qty-btn" data-qty="${p.id}" data-delta="-1" type="button">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-qty="${p.id}" data-delta="1" type="button">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  subtotalEl.textContent = formatUSD(subtotal);

  container.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => updateQty(btn.dataset.qty, Number(btn.dataset.delta)));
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
    "Stripe Payment Links will be connected here in Phase 4 for secure US checkout.";
});

/* =========================================================
   SEARCH OVERLAY
   ========================================================= */
function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q)
  );

  const wrap = document.getElementById("searchResults");
  if (matches.length === 0) {
    wrap.innerHTML = `<p class="muted-small">No matching pieces found.</p>`;
    return;
  }

  wrap.innerHTML = matches
    .map(
      (p) => `
      <div class="search-result-row" data-open-detail="${p.id}">
        <div>
          <strong style="font-family:var(--font-serif);font-size:1.15rem;font-weight:500;">${p.name}</strong>
          <div class="muted-small" style="margin-top:2px;">${p.subtitle} · ${p.material}</div>
        </div>
        <span style="font-family:var(--font-serif);font-style:italic;">${formatUSD(p.price)}</span>
      </div>
    `
    )
    .join("");

  wrap.querySelectorAll("[data-open-detail]").forEach((row) => {
    row.addEventListener("click", () => openProductDetail(row.dataset.openDetail));
  });
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  renderSearchResults(e.target.value);
});

/* =========================================================
   PRODUCT QUICK-VIEW / FLIP MODAL
   ========================================================= */
let detailFlipped = false;
let currentDetailId = null;

function openProductDetail(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  currentDetailId = productId;
  detailFlipped = false;

  const flipWrap = document.getElementById("detailFlipWrap");
  flipWrap.classList.remove("is-flipped");

  document.getElementById("detailFrontMedia").innerHTML = `<img src="${p.front}" alt="${p.name} front" />`;
  document.getElementById("detailBackMedia").innerHTML = `<img src="${p.back || p.front}" alt="${p.name} reverse" />`;
  document.getElementById("detailFlipBtn").hidden = p.front === p.back;

  document.getElementById("detailCategory").textContent = `${p.categoryLabel} · ${p.sku}`;
  document.getElementById("detailTitle").textContent = `${p.name} . ${p.material}`;
  document.getElementById("detailPrice").textContent = formatUSD(p.price);
  document.getElementById("detailStory").textContent = p.story;

  document.getElementById("detailSpecs").innerHTML = `
    <li><span>Leather</span><span>${p.material}</span></li>
    <li><span>Capacity</span><span>${p.capacity}</span></li>
    <li><span>Construction</span><span>${p.construction}</span></li>
    <li><span>Turnaround</span><span>${p.leadTime}</span></li>
    <li><span>Warranty</span><span>${p.warranty}</span></li>
  `;

  const stripeBtn = document.getElementById("detailStripeBtn");
  if (p.stripeUrl) {
    stripeBtn.href = p.stripeUrl;
    stripeBtn.textContent = `Buy Now with Stripe — ${formatUSD(p.price)}`;
  } else {
    stripeBtn.href = "#craft";
    stripeBtn.textContent = "Stripe Payment Link (Phase 4)";
  }

  openOverlay(detailModal);
}

document.getElementById("detailFlipBtn").addEventListener("click", () => {
  detailFlipped = !detailFlipped;
  document.getElementById("detailFlipWrap").classList.toggle("is-flipped", detailFlipped);
});

document.getElementById("detailAddCartBtn").addEventListener("click", () => {
  if (currentDetailId) addToCart(currentDetailId, true);
});

/* =========================================================
   HERO INTERACTIONS (Subtle scroll turn + Take a look)
   ========================================================= */
(function initHero() {
  const objectWrap = document.getElementById("heroObjectWrap");
  const takeALookBtn = document.getElementById("heroTakeALookBtn");

  objectWrap.addEventListener("click", () => openProductDetail("unison"));
  takeALookBtn.addEventListener("click", () => openProductDetail("unison"));

  window.addEventListener(
    "scroll",
    () => {
      const progress = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.75)));
      const rotY = progress * 28;
      const translateY = progress * -18;
      objectWrap.style.transform = `translateY(${translateY}px) rotateY(${rotY}deg)`;
    },
    { passive: true }
  );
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
      <article class="hg-item">
        <div class="hg-media-wrap" data-detail="${p.id}">
          <img class="hg-img hg-img-front" src="${p.front}" alt="${p.name}" loading="lazy" />
          <img class="hg-img hg-img-back" src="${p.back}" alt="${p.name} reverse view" loading="lazy" />
          <button class="hg-add-btn" data-add="${p.id}" type="button">ADD TO CART</button>
        </div>
        <div class="hg-caption" data-detail="${p.id}">
          <h3 class="hg-title">${p.name} . ${p.material}</h3>
          <p class="hg-price">${formatUSD(p.price)}</p>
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
}

renderSectionGrid("walletsGrid", "wallets");
renderSectionGrid("beltsSmallGrid", "belts-small");
