/* =========================================================
   Song Leather — Production Interactive Site (Phase 3 Build)
   1. Hero Centerpiece: Scroll-rotation + Tucked Title
      + Pixel-Aligned WebGL Liquid Cursor Reveal (Blender PNGs)
   2. 5-Wallet 3D Cylindrical Carousel + Real Front/Back 3D Flip
   3. Hardgraft-Style Borderless Product Grid + Quick-View
   4. Client-Side Search, Menu & Stripe-Ready Cart Drawer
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
    heroColor: "assets/renders/unison/hero_color.png",
    heroOutline: "assets/renders/unison/hero_outline.png",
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
    heroColor: "assets/renders/cadence/hero_color.png",
    heroOutline: "assets/renders/cadence/hero_outline.png",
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
    heroColor: "assets/renders/duet/hero_color.png",
    heroOutline: "assets/renders/duet/hero_outline.png",
    inCarousel: true,
    stripeUrl: null,
  },
  {
    id: "solo",
    name: "The Solo",
    subtitle: "V1 Three-Pocket Cardholder",
    material: "Buttero",
    category: "stitched",
    categoryLabel: "HAND-STITCHED",
    sku: "SL-CH-SOLO-V1",
    price: 95,
    capacity: "3–6 cards + folded bills",
    construction: "Hand saddle-stitched Buttero",
    leadTime: "Made to order · 1–2 weeks",
    warranty: "5-Year Stitch Warranty",
    story: "Stripped down to one clean, focused voice — our V1 three-pocket cardholder hand-stitched to order in Buttero.",
    front: "assets/renders/solo/front.png",
    back: "assets/renders/solo/back.png",
    heroColor: "assets/renders/solo/hero_color.png",
    heroOutline: "assets/renders/solo/hero_outline.png",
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
    heroColor: "assets/renders/opus/hero_color.png",
    heroOutline: "assets/renders/opus/hero_outline.png",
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
    front: null,
    back: null,
    isBelt: true,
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
    capacity: "Solid key ring + stitched loop",
    construction: "Italian Buttero + solid metal hardware",
    leadTime: "Made to order · 1 week",
    warranty: "5-Year Stitch Warranty",
    story: "A clean, pocket-friendly Buttero key loop designed to age alongside your wallet and belt.",
    front: "assets/photos/keychain.jpg",
    back: "assets/photos/keychain.jpg",
    isPhoto: true,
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
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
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
      const thumb = p.front
        ? `<img class="cart-thumb" src="${p.front}" alt="${p.name}" />`
        : `<div class="cart-thumb" style="display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-size:0.6rem;">BELT</div>`;
      return `
        <div class="cart-row">
          ${thumb}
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
    btn.addEventListener("click", () => {
      updateQty(btn.dataset.qty, Number(btn.dataset.delta));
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

function buildBeltSvg() {
  return `
    <svg class="hg-belt-svg" viewBox="0 0 360 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Basic Veg-Tan Belt">
      <rect x="74" y="54" width="248" height="42" rx="4" fill="#8C4F28" />
      <path d="M322 54 L344 54 L354 75 L344 96 L322 96 Z" fill="#8C4F28" />
      <rect x="74" y="58" width="268" height="34" fill="none" stroke="#6E3B1B" stroke-width="1.2" opacity="0.55" />
      <rect x="108" y="51" width="16" height="48" rx="2" fill="#78411E" />
      <rect x="24" y="48" width="54" height="54" rx="8" stroke="#A6A39D" stroke-width="7" fill="none" />
      <line x1="24" y1="75" x2="72" y2="75" stroke="#A6A39D" stroke-width="5" stroke-linecap="round" />
      <circle cx="92" cy="75" r="3.5" fill="#B6B3AC" />
      <circle cx="242" cy="75" r="3" fill="#2A1A10" />
      <circle cx="262" cy="75" r="3" fill="#2A1A10" />
      <circle cx="282" cy="75" r="3" fill="#2A1A10" />
      <circle cx="302" cy="75" r="3" fill="#2A1A10" />
      <circle cx="322" cy="75" r="3" fill="#2A1A10" />
    </svg>
  `;
}

function openProductDetail(productId) {
  const p = PRODUCTS.find((x) => x.id === productId);
  if (!p) return;
  currentDetailId = productId;
  detailFlipped = false;

  const flipWrap = document.getElementById("detailFlipWrap");
  flipWrap.classList.remove("is-flipped");

  const frontBox = document.getElementById("detailFrontMedia");
  const backBox = document.getElementById("detailBackMedia");
  const flipBtn = document.getElementById("detailFlipBtn");

  if (p.isBelt) {
    frontBox.innerHTML = buildBeltSvg();
    backBox.innerHTML = buildBeltSvg();
    flipBtn.hidden = true;
  } else {
    frontBox.innerHTML = `<img src="${p.front}" alt="${p.name} front" />`;
    backBox.innerHTML = `<img src="${p.back || p.front}" alt="${p.name} reverse" />`;
    flipBtn.hidden = p.front === p.back;
  }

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
   PART 1: HERO CENTERPIECE (Scroll-rotate + Tucked Name
   + Pixel-Aligned WebGL Liquid Cursor Reveal using Blender PNGs)
   ========================================================= */
(function initHeroCenterpiece() {
  const stage = document.getElementById("revealStage");
  const canvas = document.getElementById("liquidCanvas");
  const tuckedTitle = document.getElementById("heroTuckedTitle");
  const heroKicker = document.getElementById("heroKicker");
  const heroQuickOrderBtn = document.getElementById("heroQuickOrderBtn");
  const tabs = document.querySelectorAll("#heroSwitcher .hero-tab");

  let activeHeroId = "unison";

  heroQuickOrderBtn.addEventListener("click", () => addToCart(activeHeroId, true));

  // Scroll-driven 3D turn as user scrolls down through the hero
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      const progress = Math.max(0, Math.min(1, y / (window.innerHeight * 0.85)));
      const rotY = progress * 34; // smooth 3D turn
      const rotX = progress * -8;
      const translateY = progress * -24;
      const scale = 1 - progress * 0.08;
      stage.style.transform = `translateY(${translateY}px) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${scale})`;
    },
    { passive: true }
  );

  const gl = canvas.getContext("webgl", { antialias: true, premultipliedAlpha: false });
  if (!gl) return;

  const TRAIL_COUNT = 18;

  const vertexSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  // True two-texture WebGL liquid reveal using pixel-aligned Blender hero_outline.png & hero_color.png
  const fragmentSrc = `
    precision highp float;
    varying vec2 v_uv;

    uniform sampler2D u_outlineTex;
    uniform sampler2D u_colorTex;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec3 u_trail[${TRAIL_COUNT}];

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 3; i++) {
        v += a * noise(p);
        p *= 2.05;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = v_uv;
      vec2 imgUV = vec2(uv.x, 1.0 - uv.y);
      float aspect = u_res.x / max(u_res.y, 1.0);

      vec3 outlineCol = texture2D(u_outlineTex, imgUV).rgb;
      vec3 fullCol = texture2D(u_colorTex, imgUV).rgb;

      vec2 pAspect = vec2(uv.x * aspect, uv.y);
      float field = 0.0;
      for (int i = 0; i < ${TRAIL_COUNT}; i++) {
        vec3 pt = u_trail[i];
        if (pt.z > 0.001) {
          vec2 cAspect = vec2(pt.x * aspect, pt.y);
          float d = length(pAspect - cAspect);
          field += (pt.z * pt.z) / (d * d + 0.0028);
        }
      }

      float wobble = fbm(pAspect * 5.0 + vec2(u_time * 0.42, -u_time * 0.32));
      float warpedField = field + (wobble - 0.48) * 0.44;

      float mask = smoothstep(0.90, 1.05, warpedField);
      float rim = smoothstep(0.84, 0.95, warpedField) - smoothstep(0.98, 1.12, warpedField);

      vec2 refractOffset = vec2(wobble - 0.5) * 0.012 * rim;
      vec3 revealed = texture2D(u_colorTex, imgUV + refractOffset).rgb;

      vec3 finalCol = mix(outlineCol, revealed, mask);
      vec3 rimAccent = vec3(0.56, 0.31, 0.14);
      finalCol = mix(finalCol, rimAccent, clamp(rim * 0.38, 0.0, 0.38));

      gl_FragColor = vec4(finalCol, 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  }

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSrc));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSrc));
  gl.linkProgram(program);
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const posLoc = gl.getAttribLocation(program, "a_pos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "u_res");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uTrail = gl.getUniformLocation(program, "u_trail");
  gl.uniform1i(gl.getUniformLocation(program, "u_outlineTex"), 0);
  gl.uniform1i(gl.getUniformLocation(program, "u_colorTex"), 1);

  function createTex(unit) {
    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
  }

  const outlineTex = createTex(0);
  const colorTex = createTex(1);

  function loadTex(tex, unit, src) {
    const img = new Image();
    img.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    };
    img.src = src;
  }

  function selectHeroWallet(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p || !p.heroColor) return;
    activeHeroId = id;
    tuckedTitle.textContent = p.name;
    heroKicker.textContent = p.featuredKicker || p.categoryLabel;
    heroQuickOrderBtn.textContent = `Order ${p.name} — $${p.price} USD →`;

    tabs.forEach((b) => {
      const match = b.dataset.id === id;
      b.classList.toggle("active", match);
      b.setAttribute("aria-selected", String(match));
    });

    loadTex(outlineTex, 0, p.heroOutline);
    loadTex(colorTex, 1, p.heroColor);
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => selectHeroWallet(btn.dataset.id));
  });

  function resize() {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener("resize", resize);

  const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: 0.5, y: 0.5, r: 0 }));
  const trailFlat = new Float32Array(TRAIL_COUNT * 3);
  let pointerActive = false;
  let pointerX = 0.5;
  let pointerY = 0.5;

  function updatePointer(clientX, clientY) {
    const rect = stage.getBoundingClientRect();
    pointerX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    pointerY = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
  }

  stage.addEventListener("pointerenter", (e) => {
    pointerActive = true;
    updatePointer(e.clientX, e.clientY);
  });
  stage.addEventListener("pointermove", (e) => {
    pointerActive = true;
    updatePointer(e.clientX, e.clientY);
  });
  stage.addEventListener("pointerleave", () => {
    pointerActive = false;
  });

  selectHeroWallet("unison");

  const start = performance.now();
  function animate(now) {
    const t = (now - start) * 0.001;
    let headX = pointerX;
    let headY = pointerY;
    let targetR = 0.165;

    if (!pointerActive) {
      // Gentle living drift so the liquid reveal breathes even before hovering
      headX = 0.5 + Math.sin(t * 0.72) * 0.20;
      headY = 0.5 + Math.cos(t * 1.15) * 0.14;
      targetR = 0.145;
    }

    trail[0].x += (headX - trail[0].x) * 0.24;
    trail[0].y += (headY - trail[0].y) * 0.24;
    trail[0].r += (targetR - trail[0].r) * 0.14;

    for (let i = 1; i < TRAIL_COUNT; i++) {
      const prev = trail[i - 1];
      const cur = trail[i];
      cur.x += (prev.x - cur.x) * 0.34;
      cur.y += (prev.y - cur.y) * 0.34;
      const decay = 1 - i / TRAIL_COUNT;
      cur.r += (prev.r * 0.93 * Math.pow(decay, 0.25) - cur.r) * 0.22;
    }

    for (let i = 0; i < TRAIL_COUNT; i++) {
      trailFlat[i * 3] = trail[i].x;
      trailFlat[i * 3 + 1] = trail[i].y;
      trailFlat[i * 3 + 2] = trail[i].r;
    }

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.uniform3fv(uTrail, trailFlat);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
})();

/* =========================================================
   PART 2: 5-WALLET 3D CAROUSEL + REAL FRONT/BACK 3D FLIP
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
          <img src="${w.front}" alt="${w.name} front render" draggable="false" />
        </div>
        <div class="flip-face flip-back">
          <img src="${w.back}" alt="${w.name} reverse render" draggable="false" />
        </div>
      </div>
    `;

    const flipObj = slot.querySelector(".flip-object");
    slot.addEventListener("click", () => {
      if (didDrag) return;
      if (idx === activeIndex) {
        setFlipped(!isFlipped);
      } else {
        goToIndex(idx);
      }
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
    const radius = window.innerWidth < 640 ? 235 : 340;

    slots.forEach((slot, idx) => {
      const angle = idx * stepDeg + currentAngle;
      const cosFront = Math.cos((angle * Math.PI) / 180);
      const depth = (cosFront + 1) * 0.5;
      slot.style.transform = `rotateY(${angle}deg) translateZ(${radius}px) scale(${0.82 + depth * 0.18})`;
      slot.style.opacity = (0.26 + depth * 0.74).toFixed(3);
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
        let media = "";
        if (p.isBelt) {
          media = buildBeltSvg();
        } else if (p.isPhoto) {
          media = `<img class="hg-photo-cut" src="${p.front}" alt="${p.name}" loading="lazy" />`;
        } else {
          media = `
            <img class="hg-img hg-img-front" src="${p.front}" alt="${p.name}" loading="lazy" />
            <img class="hg-img hg-img-back" src="${p.back}" alt="${p.name} reverse view" loading="lazy" />
          `;
        }

        const note =
          p.id === "cordovan"
            ? "Made to order · Any model"
            : p.id === "belt"
            ? "Custom waist size · MTO"
            : p.subtitle;

        return `
          <article class="hg-item">
            <div class="hg-media-wrap" data-detail="${p.id}">
              ${media}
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
