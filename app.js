/* =========================================================
   Song Leather — Refined Minimalist Storefront
   - Trimmed uniform cutouts across all 4 wallets, belt & keychain
   - Subtle 3D hover rotation + clean '+' add-to-cart symbol
   - Interactive drag-to-rotate Quick-View modal with clean Features
   - Sustainability manifesto, subscribe modal & policy modals
   ========================================================= */

const PRODUCTS = [
  {
    id: "unison",
    name: "The Unison",
    subtitle: "No-stitch origami wallet",
    materials: "Full-grain Italian Buttero veg-tan",
    section: "wallets",
    price: 45,
    capacity: "4–6 cards + folded bills",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Craft Guarantee",
    story: "One single, unbroken voice — ultra-minimalist single piece of vegetable-tanned leather folded cleanly with zero thread.",
    front: "assets/photos/unison-cutout.png",
    back: "assets/trimmed/unison-back.png",
    stripeUrl: null,
  },
  {
    id: "cadence",
    name: "The Cadence",
    subtitle: "One-stitch origami wallet",
    materials: "Full-grain Italian Buttero, waxed linen thread",
    section: "wallets",
    price: 55,
    capacity: "4–7 cards + quick thumb slot",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "The resolving point that brings a phrase to rest — an origami fold anchored by one crisp hand-stitched seam.",
    front: "assets/photos/cadence-cutout.png",
    back: "assets/trimmed/cadence-back.png",
    stripeUrl: null,
  },
  {
    id: "duet",
    name: "The Duet",
    subtitle: "Two-piece folding wallet",
    materials: "Two-tone Italian Buttero, waxed linen thread",
    section: "wallets",
    price: 65,
    capacity: "6–8 cards + folded cash",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "Two distinct leather tones woven into one — compact two-piece folding structure crafted in vegetable-tanned leather.",
    front: "assets/trimmed/duet-front.png",
    back: "assets/trimmed/duet-back.png",
    isRender: true,
    isWide: true,
    stripeUrl: null,
  },
  {
    id: "opus",
    name: "The Opus",
    subtitle: "Vertical bifold",
    materials: "Full-grain Italian Buttero, hand saddle-stitched",
    section: "wallets",
    price: 185,
    capacity: "10–12 cards + folded cash",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "A composer's signature work — flagship vertical bifold hand-stitched to order with full everyday capacity.",
    front: "assets/photos/opus-cutout.png",
    back: "assets/trimmed/opus-back.png",
    stripeUrl: null,
  },
  {
    id: "belt",
    name: "Basic Veg-Tan Belt",
    subtitle: "Custom waist size · Made to order",
    materials: "Heavy full-grain veg-tan strap, solid hardware",
    section: "belts-small",
    price: 75,
    capacity: "Custom fitted waist size (28″–44″)",
    turnaround: "Made to order · 1–2 weeks",
    warranty: "5-Year Hardware & Craft Warranty",
    story: "Cut to your exact waist measurement from thick full-grain vegetable-tanned leather with hand-burnished edges.",
    front: "assets/trimmed/belt-front.png",
    back: "assets/trimmed/belt-back.png",
    isRender: true,
    stripeUrl: null,
  },
  {
    id: "keychain",
    name: "Leather Keychain",
    subtitle: "Everyday carry key loop",
    materials: "Italian Buttero, solid metal swivel clasp",
    section: "belts-small",
    price: 25,
    capacity: "Solid swivel clasp + key ring",
    turnaround: "Made to order · 1 week",
    warranty: "5-Year Craft Guarantee",
    story: "A clean, pocket-friendly leather key loop designed to age alongside your wallet and belt.",
    front: "assets/trimmed/keychain-front.png",
    back: "assets/trimmed/keychain-back.png",
    isRender: true,
    isSlanted: true,
    stripeUrl: null,
  },
];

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
const policyModal = document.getElementById("policyModal");

function closeAllOverlays() {
  [menuDrawer, cartDrawer, searchOverlay, detailModal, accountModal, subscribeModal, policyModal].forEach((el) => {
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
document.getElementById("subscribeOpenBtn").addEventListener("click", () => {
  document.getElementById("subscribeStatus").hidden = true;
  openOverlay(subscribeModal);
});
document.getElementById("searchOpenBtn").addEventListener("click", () => {
  openOverlay(searchOverlay);
  const input = document.getElementById("searchInput");
  input.value = "";
  renderSearchResults("");
  setTimeout(() => input.focus(), 40);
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
            <p class="cart-row-meta">${formatUSD(p.price)}</p>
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
      p.materials.toLowerCase().includes(q)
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
          <div class="muted-small" style="margin-top:2px;">${p.subtitle}</div>
        </div>
        <span style="font-family:var(--font-serif);">${formatUSD(p.price)}</span>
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
   PRODUCT QUICK-VIEW MODAL + INTERACTIVE 3D DRAG-TO-ROTATE
   ========================================================= */
let currentDetailId = null;
let rotY = 0;
let rotX = 0;

const detailRotator = document.getElementById("detailRotator");
const detailFlipWrap = document.getElementById("detailFlipWrap");

function applyDetailTransform() {
  detailFlipWrap.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
}

let isDraggingDetail = false;
let dragStartX = 0;
let dragStartY = 0;
let startRotY = 0;
let startRotX = 0;

detailRotator.addEventListener("pointerdown", (e) => {
  isDraggingDetail = true;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  startRotY = rotY;
  startRotX = rotX;
  detailRotator.classList.add("dragging");
  detailFlipWrap.style.transition = "none";
  detailRotator.setPointerCapture(e.pointerId);
});

detailRotator.addEventListener("pointermove", (e) => {
  if (!isDraggingDetail) return;
  const dx = e.clientX - dragStartX;
  const dy = e.clientY - dragStartY;
  rotY = startRotY + dx * 0.65;
  rotX = Math.max(-28, Math.min(28, startRotX - dy * 0.35));
  applyDetailTransform();
});

function stopDetailDrag() {
  if (!isDraggingDetail) return;
  isDraggingDetail = false;
  detailRotator.classList.remove("dragging");
  detailFlipWrap.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
  rotX = 0;
  applyDetailTransform();
}

detailRotator.addEventListener("pointerup", stopDetailDrag);
detailRotator.addEventListener("pointercancel", stopDetailDrag);

function openProductDetail(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  currentDetailId = productId;
  rotY = 0;
  rotX = 0;
  detailFlipWrap.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
  applyDetailTransform();

  document.getElementById("detailFrontMedia").innerHTML = `<img src="${p.front}" alt="${p.name} front" />`;
  document.getElementById("detailBackMedia").innerHTML = `<img src="${p.back || p.front}" alt="${p.name} reverse" />`;
  document.getElementById("detailFlipBtn").hidden = p.front === p.back;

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
    stripeBtn.textContent = "Stripe Checkout (Phase 4)";
  }

  openOverlay(detailModal);
}

document.getElementById("detailFlipBtn").addEventListener("click", () => {
  detailFlipWrap.style.transition = "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
  rotY = Math.round(rotY / 180) * 180 + 180;
  rotX = 0;
  applyDetailTransform();
});

document.getElementById("detailAddCartBtn").addEventListener("click", () => {
  if (currentDetailId) addToCart(currentDetailId, true);
});

/* =========================================================
   HERO INTERACTIONS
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
      const ry = progress * 28;
      const ty = progress * -18;
      objectWrap.style.transform = `translateY(${ty}px) rotateY(${ry}deg)`;
    },
    { passive: true }
  );
})();

/* =========================================================
   RENDER 2 CLEAN SECTIONS: 4 WALLETS + BELTS & SMALL GOODS
   ========================================================= */
function renderSectionGrid(containerId, sectionName) {
  const grid = document.getElementById(containerId);
  const items = PRODUCTS.filter((p) => p.section === sectionName);

  grid.innerHTML = items
    .map(
      (p) => `
      <article class="hg-item ${p.isSlanted ? "is-slanted" : ""} ${p.isWide ? "is-wide" : ""}">
        <div class="hg-media-wrap" data-detail="${p.id}">
          <div class="hg-media-inner">
            <img class="hg-img hg-img-front ${p.isRender ? "is-render" : ""}" src="${p.front}" alt="${p.name}" loading="lazy" />
            <img class="hg-img hg-img-back ${p.isRender ? "is-render" : ""}" src="${p.back}" alt="${p.name} reverse view" loading="lazy" />
          </div>
        </div>
        <div class="hg-caption" data-detail="${p.id}">
          <h3 class="hg-title">${p.name}</h3>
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
}

renderSectionGrid("walletsGrid", "wallets");
renderSectionGrid("beltsSmallGrid", "belts-small");
