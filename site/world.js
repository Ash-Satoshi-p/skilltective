// The scale model: every block is a real skill, its height is the number of GitHub stars of its source.
// An architect detective walks the streets. While he searches the picture is coarse, when he finds the skill it turns sharp.
import * as T from './three.city.min.js';

const bus = window.skilltective, canvas = document.getElementById('world'), tag = document.getElementById('tag'), pauseBtn = document.getElementById('pause'), stage = document.getElementById('top');
const BLUE = 0x2443c4, AREAS = ['Hiring', 'Legal', 'Money', 'Marketing', 'Sales', 'Design', 'Documents', 'Data', 'Learning', 'Code'];
const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = t => t * t * (3 - 2 * t);

// The plan is Manhattan. Coastline, Broadway and Central Park come from real coordinates, turned 29 degrees so that Fifth Avenue runs straight,
// in kilometres: x to the east, y uptown. One unit in the model is one block. North-south is drawn a little shorter than it really is.
const WEST = [[1.33, -9.5], [.95, -9.57], [.39, -9.18], [-.05, -8.03], [-.19, -6.9], [-.87, -5.31], [-1.12, -4.68], [-1.34, -3.59], [-1.35, -1.82], [-1.36, -.5], [-1.34, 1.48], [-1.39, 4.18], [-1.27, 5.71], [-2.02, 7.77], [-2.02, 9.68], [-2.05, 11.31], [-1.78, 11.52]];
const EAST = [[1.05, -9.57], [1.33, -9.04], [1.75, -8.24], [2.21, -7.86], [3.21, -7.05], [2.97, -5.92], [2.65, -5.08], [2.06, -4.52], [1.87, -3.66], [1.84, -2.99], [1.99, -1.7], [2.23, -.55], [2.25, .8], [1.74, 1.47], [2.06, 1.84], [2.17, 3.22], [1.82, 3.86], [.98, 4.6], [.61, 5.35], [-.12, 6.41], [-.53, 8.03], [-.49, 10.4], [-.67, 11.5]];
const BROADWAY = [[.82, -9.12], [.83, -8.05], [.95, -6.41], [.85, -5.13], [.63, -4.59], [.32, -3.67], [.04, -2.77], [-.24, -1.64], [-.81, -.62], [-.91, 1.28], [-1.06, 2.97], [-1, 7.13], [-1.42, 10.07]];
const SX = 15, SZ = 9, FIFTH = .62, ROAD = 7, MID = -2.6;                // Fifth Avenue and the cross streets are wide enough to walk through
const X = km => (km - FIFTH) * SX - ROAD / 2, Z = km => (MID - km) * SZ, at = (line, y) => { if (y <= line[0][1]) return line[0][0]; for (let i = 1; i < line.length; i++) if (y <= line[i][1]) return mix(line[i - 1][0], line[i][0], (y - line[i - 1][1]) / (line[i][1] - line[i - 1][1])); return line.at(-1)[0]; };
const km = z => MID - z / SZ, west = z => X(at(WEST.slice(1), km(z))), east = z => X(at(EAST, km(z))), broadway = z => X(at(BROADWAY, km(z)));
const STREETS = [-9.0, -5.85, -3.75, -1.64, 2.49].map(Z), NORTH = Z(11.52), SOUTH = Z(-9.57);      // Battery, Houston, 34th, 59th and 110th Street
const PARK = { x0: X(-.24), x1: X(.62), z0: STREETS[4] + ROAD / 2, z1: STREETS[3] - ROAD / 2 };
// Which kind of skill lives where: [area, row, side, x and y of its tallest part]
const PLACE = { Legal: [0, -1, .35, -8.6], Money: [0, 1, 1.25, -8.6], Learning: [1, -1, .2, -4.7], Code: [1, 1, 1.1, -4.6], Design: [2, -1, -.1, -3.1], Marketing: [2, 1, 1.15, -3.1], Documents: [3, -1, -.45, -.6], Data: [3, 1, .9, -.6], Hiring: [4, -1, -.5, 3.6], Sales: [4, 1, 1.1, 3.3] };

// The page shows a still picture of this scene until the first 3D image is ready (class "live"). No WebGL: the picture simply stays.
const breathe = () => new Promise(r => setTimeout(r));                   // gives the page a turn between the heavy steps
start().catch(e => { console.warn('3D is off:', e.message); pauseBtn.hidden = true; });

async function start() {
  const skills = await (bus.skills || fetch('skills.json').then(r => r.json())); await document.fonts.load('600 40px Pixelify').catch(() => {});
  const gl = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(); scene.background = new T.Color(BLUE); scene.fog = new T.Fog(BLUE, 100, 230);
  const cam = new T.PerspectiveCamera(32, 1, 1, 700);
  scene.add(new T.HemisphereLight(0xffffff, 0x7d95ff, 2.15));
  const sun = new T.DirectionalLight(0xfff4dc, 2.3); sun.position.set(-46, 62, 34); sun.castShadow = true; sun.shadow.mapSize.setScalar(innerWidth < 820 ? 1536 : 3072);
  Object.assign(sun.shadow.camera, { left: -96, right: 96, top: 84, bottom: -84, near: -60, far: 240 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; scene.add(sun);

  await breathe(); ground(scene); await breathe(); const city = blocks(scene, skills), man = detective(); scene.add(man.body); await breathe();

  // Second pass: pixels outside the lens, sharp inside it.
  const target = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType }), post = new T.Scene(), flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const u = { map: { value: target.texture }, size: { value: new T.Vector2() }, px: { value: 3 }, lens: { value: new T.Vector3() } };
  post.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: u, depthTest: false, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `
    uniform sampler2D map; uniform vec2 size; uniform float px; uniform vec3 lens;
    void main(){
      vec2 p = gl_FragCoord.xy, q = (floor(p / px) + .5) * px; float r = distance(q, lens.xy);
      if (lens.z > 0. && r < lens.z) { vec2 z = lens.xy + (p - lens.xy) * .72; gl_FragColor = vec4(texture2D(map, z / size).rgb * 1.06 + .02, 1.); }
      else if (lens.z > 0. && r < lens.z + max(px, lens.z * .17)) gl_FragColor = vec4(1., .6, .027, 1.);
      else { float o = px * .25; gl_FragColor = vec4((texture2D(map, (q + vec2(o, o)) / size).rgb + texture2D(map, (q + vec2(-o, o)) / size).rgb + texture2D(map, (q + vec2(o, -o)) / size).rgb + texture2D(map, (q - vec2(o, o)) / size).rgb) * .25, 1.); }
      #include <colorspace_fragment>
    }` })));

  let limit = 2, slow = 0, wide = true, w = 1, h = 1, dpr = 1;
  function resize() {
    w = canvas.clientWidth; h = canvas.clientHeight; wide = w > 820; dpr = Math.min(devicePixelRatio || 1, limit); gl.setPixelRatio(dpr); gl.setSize(w, h, false);
    target.setSize(w * dpr, h * dpr); u.size.value.set(w * dpr, h * dpr); cam.aspect = w / h; cam.updateProjectionMatrix(); dirty = true;
  }
  let dirty = true; const ro = new ResizeObserver(resize); ro.observe(canvas);

  // Camera per scene: look-at, distance, angle around, height angle, shift of the picture (part of the width and height).
  const near = () => city.pick || { x: 0, z: 0 };
  const shots = [
    () => ({ x: wide ? man.x * .7 : man.x + 3, y: 2, z: man.z + (wide ? 2 : 0), d: 104, a: .3, e: .86, sx: wide ? .2 : 0, sy: wide ? .06 : .15 }),
    () => ({ x: man.x, y: 5, z: man.z, d: wide ? 54 : 60, a: .28, e: .86, sx: wide ? .2 : 0, sy: wide ? 0 : -.18 }),
    () => ({ x: wide ? 4 : 0, y: 0, z: mix(near().z, 0, .55), d: wide ? 262 : 330, a: wide ? -.62 : -.5, e: 1.05, sx: wide ? -.17 : 0, sy: wide ? .01 : -.14 }),
    () => ({ x: near().x, y: 4, z: near().z + 3, d: wide ? 54 : 84, a: .3, e: .86, sx: wide ? .2 : 0, sy: wide ? .02 : -.37 })
  ];
  const view = shots[0](), mouse = { x: 0, y: 0 }, v = new T.Vector3();
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mouse.x = e.clientX / innerWidth - .5; mouse.y = e.clientY / innerHeight - .5; } }, { passive: true });

  // What he is doing: listen, search, found. In the first scene this runs by itself, further down the scroll decides.
  let phase = 'listen', since = 0, auto = true, paused = !!bus.wait, time = 0, px = 14, spin = 0, route = [], stops = 0, held = null;
  const go = p => { phase = p; since = time; if (p === 'search') { stops = 0; city.candidates(EXAMPLES[bus.now]); plan(); } if (p === 'found') { route = path(man, front(city.pick)); } };
  const front = p => ({ x: p.x - 4.6, z: STREETS[p.row] });
  function plan() { const p = city.pick, r = Math.random; route = path(man, stops === 0 ? { ...onStreet(p.x + (p.x > 0 ? -1 : 1) * (15 + r() * 8), clamp(p.row + (r() < .5 ? 0 : r() < .5 ? 1 : -1), 1, 4)) } : front(p)); }
  function onStreet(x, k) { const z = STREETS[k]; return { x: clamp(x, west(z) + 4, east(z) - 4), z }; }
  bus.on((i, byHand) => { city.choose(EXAMPLES[i]); go(bus.still ? 'found' : 'listen'); if (byHand) auto = true; if (bus.still) { Object.assign(man, front(city.pick)); route = []; } dirty = true; });
  city.choose(EXAMPLES[bus.now]); Object.assign(man, { x: 0, z: STREETS[2], turn: 0 }); bus.live = true;
  if (bus.still) { Object.assign(man, front(city.pick)); phase = 'found'; since = -9; pauseBtn.hidden = true; }
  pauseBtn.onclick = () => { paused = !paused; pauseBtn.textContent = paused ? 'Play animation' : 'Pause animation'; pauseBtn.setAttribute('aria-pressed', paused); if (paused) bus.typedFully(); };

  const parts = [...stage.querySelectorAll('.scene')], base = () => stage.getBoundingClientRect().top;
  let stop = null, veil = -1; new ResizeObserver(() => { stop = null; dirty = true; }).observe(stage); addEventListener('resize', () => { stop = null; });   // measured again only when the layout changes
  function where() {                                                    // 0 to 3: which scene is on screen, measured at its bottom edge
    const b = base(), y = -b; stop ||= parts.map((s, i) => i ? Math.max(1, s.getBoundingClientRect().bottom - b - innerHeight) : 0); let i = 0; while (i < 2 && y >= stop[i + 1]) i++; return clamp(i + (y - stop[i]) / (stop[i + 1] - stop[i]), 0, 3);
  }
  function step(dt) {
    time += dt; const t = time - since, at = where(), sc = Math.round(at);
    if (sc !== held) { held = sc; if (!bus.still) { if (sc === 1) go('listen'); if (sc === 2) go('search'); if (sc === 3) { if (phase === 'listen') city.candidates(EXAMPLES[bus.now]); go('found'); } if (sc === 0 && time > 1) go('listen'); } }
    if (!bus.still) {
      if (phase === 'listen' && sc !== 1 && t > 1.7) go(sc === 3 ? 'found' : 'search');
      if (phase === 'search' && !route.length && (man.look += dt) > (stops < 1 ? .8 : .1)) { man.look = 0; if (++stops < 2) plan(); else if (sc === 2) { stops = 0; plan(); } else go('found'); }
      if (phase === 'found' && sc === 0 && t > 7 && auto) bus.show(bus.now + 1);
    }
    // Walking
    let pace = 0; const speed = 27;
    if (route.length) { const g = route[0], dx = g.x - man.x, dz = g.z - man.z, l = Math.hypot(dx, dz), s = speed * dt; pace = 1; man.want = Math.atan2(dx, dz); if (l <= s) { man.x = g.x; man.z = g.z; route.shift(); man.look = 0; } else { man.x += dx / l * s; man.z += dz / l * s; } }
    else man.want = phase === 'listen' ? view.a : phase === 'found' ? view.a + .55 : Math.floor(time / 1.7) % 3 ? Math.PI + Math.sin(time * 2.4) * .7 : Math.sin(time * 2.4) * .7;
    man.move(dt, pace, phase, t, route.length === 0, bus.still ? 0 : time);
    const there = phase === 'found' && !route.length; if (there) man.done ??= time; else man.done = null;
    const up = there || bus.still ? 1 : 0; spin += dt; city.tick(dt, phase, up, man, bus.still);
    // Coarse while searching, sharp once found
    const goal = up ? 2 : phase === 'search' ? 7 : phase === 'found' ? 6 : 4; px = bus.still ? 2 : mix(px, goal, 1 - Math.exp(-dt * 3.2)); u.px.value = Math.max(1, Math.round(px * dpr));
    // Camera
    const k = Math.floor(at), a = shots[k](), b = shots[Math.min(3, k + 1)](), f = ease(at - k), soft = bus.still ? 1 : 1 - Math.exp(-dt * 3.4);
    for (const n in view) view[n] = mix(view[n], mix(a[n], b[n], f), soft);
    const az = view.a + (bus.still ? 0 : Math.sin(time * .16) * .07) + mouse.x * .1, el = clamp(view.e + mouse.y * .05, .1, 1.3);
    cam.position.set(view.x + Math.sin(az) * Math.cos(el) * view.d, view.y + Math.sin(el) * view.d, view.z + Math.cos(az) * Math.cos(el) * view.d); cam.lookAt(view.x, view.y, view.z);
    cam.setViewOffset(w, h, -view.sx * w, -view.sy * h, w, h); cam.updateMatrixWorld(); scene.fog.near = view.d * 1.02; scene.fog.far = view.d * 2.1;   // the far end of the island fades into the blue
    // Lens and label
    const see = (o, r) => { v.copy(o).project(cam); return { x: (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * h, r: r / (Math.tan(16 * Math.PI / 180) * cam.position.distanceTo(o)) * h / 2 }; };
    man.body.updateMatrixWorld(true); man.glass.getWorldPosition(v); const lens = see(v.clone(), 1.75), on = phase !== 'listen';
    lens.r = Math.max(lens.r, wide ? 30 : 22) * (on ? 1 : .55); u.lens.value.set(lens.x * dpr, (h - lens.y) * dpr, lens.r * dpr);
    const show = up && city.lift(city.pick.i) > 2.2, p = see(new T.Vector3(city.pick.x, city.pick.h + city.lift(city.pick.i) + .6, city.pick.z), 1); tag.style.opacity = show && at < 2.75 ? 1 : 0; const thin = clamp(1 - at * 1.6); if (thin !== veil) tag.parentNode.style.setProperty('--veil', veil = thin);
    if (show) { const tw = tag.offsetWidth; tag.style.transform = `translate(${clamp(p.x - tw / 2, 8, w - tw - 8)}px,${Math.max(66, p.y - tag.offsetHeight - 16)}px)`; }
  }
  function draw() { gl.setRenderTarget(target); gl.render(scene, cam); gl.setRenderTarget(null); gl.render(post, flat); }
  let last = 0, seen = true; const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; }); io.observe(stage);
  window.skilltectiveStep = (dt, n) => { for (let i = 0; i < n; i++) step(dt); draw(); };             // for tests: move the clock by hand
  // Begin in exactly the pose of the still picture, then walk on: that way nothing jumps.
  const calm = bus.still; bus.still = true; Object.assign(man, front(city.pick)); phase = 'found'; since = -9; resize(); step(1); bus.still = calm;
  if (!calm) { time = 0; since = -4; man.done = -9; held = Math.round(where()) || null; if (held) { go(held === 1 ? 'listen' : held === 2 ? 'search' : 'found'); } }
  gl.setRenderTarget(target); await gl.compileAsync(scene, cam); await breathe(); draw(); stage.classList.add('live');
  let was = '', odd = false; requestAnimationFrame(function frame(t) {
    requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000); last = t; if (!seen || window.skilltectiveHold || document.querySelector('dialog[open]')) return;   // off screen or behind a window: no work
    if (paused && !bus.still) { const now = scrollY + ' ' + mouse.x + ' ' + mouse.y; if (!dirty && now === was) return; was = now; dirty = false; } else was = '';
    if (!wide) { gl.shadowMap.autoUpdate = false; gl.shadowMap.needsUpdate = odd = !odd; }                 // phone: shadows every other image
    if (bus.still) { const y = scrollY; if (!dirty && y === frame.y) return; frame.y = y; dirty = false; step(1); draw(); return; }
    step(paused ? 0 : dt); draw();
    slow = dt > .03 ? slow + 1 : Math.max(0, slow - 1); if (slow > 40 && limit > 1) { limit = limit > 1.5 ? 1.25 : 1; slow = 0; resize(); }   // slow device: fewer real pixels, same picture
  });

  function label(e) { tag.firstChild.textContent = e.name; tag.lastChild.textContent = `${num(e.stars)} stars`; }
  bus.on(i => label(EXAMPLES[i])); label(EXAMPLES[bus.now]);
}

// Along the streets only: first to Fifth Avenue, then up or down to the other street, then to the spot.
function path(from, to) { return Math.abs(from.z - to.z) < .1 ? [to] : [{ x: 0, z: from.z }, { x: 0, z: to.z }, to]; }

function ground(scene) {
  const box = new T.BoxGeometry(1, 1, 1), M = new T.Matrix4(), Q = new T.Quaternion(), P = new T.Vector3(), S = new T.Vector3(), C = new T.Color();
  const many = (list, tint, cast) => { const m = new T.InstancedMesh(box, new T.MeshLambertMaterial(), list.length); list.forEach(([x, y, z, w, h, d, c, turn = 0], i) => { m.setMatrixAt(i, M.compose(P.set(x, y, z), Q.setFromAxisAngle(new T.Vector3(0, 1, 0), turn), S.set(w, h, d))); m.setColorAt(i, C.set(c ?? tint)); }); m.castShadow = !!cast; m.receiveShadow = true; m.frustumCulled = false; scene.add(m); return m; };
  // The island itself, in steps of one block: the coast is as pixelated as the rest.
  const rows = []; for (let z = NORTH; z < SOUTH; z += 1.5) { const c = z + .75, a = Math.round(west(c)), b = Math.round(east(c)); if (b - a > 1) rows.push([a, b, c]); }
  many(rows.map(([a, b, z]) => [(a + b) / 2, -1.02, z, b - a, 2, 1.5]), 0x3a5cec);
  // Streets, park and names, painted on top.
  const x0 = -46, wide = 92, deep = SOUTH - NORTH + 4, z0 = NORTH - 2, k = 14, c = document.createElement('canvas'); c.width = wide * k; c.height = Math.round(deep * k); const g = c.getContext('2d'), px = x => (x - x0) * k, pz = z => (z - z0) * k, rect = (x, z, w, d, f) => { g.fillStyle = f; g.fillRect(px(x), pz(z), w * k, d * k); };
  g.save(); g.beginPath(); for (const [a, b, z] of rows) g.rect(px(a), pz(z - .75), (b - a) * k, 1.5 * k + 1); g.clip();
  g.fillStyle = '#3557e4'; g.fillRect(0, 0, c.width, c.height); g.strokeStyle = '#4a6cf3'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= wide; i += 2) { g.moveTo(i * k, 0); g.lineTo(i * k, c.height); } for (let i = 0; i <= deep; i += 2) { g.moveTo(0, i * k); g.lineTo(c.width, i * k); } g.stroke();
  const road = '#5b7bfa'; rect(-ROAD / 2, Z(4.9), ROAD, Z(-8.9) - Z(4.9), road); STREETS.forEach((z, i) => i && rect(x0, z - ROAD / 2, wide, ROAD, road));
  g.strokeStyle = road; g.lineWidth = 2.6 * k; g.lineJoin = 'round'; g.beginPath(); BROADWAY.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](px(X(x)), pz(Z(y)))); g.stroke();
  const pw = PARK.x1 - PARK.x0, pd = PARK.z1 - PARK.z0; rect(PARK.x0, PARK.z0, pw, pd, '#2fae7d'); rect(PARK.x0 + 5, Z(.84) - 3, 6, 5, '#8fd0ff'); rect(PARK.x0 + 2, Z(-.75), 5, 3, '#8fd0ff'); rect(PARK.x0 + 4, Z(-.75) + 2, 4, 2, '#8fd0ff');
  g.strokeStyle = '#bfe9cf'; g.lineWidth = k * .6; g.strokeRect(px(PARK.x0 + 1), pz(PARK.z0 + 1), (pw - 2) * k, (pd - 2) * k);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; const text = (t, x, z, size, turn = 0) => { g.save(); g.translate(px(x), pz(z)); g.rotate(turn); g.font = `600 ${size * k}px Pixelify, sans-serif`; g.fillText(t, 0, 0); g.restore(); };
  for (const [n, [row, side]] of Object.entries(PLACE)) { const z = STREETS[row] + (row ? -.9 : -9), a = west(z), b = east(z); text(n, row ? side < 0 ? (a - 3) / 2 : (b + 3) / 2 : side * 9, z, row ? Math.min(3, (side < 0 ? -a - 5 : b - 5) / n.length / .62) : 2.4); }
  g.globalAlpha = .85; text('Fifth Ave', 0, (STREETS[1] + STREETS[2]) / 2, 2.2, -Math.PI / 2); text('Fifth Ave', 0, (STREETS[3] + STREETS[4]) / 2, 2.2, -Math.PI / 2); g.restore();
  const map = new T.CanvasTexture(c); map.colorSpace = T.SRGBColorSpace; map.anisotropy = 8;
  const top = new T.Mesh(new T.PlaneGeometry(wide, deep), new T.MeshLambertMaterial({ map, alphaTest: .5 })); top.rotation.x = -Math.PI / 2; top.position.set(x0 + wide / 2, .01, z0 + deep / 2); top.receiveShadow = true; scene.add(top);
  // Trees in Central Park, bridges, and short waves around the island.
  const rnd = n => { const v = Math.sin(n * 127.1) * 43758.5; return v - Math.floor(v); }, trees = []; for (let i = 0; i < 230; i++) { const x = PARK.x0 + 1 + rnd(i) * (pw - 2), z = PARK.z0 + 1 + rnd(i + 500) * (pd - 2), h = .8 + rnd(i + 900) * 1.3; if ((Math.abs(x - PARK.x0 - 8) < 3.8 && Math.abs(z - Z(.84) + .5) < 3.4) || (x < PARK.x0 + 8.6 && Math.abs(z - Z(-.75) - 2) < 2.8)) continue; trees.push([x, h / 2, z, .9 + rnd(i + 70) * .5, h, .9 + rnd(i + 80) * .5, [0x1f9468, 0x35bd88, 0x58d3a0][i % 3]]); }
  many(trees, 0, true);
  const deck = []; for (const [a, b, c, d] of [[1.72, -8.19, 2.75, -8.7], [2.21, -7.86, 3.2, -8.35], [3.02, -6.53, 4.2, -6.65], [1.95, -1.7, 3.3, -1.55], [-2.02, 7.77, -3.4, 7.45]]) { const ax = X(a), az = Z(b), bx = X(c), bz = Z(d), l = Math.hypot(bx - ax, bz - az), turn = -Math.atan2(bz - az, bx - ax), on = t => [mix(ax, bx, t), mix(az, bz, t)]; { const [x, z] = on(.5); deck.push([x, 1.6, z, l + 3, .5, 2, 0xdfe6ff, turn]); } for (const t of [.25, .8]) { const [x, z] = on(t); deck.push([x, 2.4, z, 1, 6.4, 2.6, 0xffffff, turn]); } }
  many(deck, 0xffffff, true);
  const wave = []; for (let i = 0; i < 420; i++) { const x = -75 + rnd(i + 1500) * 150, z = NORTH - 14 + rnd(i + 2500) * (SOUTH - NORTH + 60); if (z < SOUTH + 1 && z > NORTH - 1 && x > west(z) - 2 && x < east(z) + 2) continue; wave.push([x, -1.6, z, 1 + rnd(i) * 2.4, .1, .35, i % 3 ? 0x3153d6 : 0x4a6cf0]); }
  many(wave, 0x3153d6).receiveShadow = false;
}

function blocks(scene, skills) {
  const geo = new T.BoxGeometry(1, 1, 1).translate(0, .5, 0), col = new Float32Array(geo.attributes.position.count * 3); for (let i = 0; i < geo.attributes.position.count; i++) col.fill(geo.attributes.position.getY(i) > .5 ? 1 : .74, i * 3, i * 3 + 3); geo.setAttribute('color', new T.BufferAttribute(col, 3));
  const high = s => .3 + 7 * (Math.log10(1 + s) / 5.55) ** 3, all = [];
  for (let a = 0; a < AREAS.length; a++) {
    const [row, side, cx, cy] = PLACE[AREAS[a]], mine = skills.filter(s => s[3] === a), south = row ? STREETS[row] - ROAD / 2 : SOUTH - 1.5, north = row < 4 ? STREETS[row + 1] + ROAD / 2 : Z(side < 0 ? 11.2 : 4.9), tx = X(cx), tz = Z(cy);
    // Blocks of three by four with a narrow street between. Where there is more land than skills (uptown), the buildings are bigger.
    let cells, size = 1; for (; ; size += .05) {
      cells = []; for (let j = 0, z = south - size / 2 - .3; z > north + size / 2; z -= size + (++j % 4 ? 0 : .7)) for (let i = 0, x = side * (ROAD / 2 + size / 2 + .3); Math.abs(x) < 60; x += side * (size + (++i % 3 ? 0 : .8))) {
        if (x - size / 2 < west(z) + .8 || x + size / 2 > east(z) - .8 || Math.abs(x - broadway(z)) < 1.3 + size / 2 || (row === 3 && side < 0 && x + size / 2 > PARK.x0 - .6)) continue;
        cells.push({ x, z, j, size, r: Math.hypot((x - tx) / 16, (z - tz) / 14) + ((Math.round(x * 73) + Math.round(z * 151) + a * 31) % 97 + 97) % 97 / 260 });
      }
      if (cells.length <= mine.length * 1.02 || size > 2.6) break;
    }
    const stars = mine.filter(s => s[4]), rest = mine.filter(s => !s[4]).sort((p, q) => q[2] - p[2]); cells.sort((p, q) => p.r - q.r);
    const put = (s, c) => all.push({ i: all.length, name: s[0], by: s[1], stars: s[2], id: s[4], h: high(s[2]), row, area: a, size: c.size, x: c.x, z: c.z });
    stars.forEach((s, n) => { const goal = side * (9 + n * 5), best = cells.filter(c => !c.j).sort((p, q) => Math.abs(p.x - goal) - Math.abs(q.x - goal))[0]; cells.splice(cells.indexOf(best), 1); put(s, best); }); rest.forEach((s, n) => cells[n] && put(s, cells[n]));   // the examples stand at the street side
  }
  const n = all.length, body = new T.InstancedMesh(geo, new T.MeshLambertMaterial({ vertexColors: true }), n), roof = all.filter(b => b.h > 3), caps = new T.InstancedMesh(geo, new T.MeshLambertMaterial({ vertexColors: true }), roof.length);
  for (const m of [body, caps]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); } roof.forEach((b, i) => { b.cap = i; });
  const y = new Float32Array(n), heat = new Float32Array(n), goal = new Float32Array(n), M = new T.Matrix4(), Q = new T.Quaternion(), P = new T.Vector3(), S = new T.Vector3(), up = new T.Vector3(0, 1, 0), C = new T.Color(), Y = new T.Color(0xffcb2e); let turn = 0, few = new Set(), first = true;
  const tones = Array.from({ length: 11 }, (_, k) => new T.Color().setHSL(.63, .75, .9 + k / 130)), tone = b => tones[(b.i * 37) % 11];
  const api = {
    pick: null, lift: i => y[i],
    choose(e) { api.pick = all.find(b => b.id === e.id); few = new Set(); },
    candidates() { const p = api.pick; few = new Set([p, ...all.filter(b => b.area === p.area && b !== p).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) * (1 + (a.i * 7) % 5) - Math.hypot(b.x - p.x, b.z - p.z) * (1 + (b.i * 7) % 5)).slice(0, 11)].map(b => b.i)); },
    tick(dt, phase, found, man, still) {
      turn += dt; let moved = false; const k = still ? 1 : 1 - Math.exp(-dt * 6);
      for (const b of all) {
        const far = (b.x - man.x) ** 2 + (b.z - man.z) ** 2, near = phase !== 'listen' && !found && far < 400 ? Math.exp(-far / 26) : 0, isPick = b === api.pick;
        goal[b.i] = isPick && found ? 4.2 : few.has(b.i) && !found && phase === 'search' ? 1.5 : near * .7; const warm = isPick && found ? 1 : few.has(b.i) && !found && phase === 'search' ? .8 : 0;
        if (!first && Math.abs(goal[b.i] - y[b.i]) < .002 && Math.abs(warm - heat[b.i]) < .004 && !(isPick && found)) continue;
        moved = true; y[b.i] = mix(y[b.i], goal[b.i], k); heat[b.i] = mix(heat[b.i], warm, k);
        const g = isPick ? 1 + heat[b.i] * .5 : 1; Q.setFromAxisAngle(up, isPick && found && !still ? Math.sin(turn * 1.1) * .5 : 0);
        body.setMatrixAt(b.i, M.compose(P.set(b.x, y[b.i], b.z), Q, S.set(.86 * g * b.size, b.h, .86 * g * b.size))); body.setColorAt(b.i, C.copy(tone(b)).lerp(Y, Math.min(1, heat[b.i] * 1.2)));
        if (b.cap !== undefined) { caps.setMatrixAt(b.cap, M.compose(P.set(b.x, y[b.i] + b.h, b.z), Q, S.set(.5 * g * b.size, .3 + b.h * .09, .5 * g * b.size))); caps.setColorAt(b.cap, C); }
      }
      first = false; if (moved) for (const m of [body, caps]) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
    }
  };
  return api;
}

// Trench coat, black turtleneck, round glasses, hat, a roll of drawings on his back and a magnifying glass.
function detective() {
  const mat = c => new T.MeshLambertMaterial({ color: c }), COAT = mat(0xe0a45e), DARK = mat(0x17204f), SKIN = mat(0xf4c9a4), BLACK = mat(0x0d1230), SUN = mat(0xffcb2e), PAPER = mat(0xbfe0ff), FOLD = mat(0xc78843), WHITE = mat(0xffffff);
  const box = (to, m, w, h, d, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; }, joint = (to, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); to.add(g); return g; };
  const body = new T.Group(), hip = joint(body, 0, 0, 0), legs = [-1, 1].map(s => { const l = joint(hip, s * .5, 2.1, 0); box(l, DARK, .74, 1.9, .8, 0, -.95, 0); box(l, BLACK, .8, .4, 1.25, 0, -1.9, .2); return l; });
  const chest = joint(hip, 0, 2, 0); box(chest, COAT, 2.3, 2.7, 1.45, 0, 1.3, 0); box(chest, COAT, 2.6, 1.1, 1.75, 0, .1, 0); box(chest, BLACK, .8, .9, .1, 0, 2.2, .75); box(chest, FOLD, .5, 1.5, .12, -.6, 1.95, .76); box(chest, FOLD, .5, 1.5, .12, .6, 1.95, .76); box(chest, FOLD, 2.4, .34, 1.55, 0, .95, 0); box(chest, SUN, .44, .4, .1, 0, .95, .8);
  const roll = joint(chest, -.2, 1.9, -1.1); roll.rotation.z = .6; box(roll, PAPER, .62, 3.6, .62, 0, 0, 0); box(roll, BLACK, .68, .3, .68, 0, .8, 0); box(roll, BLACK, .68, .3, .68, 0, -.8, 0);
  const head = joint(chest, 0, 2.7, 0); box(head, BLACK, 1.05, .4, 1, 0, .15, 0); box(head, SKIN, 1.5, 1.45, 1.4, 0, 1, 0); box(head, SKIN, .3, .4, .3, 0, .95, .8); box(head, DARK, .85, .2, .14, 0, .62, .75);
  for (const s of [-1, 1]) { box(head, BLACK, .64, .64, .12, s * .4, 1.22, .74); box(head, WHITE, .36, .36, .1, s * .4, 1.22, .79); box(head, BLACK, .16, .2, .1, s * .4, 1.2, .84); }
  box(head, DARK, 2.5, .22, 2.4, 0, 1.75, 0); box(head, DARK, 1.6, .95, 1.5, 0, 2.25, 0); box(head, SUN, 1.66, .28, 1.56, 0, 2, 0);
  const arm = s => { const a = joint(chest, s * 1.42, 2.35, 0); box(a, COAT, .7, 2, .8, 0, -.85, 0); box(a, SKIN, .55, .5, .6, 0, -2, 0); return a; }, left = arm(-1), right = arm(1);
  const glass = joint(right, 0, -4.6, .1); box(right, BLACK, .3, 1.5, .3, 0, -2.6, .1); body.scale.setScalar(1.55);
  const man = { body, glass, x: 0, z: 0, turn: 0, want: 0, look: 0, done: null, move(dt, pace, phase, t, arrived, time) {
    let d = (man.want - man.turn) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const k = time ? 1 - Math.exp(-dt * 9) : 1; man.turn += d * k; man.beat = (man.beat || 0) + dt * pace * 13;
    const s = Math.sin(man.beat) * pace, joy = phase === 'found' && arrived, since = joy && man.done !== null ? time - man.done : 9, hop = since < 1.1 && time ? Math.abs(Math.sin(since * Math.PI / .55)) * 1.3 : 0;
    body.position.set(man.x, Math.abs(Math.cos(man.beat)) * .22 * pace + hop, man.z); body.rotation.y = man.turn; legs[0].rotation.x = s * .85; legs[1].rotation.x = -s * .85;
    const scan = phase === 'search' && !pace, to = (o, x, z = 0) => { o.rotation.x = mix(o.rotation.x, x, k); o.rotation.z = mix(o.rotation.z, z, k); };
    to(left, joy ? -2.7 : -s * .7, joy ? -.35 : -.08); to(right, joy ? -1.75 : phase === 'listen' ? -.35 : -1.35 + Math.sin(time * 3) * .12, phase === 'listen' ? .5 : scan ? Math.sin(time * 2.6) * .35 : .1);
    chest.rotation.x = mix(chest.rotation.x, scan ? .24 : pace * .14, k); head.rotation.x = phase === 'listen' ? -.12 : joy ? -.25 : .1; head.rotation.z = phase === 'listen' ? Math.sin(time * 2) * .09 : 0;
  } };
  return man;
}
