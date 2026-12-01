// Diagramas SVG: figura del cuerpo, mapa de inervación, dermatomas y esquemas de lecciones.
import { ORGANS, SEGMENTS, CHART_LINKS, CHART_LEVELS } from './data-organs.js';
import { REGIONS, nerveRegion } from './data-anatomy.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const mx = (x) => 960 - x; // espejo respecto de x = 480

// ---------- figura del cuerpo (vista anterior), centro x = 480 ----------
const TORSO = 'M462 140 L498 140 C520 150 560 152 588 166 C606 176 610 200 606 230 L596 400 C594 450 600 500 592 540 L368 540 C360 500 366 450 364 400 L354 230 C350 200 354 176 372 166 C400 152 440 150 462 140 Z';
const ARM_L = 'M372 168 C348 178 340 205 338 240 L326 360 L314 440 C308 462 310 482 318 500 C324 508 334 506 338 496 C342 478 338 456 342 440 L356 360 L362 250 Z';
const ARM_R = 'M588 168 C612 178 620 205 622 240 L634 360 L646 440 C652 462 650 482 642 500 C636 508 626 506 622 496 C618 478 622 456 618 440 L604 360 L598 250 Z';
const LEG_L = 'M370 538 L477 538 L472 600 L462 700 L460 746 C462 760 456 770 440 772 L418 772 C410 770 410 760 416 752 L412 700 L396 600 Z';
const LEG_R = 'M490 538 L590 538 L564 600 L548 700 L544 752 C550 760 550 770 542 772 L520 772 C504 770 498 760 500 746 L498 700 L488 600 Z';
export const bodyFigure = (cls = 'body') => `
  <g class="${cls}">
    <ellipse cx="480" cy="66" rx="40" ry="48"/>
    <path d="M462 106 L498 106 L498 144 L462 144 Z"/>
    <path d="${ARM_L}"/><path d="${ARM_R}"/>
    <path d="${LEG_L}"/><path d="${LEG_R}"/>
    <path d="${TORSO}"/>
  </g>`;

// ---------- formas de órganos ----------
const tube = (d, w = 12) => `<path class="tube-o" d="${d}" style="stroke-width:${w + 3}"/><path class="tube-i" d="${d}" style="stroke-width:${w}"/>`;
const SHAPES = {
  head: `<ellipse cx="464" cy="60" rx="9" ry="6"/><ellipse cx="496" cy="60" rx="9" ry="6"/><circle class="acc" cx="464" cy="60" r="3"/><circle class="acc" cx="496" cy="60" r="3"/><ellipse cx="452" cy="96" rx="7" ry="5"/><ellipse cx="508" cy="96" rx="7" ry="5"/>`,
  neck: `<rect x="465" y="112" width="30" height="24" rx="4" class="soft"/>`,
  thyroid: `<ellipse cx="472" cy="150" rx="9" ry="7"/><ellipse cx="488" cy="150" rx="9" ry="7"/><ellipse class="acc" cx="480" cy="150" rx="14" ry="5"/>`,
  arm: `<path class="limb" d="${ARM_L}"/>`,
  lungs: `<path d="M448 180 C412 176 392 214 390 250 C388 286 398 300 420 302 C440 302 452 292 456 270 L458 200 Z"/><path d="M512 180 C548 176 568 214 570 250 C572 286 562 300 540 302 C520 302 508 292 504 270 L502 200 Z"/><path class="acc" d="M424 230 C430 250 432 270 428 288 M536 230 C530 250 528 270 532 288"/>`,
  heart: `<path d="M505 236 C520 226 540 240 534 262 C530 278 515 290 500 298 C486 286 474 272 476 256 C478 240 494 234 505 246 Z"/><circle class="acc" cx="505" cy="266" r="8"/>`,
  diaphragm: `<path class="dia" d="M376 302 Q428 270 480 298 Q532 270 584 302"/>`,
  liver: `<path d="M384 318 Q432 304 500 316 Q522 328 504 348 Q452 378 398 370 Q376 350 384 318 Z"/><path class="acc" d="M410 330 Q440 326 480 332"/>`,
  gallbladder: `<ellipse cx="452" cy="378" rx="9" ry="13"/><ellipse class="acc" cx="452" cy="381" rx="5" ry="7"/>`,
  stomach: `<path d="M516 322 Q562 314 570 346 Q574 382 536 390 Q506 392 498 374 Q520 368 528 352 Q530 336 516 322 Z"/><path class="acc" d="M536 340 Q552 348 550 368"/>`,
  spleen: `<ellipse cx="584" cy="338" rx="11" ry="22" transform="rotate(18 584 338)"/><ellipse class="acc" cx="584" cy="338" rx="5" ry="12" transform="rotate(18 584 338)"/>`,
  pancreas: `<ellipse cx="514" cy="394" rx="44" ry="8" transform="rotate(-8 514 394)"/><ellipse class="acc" cx="530" cy="392" rx="20" ry="3" transform="rotate(-8 514 394)"/>`,
  adrenals: `<path d="M398 398 L410 386 L422 398 Z"/><path d="M542 398 L554 386 L566 398 Z"/>`,
  kidneys: `<path d="M398 404 C386 410 386 436 400 444 C410 448 418 440 412 428 C410 420 418 414 412 406 C408 402 402 402 398 404 Z"/><path d="M566 404 C578 410 578 436 564 444 C554 448 546 440 552 428 C554 420 546 414 552 406 C556 402 562 402 566 404 Z"/>`,
  ureters: tube('M408 446 C420 470 450 488 470 500 M556 446 C544 470 512 488 490 500', 4),
  smallint: tube('M452 436 q14 -12 28 0 t28 0 t28 0 M450 456 q14 12 28 0 t28 0 t28 0 M452 476 q14 -12 28 0 t28 0 t28 0', 7),
  appendix: tube('M428 502 Q426 514 436 520', 5),
  colonProx: tube('M430 500 L424 432 Q424 412 446 410 L514 410', 11),
  colonDist: tube('M514 410 L540 410 Q558 412 558 432 L558 478 Q558 500 530 504 Q506 508 494 524', 11),
  bladder: `<ellipse cx="480" cy="506" rx="22" ry="15"/><ellipse class="acc" cx="480" cy="510" rx="14" ry="8"/>`,
  rectum: `<rect x="471" y="524" width="18" height="24" rx="8"/>`,
  genitals: `<path d="M466 556 Q480 548 494 556 L488 578 Q480 584 472 578 Z"/>`,
  pelvis: `<path class="dia" d="M386 516 Q398 562 448 574 L512 574 Q562 562 574 516"/>`,
  leg: `<path class="limb" d="${LEG_L}"/>`,
  sciatic: `<path class="nervel" d="M520 548 C526 600 528 650 526 700 C526 730 524 750 522 766"/>`
};
const DRAW_ORDER = ['arm', 'leg', 'sciatic', 'neck', 'head', 'thyroid', 'lungs', 'heart', 'diaphragm', 'liver', 'gallbladder', 'stomach', 'spleen', 'kidneys', 'adrenals', 'pancreas', 'colonProx', 'colonDist', 'smallint', 'appendix', 'ureters', 'bladder', 'rectum', 'genitals', 'pelvis'];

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
    const col = lk.type === 'chart' ? REGIONS[rc].color : 'var(--accent)';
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
  return `<svg viewBox="0 0 860 780" class="omap" role="img" aria-label="${esc(t('mapAria'))}">
    <g class="links">${linkSvg.join('')}</g>
    ${bodyFigure()}
    ${organs}
    ${brackets}${chips}${tags}
  </svg>`;
}

// ---------- dermatomas: puntos sensitivos clave (ISNCSCI) ----------
const KEY_F = { C3: [452, 158], C4: [384, 170], C5: [339, 296], T1: [358, 300], C6: [314, 482], C7: [326, 506], C8: [338, 496], T2: [366, 228], T3: [440, 226], T4: [440, 250], T5: [440, 272], T6: [440, 294], T7: [440, 316], T8: [440, 338], T9: [440, 360], T10: [480, 402], T11: [440, 436], T12: [428, 520], L1: [430, 552], L2: [426, 612], L3: [466, 662], L4: [464, 748], L5: [440, 764] };
const KEY_B = { C2: [480, 40], S1: [414, 766], S2: [436, 664], S3: [452, 552], S4: [480, 544], S5: [480, 544], Co1: [480, 528] };
export function dermFigure({ lang, hl = [], t, single }) {
  const H = new Set(hl);
  const dot = (id, [x, y], view) => {
    const on = H.has(id); const col = REGIONS[nerveRegion(id)].color;
 const lbl = on ? `<text class="dk" x="${x + (x < 480 ? -22 : 22)}" y="${y + 5}" text-anchor="${x < 480 ? 'end' : 'start'}">${id}</text>` : '';
    return `<g class="kp${on ? ' on' : ''}" data-nerve="${id}" style="--rc:${col}">${on && single ? `<circle class="ring" cx="${x}" cy="${y}" r="14"/>` : ''}<circle cx="${x}" cy="${y}" r="${on ? 14 : 7}" style="fill:${on ? col : 'var(--border-strong)'}"/>${lbl}</g>`;
  };
  const front = Object.entries(KEY_F).map(([k, p]) => dot(k, p, 'f')).join('');
  const back = Object.entries(KEY_B).map(([k, p]) => dot(k, p, 'b')).join('');
  return `<svg viewBox="0 0 440 420" class="derm" role="img" aria-label="${esc(t('dermAria'))}">
    <g transform="translate(-130 12) scale(0.5)">${bodyFigure('body thin')}${front}</g>
    <g transform="translate(90 12) scale(0.5)">${bodyFigure('body thin')}<path class="spineline" d="M480 110 L480 540"/>${back}</g>
    <text class="cap" x="110" y="412" text-anchor="middle">${esc(t('front'))}</text>
    <text class="cap" x="330" y="412" text-anchor="middle">${esc(t('back'))}</text>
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
