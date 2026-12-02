// Escena 3D de la columna: carga el modelo, genera médula, raíces y cóccix, y expone una API simple.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const VIDS = ['C1','C2','C3','C4','C5','C6','C7','T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12','L1','L2','L3','L4','L5'];
const NERVE_IDS = ['C1','C2','C3','C4','C5','C6','C7','C8','T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12','L1','L2','L3','L4','L5','S1','S2','S3','S4','S5','Co1'];
const REGION_OF = (id) => {
  if (id === 'S' || id.startsWith('N_S')) return 'sacral';
  if (id === 'Co' || id.startsWith('N_Co')) return 'coccygeal';
  const k = id.replace(/^N_|^D_/, '')[0];
  return { C: 'cervical', T: 'thoracic', L: 'lumbar' }[k] || 'cervical';
};

export class SpineScene {
  constructor(el, { regions, onPick, onHover }) {
    this.el = el; this.regions = regions; this.onPick = onPick; this.onHover = onHover;
    this.objects = new Map();     // id -> { meshes:[], kind, center:Vector3, radius }
    this.ctx = [];                // meshes de contexto (costillas, pelvis, cráneo)
    this.ribs = [];
    this.state = { color: 'natural', show: { ribs: false, ctx: true, nerves: true, cord: true, discs: true }, sel: new Set(), primary: null, iso: null, explode: 0, boneOpacity: 1, ghost: false, theme: 'light' };
    this.pins = [];
    this.anim = null;
    this._init();
  }

  _init() {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.outputColorSpace = THREE.SRGBColorSpace;
    this.el.appendChild(r.domElement);
    r.domElement.setAttribute('tabindex', '0');
    r.domElement.setAttribute('aria-label', 'Modelo 3D de la columna');
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.5, 2000);
    this.camera.position.set(90, 20, 90);
    this.controls = new OrbitControls(this.camera, r.domElement);
    this.controls.enableDamping = true; this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 6; this.controls.maxDistance = 400;
    this.controls.target.set(0, 4, 0);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x8899bb, 1.25));
    const d1 = new THREE.DirectionalLight(0xffffff, 1.6); d1.position.set(60, 80, 90); this.scene.add(d1);
    const d2 = new THREE.DirectionalLight(0xffffff, 0.7); d2.position.set(-70, 20, -60); this.scene.add(d2);
    const head = new THREE.DirectionalLight(0xffffff, 0.9); head.position.set(0, 0, 1); this.camera.add(head); this.scene.add(this.camera);
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    new ResizeObserver(() => this.resize()).observe(this.el);
    this.resize();

    let down = null;
    r.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
    r.domElement.addEventListener('pointerup', e => {
      if (!down) return; const moved = Math.hypot(e.clientX - down[0], e.clientY - down[1]); down = null;
      if (moved > 5) return;
      const hit = this._pick(e); this.onPick && this.onPick(hit);
    });
    r.domElement.addEventListener('pointermove', e => {
      if (down) return; const hit = this._pick(e); this.onHover && this.onHover(hit, e);
      r.domElement.style.cursor = hit ? 'pointer' : 'grab';
    });
    r.domElement.addEventListener('pointerleave', () => this.onHover && this.onHover(null));
    this.controls.addEventListener('start', () => { this.anim = null; });
    const loop = () => { requestAnimationFrame(loop); this._tick(); };
    loop();
  }

  resize() {
    const w = this.el.clientWidth || 1, h = this.el.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  async load(glbUrl, landmarksUrl) {
    const [gltf, lm] = await Promise.all([
      new GLTFLoader().loadAsync(glbUrl),
      fetch(landmarksUrl).then(r => r.json())
    ]);
    this.lm = lm;
    const bone = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.62, metalness: 0.02 });
    gltf.scene.traverse(o => {
      if (!o.isMesh) return;
      const n = o.name;
      o.geometry.computeVertexNormals();
      if (VIDS.includes(n) || n === 'S') {
        o.material = bone('#efe6d3'); this._register(n, o, 'vertebra');
      } else if (n.startsWith('D_')) {
        o.material = new THREE.MeshStandardMaterial({ color: '#b9c8dc', roughness: 0.45, metalness: 0 });
        this._register(n, o, 'disc');
      } else if (n.startsWith('rib_') || n === 'sternum') {
        o.material = bone('#ece5d6'); this.ribs.push(o);
      } else {
        o.material = bone('#ece5d6'); this.ctx.push(o);
      }
    });
    this.root = gltf.scene; this.scene.add(this.root);
    this._buildCoccyx();
    this._buildCord();
    this._buildNerves();
    this.objects.forEach(o => this._measure(o));
    this.basePos = new Map();
    this.objects.forEach((o, id) => o.meshes.forEach(m => this.basePos.set(m, m.position.clone())));
    this.apply();
    this.view('oblique', null, true);
  }

  _register(id, mesh, kind) {
    if (!this.objects.has(id)) this.objects.set(id, { meshes: [], kind });
    const o = this.objects.get(id); o.meshes.push(mesh); mesh.userData.id = id;
  }
  _measure(o) {
    const box = new THREE.Box3(); o.meshes.forEach(m => box.expandByObject(m));
    o.box = box; o.center = box.getCenter(new THREE.Vector3()); o.radius = box.getSize(new THREE.Vector3()).length() / 2;
  }

  // ---------- geometría generada ----------
  _canalZ(y) {
    const pts = this.lm.vertebrae.map(v => v.canal).concat(this.lm.sacrum.canal).sort((a, b) => b[1] - a[1]);
    if (y >= pts[0][1]) return pts[0][2];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (y <= a[1] && y >= b[1]) { const t = (a[1] - y) / (a[1] - b[1]); return a[2] + (b[2] - a[2]) * t; }
    }
    return pts[pts.length - 1][2];
  }
  _vy(id) { const v = this.lm.vertebrae.find(v => v.id === id); return v ? v.body[1] : this.lm.sacrum.top[1]; }

  _tube(points, radiusFn, tubular = 120, radial = 12, closed = false) {
    const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)), false, 'centripetal');
    const g = new THREE.TubeGeometry(curve, tubular, 1, radial, closed);
    const pos = g.attributes.position;
    for (let i = 0; i <= tubular; i++) {
      const c = curve.getPointAt(i / tubular); const r = radiusFn(i / tubular);
      for (let j = 0; j <= radial; j++) {
        const k = i * (radial + 1) + j;
        const v = new THREE.Vector3().fromBufferAttribute(pos, k).sub(c).multiplyScalar(r).add(c);
        pos.setXYZ(k, v.x, v.y, v.z);
      }
    }
    g.computeVertexNormals();
    return g;
  }

  _buildCord() {
    const v = this.lm.vertebrae; const by = (id) => v.find(x => x.id === id);
    const fm = this.lm.occipital.foramen;
    const pts = [[0, fm[1] + 2.5, fm[2] - 0.2], [0, fm[1], this._canalZ(fm[1])]];
    v.slice(0, 20).forEach(x => pts.push([0, x.canal[1], x.canal[2]]));
    const conusY = (by('L1').body[1] + by('L2').body[1]) / 2 + 0.4;
    pts.push([0, conusY, this._canalZ(conusY)]);
    const top = pts[0][1], bot = conusY, H = top - bot;
    const yAt = (t) => top - t * H;
    const c6 = by('C6').body[1], t12 = by('T11').body[1];
    const rf = (t) => {
      const y = yAt(t);
      let r = 0.42 + 0.17 * Math.exp(-Math.pow((y - c6) / 3.2, 2)) + 0.12 * Math.exp(-Math.pow((y - t12) / 2.6, 2));
      if (t > 0.9) r *= Math.max(0.12, (1 - t) / 0.1);
      return r;
    };
    const g = this._tube(pts, rf, 200, 16);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#f3d27a', roughness: 0.5 }));
    m.name = 'cord'; this.scene.add(m); this._register('cord', m, 'cord');
    // filum terminal
    const sc = this.lm.sacrum.canal;
    const fil = new THREE.Mesh(this._tube([[0, conusY, this._canalZ(conusY)], [0, by('L4').canal[1], by('L4').canal[2]], [0, sc[1][1], sc[1][2]], [0, sc[3][1], sc[3][2]]], () => 0.05, 60, 6),
      new THREE.MeshStandardMaterial({ color: '#f3d27a', roughness: 0.5 }));
    this.scene.add(fil); this._register('cord', fil, 'cord');
    this.cordTop = top; this.conusY = conusY;
  }

  _segY(n) {
    // altura aproximada de cada segmento medular respecto de las vértebras (adulto)
    const y = (id) => this._vy(id);
    const lerp = (a, b, t) => a + (b - a) * t;
    const V = VIDS;
    const at = (f) => { const i = Math.floor(f), t = f - i; return lerp(y(V[Math.min(i, 23)]), y(V[Math.min(i + 1, 23)]), t); };
    const k = n[0], num = +n.slice(n.startsWith('Co') ? 2 : 1);
    if (n === 'C1') return (this.cordTop + y('C1')) / 2 - 0.6;
    if (k === 'C') return at(num - 1.3);
    if (k === 'T') return at(6.6 + (num - 1) * 0.72);
    if (k === 'L') return at(16.3 + (num - 1) * 0.45);
    if (k === 'S') return at(18.6 + (num - 1) * 0.22);
    return this.conusY + 0.3; // Co1
  }

  _exit(n) {
    const lm = this.lm; const disc = (id) => (lm.discs.find(d => d.id === id) || {}).center;
    const mid = (a, b) => (this._vy(a) + this._vy(b)) / 2;
    const k = n[0], num = +n.slice(n.startsWith('Co') ? 2 : 1);
    let y;
    if (n === 'C1') y = (lm.occipital.foramen[1] + this._vy('C1')) / 2 - 0.3;
    else if (n === 'C2') y = mid('C1', 'C2') + 0.4;
    else if (k === 'C') { const d = disc(`C${num - 1}-${num === 8 ? 'T1' : 'C' + num}`); y = d ? d[1] : mid(`C${num - 1}`, num === 8 ? 'T1' : `C${num}`); }
    else if (k === 'T') { const nx = num === 12 ? 'L1' : `T${num + 1}`; const d = disc(`T${num}-${nx}`); y = d ? d[1] : mid(`T${num}`, nx); }
    else if (k === 'L') { const nx = num === 5 ? 'S1' : `L${num + 1}`; const d = disc(`L${num}-${nx}`); y = d ? d[1] : mid(`L${num}`, nx); }
    return y;
  }

  _buildNerves() {
    const mat = () => new THREE.MeshStandardMaterial({ color: '#f0b429', roughness: 0.45 });
    const ant = this.lm.sacrum.anterior, tip = this.lm.sacrum.tip, sc = this.lm.sacrum.canal;
    NERVE_IDS.forEach(n => {
      const k = n[0], num = +n.slice(n.startsWith('Co') ? 2 : 1);
      const ys = this._segY(n);
      let r = 0.13; if (k === 'C' && num >= 5 || n === 'T1') r = 0.19; if (k === 'L') r = num >= 4 ? 0.24 : 0.18;
      if (n === 'S1') r = 0.24; if (n === 'S2' || n === 'S3') r = 0.17; if (n === 'S4' || n === 'S5' || n === 'Co1') r = 0.09;
      if (k === 'T' && num > 1) r = 0.12;
      [-1, 1].forEach(s => {
        const pts = [];
        const cz = this._canalZ(ys);
        pts.push([s * 0.32, ys, cz]);
        if (k === 'S' || n === 'Co1') {
          const lx = s * (0.35 + num * 0.03);
          const yL5 = this._vy('L5');
          pts.push([lx, (ys + yL5) / 2, this._canalZ((ys + yL5) / 2)]);
          pts.push([lx, sc[0][1], sc[0][2]]);
          if (num <= 4) {
            const a = ant[num - 1];
            const yy = a[1] + 0.4;
            pts.push([s * 0.55, yy + 0.8, this._canalZ(yy + 0.8)]);
            pts.push([s * 1.5, yy, a[2] - 0.8]);
            pts.push([s * 2.3, yy - 0.2, a[2] + 0.6]);
            pts.push([s * 3.4, yy - 1.8, a[2] + 2.0]);
            pts.push([s * 4.4, yy - 4.0, a[2] + 2.8]);
          } else {
            const yy = tip[1] + (n === 'S5' ? 2.2 : 1.0);
            pts.push([s * 0.4, yy + 1.2, this._canalZ(yy + 1.2)]);
            pts.push([s * 1.0, yy, tip[2] + 0.4]);
            pts.push([s * 1.9, yy - 0.8, tip[2] + 1.3]);
          }
        } else {
          const ye = this._exit(n);
          const ce = this._canalZ(ye);
          let fx = k === 'C' ? 1.45 : k === 'T' ? 1.35 : 1.75;
          if (n === 'C1') fx = 1.7;
          if (ys - ye > 1.2) {
            pts.push([s * 0.48, (ys + ye) / 2 + 0.6, this._canalZ((ys + ye) / 2 + 0.6)]);
            pts.push([s * 0.62, ye + 0.9, ce + 0.15]);
          }
          pts.push([s * fx, ye, ce + 0.45]);
          const drop = k === 'C' ? 0.9 : k === 'T' ? 0.7 : 1.6;
          const fwd = k === 'T' ? 0.2 : 1.0;
          pts.push([s * (fx + 1.4), ye - drop, ce + 0.45 + fwd]);
          pts.push([s * (fx + 2.6), ye - drop * 2.2, ce + 0.45 + fwd * 1.9]);
          if (k === 'L' || (k === 'C' && num >= 5) || n === 'T1') pts.push([s * (fx + 3.5), ye - drop * 3.6, ce + 0.45 + fwd * 2.8]);
        }
        const g = this._tube(pts, (t) => r * (t > 0.93 ? 1 - (t - 0.93) * 6 : 1), 64, 8);
        const m = new THREE.Mesh(g, mat());
        m.name = 'N_' + n; this.scene.add(m); this._register('N_' + n, m, 'nerve');
      });
    });
  }

  _buildCoccyx() {
    const tip = new THREE.Vector3(...this.lm.sacrum.tip);
    const cen = new THREE.Vector3(...this.lm.sacrum.centroid);
    const dir = tip.clone().sub(cen).normalize();
    const mat = new THREE.MeshStandardMaterial({ color: '#efe6d3', roughness: 0.62 });
    let p = tip.clone().add(dir.clone().multiplyScalar(0.55));
    const sizes = [1.05, 0.82, 0.62, 0.45];
    sizes.forEach((s, i) => {
      const g = new THREE.SphereGeometry(1, 20, 14);
      const m = new THREE.Mesh(g, mat.clone());
      m.scale.set(s * 1.5, s * 0.72, s * 0.85);
      m.position.copy(p);
      m.lookAt(p.clone().add(dir)); m.rotateX(Math.PI / 2);
      this.scene.add(m); this._register('Co', m, 'vertebra');
      dir.add(new THREE.Vector3(0, 0, 0.22)).normalize();
      p = p.clone().add(dir.clone().multiplyScalar(s * 1.35 + 0.1));
    });
  }

  // ---------- estado ----------
  tok(v) {
    const m = /var\((--[\w-]+)\)/.exec(v); if (!m) return v;
    return getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim() || '#999999';
  }
  regionColor(id) { return this.tok(this.regions[REGION_OF(id)].color); }
  setTheme(t) { this.state.theme = t; this.apply(); }

  apply() {
    const st = this.state; const T = (n) => this.tok(`var(--${n})`);
    const accent = T('primary'), hl = T('highlight');
    const baseOf = { disc: T('region-disco'), nerve: T('region-nervio'), cord: T('region-medula'), vertebra: T('bone') };
    const ctxBone = T('bone');
    const hasSel = st.sel.size > 0;
    this.objects.forEach((o, id) => {
      const kind = o.kind;
      let base = baseOf[kind];
      if (st.color === 'regions' && (kind === 'vertebra' || kind === 'nerve')) base = this.regionColor(id);
      let color = base, opacity = 1;
      const isSel = st.sel.has(id), isPrim = st.primary === id;
      if (st.target === id || (st.hover === id && !isPrim)) color = hl;
      else if (isPrim) color = accent;
      else if (hasSel && isSel) color = st.color === 'regions' ? base : accent;
      else if (hasSel && st.dim) { opacity = kind === 'nerve' ? 0.25 : 0.32; }
      if ((kind === 'vertebra' || kind === 'disc') && !isSel && !isPrim) {
        opacity = Math.min(opacity, st.ghost ? 0.2 : st.boneOpacity);
      }
      let visible = true;
      if (kind === 'nerve') visible = st.show.nerves;
      if (kind === 'cord') visible = st.show.cord;
      if (kind === 'disc') visible = st.show.discs;
      if (st.explode > 0.02 && (kind === 'nerve' || kind === 'cord')) visible = false;
      if (st.iso) visible = st.iso === id;
      o.meshes.forEach(m => {
        m.visible = visible;
        m.material.color.set(color);
        m.material.transparent = opacity < 1; m.material.opacity = opacity;
        m.material.depthWrite = opacity >= 0.99;
        m.material.emissive && m.material.emissive.set(isPrim || (hasSel && isSel) ? new THREE.Color(color).multiplyScalar(0.18) : 0x000000);
        m.renderOrder = opacity < 1 ? 1 : 0;
      });
    });
    const ctxVis = st.show.ctx && !st.iso && st.explode < 0.02;
    const ctxOp = st.ghost ? 0.12 : hasSel && st.dim ? 0.35 : Math.min(st.boneOpacity, 0.95);
    this.ctx.concat(this.ribs).forEach(m => m.material.color.set(ctxBone));
    this.ctx.forEach(m => { m.visible = ctxVis; m.material.transparent = true; m.material.opacity = ctxOp; m.material.depthWrite = ctxOp > 0.9; });
    const ribVis = st.show.ribs && !st.iso && st.explode < 0.02;
    this.ribs.forEach(m => { m.visible = ribVis; m.material.transparent = true; m.material.opacity = st.ghost ? 0.12 : hasSel && st.dim ? 0.3 : Math.min(st.boneOpacity, 0.9); m.material.depthWrite = false; });
    // separar vértebras
    const order = [...VIDS, 'S', 'Co'];
    this.objects.forEach((o, id) => {
      let off = 0;
      const i = order.indexOf(id);
      if (i >= 0) off = (12 - i) * 1.6 * st.explode;
      else if (id.startsWith('D_')) { const a = id.slice(2).split('-')[0]; off = (12 - order.indexOf(a) - 0.5) * 1.6 * st.explode; }
      o.meshes.forEach(m => { const b = this.basePos.get(m); if (b) m.position.set(b.x, b.y + off, b.z); });
    });
    this._updatePins();
  }

  set(patch) {
    const st = this.state;
    if (patch.show) st.show = { ...st.show, ...patch.show };
    ['color', 'iso', 'explode', 'boneOpacity', 'ghost', 'dim', 'target', 'hover'].forEach(k => { if (k in patch) st[k] = patch[k]; });
    if ('sel' in patch) st.sel = new Set(patch.sel || []);
    if ('primary' in patch) st.primary = patch.primary;
    if ('parts' in patch) st.parts = patch.parts;
    this.apply();
  }

  objectCenter(id) {
    const o = this.objects.get(id); if (!o) return null;
    const box = new THREE.Box3(); o.meshes.forEach(m => box.expandByObject(m));
    return { center: box.getCenter(new THREE.Vector3()), radius: box.getSize(new THREE.Vector3()).length() / 2, top: new THREE.Vector3(box.getCenter(new THREE.Vector3()).x, box.max.y, box.getCenter(new THREE.Vector3()).z) };
  }

  view(name, focusId, instant = false) {
    this.lastView = name;
    const dirs = { front: [0, 0.05, 1], back: [0, 0.05, -1], left: [1, 0.05, 0], right: [-1, 0.05, 0], top: [0, 1, 0.02], oblique: [0.75, 0.18, 0.66], bottom: [0, -1, 0.02] };
    const d = new THREE.Vector3(...(dirs[name] || dirs.oblique)).normalize();
    const th = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    let target = new THREE.Vector3(0, 2, 0), dist = Math.max(48 / th, 22 / (th * this.camera.aspect)) * 1.05;
    const fid = this.state.iso || focusId;
    if (fid) {
      const c = this.objectCenter(fid);
      if (c) { target = c.center; dist = this.state.iso ? Math.max(c.radius * 3.6, 14) : Math.max(22 / th, 9 / (th * this.camera.aspect)); }
    }
    if (this.state.explode > 0.02 && !fid) dist *= 1.35;
    const pos = target.clone().add(d.multiplyScalar(dist));
    if (instant) { this.camera.position.copy(pos); this.controls.target.copy(target); this.controls.update(); return; }
    this.anim = { t: 0, p0: this.camera.position.clone(), p1: pos, q0: this.controls.target.clone(), q1: target };
  }

  setAutoRotate(on) { this.controls.autoRotate = on; this.controls.autoRotateSpeed = 1.2; }

  _pick(e) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const list = []; this.objects.forEach(o => o.meshes.forEach(m => { if (m.visible && (m.material.opacity > 0.15 || this.state.ghost)) list.push(m); }));
    const hits = this.raycaster.intersectObjects(list, false);
    // en modo translúcido priorizar médula y nervios
    if (!hits.length) return null;
    if (this.state.ghost || this.state.boneOpacity < 0.6) {
      const soft = hits.find(h => /^N_|^cord/.test(h.object.userData.id));
      if (soft) return soft.object.userData.id;
    }
    return hits[0].object.userData.id;
  }

  project(v) {
    const p = v.clone().project(this.camera);
    if (p.z > 1) return null;
    return { x: (p.x + 1) / 2 * this.el.clientWidth, y: (1 - p.y) / 2 * this.el.clientHeight };
  }

  // ---------- partes de la vértebra ----------
  partPoints(id) {
    const o = this.objects.get(id); if (!o || o.kind !== 'vertebra' || id === 'S' || id === 'Co') return [];
    const m = o.meshes[0]; m.updateMatrixWorld();
    const pos = m.geometry.attributes.position; const vs = [];
    for (let i = 0; i < pos.count; i += 1) vs.push(new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld));
    const lmv = this.lm.vertebrae.find(v => v.id === id);
    const off = m.position.y - this.basePos.get(m).y;
    const body = new THREE.Vector3(...lmv.body).add(new THREE.Vector3(0, off, 0));
    const canal = new THREE.Vector3(...lmv.canal).add(new THREE.Vector3(0, off, 0));
    const near = vs.filter(v => Math.abs(v.y - canal.y) < 0.9);
    // ancho del canal: vértice más cercano al centro, a la altura del canal
    let w = 0.7; const lat = near.filter(v => Math.abs(v.z - canal.z) < 0.35).map(v => Math.abs(v.x)).sort((a, b) => a - b); if (lat.length) w = Math.max(0.45, lat[0]);
    let spin = vs[0]; vs.forEach(v => { if (Math.abs(v.x) < 0.6 && v.z < spin.z) spin = v; });
    let tl = vs[0], tr = vs[0]; vs.forEach(v => { if (v.x > tl.x) tl = v; if (v.x < tr.x) tr = v; });
    const fac = (s) => { let best = null; vs.forEach(v => { const ax = v.x * s; if (ax > w * 0.6 && ax < w * 2.4 && v.z < canal.z + 0.2 && (!best || v.y > best.y)) best = v; }); return best; };
    const ped = (s) => new THREE.Vector3(s * (w + 0.35), canal.y, (canal.z + body.z) / 2 - 0.1);
    const lam = (s) => new THREE.Vector3(s * w * 0.75, canal.y, canal.z - w * 1.1);
    return [
      { key: 'body', id: 'body', p: new THREE.Vector3(body.x, body.y, body.z + 0.9) },
      { key: 'canal', id: 'canal', p: canal },
      { key: 'arch', id: 'pedicle', p: ped(1) }, { key: 'arch', id: 'pedicle', p: ped(-1) },
      { key: 'arch', id: 'lamina', p: lam(1) },
      { key: 'processes', id: 'spinous', p: spin },
      { key: 'processes', id: 'transverse', p: tl }, { key: 'processes', id: 'transverse', p: tr },
      { key: 'facets', id: 'facetSup', p: fac(1) }, { key: 'facets', id: 'facetSup', p: fac(-1) }
    ].filter(x => x.p);
  }

  _updatePins() {
    const st = this.state;
    this.pins = (st.iso && st.parts) ? this.partPoints(st.iso).filter(p => st.parts === true || p.key === st.parts) : [];
  }

  _tick() {
    if (this.anim) {
      const a = this.anim; a.t = Math.min(1, a.t + 0.045); const e = 1 - Math.pow(1 - a.t, 3);
      this.camera.position.lerpVectors(a.p0, a.p1, e); this.controls.target.lerpVectors(a.q0, a.q1, e);
      if (a.t >= 1) this.anim = null;
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this.onFrame && this.onFrame();
  }
}
