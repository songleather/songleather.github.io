/* =========================================================
   Song Leather — Interactive Website Mockup v0.1
   1. WebGL Liquid Cursor Reveal (Lando Norris style)
   2. 3D Cylindrical Carousel (AniUI Carousel3D style)
   3. 3D Product Flip + Kinetic Label Swap
   ========================================================= */

const WALLETS = [
  {
    id: "opus",
    name: "The Opus",
    type: "Vertical Bifold",
    category: "BIFOLD",
    sku: "SL-BF-OPUS-V1",
    price: "$150",
    capacity: "10–12 cards + folded cash",
    construction: "Hand saddle-stitched",
    editions: "Veg-Tan · Shell Cordovan (MTO) · Exotic (MTO)",
    story: "A composer's signature work — our flagship vertical bifold with full everyday structure.",
    image: "assets/photos/opus.jpg",
  },
  {
    id: "solo",
    name: "The Solo",
    type: "Three-Pocket Cardholder",
    category: "CARDHOLDER",
    sku: "SL-CH-SOLO-V2",
    price: "$65",
    capacity: "3–6 cards + folded bills",
    construction: "Geometric hourglass cutout",
    editions: "Veg-Tan · Shell Cordovan (MTO) · Exotic (MTO)",
    story: "Stripped down to one clean, focused voice — slim three-pocket minimalist carry.",
    image: "assets/photos/solo.jpg",
  },
  {
    id: "chord",
    name: "The Chord",
    type: "Five-Pocket Cardholder",
    category: "CARDHOLDER",
    sku: "SL-CH-CHORD-V1",
    price: "$65–$85",
    capacity: "5–8 cards + cash slot",
    construction: "Stacked five-slot flat profile",
    editions: "Veg-Tan · Shell Cordovan (MTO)",
    story: "Stacks multiple notes cleanly together — expanded five-slot capacity without bulk.",
    image: "assets/photos/chord.jpg",
  },
  {
    id: "unison",
    name: "The Unison",
    type: "No-Stitch Folding Wallet",
    category: "FOLDING",
    sku: "SL-FW-UNISON-V1",
    price: "$30",
    capacity: "4–6 cards + bills",
    construction: "Zero-thread single-piece fold",
    editions: "Natural & Cognac Veg-Tan",
    story: "One single, unbroken voice — ultra-minimalist single piece of leather folded without thread.",
    image: "assets/photos/unison.jpg",
  },
  {
    id: "cadence",
    name: "The Cadence",
    type: "One-Stitch Folding Wallet",
    category: "FOLDING",
    sku: "SL-FW-CADENCE-V1",
    price: "$40",
    capacity: "4–7 cards + quick-thumb slot",
    construction: "Minimal fold + single stitch",
    editions: "Natural & Cognac Veg-Tan",
    story: "The resolving point that brings a phrase to rest — origami fold anchored by one stitch line.",
    image: "assets/photos/cadence.jpg",
  },
  {
    id: "duet",
    name: "The Duet",
    type: "Double-Piece Folding Wallet",
    category: "FOLDING",
    sku: "SL-FW-DUET-V1",
    price: "MTO",
    capacity: "6–8 cards + folded cash",
    construction: "Two interlocking leather pieces",
    editions: "Two-Tone Veg-Tan Combinations",
    story: "Two distinct parts woven into one — interlocking leather shell & wrap (Blender render pending).",
    image: null,
  },
];

/* =========================================================
   PART 1: WEBGL LIQUID CURSOR REVEAL (Lando Norris style)
   ========================================================= */
(function initLiquidReveal() {
  const stage = document.getElementById("revealStage");
  const canvas = document.getElementById("liquidCanvas");
  const heroModelTag = document.getElementById("heroModelTag");
  const pills = document.querySelectorAll("#heroModelPills .model-pill");
  const autoDriftBtn = document.getElementById("autoDriftBtn");
  const autoDriftLabel = document.getElementById("autoDriftLabel");

  const gl = canvas.getContext("webgl", { antialias: true, premultipliedAlpha: false });
  if (!gl) {
    // Graceful message if WebGL unavailable
    stage.style.backgroundImage = `url(${WALLETS[0].image})`;
    stage.style.backgroundSize = "cover";
    stage.style.backgroundPosition = "center";
    return;
  }

  const TRAIL_COUNT = 18;

  const vertexSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  // Fragment shader:
  // - Computes a clean Sobel architectural outline directly from the photo on warm linen paper
  // - Computes an organic liquid metaball field from trailing cursor points + noise distortion
  // - Reveals the full-color leather product inside the liquid blob with a crisp contour rim
  const fragmentSrc = `
    precision highp float;
    varying vec2 v_uv;

    uniform sampler2D u_tex;
    uniform vec2 u_res;
    uniform vec2 u_imgRes;
    uniform float u_time;
    uniform vec3 u_trail[${TRAIL_COUNT}]; // xy = uv, z = radius/energy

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

    // Cover-fit UV mapping so image never stretches
    vec2 coverUV(vec2 uv) {
      float canvasAspect = u_res.x / max(u_res.y, 1.0);
      float imgAspect = u_imgRes.x / max(u_imgRes.y, 1.0);
      vec2 scale = vec2(1.0);
      if (canvasAspect > imgAspect) {
        scale.y = imgAspect / canvasAspect;
      } else {
        scale.x = canvasAspect / imgAspect;
      }
      vec2 fitted = (uv - 0.5) * scale + 0.5;
      return vec2(fitted.x, 1.0 - fitted.y);
    }

    float luma(vec3 c) {
      return dot(c, vec3(0.299, 0.587, 0.114));
    }

    void main() {
      vec2 uv = v_uv;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 imgUV = coverUV(uv);

      // Sample full-color leather photo
      vec3 photo = texture2D(u_tex, imgUV).rgb;

      // Sobel edge detection for minimalist technical line-art base layer
      vec2 texel = 1.35 / u_res;
      float tl = luma(texture2D(u_tex, imgUV + vec2(-texel.x,  texel.y)).rgb);
      float tc = luma(texture2D(u_tex, imgUV + vec2( 0.0,      texel.y)).rgb);
      float tr = luma(texture2D(u_tex, imgUV + vec2( texel.x,  texel.y)).rgb);
      float ml = luma(texture2D(u_tex, imgUV + vec2(-texel.x,  0.0    )).rgb);
      float mr = luma(texture2D(u_tex, imgUV + vec2( texel.x,  0.0    )).rgb);
      float bl = luma(texture2D(u_tex, imgUV + vec2(-texel.x, -texel.y)).rgb);
      float bc = luma(texture2D(u_tex, imgUV + vec2( 0.0,     -texel.y)).rgb);
      float br = luma(texture2D(u_tex, imgUV + vec2( texel.x, -texel.y)).rgb);

      float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
      float gy = -tl - 2.0 * tc - tr + bl + 2.0 * bc + br;
      float edge = clamp(length(vec2(gx, gy)) * 1.9, 0.0, 1.0);
      edge = smoothstep(0.12, 0.52, edge);

      // Warm alabaster architectural paper + fine graphite/saddle outline
      vec3 paper = vec3(0.965, 0.953, 0.933);
      vec3 ink = vec3(0.20, 0.16, 0.13);
      // Subtle paper grain + faint tonal ghost so silhouette reads cleanly
      float ghost = (1.0 - luma(photo)) * 0.06;
      vec3 outlineLayer = mix(paper - ghost, ink, edge * 0.72);

      // Compute organic metaball liquid field from cursor trail
      vec2 pAspect = vec2(uv.x * aspect, uv.y);
      float field = 0.0;
      for (int i = 0; i < ${TRAIL_COUNT}; i++) {
        vec3 pt = u_trail[i];
        if (pt.z > 0.001) {
          vec2 cAspect = vec2(pt.x * aspect, pt.y);
          float d = length(pAspect - cAspect);
          float r = pt.z;
          field += (r * r) / (d * d + 0.0028);
        }
      }

      // Organic fluid distortion along the liquid perimeter
      float wobble = fbm(pAspect * 5.2 + vec2(u_time * 0.45, -u_time * 0.35));
      float warpedField = field + (wobble - 0.48) * 0.42;

      // Crisp liquid threshold mask + subtle refractive warp inside the edge
      float mask = smoothstep(0.92, 1.06, warpedField);
      float rim = smoothstep(0.84, 0.96, warpedField) - smoothstep(0.98, 1.12, warpedField);

      // Slight liquid refraction right at the reveal boundary
      vec2 refractOffset = vec2(wobble - 0.5) * 0.014 * rim;
      vec3 revealedPhoto = texture2D(u_tex, imgUV + refractOffset).rgb;

      vec3 finalColor = mix(outlineLayer, revealedPhoto, mask);
      // Subtle warm saddle-copper contour rim like Lando Norris's liquid edge
      vec3 rimColor = vec3(0.61, 0.36, 0.18);
      finalColor = mix(finalColor, rimColor, clamp(rim * 0.55, 0.0, 0.55));

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(sh));
    }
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
  const uImgRes = gl.getUniformLocation(program, "u_imgRes");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uTrail = gl.getUniformLocation(program, "u_trail");

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  let imgWidth = 1000;
  let imgHeight = 1000;

  function loadHeroImage(walletIndex) {
    const wallet = WALLETS[walletIndex];
    if (!wallet || !wallet.image) return;
    heroModelTag.textContent = `${wallet.name.toUpperCase()} — ${wallet.type.toUpperCase()}`;

    const img = new Image();
    img.onload = () => {
      imgWidth = img.naturalWidth || 1000;
      imgHeight = img.naturalHeight || 1000;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    };
    img.src = wallet.image;
  }

  pills.forEach((btn) => {
    btn.addEventListener("click", () => {
      pills.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      loadHeroImage(Number(btn.dataset.index));
    });
  });

  // Resize observer
  function resize() {
    const rect = stage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  resize();
  window.addEventListener("resize", resize);

  // Trail state
  const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: 0.5, y: 0.5, r: 0 }));
  const trailFlat = new Float32Array(TRAIL_COUNT * 3);

  let pointerActive = false;
  let pointerX = 0.5;
  let pointerY = 0.5;
  let autoDrift = true;

  autoDriftBtn.addEventListener("click", () => {
    autoDrift = !autoDrift;
    autoDriftLabel.textContent = autoDrift ? "On" : "Off";
    autoDriftBtn.setAttribute("aria-pressed", String(autoDrift));
  });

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

  loadHeroImage(0);

  let startTime = performance.now();
  function animate(now) {
    const t = (now - startTime) * 0.001;

    // Target head position: user cursor, or gentle figure-eight auto-drift when idle
    let headX = pointerX;
    let headY = pointerY;
    let targetR = 0.0;

    if (pointerActive) {
      targetR = 0.145;
    } else if (autoDrift) {
      headX = 0.5 + Math.sin(t * 0.85) * 0.24;
      headY = 0.5 + Math.sin(t * 1.7) * 0.16;
      targetR = 0.135;
    }

    // Smooth head + cascading liquid tail
    trail[0].x += (headX - trail[0].x) * 0.24;
    trail[0].y += (headY - trail[0].y) * 0.24;
    trail[0].r += (targetR - trail[0].r) * 0.14;

    for (let i = 1; i < TRAIL_COUNT; i++) {
      const prev = trail[i - 1];
      const cur = trail[i];
      cur.x += (prev.x - cur.x) * 0.34;
      cur.y += (prev.y - cur.y) * 0.34;
      const decay = 1.0 - i / TRAIL_COUNT;
      const desiredR = prev.r * (0.93 * Math.pow(decay, 0.25));
      cur.r += (desiredR - cur.r) * 0.22;
    }

    for (let i = 0; i < TRAIL_COUNT; i++) {
      trailFlat[i * 3] = trail[i].x;
      trailFlat[i * 3 + 1] = trail[i].y;
      trailFlat[i * 3 + 2] = trail[i].r;
    }

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uImgRes, imgWidth, imgHeight);
    gl.uniform1f(uTime, t);
    gl.uniform3fv(uTrail, trailFlat);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
})();

/* =========================================================
   PART 2 & 3: 3D CYLINDRICAL CAROUSEL + 3D PRODUCT FLIP
   ========================================================= */
(function initCarousel3D() {
  const viewport = document.getElementById("carouselViewport");
  const ring = document.getElementById("carouselRing");
  const dotsWrap = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const flipBtn = document.getElementById("flipBtn");
  const flipBtnText = document.getElementById("flipBtnText");

  const labelSwapInner = document.getElementById("labelSwapInner");
  const frontCategory = document.getElementById("frontCategory");
  const frontIndex = document.getElementById("frontIndex");
  const frontTitle = document.getElementById("frontTitle");
  const frontSubtitle = document.getElementById("frontSubtitle");
  const backSku = document.getElementById("backSku");
  const backTitle = document.getElementById("backTitle");
  const backSubtitle = document.getElementById("backSubtitle");

  const count = WALLETS.length;
  const stepDeg = 360 / count;

  let currentAngle = 0; // degrees
  let targetAngle = 0;
  let activeIndex = 0;
  let isFlipped = false;

  function getRadius() {
    return window.innerWidth < 700 ? 270 : 370;
  }

  // Build cards & dots
  const slots = [];
  const flipCards = [];
  const dotBtns = [];

  WALLETS.forEach((w, idx) => {
    const slot = document.createElement("div");
    slot.className = "carousel-slot";
    slot.dataset.index = idx;

    const mediaMarkup = w.image
      ? `<img src="${w.image}" alt="${w.name} — ${w.type}" draggable="false" />`
      : `
        <div class="blueprint-placeholder">
          <svg viewBox="0 0 120 140" fill="none">
            <rect x="16" y="16" width="88" height="108" rx="10" stroke="currentColor" stroke-width="1.6" />
            <path d="M16 56H104" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4" />
            <path d="M36 56L60 76L84 56" stroke="currentColor" stroke-width="1.4" />
            <circle cx="60" cy="96" r="10" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 3" />
          </svg>
          <span class="mono-tag muted">BLENDER RENDER PENDING</span>
        </div>
      `;

    slot.innerHTML = `
      <div class="flip-card">
        <div class="flip-face flip-front">
          <div class="card-image-wrap">
            ${mediaMarkup}
            <span class="card-badge">${w.category}</span>
            <span class="card-flip-cue">CLICK TO FLIP ↻</span>
          </div>
          <div class="card-front-footer">
            <h4 class="card-front-name">${w.name}</h4>
            <span class="card-front-price">${w.price}</span>
          </div>
        </div>

        <div class="flip-face flip-back">
          <div>
            <div class="back-top">
              <span class="back-tag">${w.sku}</span>
              <span class="back-tag">0${idx + 1} / 0${count}</span>
            </div>
            <h4 class="back-name">${w.name}</h4>
            <p class="back-type">${w.type}</p>
            <ul class="back-specs">
              <li><span>Price</span><span>${w.price}</span></li>
              <li><span>Capacity</span><span>${w.capacity}</span></li>
              <li><span>Build</span><span>${w.construction}</span></li>
            </ul>
            <p class="back-story">${w.story}</p>
          </div>
          <div class="back-footer">
            <span>BACK RENDER SLOT</span>
            <span>FLIP BACK ↺</span>
          </div>
        </div>
      </div>
    `;

    const card = slot.querySelector(".flip-card");

    // Click handler: if active -> flip; if side card -> rotate to front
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
    flipCards.push(card);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot-btn";
    dot.textContent = w.name;
    dot.addEventListener("click", () => goToIndex(idx));
    dotsWrap.appendChild(dot);
    dotBtns.push(dot);
  });

  function updateLabelContent(idx) {
    const w = WALLETS[idx];
    frontCategory.textContent = w.category;
    frontIndex.textContent = `0${idx + 1} / 0${count}`;
    frontTitle.textContent = w.name;
    frontSubtitle.textContent = `${w.type} · ${w.price}`;

    backSku.textContent = w.sku;
    backTitle.textContent = w.capacity;
    backSubtitle.textContent = w.editions;

    dotBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
  }

  function setFlipped(nextState) {
    isFlipped = nextState;
    flipCards.forEach((card, i) => {
      card.classList.toggle("is-flipped", isFlipped && i === activeIndex);
    });
    labelSwapInner.classList.toggle("is-flipped", isFlipped);
    flipBtn.classList.toggle("is-flipped", isFlipped);
    flipBtnText.textContent = isFlipped ? "Show Front View" : "Flip Active Wallet";
  }

  function normalizeIndex(i) {
    return ((i % count) + count) % count;
  }

  function goToIndex(idx) {
    const desired = normalizeIndex(idx);
    // Shortest angular path around cylinder
    let diff = desired - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;

    if (isFlipped) setFlipped(false);
    activeIndex = desired;
    targetAngle -= diff * stepDeg;
    updateLabelContent(activeIndex);
  }

  prevBtn.addEventListener("click", () => goToIndex(activeIndex - 1));
  nextBtn.addEventListener("click", () => goToIndex(activeIndex + 1));
  flipBtn.addEventListener("click", () => setFlipped(!isFlipped));

  // Keyboard navigation when collection is in view
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goToIndex(activeIndex - 1);
    if (e.key === "ArrowRight") goToIndex(activeIndex + 1);
    if (e.key === " " && document.activeElement === document.body) {
      e.preventDefault();
      setFlipped(!isFlipped);
    }
  });

  // Pointer drag interaction (like AniUI pan gesture + snap physics)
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

    // Snap to nearest wallet slot
    const snappedStep = Math.round(-targetAngle / stepDeg);
    targetAngle = -snappedStep * stepDeg;
    const newIndex = normalizeIndex(snappedStep);
    if (newIndex !== activeIndex) {
      if (isFlipped) setFlipped(false);
      activeIndex = newIndex;
      updateLabelContent(activeIndex);
    }
    setTimeout(() => {
      didDrag = false;
    }, 30);
  }

  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  // Render loop for smooth springy 3D cylinder
  function renderLoop() {
    currentAngle += (targetAngle - currentAngle) * 0.12;
    const radius = getRadius();

    slots.forEach((slot, idx) => {
      const slotAngle = idx * stepDeg + currentAngle;
      // Compute angular proximity to front (0 deg) for AniUI-style backOpacity & depth
      const rad = (slotAngle * Math.PI) / 180;
      const cosFront = Math.cos(rad); // 1 at front, -1 at back
      const depthNorm = (cosFront + 1) * 0.5; // 0..1

      slot.style.transform = `rotateY(${slotAngle}deg) translateZ(${radius}px) scale(${0.84 + depthNorm * 0.16})`;
      slot.style.opacity = (0.28 + depthNorm * 0.72).toFixed(3);
      slot.style.zIndex = String(Math.round(depthNorm * 100));
      slot.classList.toggle("is-active", idx === activeIndex);
    });

    requestAnimationFrame(renderLoop);
  }

  updateLabelContent(0);
  renderLoop();
})();
