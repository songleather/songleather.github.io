/* =========================================================
   Song Leather — Production Interactive Site
   Brand Identity Locked:
   - Washed-out cream ground (#F4F1EA), floating borderless header
   - Cormorant Garamond Title Case wordmark (tight tracking) + bold 2.6 mark
   - 4-Wallet Lineup (Unison, Cadence, Duet, Opus) + Shell Cordovan + Belt + Keychain
   - Pure craft scroll-turning hero (no liquid reveal)
   - 3D Cylindrical Carousel + Front/Back Flip + Hardgraft Borderless Grid
   ========================================================= */

const PRODUCTS = [
  {
    id: "unison",
    name: "The Unison",
    subtitle: "No-Stitch Folding Wallet",
    material: "Buttero",
    category: "origami",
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
    inCarousel: true,
    featuredKicker: "BEST SELLER · NO-STITCH FOLD",
    stripeUrl: null,
  },
  {
    id: "cadence",
    name: "The Cadence",
    subtitle: "One-Stitch Folding Wallet",
    material: "Buttero",
    category: "origami",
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
    inCarousel: true,
    featuredKicker: "BEST SELLER · ONE-STITCH FOLD",
    stripeUrl: null,
  },
  {
    id: "duet",
    name: "The Duet",
    subtitle: "Two-Piece Folding Wallet",
    material: "Two-Tone Buttero",
    category: "origami",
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
    inCarousel: true,
    stripeUrl: null,
  },
  {
    id: "opus",
    name: "The Opus",
    subtitle: "Vertical Bifold",
    material: "Buttero",
    category: "stitched",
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
    inCarousel: true,
    featuredKicker: "FLAGSHIP · HAND-STITCHED BIFOLD",
    stripeUrl: null,
  },
  {
    id: "cordovan",
    name: "Shell Cordovan Edition",
    subtitle: "Made-to-Order Material Upgrade",
    material: "Shell Cordovan",
    category: "stitched",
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
    inCarousel: false,
    stripeUrl: null,
  },
  {
    id: "belt",
    name: "Basic Veg-Tan Belt",
    subtitle: "Custom Waist Size · Made to Order",
    material: "Full-Grain Veg-Tan",
    category: "belts-small",
    categoryLabel: "MADE-TO-ORDER BELT",
    sku: "SL-BELT-0001",
    price: 75,
    capacity: "Custom fitted waist size (28″–44″)",
    construction: "Single-piece 1.5″ strap + solid hardware",
    leadTime: "Made to order · 1–2 weeks",
    warranty: "5-Year Hardware & Craft Warranty",
    story: "Cut to your exact waist measurement from thick full-grain vegetable-tanned leather with hand-burnished edges and a clean classic buckle.",
    front: "assets/renders/belt/front.png",
    back: "assets/renders/belt/back.png",
    inCarousel: false,
    stripeUrl: null,
  },
  {
    id: "keychain",
    name: "Leather Keychain",
    subtitle: "Everyday Carry Key Loop",
    material: "Buttero",
    category: "belts-small",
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
    inCarousel: false,
    stripeUrl: null,
  },
];

const CAROUSEL_WALLETS = PRODUCTS.filter((p) => p.inCarousel);
const formatUSD = (n) => `$${n.toFixed(2)} USD`;

/* =========================================================
   STATE: CART & OVERLAYS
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

/* =========================================================
   CART LOGIC
   ========================================================= */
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

function updateCartBadge() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("cartCount").textContent = `(${total})`;
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");
  const statusEl = document.getElementById("checkoutStatus");
  statusEl.hidden = true;

  if (cart.length === 0) {
    container.innerHTML = `<p class="cart-empty">Your cart is empty. Select a wallet, belt, or keychain to begin an order.</p>`;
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
    "Stripe Payment Links will be connected here in Phase 4. Ready to take secure US orders with Apple Pay, Google Pay, and cards.";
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
      p.material.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q)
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
    stripeBtn.textContent = "Stripe Payment Link (Wiring in Phase 4)";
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
   PART 1: HERO CENTERPIECE (Scroll-turning floating cutout,
   tucked serif title, best-seller cycling — NO liquid reveal)
   ========================================================= */
(function initHeroCenterpiece() {
  const objectWrap = document.getElementById("heroObjectWrap");
  const heroImg = document.getElementById("heroProductImg");
  const tuckedTitle = document.getElementById("heroTuckedTitle");
  const heroKicker = document.getElementById("heroKicker");
  const heroQuickOrderBtn = document.getElementById("heroQuickOrderBtn");
  const tabs = document.querySelectorAll("#heroSwitcher .hero-tab");

  let activeHeroId = "unison";

  heroQuickOrderBtn.addEventListener("click", () => addToCart(activeHeroId, true));
  objectWrap.addEventListener("click", () => openProductDetail(activeHeroId));
  objectWrap.style.cursor = "pointer";

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      const progress = Math.max(0, Math.min(1, y / (window.innerHeight * 0.85)));
      const rotY = progress * 40;
      const rotX = progress * -8;
      const translateY = progress * -24;
      const scale = 1 - progress * 0.08;
      objectWrap.style.transform = `translateY(${translateY}px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${scale})`;
    },
    { passive: true }
  );

  function selectHeroWallet(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    activeHeroId = id;
    heroImg.style.opacity = "0";
    setTimeout(() => {
      heroImg.src = p.front;
      heroImg.alt = `${p.name} — Song Leather`;
      heroImg.style.opacity = "1";
    }, 140);

    tuckedTitle.textContent = p.name;
    heroKicker.textContent = p.featuredKicker || p.categoryLabel;
    heroQuickOrderBtn.textContent = `Order ${p.name} — $${p.price} USD →`;

    tabs.forEach((b) => {
      const match = b.dataset.id === id;
      b.classList.toggle("active", match);
      b.setAttribute("aria-selected", String(match));
    });
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => selectHeroWallet(btn.dataset.id));
  });
})();

/* =========================================================
   PART 2: 4-WALLET 3D CAROUSEL + FRONT/BACK 3D FLIP
   ========================================================= */
(function initCarousel3D() {
  const viewport = document.getElementById("carouselViewport");
  const ring = document.getElementById("carouselRing");
  const dotsWrap = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const flipBtn = document.getElementById("flipBtn");
  const flipBtnText = document.getElementById("flipBtnText");
  const carouselAddBtn = document.getElementById("carouselAddBtn");

  const labelSwapInner = document.getElementById("labelSwapInner");
  const frontCategory = document.getElementById("frontCategory");
  const frontTitle = document.getElementById("frontTitle");
  const frontSubtitle = document.getElementById("frontSubtitle");
  const backSku = document.getElementById("backSku");
  const backTitle = document.getElementById("backTitle");
  const backSubtitle = document.getElementById("backSubtitle");

  const count = CAROUSEL_WALLETS.length;
  const stepDeg = 360 / count;

  let currentAngle = 0;
  let targetAngle = 0;
  let activeIndex = 0;
  let isFlipped = false;

  const slots = [];
  const flipObjects = [];
  const jumpBtns = [];

  CAROUSEL_WALLETS.forEach((w, idx) => {
    const slot = document.createElement("div");
    slot.className = "carousel-slot";
    slot.innerHTML = `
      <div class="flip-object">
        <div class="flip-face flip-front">
          <img src="${w.front}" alt="${w.name} front" draggable="false" />
        </div>
        <div class="flip-face flip-back">
          <img src="${w.back}" alt="${w.name} reverse" draggable="false" />
        </div>
      </div>
    `;

    const flipObj = slot.querySelector(".flip-object");
    slot.addEventListener("click", () => {
      if (didDrag) return;
      if (idx === activeIndex) setFlipped(!isFlipped);
      else goToIndex(idx);
    });

    ring.appendChild(slot);
    slots.push(slot);
    flipObjects.push(flipObj);

    const jump = document.createElement("button");
    jump.type = "button";
    jump.className = "jump-btn";
    jump.textContent = w.name;
    jump.addEventListener("click", () => goToIndex(idx));
    dotsWrap.appendChild(jump);
    jumpBtns.push(jump);
  });

  function updateLabel(idx) {
    const w = CAROUSEL_WALLETS[idx];
    frontCategory.textContent = `${w.categoryLabel} · 0${idx + 1} / 0${count}`;
    frontTitle.textContent = `${w.name} . ${w.material}`;
    frontSubtitle.textContent = formatUSD(w.price);

    backSku.textContent = `${w.sku} · REVERSE / INTERIOR VIEW`;
    backTitle.textContent = w.capacity;
    backSubtitle.textContent = `${w.construction} · ${w.warranty}`;

    jumpBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
  }

  function setFlipped(state) {
    isFlipped = state;
    flipObjects.forEach((obj, i) => obj.classList.toggle("is-flipped", isFlipped && i === activeIndex));
    labelSwapInner.classList.toggle("is-flipped", isFlipped);
    flipBtnText.textContent = isFlipped ? "Show Front" : "Flip Wallet";
  }

  function normalize(i) {
    return ((i % count) + count) % count;
  }

  function goToIndex(idx) {
    const target = normalize(idx);
    let diff = target - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;

    if (isFlipped) setFlipped(false);
    activeIndex = target;
    targetAngle -= diff * stepDeg;
    updateLabel(activeIndex);
  }

  prevBtn.addEventListener("click", () => goToIndex(activeIndex - 1));
  nextBtn.addEventListener("click", () => goToIndex(activeIndex + 1));
  flipBtn.addEventListener("click", () => setFlipped(!isFlipped));
  carouselAddBtn.addEventListener("click", () => addToCart(CAROUSEL_WALLETS[activeIndex].id, true));

  let dragging = false;
  let didDrag = false;
  let startX = 0;
  let dragStartAngle = 0;

  viewport.addEventListener("pointerdown", (e) => {
    dragging = true;
    didDrag = false;
    startX = e.clientX;
    dragStartAngle = targetAngle;
    viewport.classList.add("dragging");
    viewport.setPointerCapture(e.pointerId);
  });

  viewport.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) didDrag = true;
    targetAngle = dragStartAngle + dx * 0.34;
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove("dragging");
    const snapped = Math.round(-targetAngle / stepDeg);
    targetAngle = -snapped * stepDeg;
    const nextIdx = normalize(snapped);
    if (nextIdx !== activeIndex) {
      if (isFlipped) setFlipped(false);
      activeIndex = nextIdx;
      updateLabel(activeIndex);
    }
    setTimeout(() => {
      didDrag = false;
    }, 30);
  }

  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  function renderLoop() {
    currentAngle += (targetAngle - currentAngle) * 0.12;
    const radius = window.innerWidth < 640 ? 215 : 310;

    slots.forEach((slot, idx) => {
      const angle = idx * stepDeg + currentAngle;
      const cosFront = Math.cos((angle * Math.PI) / 180);
      const depth = (cosFront + 1) * 0.5;
      slot.style.transform = `rotateY(${angle}deg) translateZ(${radius}px) scale(${0.82 + depth * 0.18})`;
      slot.style.opacity = (0.28 + depth * 0.72).toFixed(3);
      slot.style.zIndex = String(Math.round(depth * 100));
      slot.classList.toggle("is-active", idx === activeIndex);
    });

    requestAnimationFrame(renderLoop);
  }

  updateLabel(0);
  renderLoop();
})();

/* =========================================================
   PART 3: HARDGRAFT-STYLE BORDERLESS PRODUCT GRID
   ========================================================= */
(function initHardgraftGrid() {
  const grid = document.getElementById("productGrid");
  const filterBtns = document.querySelectorAll("#filterTabs .filter-tab");

  function renderGrid(filter) {
    const items = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

    grid.innerHTML = items
      .map((p) => {
        const note =
          p.id === "cordovan"
            ? "Made to order · Any model"
            : p.id === "belt"
            ? "Custom waist size · MTO"
            : p.subtitle;

        return `
          <article class="hg-item">
            <div class="hg-media-wrap" data-detail="${p.id}">
              <img class="hg-img hg-img-front" src="${p.front}" alt="${p.name}" loading="lazy" />
              <img class="hg-img hg-img-back" src="${p.back}" alt="${p.name} reverse view" loading="lazy" />
              <button class="hg-add-btn" data-add="${p.id}" type="button">ADD TO CART</button>
            </div>
            <div class="hg-caption" data-detail="${p.id}">
              <h3 class="hg-title">${p.name} . ${p.material}</h3>
              <p class="hg-price">${formatUSD(p.price)}</p>
              <p class="hg-note">${note}</p>
            </div>
          </article>
        `;
      })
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

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderGrid(btn.dataset.filter);
    });
  });

  renderGrid("all");
})();
