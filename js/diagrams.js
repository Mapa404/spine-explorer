// Diagramas SVG: figura del cuerpo, mapa de inervación, dermatomas y esquemas de lecciones.
import { ORGANS, SEGMENTS, CHART_LINKS, CHART_LEVELS } from './data-organs.js';
import { REGIONS, nerveRegion } from './data-anatomy.js';
import { BODY } from './body-data.js';
import { DERM, DERM_LBL } from './derm-data.js';
import { MUSCLES, MUS_SHAPES, MUS_LBL } from './muscle-data.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// ---------- figura del cuerpo ----------
// Contorno real (piel de BodyParts3D) en posición anatómica, más detalles de línea dibujados a mano.
const DETAIL_F = [
  'M462 70 Q468 66 474 70', 'M486 70 Q492 66 498 70', 'M480 75 L478 86 Q480 88 483 86', 'M473 96 Q480 99 487 96',
  'M466 138 Q444 146 412 148', 'M494 138 Q516 146 548 148',
  'M428 212 Q452 230 476 216', 'M532 212 Q508 230 484 216', 'M480 162 L480 230',
  'M480 244 L480 306', 'M424 358 Q450 386 472 402', 'M536 358 Q510 386 488 402',
  'M436 538 Q443 532 450 538', 'M524 538 Q517 532 510 538'
];
const DETAIL_B = [
  'M466 132 Q446 142 414 150', 'M494 132 Q514 142 546 150',
  'M452 172 L428 180 Q424 204 440 232 Q448 214 452 172 Z', 'M508 172 L532 180 Q536 204 520 232 Q512 214 508 172 Z',
  'M480 352 L480 404', 'M442 408 Q460 416 478 405', 'M518 408 Q500 416 482 405',
  'M434 546 Q443 551 452 546', 'M526 546 Q517 551 508 546'
];
export const bodyFigure = (cls = 'body', side = 'f') => `
  <g class="${cls}">
    <path class="skin" d="${BODY['skin_' + side]}"/>
    <g class="detail">${(side === 'f' ? DETAIL_F : DETAIL_B).map(d => `<path d="${d}"/>`).join('')}${side === 'f' ? '<circle cx="448" cy="218" r="1.6"/><circle cx="512" cy="218" r="1.6"/><ellipse cx="480" cy="316" rx="2" ry="3"/>' : '<path class="spine" d="M480 134 L480 350"/>'}</g>
  </g>`;

// ---------- formas de órganos ----------
const tube = (d, w = 7) => `<path class="tube-o" d="${d}" style="stroke-width:${w + 3}"/><path class="tube-i" d="${d}" style="stroke-width:${w}"/>`;
const SHAPES = {
  arm: `<path class="zone" d="${BODY.arm}"/>`,
  leg: `<path class="zone" d="${BODY.leg}"/>`,
  neck: `<rect class="zone" x="464" y="104" width="32" height="32" rx="8"/>`,
  head: `<ellipse class="zone" cx="480" cy="62" rx="30" ry="42"/><circle cx="468" cy="70" r="3.4"/><circle cx="492" cy="70" r="3.4"/>`,
  thyroid: `<ellipse cx="474.5" cy="129" rx="5" ry="4"/><ellipse cx="485.5" cy="129" rx="5" ry="4"/>`,
  pelvis: `<path class="bonep" d="${BODY.pelvis}"/>`,
  sciatic: `<path class="nervel" d="${BODY.sciatic}"/>`,
  lungs: `<path d="${BODY.lungR}"/><path d="${BODY.lungL}"/><path class="ln" d="${BODY.trachea}"/>`,
  heart: `<path d="${BODY.heart}"/>`,
  diaphragm: `<path class="dia" d="${BODY.diaphragm}"/>`,
  smallint: `<path d="${BODY.smallint}"/>`,
  colonProx: tube('M450 356 C440 340 436 316 440 300 C444 288 460 290 480 296 C490 299 498 298 506 294'),
  colonDist: tube('M506 294 C520 288 530 296 528 314 C526 332 528 346 520 354 C510 362 494 358 484 366'),
  appendix: `<path d="${BODY.appendix}"/>`,
  liver: `<path d="${BODY.liver}"/>`,
  stomach: `<path d="${BODY.stomach}"/>`,
  spleen: `<path d="${BODY.spleen}"/>`,
  gallbladder: `<path d="${BODY.gallbladder}"/>`,
  pancreas: `<path d="${BODY.pancduct}"/>`,
  kidneys: `<path d="${BODY.kidneys}"/>`,
  adrenals: `<path d="${BODY.adrenals}"/>`,
  ureters: `<path d="${BODY.ureters}"/>`,
  bladder: `<path d="${BODY.bladder}"/>`,
  rectum: `<path d="${BODY.rectum}"/>`,
  genitals: `<path d="${BODY.prostate}"/>`
};
const DRAW_ORDER = ['arm', 'leg', 'neck', 'head', 'pelvis', 'sciatic', 'lungs', 'heart', 'diaphragm', 'smallint', 'colonProx', 'colonDist', 'appendix', 'liver', 'stomach', 'spleen', 'kidneys', 'adrenals', 'pancreas', 'gallbladder', 'ureters', 'bladder', 'rectum', 'genitals', 'thyroid'];

// ---------- mapa de inervación ----------
// mode: 'anat' | 'chart'; sel: {type:'organ'|'level', id}
export function organMap({ lang, mode, sel, t }) {
  const levels = mode === 'anat' ? ['CN', ...SEGMENTS] : CHART_LEVELS;
  const top = 30, step = (750 - top) / levels.length;
  const ly = {}; levels.forEach((l, i) => { ly[l] = top + i * step + step / 2; });
  const regionOf = (l) => l === 'CN' ? null : l === 'S' ? 'sacral' : l === 'Co' ? 'coccygeal' : nerveRegion(l);
  // enlaces
  const links = [];
  if (mode === 'anat') {
    ORGANS.forEach(o => {
      (o.symp || []).forEach(s => links.push({ from: s, to: o.id, type: 'symp' }));
      if (o.para) { o.para.segs.forEach(s => links.push({ from: s, to: o.id, type: 'para' })); if (o.para.cn) links.push({ from: 'CN', to: o.id, type: 'para' }); }
      (o.soma || []).forEach(s => links.push({ from: s, to: o.id, type: 'soma' }));
    });
  } else {
    Object.entries(CHART_LINKS).forEach(([lv, ids]) => ids.forEach(id => links.push({ from: lv, to: id, type: 'chart' })));
  }
  const active = (lk) => sel && ((sel.type === 'organ' && lk.to === sel.id) || (sel.type === 'level' && lk.from === sel.id));
  const actOrgans = new Set(), actLevels = new Set();
  links.forEach(lk => { if (active(lk)) { actOrgans.add(lk.to); actLevels.add(lk.from); } });
  if (sel && sel.type === 'organ') actOrgans.add(sel.id);
  if (sel && sel.type === 'level') actLevels.add(sel.id);
  const O = Object.fromEntries(ORGANS.map(o => [o.id, o]));
  const path = (lk) => {
    const y1 = ly[lk.from], o = O[lk.to]; const x1 = 152, x2 = o.x, y2 = o.y;
    return `M${x1} ${y1} C${x1 + 120} ${y1} ${x2 - 150} ${y2} ${x2} ${y2}`;
  };
  const linkSvg = links.map(lk => {
    const on = active(lk); const rc = regionOf(lk.from);
    const col = lk.type === 'chart' ? REGIONS[rc].color : 'var(--ink)';
    return `<path class="lk ${lk.type}${on ? ' on' : ''}" d="${path(lk)}" style="--lc:${col}"/>`;
  });
  // las activas arriba
  linkSvg.sort((a, b) => (a.includes(' on"') ? 1 : 0) - (b.includes(' on"') ? 1 : 0));
  const chips = levels.map(l => {
    const rc = regionOf(l); const col = rc ? REGIONS[rc].color : 'var(--ink-muted)';
    const lbl = l === 'CN' ? t('cnChip') : l === 'S' ? t('sacrum') : l === 'Co' ? t('coccyx') : l;
    const on = actLevels.has(l), dim = sel && !on;
    const y = ly[l];
    return `<g class="lv${on ? ' on' : ''}${dim ? ' dim' : ''}" data-level="${l}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${esc(lbl)}" style="--rc:${col}">
      <rect x="44" y="${y - step / 2 + 1.5}" width="108" height="${step - 3}"/>
      <rect class="bar" x="44" y="${y - step / 2 + 1.5}" width="5" height="${step - 3}"/>
      <text x="58" y="${y + 4}">${esc(lbl)}</text></g>`;
  }).join('');
  // brackets de región
  const groups = {};
  levels.forEach(l => { const r = regionOf(l); if (!r) return; (groups[r] = groups[r] || []).push(ly[l]); });
  const brackets = Object.entries(groups).map(([r, ys]) => {
    const a = Math.min(...ys) - step / 2 + 2, b = Math.max(...ys) + step / 2 - 2, m = (a + b) / 2;
    const nm = REGIONS[r].name[lang].split(' ')[0];
    const label = nm.length * 7 < (b - a) ? `<text class="brkt" x="20" y="${m}" transform="rotate(-90 20 ${m})" style="fill:${REGIONS[r].color}">${esc(nm)}</text>` : '';
    return `<path class="brk" d="M36 ${a} L30 ${a} L30 ${b} L36 ${b}" style="stroke:${REGIONS[r].color}"/>${label}`;
  }).join('');
  const organs = DRAW_ORDER.map(id => {
    const o = O[id]; const inMode = mode === 'anat' || Object.values(CHART_LINKS).some(a => a.includes(id));
    const on = actOrgans.has(id), dim = (sel && !on) || !inMode;
    return `<g class="org ic${on ? ' on' : ''}${dim ? ' dim' : ''}" data-organ="${id}" tabindex="${inMode ? 0 : -1}" role="button" aria-pressed="${on}" aria-label="${esc(o.name[lang])}">${SHAPES[id]}</g>`;
  }).join('');
  const tags = sel ? [...actOrgans].map(id => {
    const o = O[id]; const right = o.x >= 480; const tx = right ? 690 : 270;
    return `<g class="otag"><path d="M${o.x} ${o.y} L${right ? tx - 6 : tx + 6} ${o.y}"/><text x="${tx}" y="${o.y + 4}" text-anchor="${right ? 'start' : 'end'}">${esc(o.name[lang])}</text></g>`;
  }).join('') : '';
  return `<svg viewBox="0 0 860 780" class="omap" role="group" aria-label="${esc(t('mapAria'))}">
    <g class="links">${linkSvg.join('')}</g>
    ${bodyFigure()}
    ${organs}
    ${brackets}${chips}${tags}
  </svg>`;
}

// ---------- dermatomas: mapa pintado + puntos sensitivos clave (ISNCSCI) ----------
export const DERM_ORDER = ['V1', 'V2', 'V3', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4'];
export const dermName = (id) => id === 'S4' ? 'S4–5' : id;
export const dermColor = (id) => id[0] === 'V' ? 'var(--region-nervio)' : REGIONS[nerveRegion(id)].color;
// tono alterno dentro de cada región para que se distingan las franjas vecinas
const dermMix = (id) => (DERM_ORDER.indexOf(id) % 2 ? 42 : 78);
// pinta las zonas de una cara (f/b); hl: Set de ids resaltados (vacío = todas a color)
function dermPaint(side, { hl, interactive, seen }) {
  const any = hl && hl.size;
  return DERM_ORDER.filter(id => DERM[side][id]).map(id => {
    const on = any && (hl.has(id) || (id === 'S4' && hl.has('S5')));
    const cls = `dz${on ? ' on' : ''}${any && !on ? ' off' : ''}`;
    const st = `--rc:${dermColor(id)};--mx:${dermMix(id)}%`;
    if (!interactive) return `<path class="${cls}" style="${st}" d="${DERM[side][id]}"/>`;
    const first = !seen.has(id); seen.add(id);
    const a11y = first ? `tabindex="0" role="button" aria-pressed="${!!on}" aria-label="${esc(dermName(id))}"` : 'aria-hidden="true"';
    return `<path class="${cls}" data-level="${id}" ${a11y} style="${st}" d="${DERM[side][id]}"><title>${esc(dermName(id))}</title></path>`;
  }).join('');
}
function dermLabels(side, hl, all) {
  return DERM_ORDER.filter(id => DERM_LBL[side][id] && (all ? DERM_LBL[side][id][2] >= 8 : (hl.has(id) || (id === 'S4' && hl.has('S5'))))).map(id => {
    const [x, y] = DERM_LBL[side][id];
    return `<text class="dl" x="${x}" y="${y + 6}" text-anchor="middle">${esc(dermName(id))}</text>`;
  }).join('');
}
export function dermMap({ sel, t }) {
  const hl = new Set(sel ? [sel] : []); const seen = new Set();
  const fig = (side, tx) => `<g transform="translate(${tx} 4) scale(0.96)">${bodyFigure('body', side)}${dermPaint(side, { hl, interactive: true, seen })}${bodyFigure('body over', side)}${dermLabels(side, hl, !sel)}</g>`;
  return `<svg viewBox="0 0 860 780" class="omap dmap" role="group" aria-label="${esc(t('dermMapAria'))}">
    ${fig('f', -112)}${fig('b', 232)}
    <text class="cap" x="349" y="772" text-anchor="middle">${esc(t('front'))}</text>
    <text class="cap" x="693" y="772" text-anchor="middle">${esc(t('back'))}</text>
  </svg>`;
}
// ---------- miotomas: músculos de frente y de espalda ----------
export const MUS = Object.fromEntries(MUSCLES.map(m => [m.id, m]));
// estado de un músculo según la selección: 'p' raíz principal, 's' raíz secundaria, 'm' músculo elegido
function musState(m, sel) {
  if (!sel) return '';
  if (sel.type === 'muscle') return (sel.ids || [sel.id]).includes(m.id) ? 'm' : 'off';
  if (m.primary.includes(sel.id) || (!m.primary.length && m.roots.includes(sel.id))) return 'p';
  return m.roots.includes(sel.id) ? 's' : 'off';
}
export function musMap({ sel, t, lang }) {
  const col = sel && sel.type === 'level' ? REGIONS[nerveRegion(sel.id)].color : 'var(--highlight)';
  const seen = new Set();
  const fig = (side, tx) => {
    const shp = MUS_SHAPES[side];
    const body = MUSCLES.filter(m => shp[m.id]).map(m => {
      const st = musState(m, sel); const nm = m.name[lang] || m.name.es;
      const first = !seen.has(m.id); seen.add(m.id);
      const a11y = first ? `tabindex="0" role="button" aria-pressed="${st === 'm'}" aria-label="${esc(nm)}"` : 'aria-hidden="true"';
      return `<g class="mu${st ? ' ' + st : ''}" data-muscle="${m.id}" ${a11y}><path class="mf" d="${shp[m.id].d}"/><path class="fib" d="${shp[m.id].f}"/><title>${esc(nm)}</title></g>`;
    }).join('');
    let lbl = '';
    if (sel && sel.type === 'muscle') lbl = (sel.ids || [sel.id]).filter(id => MUS_LBL[side][id]).map(id => {
      const [x, y] = MUS_LBL[side][id]; const m = MUS[id];
      return `<text class="ml" x="${x}" y="${y + 5}" text-anchor="middle">${esc(m.name[lang] || m.name.es)}</text>`;
    }).join('');
    return `<g transform="translate(${tx} 4) scale(0.96)">${bodyFigure('body', side)}<g class="mus" style="--mc:${col}">${body}</g>${bodyFigure('body over', side)}${lbl}</g>`;
  };
  return `<svg viewBox="0 0 860 780" class="omap mmap" role="group" aria-label="${esc(t('musMapAria'))}">
    ${fig('f', -112)}${fig('b', 232)}
    <text class="cap" x="349" y="772" text-anchor="middle">${esc(t('front'))}</text>
    <text class="cap" x="693" y="772" text-anchor="middle">${esc(t('back'))}</text>
  </svg>`;
}
// figura chica: los músculos de una raíz (o un músculo) en las dos vistas
export function musFigure({ sel, t, lang }) {
  const col = sel.type === 'level' ? REGIONS[nerveRegion(sel.id)].color : 'var(--highlight)';
  const fig = (side) => `${bodyFigure('body thin', side)}<g class="mus" style="--mc:${col}">${MUSCLES.filter(m => MUS_SHAPES[side][m.id]).map(m => { const st = musState(m, sel); return `<path class="mf mu1 ${st}" d="${MUS_SHAPES[side][m.id].d}"/>`; }).join('')}</g>${bodyFigure('body thin over', side)}`;
  return `<svg viewBox="0 0 440 420" class="derm" role="img" aria-label="${esc(t('musMapAria'))}">
    <g transform="translate(-130 8) scale(0.5)">${fig('f')}</g><g transform="translate(90 8) scale(0.5)">${fig('b')}</g>
    <text class="cap" x="110" y="414" text-anchor="middle">${esc(t('front'))}</text>
    <text class="cap" x="330" y="414" text-anchor="middle">${esc(t('back'))}</text></svg>`;
}

const KEY_F = { C3: [455, 142], C4: [392, 152], C5: [362, 276], T1: [394, 280], C6: [334, 428], C7: [356, 456], C8: [379, 446], T2: [408, 252], T3: [447, 204], T4: [448, 218], T5: [447, 230], T6: [447, 242], T7: [447, 254], T8: [447, 266], T9: [447, 282], T10: [480, 316], T11: [447, 336], T12: [444, 368], L1: [442, 384], L2: [440, 450], L3: [465, 550], L4: [461, 727], L5: [440, 752] };
const KEY_B = { C2: [486, 70], S1: [422, 757], S2: [442, 549], S3: [456, 406], S4: [480, 398], S5: [480, 398], Co1: [480, 384] };
const LDIR = { C3: 'r', C4: 'l', C5: 'l', C6: 't', C7: 'b', C8: 'r', T1: 't', T2: 'l', T10: 'r', T12: 'l', L1: 'l', L2: 'l', L3: 'r', L4: 'r', L5: 'l', C2: 'r', S1: 'l', S2: 'l', S3: 'l', S4: 'r', Co1: 't' };
const OVERVIEW = ['C2', 'C4', 'C6', 'T4', 'T10', 'L1', 'L3', 'L5', 'S1', 'S2', 'S4'];
export function dermFigure({ lang, hl = [], t, single }) {
  const H = new Set(hl); const many = hl.length > 8;
  const dot = (id, [x, y]) => {
    if (id === 'S5') return '';
    const on = H.has(id) || (id === 'S4' && H.has('S5')); const col = REGIONS[nerveRegion(id)].color;
    if (!on) return '';
    const name = dermName(id);
    let lbl = '';
    if (!many || OVERVIEW.includes(id)) {
      const d = LDIR[id] || (x < 480 ? 'l' : 'r');
      const [dx, dy, anc] = { l: [-24, 10, 'end'], r: [24, 10, 'start'], b: [0, 46, 'middle'], t: [0, -24, 'middle'] }[d];
      lbl = `<text class="dk" x="${x + dx}" y="${y + dy}" text-anchor="${anc}">${name}</text>`;
    }
    return `<g class="kp on" data-nerve="${id}" style="--rc:${col}">${single ? `<circle class="ring" cx="${x}" cy="${y}" r="14"/>` : ''}<circle cx="${x}" cy="${y}" r="${many ? 9 : 12}" style="fill:var(--ink)"/>${lbl}</g>`;
  };
  const front = Object.entries(KEY_F).map(([k, p]) => dot(k, p)).join('');
  const back = Object.entries(KEY_B).map(([k, p]) => dot(k, p)).join('');
  return `<svg viewBox="0 0 440 420" class="derm" role="img" aria-label="${esc(t('dermAria'))}">
    <g transform="translate(-130 8) scale(0.5)">${bodyFigure('body thin', 'f')}${dermPaint('f', { hl: H })}${bodyFigure('body thin over', 'f')}${front}</g>
    <g transform="translate(90 8) scale(0.5)">${bodyFigure('body thin', 'b')}${dermPaint('b', { hl: H })}${bodyFigure('body thin over', 'b')}${back}</g>
    <text class="cap" x="110" y="414" text-anchor="middle">${esc(t('front'))}</text>
    <text class="cap" x="330" y="414" text-anchor="middle">${esc(t('back'))}</text>
  </svg>`;
}

// ---------- esquemas de lecciones ----------
export function lessonDiagram(name, state, lang, t) {
  const T = (es, en) => esc(lang === 'es' ? es : en);
  if (name === 'disc') {
    const outer = state === 'bulge' || state === 'hernia'
      ? 'M60 100 C60 40 110 22 180 22 C250 22 300 40 300 100 C300 158 262 186 180 190 C98 186 60 158 60 100 Z'
      : 'M60 100 C60 40 110 22 180 22 C250 22 300 40 300 100 C300 150 262 172 180 174 C98 172 60 150 60 100 Z';
    const rings = [0.82, 0.66].map(s => `<ellipse class="ring" cx="180" cy="98" rx="${120 * s}" ry="${76 * s}"/>`).join('');
    const nuc = state === 'normal' ? '<ellipse class="nuc" cx="180" cy="96" rx="48" ry="28"/>'
      : state === 'bulge' ? '<ellipse class="nuc dry" cx="180" cy="100" rx="44" ry="24"/>'
      : state === 'hernia' ? '<path class="nuc" d="M134 96 C134 74 226 72 226 96 C226 112 200 118 186 122 C170 140 150 168 128 182 C114 186 108 176 118 166 C132 150 140 132 148 118 C138 112 134 104 134 96 Z"/><path class="tear" d="M150 128 L132 170"/>'
      : '<ellipse class="nuc dry" cx="180" cy="98" rx="44" ry="24"/><circle class="nuc fade" cx="134" cy="172" r="7"/>';
    const rootHot = state === 'hernia';
    return `<svg viewBox="0 0 360 250" class="dia-svg" role="img" aria-label="${T('Disco visto desde arriba', 'Disc seen from above')}">
      <path class="annulus" d="${outer}"/>${rings}${nuc}
      <circle class="sac" cx="180" cy="220" r="24"/><circle class="cauda" cx="172" cy="214" r="3"/><circle class="cauda" cx="186" cy="216" r="3"/><circle class="cauda" cx="178" cy="226" r="3"/><circle class="cauda" cx="190" cy="226" r="3"/>
      <circle class="root${rootHot ? ' hot' : ''}" cx="122" cy="196" r="10"/><circle class="root" cx="238" cy="196" r="10"/>
      ${rootHot ? '<circle class="pulse" cx="122" cy="196" r="10"/>' : ''}
      <text class="lb" x="180" y="100" text-anchor="middle">${T('Núcleo', 'Nucleus')}</text>
      <text class="lb" x="356" y="14" text-anchor="end">${T('Anillo fibroso', 'Annulus fibrosus')}</text>
      <text class="lb" x="20" y="226">${T('Raíz', 'Root')}</text>
      <text class="lb" x="214" y="244">${T('Saco dural', 'Dural sac')}</text>
      <text class="lb mut" x="20" y="18">${T('Adelante', 'Front')} ↑</text>
    </svg>`;
  }
  if (name === 'reflex') {
    const lab = state === 'knee' ? ['L3–L4', T('Cuádriceps', 'Quadriceps'), T('Tendón rotuliano', 'Patellar tendon')]
      : state === 'ankle' ? ['S1', T('Gemelos', 'Calf muscles'), T('Tendón de Aquiles', 'Achilles tendon')]
      : ['', T('Músculo', 'Muscle'), T('Tendón', 'Tendon')];
    return `<svg viewBox="0 0 360 250" class="dia-svg" role="img" aria-label="${T('Arco reflejo', 'Reflex arc')}">
      <ellipse class="cordx" cx="78" cy="88" rx="56" ry="44"/>
      <path class="grey" d="M52 62 C62 74 70 80 78 80 C86 80 94 74 104 62 C100 80 94 92 96 110 C88 104 84 100 78 100 C72 100 68 104 60 110 C62 92 56 80 52 62 Z"/>
      <path class="sens" d="M300 168 C250 150 200 40 140 52 C120 56 108 62 96 70"/>
      <circle class="gang" cx="150" cy="52" r="8"/>
      <path class="mot" d="M70 98 C70 140 120 190 250 196 L292 196"/>
      <rect class="muscle" x="250" y="160" width="86" height="46" rx="22"/>
      <path class="tendon" d="M336 183 L352 183"/>
      <path class="hammer" d="M330 226 L352 206 M346 200 L360 212"/>
      <text class="lb" x="78" y="152" text-anchor="middle">${T('Médula', 'Spinal cord')} ${lab[0]}</text>
      <text class="lb" x="200" y="34">${T('Fibra sensitiva', 'Sensory fiber')}</text>
      <text class="lb" x="128" y="222">${T('Fibra motora', 'Motor fiber')}</text>
      <text class="lb" x="293" y="152" text-anchor="middle">${lab[1]}</text>
      <text class="lb mut" x="300" y="244" text-anchor="middle">${lab[2]}</text>
    </svg>`;
  }
  if (name === 'posture') {
    const spines = {
      normal: 'M180 52 C170 70 172 84 178 96 C192 120 194 150 186 176 C180 196 180 206 186 220',
      lordosis: 'M180 52 C170 70 172 84 178 96 C194 120 196 148 182 176 C170 196 176 208 192 222',
      kyphosis: 'M168 62 C160 76 166 86 176 96 C204 118 204 152 188 178 C182 196 182 208 186 220',
      textneck: 'M150 74 C156 84 166 90 176 98 C192 120 194 150 186 176 C180 196 180 206 186 220'
    };
    if (state === 'scoliosis') {
      return `<svg viewBox="0 0 360 250" class="dia-svg" role="img" aria-label="${T('Escoliosis vista de espalda', 'Scoliosis seen from behind')}">
        <circle class="fig" cx="180" cy="34" r="18"/><path class="fig" d="M130 70 L230 74 L222 210 L138 210 Z"/>
        <path class="plumb" d="M180 20 L180 236"/>
        <path class="spinel bad" d="M180 54 C180 80 206 100 206 128 C206 156 160 166 162 194 C163 206 176 210 180 214"/>
        <path class="fig" d="M146 70 L140 74 M214 74 L222 78"/>
        <text class="lb" x="236" y="120">${T('Curva lateral', 'Sideways curve')}</text>
        <text class="lb mut" x="20" y="240">${T('Vista posterior', 'Back view')}</text>
      </svg>`;
    }
    const head = state === 'textneck' ? '<circle class="fig" cx="140" cy="62" r="18"/><path class="phone" d="M112 96 L124 84"/>' : state === 'kyphosis' ? '<circle class="fig" cx="160" cy="44" r="18"/>' : '<circle class="fig" cx="176" cy="34" r="18"/>';
    const extra = state === 'textneck' ? `<text class="lb" x="210" y="70">60° ≈ 27 kg</text><text class="lb mut" x="210" y="88">15° ≈ 12 kg</text><text class="lb mut" x="210" y="106">0° ≈ 5 kg</text>` : '';
    const bad = state !== 'normal';
    return `<svg viewBox="0 0 360 250" class="dia-svg" role="img" aria-label="${T('Postura vista de costado', 'Posture seen from the side')}">
      <path class="plumb" d="M176 14 L176 244"/>
      ${head}
      <path class="spinel${bad ? ' bad' : ''}" d="${spines[state]}"/>
      <path class="fig" d="M186 222 C200 226 204 234 200 244 M178 222 C172 230 170 238 172 244"/>
      <path class="fig" d="M178 100 C168 120 164 140 170 160"/>
      ${extra}
      <text class="lb mut" x="20" y="240">${T('Vista lateral', 'Side view')}</text>
    </svg>`;
  }
  if (name === 'cavitation') {
    const gap = state === 'rest' ? 0 : 10;
    return `<svg viewBox="0 0 360 250" class="dia-svg" role="img" aria-label="${T('Articulación facetaria', 'Facet joint')}">
      <path class="bone" d="M40 30 L230 30 C250 30 262 60 262 92 L40 92 Z" transform="translate(0 ${-gap / 2})"/>
      <path class="bone" d="M40 ${150} L262 ${150} C262 182 250 212 230 212 L40 212 Z" transform="translate(0 ${gap / 2})"/>
      <path class="cart" d="M40 ${92 - gap / 2} L262 ${92 - gap / 2} M40 ${150 + gap / 2} L262 ${150 + gap / 2}"/>
      <path class="capsule" d="M262 ${80 - gap / 2} C300 90 300 150 262 ${162 + gap / 2}"/>
      <rect class="fluid" x="40" y="${96 - gap / 2}" width="222" height="${50 + gap}"/>
      ${state === 'pop' ? '<circle class="bubble" cx="160" cy="121" r="16"/><text class="lb big" x="296" y="60">crac</text>' : ''}
      ${state === 'thrust' ? '<path class="arrow" d="M150 4 L150 26 M142 18 L150 26 L158 18"/>' : ''}
      <text class="lb" x="52" y="126">${T('Líquido sinovial', 'Synovial fluid')}</text>
      <text class="lb" x="300" y="128">${T('Cápsula', 'Capsule')}</text>
      <text class="lb mut" x="52" y="62">${T('Carilla superior', 'Upper facet')}</text>
      <text class="lb mut" x="52" y="190">${T('Carilla inferior', 'Lower facet')}</text>
    </svg>`;
  }
  return '';
}
