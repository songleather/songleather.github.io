/* =========================================================
   Song Leather — product 3D viewer (three.js)
   Shows a product's .glb (real leather thickness, thread, hardware) in the
   quick-view modal: drag to orbit, scroll / pinch to zoom.
   Models with "unfold_N" morph targets (the notebook cover) open and close:
   target N holds fold state N, and neighbouring states are blended pairwise
   so the panel swings round the spine instead of sliding through it.
   Products with a separate opened model (opts.openUrl) swap between the two
   behind a short fade instead.
   Exposes window.SLViewer = { show(container, url, opts), setOpen(bool), stop() }.
   ========================================================= */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const loader = new GLTFLoader();
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const cache = new Map(); // url -> Promise<gltf>
const buttero = await fetch("./buttero.json?v=13").then(r => r.json());
const surface = buttero.surface;

/* ---------------------------------------------------------
   Real Buttero, from Max's own photos (opus.jpg: cognac grain;
   cadence.jpg: natural grain and the flesh side through the slot),
   made seamless by designs/leather-goods/textures/make_buttero_texture.py.
   The models carry no UVs, so each texture is projected tri-planar in
   the mesh's rest (un-morphed) space: it stays glued to the leather
   while the notebook folds. Two rotated samplings, mixed by slow noise,
   keep the tile from visibly repeating across a large panel.
   --------------------------------------------------------- */
const LEATHERS = {
  cognac: { tile: [54.8, 71.4], mean: "#a25834" },
  natural: { tile: [60.7, 22.5], mean: "#eecea8" },
  flesh: { tile: [19.8, 38.2], mean: "#d7d7d1" },
  // natural (undyed) veg-tan from a photo of a rolled side: its colour and mottling,
  // with the natural Buttero grain for the bump (that photo is too coarse for grain)
  vegtan: { tile: [243.8, 162.5], mean: "#dbad87", height: "natural" },
};
// Leather versions a product can be shown in (opts.leather). Each wears a photographed grain;
// a tint is the leather's colour, read from the supplier's swatch photo
// (assets/textures/swatches/<name>-buttero.webp) with the photo's shadow and glare allowed for.
// Hardware follows the leather: brass on natural, nickel (silver) on darker leathers.
const FINISHES = {
  cognac: { kind: "cognac", metal: "nickel" }, // today's shop leather, as photographed
  whiskey: { kind: "cognac", tint: "#7a4a2a", metal: "nickel" },
  natural: { kind: "natural", metal: "brass" },
  black: { kind: "cognac", tint: "#232224", metal: "nickel" },
  vegtan: { kind: "vegtan", metal: "brass" }, // undyed veg-tan
};
const METALS = {
  brass: { color: "#c9a35a", roughness: 0.38 },
  nickel: { color: "#d3d4d1", roughness: 0.3 },
};
const METAL_NAME = /Hardware|nickel|brass|Chap snap|Bandera|steel|ring|rivet/i;

function metalize(mat, metal) {
  if (!mat || !metal || mat.userData.leather || !METAL_NAME.test(mat.name || "")) return;
  const m = METALS[metal];
  mat.color.set(m.color);
  mat.metalness = 1;
  mat.roughness = m.roughness;
}

const texCache = {};

function leatherSet(kind, baked) {
  const id = baked ? kind+"-"+baked : kind;
  if (!texCache[id]) {
    const tl = new THREE.TextureLoader();
    const pending = [];
    const load = (url, srgb) => {
      let t;
      pending.push(new Promise((ok, fail) => { t = tl.load(url + "?v=13", ok, undefined, fail); }));
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.anisotropy = 8;
      return t;
    };
    const L = LEATHERS[kind];
    const H = LEATHERS[L.height || kind];
    texCache[id] = {
      color: load(baked ? `assets/textures/buttero-${baked}-satin.png` : `assets/textures/${kind}-color.jpg`, true),
      height: load(`assets/textures/${L.height || kind}-height.jpg`, false),
      tile: new THREE.Vector2(L.tile[0] / 1000, L.tile[1] / 1000),
      heightTile: new THREE.Vector2(H.tile[0] / 1000, H.tile[1] / 1000),
      mean: new THREE.Color(baked ? buttero.satinColors[baked].target : L.mean),
      ready: Promise.all(pending),
    };
    texCache[id].ready.then(invalidate, () => { delete texCache[id]; });
  }
  return texCache[id];
}

const LEATHER_GLSL = /* glsl */ `
uniform sampler2D leatherColor;
uniform sampler2D leatherHeight;
uniform vec2 leatherTile;
uniform vec2 leatherHeightTile;
uniform float leatherBump;
varying vec3 vLeatherPos;
varying vec3 vLeatherNrm;
float lHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(lHash(i), lHash(i + vec2(1, 0)), f.x), mix(lHash(i + vec2(0, 1)), lHash(i + vec2(1, 1)), f.x), f.y);
}
// one planar projection, de-tiled: a second sampling rotated ~37 deg and offset
vec4 lPlane(sampler2D t, vec2 p, vec2 tile) {
  vec2 uv = p / tile;
  vec2 uv2 = mat2(0.799, -0.602, 0.602, 0.799) * uv * 0.87 + vec2(0.37, 0.61);
  float m = smoothstep(0.3, 0.7, lNoise(p * 14.0));
  return mix(texture2D(t, uv), texture2D(t, uv2), m);
}
vec4 leatherTri(sampler2D t, vec2 tile) {
  vec3 w = pow(abs(normalize(vLeatherNrm)), vec3(4.0));
  w /= (w.x + w.y + w.z);
  vec3 p = vLeatherPos;
  return lPlane(t, p.yz, tile) * w.x + lPlane(t, p.xz, tile) * w.y + lPlane(t, p.xy, tile) * w.z;
}
// three.js perturbNormalArb: bump from screen-space height derivatives
vec3 leatherPerturb(vec3 surfPos, vec3 surfNorm, vec2 dHdxy, float faceDir) {
  vec3 sx = normalize(dFdx(surfPos));
  vec3 sy = normalize(dFdy(surfPos));
  vec3 r1 = cross(sy, surfNorm);
  vec3 r2 = cross(surfNorm, sx);
  float det = dot(sx, r1) * faceDir;
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * surfNorm - grad);
}
`;

// Which photographed leather a glTF material is, and whether it is that exact
// leather (keep the photo's colour) or a relative (tint toward its own colour).
function leatherKind(name) {
  if (/Flesh/i.test(name)) return { kind: "flesh", exact: false };
  if (/Verse outer|Whiskey/i.test(name)) return { kind: "cognac", exact: false };
  if (/cognac/i.test(name)) return { kind: "cognac", exact: true };
  if (/Verse interior|tan/i.test(name)) return { kind: "natural", exact: false };
  if (/natural/i.test(name)) return { kind: "natural", exact: true };
  if (/Leather/i.test(name)) return { kind: "cognac", exact: true };
  return null;
}

function leatherize(mat, override, finish) {
  if (!mat || mat.userData.leather !== undefined) return;
  const dye = finish ? buttero.colors[override] : null;
  if (dye && /^Edge/.test(mat.name)) {
    mat.color.setRGB(...dye.edge);
    const burnish=buttero.edgeFinish;
    mat.roughness=burnish.roughness;
    mat.onBeforeCompile=sh=>{
      sh.uniforms.edgeField={value:new THREE.Vector2(burnish.scale,burnish.variation)};
      sh.vertexShader="varying vec3 cutPos;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ncutPos=position;");
      sh.fragmentShader="varying vec3 cutPos;\nuniform vec2 edgeField;\n"+sh.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
        vec3 q=cutPos*edgeField.x;
        float fleck=sin(q.x*3.1+q.z*4.2+sin(q.y*3.7+q.x*1.4))*sin(q.z*2.4+q.y*3.6-q.x*1.5);
        diffuseColor.rgb*=1.0+edgeField.y*fleck*.68;`);
    };
    mat.customProgramCacheKey=()=>"burnished-v4";
    return;
  }
  if (dye && /^Impression/.test(mat.name)) {
    mat.color.set(buttero[buttero.finish[finish].dyes][override].target).multiplyScalar(.46);
    return;
  }
  let lk = leatherKind(mat.name || "");
  const F = dye ? {kind:dye.photo,tint:dye.target} : FINISHES[override];
  if (lk && F && lk.kind !== "flesh") lk = { kind: F.kind, exact: !F.tint, tint: F.tint };
  mat.userData.leather = !!lk;
  if (!lk) return;
  const chord = /Chord cognac|Buttero fine/i.test(mat.name) && dye;
  const recipe = buttero.finish[finish];
  if (dye && lk.kind === "flesh") lk.tint = buttero[recipe.dyes][override].flesh;
  const finishSurface = chord ? {...surface, ...buttero[recipe.surface]} : surface;
  const grainSize = finishSurface.grainSize ?? 1;
  const set = leatherSet(lk.kind, chord && recipe.dyes && override);
  // The natural photo is sun-washed, so natural leather is toned to the render plan's
  // natural veg-tan (#D6A678) while keeping its own grain and marks.
  const target = lk.tint
    ? new THREE.Color(lk.tint)
    : lk.kind === "natural" && lk.exact
      ? new THREE.Color("#d6a678")
      : mat.color;
  if (lk.exact && lk.kind === "cognac") mat.color.setRGB(1, 1, 1);
  // the studio light washes the pale veg-tan out; warm it to match the card renders
  else if (lk.kind === "vegtan") mat.color.setRGB(0.83, 0.6, 0.47);
  else mat.color.setRGB(target.r / set.mean.r, target.g / set.mean.g, target.b / set.mean.b);
  if (chord) {
    mat.color.set(recipe.dyes ? buttero[recipe.dyes][override].target : dye.target);
    // Match the change in studio roughness while retaining the viewer light calibration.
    mat.roughness = .08 + (recipe.roughness[0] + recipe.roughness[1]) / 2;
    mat.metalness = 0;
  }
  const bump = chord ? finishSurface.grain * .70 * grainSize : lk.kind === "flesh" ? 0.12 : 0.2;

  mat.onBeforeCompile = (sh) => {
    sh.uniforms.leatherColor = { value: set.color };
    sh.uniforms.leatherHeight = { value: set.height };
    sh.uniforms.leatherTile = { value: set.tile.clone().multiplyScalar(grainSize) };
    sh.uniforms.leatherHeightTile = { value: set.heightTile.clone().multiplyScalar(grainSize) };
    sh.uniforms.leatherBump = { value: bump };
    if (chord) {
      sh.uniforms.photoMean = {value: set.mean};
      sh.uniforms.photoWeight = {value: recipe.photoWeight};
      sh.uniforms.dyeRange = {value: new THREE.Vector2(...recipe.dye)};
      sh.uniforms.fieldScale = {value: new THREE.Vector2(surface.dyeScale,surface.polishScale / grainSize)};
      sh.uniforms.glossRange = {value: recipe.roughness[1]-recipe.roughness[0]};
      sh.uniforms.reflectance = {value: 2 * finishSurface.specular + (/quartet/.test(mat.name)?.33:finishSurface.coat)};
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
        uniform vec3 photoMean;
        uniform vec2 dyeRange, fieldScale;
        uniform float photoWeight, glossRange, reflectance;`)
        .replace("#include <lights_physical_fragment>", `#include <lights_physical_fragment>
          material.specularColor *= reflectance;`)
        .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
          roughnessFactor += glossRange * (lNoise(hideUV * fieldScale.y) - 0.5);`);
    }
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vLeatherPos;\nvarying vec3 vLeatherNrm;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvLeatherPos = position;\nvLeatherNrm = normal;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\n" + LEATHER_GLSL)
      .replace("#include <map_fragment>", chord ? `#include <map_fragment>
        vec2 hideUV = vLeatherPos.xy + vLeatherPos.yz;
        vec3 grainRatio = leatherTri(leatherColor, leatherTile).rgb / photoMean;
        diffuseColor.rgb *= mix(vec3(1.0), grainRatio, photoWeight)
                         * mix(dyeRange.x, dyeRange.y, lNoise(hideUV * fieldScale.x));`
        : "#include <map_fragment>\ndiffuseColor.rgb *= leatherTri(leatherColor, leatherTile).rgb;")
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        {
          float hgt = leatherTri(leatherHeight, leatherHeightTile).r;
          normal = leatherPerturb(-vViewPosition, normal, vec2(dFdx(hgt), dFdy(hgt)) * leatherBump, faceDirection);
        }`
      );
  };
  mat.customProgramCacheKey = () => chord ? "chord" : "leather";
  mat.needsUpdate = true;
}

let renderer, scene, camera, controls;
let key, windowLight, fill;
const activeMaterials = new Set();
let host = null;
let model = null;
let foldMeshes = [];
let foldSteps = 0;
let fits = null; // per fold state: { center, dist }
let unfold = 0; // 0 = as modelled (closed), 1 = flat
let unfoldTarget = 0;
let frameInsert = false;
// Products with a separate opened model (modelOpen): the toggle swaps models instead of morphing.
let variants = null; // { closed: { model, fit }, open: Promise<{ model, fit }> | { model, fit } }
let showingOpen = false;
let swapTimer = null;
let distTarget = null; // camera distance to ease to after a swap
let lastFrame = 0;
let rafId = null;
let loadToken = 0;

function init() {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.domElement.className = "detail-canvas";

  scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  // soft studio light: a gentle environment and a mild key, so the leather keeps its colour
  // instead of washing out pale where it faces the light
  scene.environmentIntensity = 0.6;

  key = new THREE.DirectionalLight(0xfff4e6, 1.0);
  key.position.set(-1.2, 1.6, 1.4);
  scene.add(key);
  // A low studio return casts the contact line at free pocket openings.
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFShadowMap;
  fill=new THREE.DirectionalLight(0xfff3e9,.54);
  fill.position.set(.82,-1.72,1.04);
  fill.castShadow=true;
  fill.shadow.mapSize.set(1024,1024);
  Object.assign(fill.shadow.camera,{left:-.108,right:.108,top:.108,bottom:-.108,near:1.7,far:2.57});
  fill.shadow.camera.updateProjectionMatrix();
  fill.shadow.normalBias=.00012;
  fill.shadow.bias=-.000025;
  fill.shadow.radius=2;
  fill.shadow.autoUpdate=false;
  scene.add(fill);
  windowLight = new THREE.PointLight(0xfffaf5, 0);
  windowLight.position.set(-.174,.125,.091);
  scene.add(windowLight);
  const rim = new THREE.DirectionalLight(0xffffff, 0.4);
  rim.position.set(1.4, 0.6, -1.2);
  scene.add(rim);

  camera = new THREE.PerspectiveCamera(30, 1, 0.001, 20);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !reduced.matches;
  controls.addEventListener("change", invalidate);
  controls.addEventListener("start", () => { frameInsert = false; });
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.rotateSpeed = 0.9;

  new ResizeObserver(resize).observe(document.body);
  window.addEventListener("resize", resize);
}

function resize() {
  if (!host || !renderer) return;
  const w = host.clientWidth;
  const h = host.clientHeight;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  invalidate();
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function clearModel() {
  if (model) scene.remove(model);
  activeMaterials.forEach(m=>m.dispose());
  activeMaterials.clear();
  model = null;
  foldMeshes = [];
  foldSteps = 0;
  frameInsert = false;
  fits = null;
  variants = null;
  showingOpen = false;
  distTarget = null;
  clearTimeout(swapTimer);
  if (renderer) renderer.domElement.style.opacity = "";
}

function applyUnfold(u) {
  if (!foldSteps) return;
  const x = Math.min(Math.max(u, 0), 1) * foldSteps;
  const k = Math.min(Math.floor(x), foldSteps - 1);
  const f = x - k;
  for (const mesh of foldMeshes) {
    const w = mesh.morphTargetInfluences;
    w.fill(0);
    if (k >= 1) w[k - 1] = 1 - f; // state 0 is the base shape
    w[k] = f;
  }
}

// Centre and camera distance that frame the model front-on (front faces +Z
// after the glTF Y-up export). Box3 ignores morph targets, so measure the
// morphed vertices directly.
function measure(obj) {
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const v = new THREE.Vector3();
  obj.traverse((o) => {
    if (!o.isMesh) return;
    const pos = o.geometry.attributes.position;
    const stride = o.morphTargetInfluences ? 5 : 1;
    for (let i = 0; i < pos.count; i += stride) {
      o.getVertexPosition(i, v);
      box.expandByPoint(v.applyMatrix4(o.matrixWorld));
    }
  });
  const size = box.getSize(new THREE.Vector3());
  const vfov = THREE.MathUtils.degToRad(camera.fov);
  const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
  const fit = Math.max(size.y / 2 / Math.tan(vfov / 2), size.x / 2 / Math.tan(hfov / 2));
  return { center: box.getCenter(new THREE.Vector3()), dist: fit * 1.28 + size.z / 2, size };
}

function fitAt(u) {
  const x = Math.min(Math.max(u, 0), 1) * (fits.length - 1);
  const k = Math.min(Math.floor(x), fits.length - 2);
  const f = x - k;
  return {
    center: fits[k].center.clone().lerp(fits[k + 1].center, f),
    dist: THREE.MathUtils.lerp(fits[k].dist, fits[k + 1].dist, f),
  };
}

// Keep a folding model centred, and ease the camera in/out so it stays in frame.
function followFold(u, animating) {
  if (!fits) return;
  const { center, dist } = fitAt(u);
  model.position.copy(center).negate();
  if (animating) {
    const dir = camera.position.clone().sub(controls.target).normalize();
    // Show the page edges when shut and the spread when open. After an
    // orbit or pinch, keep the customer's own angle instead.
    if (frameInsert) {
      const t = u*u*(3-2*u);
      const a = THREE.MathUtils.degToRad(38 - 56*t);
      dir.set(Math.sin(a), .54 - .22*t, Math.cos(a)).normalize();
    }
    const cur = camera.position.distanceTo(controls.target);
    camera.position.copy(dir.multiplyScalar(cur + (dist - cur) * 0.12));
    controls.minDistance = Math.min(controls.minDistance, dist * 0.4);
    controls.maxDistance = Math.max(controls.maxDistance, dist * 2.4);
  }
}

// Straight on, slightly above and to the right; yaw (degrees) turns the start view further
// round, for a front whose detail only shows at an angle (the Ensemble's tucked tab).
function placeCamera(dist, yaw = 0) {
  const a = THREE.MathUtils.degToRad(yaw);
  const x = dist * 0.1, z = dist;
  camera.position.set(x * Math.cos(a) + z * Math.sin(a), dist * 0.08, z * Math.cos(a) - x * Math.sin(a));
  camera.near = dist / 20;
  camera.far = dist * 10;
  camera.updateProjectionMatrix();
  controls.target.set(0, 0, 0);
  controls.minDistance = dist * 0.4;
  controls.maxDistance = dist * 2.4;
  controls.update();
}

// Straight on, at the distance where the model fills the product photo shown while it
// loaded, so the photo hands over to the 3D view without a jump. The photo is a trimmed
// render (16 px margin each side) shown with object-fit: contain.
function placeCameraOnPhoto(fit, photo, yaw = 0) {
  if (!photo || !photo.naturalWidth || !host) return false;
  const r = photo.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  const k = Math.min(r.width / photo.naturalWidth, r.height / photo.naturalHeight);
  const w = (photo.naturalWidth - 32) * k;
  const h = (photo.naturalHeight - 32) * k;
  const H = host.clientHeight;
  const t = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
  const s = fit.size;
  // seen from the side the photo shows: its width across the view, its depth along it
  const across = Math.abs(Math.cos(THREE.MathUtils.degToRad(yaw))) > 0.5 ? s.x : s.z;
  const along = across === s.x ? s.z : s.x;
  const dist = (s.y * H / (2 * t * h) + across * H / (2 * t * w)) / 2 + along / 2;
  if (!isFinite(dist) || dist <= 0) return false;
  const a = THREE.MathUtils.degToRad(yaw);
  const elevation = /notebook-cover-closed-loaded/.test(photo.src) ? .54 :
    /notebook-cover-loaded/.test(photo.src) ? .32 :
    /cadence|duet/.test(photo.src) ? .29 : /quartet-single/.test(photo.src) ? .16 : .0875;
  camera.position.set(dist * Math.sin(a), dist * elevation, dist * Math.cos(a));
  camera.near = dist / 20;
  camera.far = dist * 10;
  camera.updateProjectionMatrix();
  controls.target.set(0, 0, 0);
  controls.minDistance = Math.min(dist, fit.dist) * 0.4;
  controls.maxDistance = Math.max(dist, fit.dist) * 2.4;
  controls.update();
  return true;
}

// Render only while the camera or mesh is moving, or a resource changes.
function invalidate() {
  if (host && model && !rafId) rafId = requestAnimationFrame(loop);
}

function loop() {
  rafId = null;
  if (!host || !host.isConnected || host.offsetParent === null) return;
  const now = performance.now();
  const dt = Math.min(0.1, (now - (lastFrame || now)) / 1000);
  lastFrame = now;
  if (distTarget !== null) {
    // time-based, so a slow device frames the swapped model as quickly as a fast one
    const dir = camera.position.clone().sub(controls.target).normalize();
    const cur = camera.position.distanceTo(controls.target);
    const next = reduced.matches ? distTarget : cur + (distTarget - cur) * (1 - Math.exp(-dt * 9));
    camera.position.copy(dir.multiplyScalar(next));
    if (Math.abs(distTarget - next) < distTarget * 0.002) distTarget = null;
  }
  if (model && Math.abs(unfoldTarget - unfold) > 0.0005) {
    unfold = reduced.matches ? unfoldTarget : unfold + (unfoldTarget - unfold) * 0.07;
    if (Math.abs(unfoldTarget - unfold) <= .0005) unfold = unfoldTarget;
    applyUnfold(unfold);
    followFold(unfold, true);
    if (reduced.matches) distTarget = fitAt(unfold).dist;
  }
  controls.update();
  renderer.render(scene, camera);
  if (distTarget !== null || Math.abs(unfoldTarget - unfold) > 0.0005) invalidate();
}

function load(url) {
  if (!cache.has(url)) {
    const pending = new Promise((resolve, reject) => loader.load(url, resolve, undefined, reject));
    pending.catch(() => cache.delete(url));
    cache.set(url, pending);
  }
  return cache.get(url);
}

async function show(container, url, { onReady, onFoldable, onError, leather, openUrl, viewYaw = 0, photo, photoYaw = 0, flip = false, initiallyOpen = false, finish = buttero.recommended } = {}) {
  if (!renderer) init();
  scene.environmentIntensity = .28;
  windowLight.intensity = .165;
  const shadows=/cadence|duet|verse|unison|opus/.test(url);
  fill.visible=shadows;
  fill.shadow.needsUpdate=true;
  key.intensity = shadows ? .265 : .45;
  camera.fov = 10;
  camera.updateProjectionMatrix();
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.toneMappingExposure = 0.72;
  renderer.domElement.style.filter = 'drop-shadow(10px 20px 24px rgba(25,23,21,.22))';
  const token = ++loadToken;
  host = container;
  if (renderer.domElement.parentElement !== container) container.prepend(renderer.domElement);
  clearModel();
  resize();
  lastFrame = 0;

  try {
    if (!leather) leather = "cognac";
    const [gltf] = await Promise.all([load(url), leatherSet(buttero.colors[leather].photo, buttero.finish[finish].dyes && leather).ready]);
    if (token !== loadToken) return;
    model = prepare(gltf, leather, false, finish);
    frameInsert = /notebook-cover-loaded/.test(url);
    if (flip) model.rotation.y = Math.PI; // the model was built facing away
    scene.add(model);
    fill.shadow.needsUpdate=true;
    unfold = unfoldTarget = 0;
    applyUnfold(0);
    resize(); // the modal may have opened while the model loaded

    const closed = measure(model);
    if (foldSteps) {
      fits = [];
      for (let k = 0; k <= foldSteps; k++) {
        applyUnfold(k / foldSteps);
        fits.push(measure(model));
      }
      applyUnfold(0);
      followFold(0, false);
    } else {
      model.position.copy(closed.center).negate();
    }
    if (!placeCameraOnPhoto(closed, photo, photoYaw)) placeCamera(closed.dist, viewYaw);
    if (openUrl && !foldSteps) {
      variants = { onError, closed: { model, fit: closed } };
      variants.open = load(openUrl).then((g) => {
        if (token !== loadToken) return null;
        const m = prepare(g, leather, true, finish);
        if (flip) m.rotation.y = Math.PI;
        const fit = measure(m);
        m.position.copy(fit.center).negate();
        return (variants.open = { model: m, fit });
      });
      variants.open.catch((err) => console.warn("[viewer] could not load", openUrl, err));
    }
    if(foldSteps && initiallyOpen){
      unfold=unfoldTarget=1;
      applyUnfold(1);
      followFold(1,false);
      if (!/notebook-cover-loaded/.test(url) || !placeCameraOnPhoto(fits[foldSteps], photo, photoYaw))
        placeCamera(fitAt(1).dist,-12);
    }
    if(initiallyOpen && variants){
      const opened=await variants.open;
      if(token!==loadToken || !opened)return;
      scene.remove(model);
      model=opened.model;
      scene.add(model);
    fill.shadow.needsUpdate=true;
      showingOpen=true;
      placeCamera(opened.fit.dist,0);
    }
    onFoldable && onFoldable(foldSteps > 0 || !!variants);
    invalidate();
    onReady && onReady();
  } catch (err) {
    console.warn("[viewer] could not load", url, err);
    if (token === loadToken) onError?.(err);
  }
}

// A loaded glTF scene, cloned and dressed in the leather shader. Morph-target fold meshes
// are collected unless this is a second (opened) model.
function prepare(gltf, leather, second = false, finish = buttero.recommended) {
  const root = gltf.scene.clone(true);
  const materials = new Map();
  root.traverse((o) => {
    // Cut edges are thin strips seen almost edge-on; their depth is unreliable there,
    // so push them back a little or a hidden edge (e.g. a sleeve behind a panel) bleeds through.
    if (o.isMesh) {
      // Object3D.clone shares materials with the cached GLB. Isolate each color.
      if (!materials.has(o.material)) materials.set(o.material,o.material.clone());
      o.material = materials.get(o.material);
      activeMaterials.add(o.material);
      o.castShadow=o.receiveShadow=true;
      if(/^Ivory/.test(o.material.name)){
        // Prevent the studio return intended for leather from clipping white paper.
        o.material.color.multiplyScalar(.68);
        o.material.roughness = 1;
        if(/^Ivory [|] 0/.test(o.material.name)){
          // Anchor the ink in the open sheet coordinates throughout the fold.
          const g = o.geometry;
          if (!g.hasAttribute("sheet")) {
            const base = g.attributes.position;
            const flat = g.morphAttributes.position.at(-1);
            const xy = new Float32Array(base.count * 2);
            for (let i = 0; i < base.count; i++) {
              xy[2*i] = (base.getX(i) + flat.getX(i)) * 1000;
              xy[2*i+1] = (base.getY(i) + flat.getY(i)) * 1000;
            }
            g.setAttribute("sheet", new THREE.BufferAttribute(xy, 2));
          }
          // Filter fine printed lines across one pixel. Fade softly into the
          // binding and add fine paper fibres in the page's own coordinates.
          o.material.onBeforeCompile=sh=>{
            sh.vertexShader="attribute vec2 sheet; varying vec3 page;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\npage=vec3(sheet,0.);");
            sh.fragmentShader=`varying vec3 page;
              // Uncoated ivory notebook paper (mm): a soft cloudy formation, short crossing
              // fibres and a fine tooth, each faded out once it is finer than a pixel.
              float paperHash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
              float paperNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
                return mix(mix(paperHash(i),paperHash(i+vec2(1,0)),f.x),mix(paperHash(i+vec2(0,1)),paperHash(i+vec2(1,1)),f.x),f.y);}
              float paperGrain(vec2 p,float px){
                float cloud=.5*paperNoise(p*.18)+.3*paperNoise(p*.45+7.)+.2*paperNoise(p*1.1+3.)-.5;
                vec2 a=mat2(.8,.6,-.6,.8)*p, b=mat2(.6,-.8,.8,.6)*p;
                float fibre=paperNoise(a*vec2(.45,3.2))+paperNoise(b*vec2(.45,3.2))-1.;
                float tooth=paperNoise(p*2.2+11.)-.5;
                return .16*cloud+.09*fibre*smoothstep(.3,.12,px)+.08*tooth*smoothstep(.16,.06,px);
              }
`+sh.fragmentShader.replace("#include <opaque_fragment>",`
              float u=abs(page.x), v=page.y;
              float px=max(.01,fwidth(v)), py=max(.01,fwidth(u));
              float d=abs(mod(v+3.5,7.)-3.5);
              float ink=clamp((px*.5+.11-d)/px,0.,min(1.,.22/px));
              float rule=clamp((py*.5+.12-abs(u-14.))/py,0.,min(1.,.24/py));
              vec3 stock=vec3(.85,.79,.65);
              outgoingLight=stock*(.54+.40*min(1.12,outgoingLight.g));
              outgoingLight*=1.-.44*exp(-u/4.8)-.08*exp(-abs(u-11.)/7.);
              outgoingLight*=1.+paperGrain(page.xy,max(px,py));
              if(u>9. && u<136. && v>-94. && v<87.)
                outgoingLight=mix(outgoingLight,vec3(.145,.184,.21),ink*.81);
              if(abs(v)<96.)outgoingLight=mix(outgoingLight,vec3(.47,.125,.072),rule*.72);
              #include <opaque_fragment>`);
          };
          o.material.customProgramCacheKey=()=>"ruled-sheet-grain";
        }
      }
      leatherize(o.material, leather, finish);
      if(!/^Hardware/.test(o.material.name)) metalize(o.material, FINISHES[leather] && FINISHES[leather].metal);
    }
    if (o.isMesh && /Edge/.test(o.material.name) && !o.material.polygonOffset) {
      o.material.polygonOffset = true;
      o.material.polygonOffsetFactor = 2;
      o.material.polygonOffsetUnits = 2;
    }
    const dict = o.isMesh && o.morphTargetDictionary;
    if (!second && dict && Object.keys(dict).some((n) => n.startsWith("unfold_"))) {
      foldMeshes.push(o);
      foldSteps = Math.max(foldSteps, Object.keys(dict).length);
    }
  });
  return root;
}

// Swap to the other model behind a quick fade, and ease the camera to frame it.
async function swapTo(open) {
  const token = loadToken;
  let v;
  try {
    v = await (open ? variants.open : variants.closed);
  } catch (error) {
    if (token === loadToken && showingOpen === open) variants.onError?.(error);
    return;
  }
  if (!v || token !== loadToken || showingOpen !== open) return;
  const canvas = renderer.domElement;
  canvas.style.transition = "opacity 0.18s ease";
  canvas.style.opacity = "0";
  clearTimeout(swapTimer);
  swapTimer = setTimeout(() => {
    if (token !== loadToken || showingOpen !== open) return;
    scene.remove(model);
    model = v.model;
    scene.add(model);
    fill.shadow.needsUpdate=true;
    distTarget = v.fit.dist;
    controls.minDistance = Math.min(controls.minDistance, v.fit.dist * 0.4);
    controls.maxDistance = Math.max(controls.maxDistance, v.fit.dist * 2.4);
    invalidate();
    canvas.style.opacity = "1";
  }, reduced.matches ? 0 : 180);
}

function setOpen(open) {
  if (variants) {
    showingOpen = open;
    swapTo(open);
    return;
  }
  unfoldTarget = open ? 1 : 0;
  invalidate();
}

function stop() {
  loadToken++;
  if (rafId) cancelAnimationFrame(rafId);
  rafId = null;
  host = null;
  clearModel();
}

// for checking framing from the console / tests
function info() {
  const m = model && measure(model);
  return m && { size: m.size.toArray(), dist: m.dist, camera: camera.position.length(), fov: camera.fov };
}

window.SLViewer = { show, setOpen, stop, info };
