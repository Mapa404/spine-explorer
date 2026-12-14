import { SpineScene } from './scene.js';
import { REGIONS, VERTEBRAE, NERVES, NERVE_ORDER, DISCS, nerveRegion } from './data-anatomy.js';
import { ORGANS, CHART_LINKS } from './data-organs.js';
import { LESSONS, LESSON_GROUPS, QUIZ } from './data-lessons.js';
import { organMap, dermFigure, dermMap, DERM_ORDER, dermName, dermColor, musMap, musFigure, MUS, lessonDiagram } from './diagrams.js';
import { MUSCLES } from './muscle-data.js';

// ---------- textos de interfaz ----------
const UI = {
  es: {
    tagline: 'Aprendé cómo funciona la columna',
    metaDesc: 'Atlas 3D interactivo de la columna: vértebras, discos, médula, raíces nerviosas y mapa de inervación. Para pacientes, estudiantes y quiroprácticos.',
    aSections: 'Secciones', aTheme: 'Tema', aLight: 'Modo claro', aDark: 'Modo oscuro', aFilter: 'Filtrar estructuras', aCam: 'Vista de cámara', aColors: 'Colores', aBone: 'Opacidad del hueso', aExplode: 'Separar vértebras', aPrev: 'Paso anterior', aNext: 'Paso siguiente', aSource: 'Fuente', aSearch: 'Buscar', aCanvas: 'Modelo 3D de la columna. Usá la lista Estructuras para elegir con el teclado.', aStep: 'Ir al paso', navAtlas: 'Atlas 3D', navMap: 'Inervación', navLessons: 'Lecciones', navQuiz: 'Repaso',
    search: 'Buscar vértebra, nervio, órgano…', present: 'Presentar', exitPresent: 'Salir de la presentación', skip: 'Saltar al contenido',
    structures: 'Estructuras', filterPh: 'Filtrar: L5, ciático, disco…', lessons: 'Lecciones', loading: 'Cargando modelo 3D…', loadErr: 'No se pudo cargar el modelo 3D. Probá recargar la página.',
    vFront: 'Frontal', vBack: 'Posterior', vLeft: 'Lateral izq.', vRight: 'Lateral der.', vTop: 'Superior', challenge: 'Desafío', challengeStop: 'Terminar desafío',
    cNatural: 'Natural', cRegions: 'Regiones', tNerves: 'Nervios', tCord: 'Médula', tDiscs: 'Discos', tRibs: 'Costillas', tCtx: 'Cráneo y pelvis', tBone: 'Hueso', tExplode: 'Separar', tRotate: 'Girar',
    hint: 'Arrastrá para rotar · rueda o pellizco para zoom · clic para elegir', play: 'Reproducir', pause: 'Pausa', hintLesson: '← → para avanzar · Espacio para reproducir · podés rotar el modelo',
    detail: 'Detalle', step: 'Paso actual', mapTitle: 'Mapa de inervación', mAnat: 'Anatomía', mChart: 'Tabla quiropráctica', organsList: 'Órganos y zonas',
    quizTitle: 'Repaso', restart: 'Reiniciar', chal3d: 'Empezar desafío', designed: 'Diseñado por', free: 'Gratis para uso educativo.',
    disclaimer: 'Contenido educativo: no reemplaza la consulta con un profesional de la salud.', model: 'Modelo 3D:',
    vertebrae: 'Vértebras', discs: 'Discos intervertebrales', nervesG: 'Nervios espinales', cord: 'Médula espinal', showAll: 'ver todos', showLess: 'ver menos',
    features: 'Características', clinical: 'Para tener en cuenta', region: 'Región', nerveAbove: 'Nervio de arriba', nerveBelow: 'Nervio de abajo', curve: 'Curva',
    chartTitle: 'Tabla quiropráctica tradicional', chartArea: 'Asocia con', chartSym: 'Síntomas que lista',
    chartNote: 'Así figura en los pósters de consultorio. La anatomía confirma qué segmentos inervan cada zona, pero no hay evidencia de que una vértebra desalineada cause enfermedades en esos órganos.',
    isolate: 'Aislar', parts: 'Ver partes', showAllBtn: 'Ver columna completa', seeNerve: 'Ver nervio', seeLesson: 'Ver lección', seeMap: 'Ver en el mapa',
    exits: 'Sale entre', derm: 'Dermatoma', keyPoint: 'Punto clave', myo: 'Músculos (miotoma)', reflex: 'Reflejo', auto: 'Autónomo', none: '—',
    discTitle: 'Disco', discPlain: 'Almohadilla entre dos vértebras: un núcleo gelatinoso rodeado por un anillo de fibras. Amortigua la carga y permite el movimiento.',
    rootComp: 'Raíz que suele comprimir', rootThoracic: 'Las hernias torácicas son poco frecuentes',
    cordTitle: 'Médula espinal', cordPlain: 'Continuación del cerebro dentro del canal vertebral. Lleva las órdenes del cerebro a los músculos y la información del cuerpo al cerebro.',
    cordFacts: ['Mide unos 45 cm y termina en L1–L2 (cono medular)', 'Tiene dos engrosamientos: cervical (brazos) y lumbar (piernas)', 'Por debajo continúa la cola de caballo, hecha solo de raíces'],
    welcomeT: 'Explorá la columna', welcomeP: 'Elegí una vértebra, un disco o un nervio en el modelo o en la lista.',
    welcomeSteps: ['Tocá una vértebra para ver su ficha, el nervio que sale y lo que dice la tabla quiropráctica.', 'Usá “Separar” para ver cada vértebra por separado o “Hueso” para ver la médula.', 'Con “Presentar” el modelo ocupa toda la pantalla, para mostrárselo a un paciente.'],
    sVert: 'vértebras', sDisc: 'discos', sNerve: 'pares de nervios', sReg: 'regiones',
    pins: { body: 'Cuerpo', canal: 'Agujero vertebral', pedicle: 'Pedículo', lamina: 'Lámina', spinous: 'Apófisis espinosa', transverse: 'Apófisis transversa', facetSup: 'Carilla articular' },
    find: 'Encontrá', correct: 'Correcto, es', wrongIs: (a, b, dir) => `Esa es ${a}. ${b} está ${dir}.`, up: 'más arriba', down: 'más abajo', elsewhere: 'en otro lugar', next: 'Siguiente', stop: 'Terminar', score: 'Aciertos', right: 'Correcto', notThis: 'No es esa',
    stepOf: (a, b) => `Paso ${a} de ${b}`, openMap: 'Abrir el mapa de inervación',
    mapIntroDerm: 'La franja de piel que siente cada nervio raquídeo. Sirve para entender por qué un problema en la columna se siente lejos: en el brazo, la pierna o el pecho. Tocá una zona.',
    mDerm: 'Dermatomas', dermList: 'Dermatomas', dermMapAria: 'Mapa de dermatomas de frente y de espalda', dermNote: 'Los límites son aproximados: cambian de una persona a otra y las zonas vecinas se superponen. Por eso una sola raíz lesionada rara vez deja la piel totalmente dormida.', dermTitle: 'Dermatoma', trig: 'Nervio trigémino', trigNote: 'La cara no depende de la columna: la siente el nervio trigémino (V par craneal), que sale del tronco encefálico.', pickDerm: 'Tocá una zona del cuerpo o elegí un nervio de la lista para ver qué piel siente, qué músculos mueve y su reflejo.', seeDerm: 'Ver dermatoma',
    zoomIn: 'Acercar', zoomOut: 'Alejar', zoomFit: 'Ver el cuerpo entero', zoomHint: 'Pellizcá, usá la rueda del mouse o estos botones para acercar. Arrastrá para moverte.',
    multiHint: '{k} + clic en otro músculo lo suma a la selección, para compararlos.', nMuscles: '{n} músculos', shared: 'Raíces en común', noShared: 'No comparten ninguna raíz: es más probable que el problema esté en nervios distintos que en una sola raíz.', sharedNote: 'Si estos músculos están débiles a la vez, la raíz que comparten es la primera sospechosa.', removeMus: 'Quitar de la selección', byRoot: 'Por raíz',
    hidePanel: 'Ocultar panel', showPanel: 'Mostrar panel',
    mMyo: 'Músculos', myoRoots: 'Raíces', myoMuscles: 'Músculos', musMapAria: 'Mapa de músculos de frente y de espalda',
    mapIntroMyo: 'Qué músculos mueve cada nervio raquídeo (miotoma). Sirve para entender por qué una raíz comprimida puede debilitar el brazo o la pierna. Tocá una raíz o un músculo.',
    pickMyo: 'Elegí una raíz para ver qué músculos mueve, o tocá un músculo para ver de qué raíces y de qué nervio depende.',
    myoNote: 'Casi todos los músculos reciben dos o tres raíces. En color fuerte, los que dependen sobre todo de esa raíz; en color suave, los que reciben solo una parte. Por eso una sola raíz dañada debilita, pero rara vez paraliza.',
    myoTitle: 'Miotoma', keyMuscle: 'Músculo clave', musSee: 'Músculos de esta raíz', noVisible: 'Sus músculos no se ven en este mapa (están en la profundidad o en la pelvis).',
    roots: 'Raíces', mainRoots: 'en negro, las principales', pNerve: 'Nervio periférico', action: 'Qué hace', test: 'Cómo se prueba', seeMyo: 'Ver miotoma',
    mapIntroAnat: 'Qué segmentos de la médula inervan cada órgano según la anatomía. Tocá un nivel o un órgano.',
    mapIntroChart: 'Cómo asocia la tabla quiropráctica tradicional cada vértebra con zonas del cuerpo. Tocá un nivel o una zona.',
    legSymp: 'Simpático (T1–L2)', legPara: 'Parasimpático (vago o S2–S4)', legSoma: 'Somático (músculos y piel)', legChart: 'Asociación de la tabla',
    sympT: 'Simpático', paraT: 'Parasimpático', somaT: 'Somático', effect: 'Qué hace', referred: 'Dolor referido', levelOrgans: 'Órganos y zonas de este nivel',
    chartSays: 'La tabla quiropráctica asocia', anatSays: 'Según la anatomía, este segmento inerva',
    pickMap: 'Elegí un nivel de la columna o un órgano para ver sus conexiones.', cnChip: 'Vago (X)', sacrum: 'Sacro', coccyx: 'Cóccix',
    mapAria: 'Mapa de inervación: niveles de la columna conectados con órganos', dermAria: 'Puntos sensitivos clave de los dermatomas', front: 'Frente', back: 'Espalda',
    nerve: 'Nervio', typeV: 'Vértebra', typeD: 'Disco', typeN: 'Nervio', typeO: 'Órgano', typeL: 'Lección', typeC: 'Médula',
    sacralForamen: 'Agujeros sacros', sacralHiatus: 'Hiato sacro', occC1: 'Occipital y C1', noResults: 'Sin resultados',
    quizScore: (a, b) => `${a} de ${b} correctas`
  },
  en: {
    tagline: 'Learn how the spine works',
    metaDesc: 'Interactive 3D atlas of the spine: vertebrae, discs, spinal cord, nerve roots and an innervation map. For patients, students and chiropractors.',
    aSections: 'Sections', aTheme: 'Theme', aLight: 'Light mode', aDark: 'Dark mode', aFilter: 'Filter structures', aCam: 'Camera view', aColors: 'Colors', aBone: 'Bone opacity', aExplode: 'Separate vertebrae', aPrev: 'Previous step', aNext: 'Next step', aSource: 'Source', aSearch: 'Search', aCanvas: '3D model of the spine. Use the Structures list to choose with the keyboard.', aStep: 'Go to step', navAtlas: '3D Atlas', navMap: 'Innervation', navLessons: 'Lessons', navQuiz: 'Review',
    search: 'Search vertebra, nerve, organ…', present: 'Present', exitPresent: 'Exit presentation', skip: 'Skip to content',
    structures: 'Structures', filterPh: 'Filter: L5, sciatic, disc…', lessons: 'Lessons', loading: 'Loading 3D model…', loadErr: 'The 3D model could not load. Try reloading the page.',
    vFront: 'Front', vBack: 'Back', vLeft: 'Left side', vRight: 'Right side', vTop: 'Top', challenge: 'Challenge', challengeStop: 'End challenge',
    cNatural: 'Natural', cRegions: 'Regions', tNerves: 'Nerves', tCord: 'Cord', tDiscs: 'Discs', tRibs: 'Ribs', tCtx: 'Skull & pelvis', tBone: 'Bone', tExplode: 'Separate', tRotate: 'Rotate',
    hint: 'Drag to rotate · scroll or pinch to zoom · click to select', play: 'Play', pause: 'Pause', hintLesson: '← → to step · Space to play · you can rotate the model',
    detail: 'Detail', step: 'Current step', mapTitle: 'Innervation map', mAnat: 'Anatomy', mChart: 'Chiropractic chart', organsList: 'Organs and areas',
    quizTitle: 'Review', restart: 'Restart', chal3d: 'Start challenge', designed: 'Designed by', free: 'Free for educational use.',
    disclaimer: 'Educational content: not a substitute for advice from a health professional.', model: '3D model:',
    vertebrae: 'Vertebrae', discs: 'Intervertebral discs', nervesG: 'Spinal nerves', cord: 'Spinal cord', showAll: 'show all', showLess: 'show less',
    features: 'Features', clinical: 'Worth knowing', region: 'Region', nerveAbove: 'Nerve above', nerveBelow: 'Nerve below', curve: 'Curve',
    chartTitle: 'Traditional chiropractic chart', chartArea: 'Links it to', chartSym: 'Symptoms listed',
    chartNote: 'This is how it appears on clinic posters. Anatomy confirms which segments supply each area, but there is no evidence that a misaligned vertebra causes disease in those organs.',
    isolate: 'Isolate', parts: 'Show parts', showAllBtn: 'Show whole spine', seeNerve: 'See nerve', seeLesson: 'See lesson', seeMap: 'See on the map',
    exits: 'Exits between', derm: 'Dermatome', keyPoint: 'Key point', myo: 'Muscles (myotome)', reflex: 'Reflex', auto: 'Autonomic', none: '—',
    discTitle: 'Disc', discPlain: 'A cushion between two vertebrae: a jelly-like core wrapped in a ring of fibers. It absorbs load and allows movement.',
    rootComp: 'Root it usually compresses', rootThoracic: 'Thoracic herniations are uncommon',
    cordTitle: 'Spinal cord', cordPlain: 'The continuation of the brain inside the spinal canal. It carries commands from the brain to the muscles and information from the body to the brain.',
    cordFacts: ['About 45 cm (18 in) long, ending at L1–L2 (conus medullaris)', 'Two enlargements: cervical (arms) and lumbar (legs)', 'Below it continues the cauda equina, made only of roots'],
    welcomeT: 'Explore the spine', welcomeP: 'Pick a vertebra, disc or nerve in the model or in the list.',
    welcomeSteps: ['Tap a vertebra to see its profile, the nerve that exits and what the chiropractic chart says.', 'Use “Separate” to pull the vertebrae apart, or “Bone” to see the spinal cord.', '“Present” fills the screen with the model, so you can show it to a patient.'],
    sVert: 'vertebrae', sDisc: 'discs', sNerve: 'nerve pairs', sReg: 'regions',
    pins: { body: 'Body', canal: 'Vertebral foramen', pedicle: 'Pedicle', lamina: 'Lamina', spinous: 'Spinous process', transverse: 'Transverse process', facetSup: 'Facet joint' },
    find: 'Find', correct: 'Correct, it is', wrongIs: (a, b, dir) => `That is ${a}. ${b} is ${dir}.`, up: 'higher up', down: 'further down', elsewhere: 'somewhere else', next: 'Next', stop: 'Stop', score: 'Correct', right: 'Correct', notThis: 'Not that one',
    stepOf: (a, b) => `Step ${a} of ${b}`, openMap: 'Open the innervation map',
    mapIntroDerm: 'The strip of skin each spinal nerve senses. It explains why a spine problem can be felt far away: in the arm, the leg or the chest. Tap an area.',
    mDerm: 'Dermatomes', dermList: 'Dermatomes', dermMapAria: 'Dermatome map, front and back', dermNote: 'Borders are approximate: they vary between people and neighbouring areas overlap. That is why a single injured root rarely leaves the skin completely numb.', dermTitle: 'Dermatome', trig: 'Trigeminal nerve', trigNote: 'The face does not depend on the spine: it is sensed by the trigeminal nerve (cranial nerve V), which leaves the brainstem.', pickDerm: 'Tap a body area or pick a nerve from the list to see which skin it senses, which muscles it moves and its reflex.', seeDerm: 'See dermatome',
    zoomIn: 'Zoom in', zoomOut: 'Zoom out', zoomFit: 'Show the whole body', zoomHint: 'Pinch, use the mouse wheel or these buttons to zoom. Drag to move around.',
    multiHint: '{k} + click on another muscle adds it to the selection, to compare them.', nMuscles: '{n} muscles', shared: 'Shared roots', noShared: 'They share no root: the problem is more likely in different nerves than in a single root.', sharedNote: 'If these muscles are weak at the same time, the root they share is the first suspect.', removeMus: 'Remove from selection', byRoot: 'By root',
    hidePanel: 'Hide panel', showPanel: 'Show panel',
    mMyo: 'Muscles', myoRoots: 'Roots', myoMuscles: 'Muscles', musMapAria: 'Muscle map, front and back',
    mapIntroMyo: 'Which muscles each spinal nerve moves (myotome). It explains why a compressed root can weaken the arm or the leg. Tap a root or a muscle.',
    pickMyo: 'Pick a root to see which muscles it moves, or tap a muscle to see which roots and nerve it depends on.',
    myoNote: 'Most muscles get two or three roots. Strong colour: muscles that rely mainly on that root; light colour: those that get only part. That is why a single damaged root weakens but rarely paralyses.',
    myoTitle: 'Myotome', keyMuscle: 'Key muscle', musSee: 'Muscles of this root', noVisible: 'Its muscles are not visible on this map (they are deep or in the pelvis).',
    roots: 'Roots', mainRoots: 'main ones in black', pNerve: 'Peripheral nerve', action: 'What it does', test: 'How it is tested', seeMyo: 'See myotome',
    mapIntroAnat: 'Which spinal cord segments supply each organ, according to anatomy. Tap a level or an organ.',
    mapIntroChart: 'How the traditional chiropractic chart links each vertebra to parts of the body. Tap a level or an area.',
    legSymp: 'Sympathetic (T1–L2)', legPara: 'Parasympathetic (vagus or S2–S4)', legSoma: 'Somatic (muscles and skin)', legChart: 'Chart association',
    sympT: 'Sympathetic', paraT: 'Parasympathetic', somaT: 'Somatic', effect: 'What it does', referred: 'Referred pain', levelOrgans: 'Organs and areas at this level',
    chartSays: 'The chiropractic chart links it to', anatSays: 'According to anatomy, this segment supplies',
    pickMap: 'Pick a spinal level or an organ to see its connections.', cnChip: 'Vagus (X)', sacrum: 'Sacrum', coccyx: 'Coccyx',
    mapAria: 'Innervation map: spinal levels linked to organs', dermAria: 'Key sensory points of the dermatomes', front: 'Front', back: 'Back',
    nerve: 'Nerve', typeV: 'Vertebra', typeD: 'Disc', typeN: 'Nerve', typeO: 'Organ', typeL: 'Lesson', typeC: 'Cord',
    sacralForamen: 'Sacral foramina', sacralHiatus: 'Sacral hiatus', occC1: 'Skull and C1', noResults: 'No results',
    quizScore: (a, b) => `${a} of ${b} correct`
  }
};

// ---------- estado ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const store = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

// Idioma: el que la persona eligió a mano (?lang= o el selector) y, si no eligió, el del navegador o sistema.
const LANGS = ['es', 'en'];
const pick = (v) => { const k = String(v || '').toLowerCase().slice(0, 2); return LANGS.includes(k) ? k : null; };
const browserLang = () => (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]).map(pick).find(Boolean) || 'en';
const app = {
  lang: pick(new URLSearchParams(location.search).get('lang')) || pick(store.get('se-lang', '')) || browserLang(),
  theme: store.get('se-theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  view: 'atlas', sel: null, iso: null, parts: false,
  lesson: null, step: 0, playing: false, timer: null,
  map: { mode: 'anat', sel: null },
  quiz: {}, chal: null, listOpen: { discs: false, nerves: false }
};
const t = (k) => UI[app.lang][k] ?? UI.es[k] ?? k;
const tx = (o) => o == null ? '' : typeof o === 'string' ? o : (o[app.lang] ?? o.es);

const VMAP = Object.fromEntries(VERTEBRAE.map(v => [v.id, v]));
const DMAP = Object.fromEntries(DISCS.map(d => [d.id, d]));
const OMAP = Object.fromEntries(ORGANS.map(o => [o.id, o]));

function nameOf(id) {
  if (!id) return '';
  if (VMAP[id]) return tx(VMAP[id].name);
  if (id.startsWith('D_')) return `${t('discTitle')} ${id.slice(2).replace('-', '–')}`;
  if (id.startsWith('N_')) return `${t('nerve')} ${id.slice(2)}`;
  if (id === 'cord') return t('cordTitle');
  return id;
}
function regionOfId(id) {
  if (VMAP[id]) return VMAP[id].region;
  if (id.startsWith('D_')) return DMAP[id.slice(2)].region;
  if (id.startsWith('N_')) return nerveRegion(id.slice(2));
  return null;
}
function exitText(n) {
  const k = n[0], num = +n.replace(/\D/g, '');
  if (n === 'C1') return t('occC1');
  if (k === 'C') return n === 'C8' ? 'C7 – T1' : `C${num - 1} – C${num}`;
  if (k === 'T') return `T${num} – ${num === 12 ? 'L1' : 'T' + (num + 1)}`;
  if (k === 'L') return `L${num} – ${num === 5 ? 'S1' : 'L' + (num + 1)}`;
  if (k === 'S' && num <= 4) return `${t('sacralForamen')} (S${num})`;
  return t('sacralHiatus');
}
const lessonsWith = (id) => LESSONS.filter(l => l.steps.some(s => (s.state.sel || []).includes(id) || s.state.iso === id || s.state.focus === id));

// ---------- escena ----------
let scene;
const threeEl = $('#three');
function initScene() {
  scene = new SpineScene(threeEl, { regions: REGIONS, onPick: onPick, onHover: onHover });
  scene.state.theme = app.theme;
  scene.onFrame = onFrame;
  scene.load('/assets/spine.glb', '/assets/landmarks.json').then(() => {
    $('#amsg').style.display = 'none';
    const cv = $('#three canvas'); if (cv) cv.setAttribute('aria-label', t('aCanvas'));
    route();
  }).catch(err => { console.error(err); $('#amsg').textContent = t('loadErr'); });
}

function onPick(id) {
  if (app.chal) return chalAnswer(id);
  if (app.view === 'lessons') { if (id) { app.sel = id; showLabel(id); } return; }
  select(id);
}
let hoverId = null;
function onHover(id, e) {
  if (id !== hoverId) { hoverId = id; scene.set({ hover: app.chal ? null : id }); }
  const tip = $('#atip');
  if (!id || !e) { tip.style.display = 'none'; return; }
  const r = $('#aview').getBoundingClientRect();
  tip.textContent = app.chal ? '?' : nameOf(id); tip.style.display = 'block';
  tip.style.left = (e.clientX - r.left + 14) + 'px'; tip.style.top = (e.clientY - r.top + 12) + 'px';
}

let labelId = null;
function showLabel(id) { labelId = id; $('#alabel span').textContent = id ? nameOf(id) : ''; }
function onFrame() {
  const lab = $('#alabel');
  if (labelId && scene.objects.has(labelId) && !app.chal) {
    const c = scene.objectCenter(labelId); const p = c && scene.project(c.top);
    const vis = scene.objects.get(labelId).meshes[0].visible;
    if (p && vis) { lab.style.display = 'block'; lab.style.left = p.x + 'px'; lab.style.top = p.y + 'px'; } else lab.style.display = 'none';
  } else lab.style.display = 'none';
  // pines de partes
  const pinsEl = $('#pins');
  if (scene.pins.length) {
    const cx = scene.objectCenter(scene.state.iso); const cp = cx && scene.project(cx.center);
    const seen = new Set();
    pinsEl.innerHTML = scene.pins.map(pn => {
      const p = scene.project(pn.p); if (!p) return '';
      const side = cp && p.x < cp.x ? 'l' : 'r';
      const label = seen.has(pn.id) ? '' : `<span>${esc(t('pins')[pn.id])}</span>`; seen.add(pn.id);
      return `<div class="pin ${side}" style="left:${p.x}px;top:${p.y}px"><i></i>${label}</div>`;
    }).join('');
  } else if (pinsEl.innerHTML) pinsEl.innerHTML = '';
}

// ---------- selección en el atlas ----------
function select(id, { focus = false, keepIso = false } = {}) {
  app.sel = id;
  if (id && (id.startsWith('N_') || id === 'cord') && scene.state.boneOpacity > 0.5) { scene.set({ boneOpacity: 0.45 }); $('#tBone').value = 45; }
  if (!keepIso && app.iso && id !== app.iso) { app.iso = null; app.parts = false; }
  scene.set({ primary: id, sel: id ? [id] : [], dim: false, iso: app.iso, parts: app.parts });
  showLabel(id);
  if (focus && id) scene.view('oblique', id);
  renderList(); renderDetail(); renderPresentCap(); updateHash();
}

function renderPresentCap() {
  const el = $('#presentCap');
  if (!document.body.classList.contains('present')) { el.innerHTML = ''; return; }
  if (app.view === 'lessons' && app.lesson) {
    const s = app.lesson.steps[app.step]; el.innerHTML = `<b>${esc(tx(s.title))}</b><p>${esc(tx(s.text))}</p>`; return;
  }
  const id = app.sel; if (!id) { el.innerHTML = ''; return; }
  let p = '';
  if (VMAP[id]) p = tx(VMAP[id].plain);
  else if (id.startsWith('D_')) p = t('discPlain');
  else if (id.startsWith('N_')) { const n = NERVES[id.slice(2)]; p = `${t('derm')}: ${tx(n.derm)}. ${t('myo')}: ${tx(n.myo)}.`; }
  else if (id === 'cord') p = t('cordPlain');
  el.innerHTML = `<b>${esc(nameOf(id))}</b><p>${esc(p)}</p>`;
}

// ---------- lista de estructuras ----------
function renderList() {
  const q = ($('#afilter').value || '').trim().toLowerCase();
  const match = (id, extra = '') => !q || (id + ' ' + nameOf(id) + ' ' + extra).toLowerCase().includes(q);
  let h = '';
  Object.entries(REGIONS).forEach(([rk, r]) => {
    const vs = VERTEBRAE.filter(v => v.region === rk && match(v.id, tx(v.plain)));
    if (!vs.length) return;
    h += `<li class="agroup"><i style="background:${r.color}"></i>${esc(tx(r.name))} <small>${esc(tx(r.count).split('·')[0])}</small></li>`;
    h += `<li><div class="chipgrid">${vs.map(v => `<button class="vchip${app.sel === v.id ? ' sel' : ''}" style="--rc:${r.color}" data-id="${v.id}" title="${esc(tx(v.name))}">${v.id === 'S' ? (app.lang === 'es' ? 'Sacro' : 'Sacrum') : v.id === 'Co' ? (app.lang === 'es' ? 'Cóccix' : 'Coccyx') : v.id}</button>`).join('')}</div></li>`;
  });
  const discs = DISCS.filter(d => match('D_' + d.id, 'disco disc hernia'));
  if (discs.length) {
    const open = app.listOpen.discs || q; const shown = open ? discs : discs.filter(d => d.freq);
    h += `<li class="agroup"><i style="background:var(--region-disco)"></i>${esc(t('discs'))}${q ? '' : `<button data-toggle="discs">${esc(open ? t('showLess') : t('showAll'))}</button>`}</li>`;
    h += `<li><div class="chipgrid">${shown.map(d => `<button class="vchip${app.sel === 'D_' + d.id ? ' sel' : ''}" style="--rc:var(--region-disco);grid-column:span 2" data-id="D_${d.id}">${d.id.replace('-', '–')}</button>`).join('')}</div></li>`;
  }
  const nerves = NERVE_ORDER.filter(n => match('N_' + n, tx(NERVES[n].derm) + ' ' + tx(NERVES[n].myo) + ' nervio nerve raíz root' + (['L4','L5','S1','S2','S3'].includes(n) ? ' ciático sciatic' : '')));
  if (nerves.length) {
    const open = app.listOpen.nerves || q; const shown = open ? nerves : nerves.filter(n => ['C5','C6','C7','C8','T4','T10','L3','L4','L5','S1'].includes(n));
    h += `<li class="agroup"><i style="background:var(--region-nervio)"></i>${esc(t('nervesG'))}${q ? '' : `<button data-toggle="nerves">${esc(open ? t('showLess') : t('showAll'))}</button>`}</li>`;
    h += `<li><div class="chipgrid">${shown.map(n => `<button class="vchip${app.sel === 'N_' + n ? ' sel' : ''}" style="--rc:${REGIONS[nerveRegion(n)].color}" data-id="N_${n}">${n}</button>`).join('')}</div></li>`;
  }
  if (match('cord', 'médula medula spinal cord cauda cola')) h += `<li class="agroup"><i style="background:var(--region-medula)"></i>${esc(t('cord'))}</li><li><button class="aitem${app.sel === 'cord' ? ' sel' : ''}" data-id="cord"><i style="background:var(--region-medula)"></i>${esc(t('cordTitle'))}</button></li>`;
  $('#alist').innerHTML = h || `<li class="empty" style="padding:12px">${esc(t('noResults'))}</li>`;
}
$('#alist').addEventListener('click', e => {
  const tg = e.target.closest('[data-toggle]'); if (tg) { app.listOpen[tg.dataset.toggle] = !app.listOpen[tg.dataset.toggle]; renderList(); return; }
  const b = e.target.closest('[data-id]'); if (!b) return;
  const id = b.dataset.id;
  ensureVisible(id);
  select(id, { focus: true });
});
$('#afilter').addEventListener('input', renderList);

function ensureVisible(id) {
  const show = {};
  if (id.startsWith('N_')) { show.nerves = true; $('#tNerves').checked = true; }
  if (id === 'cord') { show.cord = true; $('#tCord').checked = true; }
  if (id.startsWith('D_')) { show.discs = true; $('#tDiscs').checked = true; }
  if (Object.keys(show).length) scene.set({ show });
}

// ---------- panel de detalle ----------
function renderDetail() {
  const el = $('#detail'); const id = app.sel;
  $('#rightTitle').textContent = t('detail');
  if (!id) {
    el.innerHTML = `<div class="welcome"><h3>${esc(t('welcomeT'))}</h3><p>${esc(t('welcomeP'))}</p>
      <div class="stats"><div class="stat"><b>33</b><span>${esc(t('sVert'))}</span></div><div class="stat"><b>23</b><span>${esc(t('sDisc'))}</span></div><div class="stat"><b>31</b><span>${esc(t('sNerve'))}</span></div><div class="stat"><b>5</b><span>${esc(t('sReg'))}</span></div></div>
      <h4>${esc(t('navAtlas'))}</h4><ol>${t('welcomeSteps').map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      ${Object.values(REGIONS).map(r => `<p class="reg"><span class="chip"><i style="background:${r.color}"></i>${esc(tx(r.name))}</span> ${esc(tx(r.plain))}</p>`).join('')}</div>`;
    return;
  }
  const rk = regionOfId(id); const R = rk && REGIONS[rk];
  const chip = R ? `<span class="chip"><i style="background:${R.color}"></i>${esc(tx(R.name))}</span>` : '';
  const lessons = lessonsWith(id).slice(0, 3).map((l, i) => `<button class="btn${i === 0 ? ' primary' : ''}" data-lesson="${l.id}">${esc(t('seeLesson'))}: ${esc(tx(l.title))}</button>`).join('');
  let h = '';
  if (VMAP[id]) {
    const v = VMAP[id];
    const nerveBtn = (n) => NERVES[n] ? `<button class="linkbtn" data-go="N_${n}">${n}</button>` : esc(n);
    const nerves = id === 'S' ? `<div><dt>${esc(t('tNerves'))}</dt><dd>${['S1','S2','S3','S4','S5'].map(nerveBtn).join(' · ')}</dd></div>`
      : id === 'Co' ? `<div><dt>${esc(t('nerve'))}</dt><dd>${nerveBtn('Co1')}</dd></div>`
      : `<div><dt>${esc(t('nerveAbove'))}</dt><dd>${nerveBtn(v.above)}</dd></div><div><dt>${esc(t('nerveBelow'))}</dt><dd>${nerveBtn(v.below)}</dd></div>`;
    const canParts = !['S', 'Co'].includes(id);
    h = `${chip}<h3>${esc(tx(v.name))}</h3><p class="lead">${esc(tx(v.plain))}</p>
      <dl><div><dt>${esc(t('region'))}</dt><dd>${esc(tx(R.count))}</dd></div><div><dt>${esc(t('curve'))}</dt><dd>${esc(tx(R.curve))}</dd></div>${nerves}</dl>
      <div class="actions">${app.iso === id ? `<button class="btn" data-act="unisolate">${esc(t('showAllBtn'))}</button>` : `<button class="btn" data-act="isolate">${esc(t('isolate'))}</button>`}${canParts ? `<button class="btn" data-act="parts" aria-pressed="${!!app.parts}">${esc(t('parts'))}</button>` : ''}</div>
      <h4>${esc(t('features'))}</h4><ul>${v.features[app.lang].map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      <h4>${esc(t('clinical'))}</h4><ul>${v.clinical[app.lang].map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      ${chartBox(v)}
      ${lessons ? `<div class="actions stack">${lessons}</div>` : ''}`;
  } else if (id.startsWith('D_')) {
    const d = DMAP[id.slice(2)];
    h = `${chip}<h3>${esc(nameOf(id))}</h3><p class="lead">${esc(t('discPlain'))}</p>
      <dl><div><dt>${esc(t('rootComp'))}</dt><dd>${d.root ? `<button class="linkbtn" data-go="N_${d.root}">${d.root}</button>` : esc(t('rootThoracic'))}</dd></div>
      ${d.freq ? `<div><dt>${esc(t('clinical'))}</dt><dd>${esc(tx(d.freq))}</dd></div>` : ''}</dl>
      <div class="actions">${app.iso === id ? `<button class="btn" data-act="unisolate">${esc(t('showAllBtn'))}</button>` : `<button class="btn" data-act="isolate">${esc(t('isolate'))}</button>`}<button class="btn primary" data-lesson="disco">${esc(t('seeLesson'))}: ${esc(tx(LESSONS.find(l => l.id === 'disco').title))}</button></div>
      <div class="diabox">${lessonDiagram('disc', d.freq && d.root ? 'hernia' : 'normal', app.lang, t)}</div>`;
  } else if (id.startsWith('N_')) {
    const n = id.slice(2), N = NERVES[n];
    const row = (k, v) => v ? `<div><dt>${esc(t(k))}</dt><dd>${esc(tx(v))}</dd></div>` : '';
    h = `${chip}<h3>${esc(nameOf(id))}</h3>
      <dl><div><dt>${esc(t('exits'))}</dt><dd>${esc(exitText(n))}</dd></div>${row('derm', N.derm)}${row('keyPoint', N.key)}${row('myo', N.myo)}${row('reflex', N.reflex)}${row('auto', N.auto)}</dl>
      ${N.key ? `<div class="diabox">${dermFigure({ lang: app.lang, hl: [n], t, single: true })}</div>` : ''}
      <div class="actions"><button class="btn" data-mapseg="${n}">${esc(t('seeMap'))}</button>${DERM_ORDER.includes(n) || n === 'S5' ? `<button class="btn" data-mapderm="${n === 'S5' ? 'S4' : n}">${esc(t('seeDerm'))}</button>` : ''}${MYO_ROOTS.includes(n) ? `<button class="btn" data-mapmyo="${n}">${esc(t('seeMyo'))}</button>` : ''}</div>
      ${lessons ? `<div class="actions stack">${lessons}</div>` : ''}`;
  } else if (id === 'cord') {
    h = `<span class="chip"><i style="background:var(--region-medula)"></i>${esc(t('cord'))}</span><h3>${esc(t('cordTitle'))}</h3><p class="lead">${esc(t('cordPlain'))}</p>
      <ul style="margin-top:12px">${t('cordFacts').map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      <div class="actions"><button class="btn primary" data-lesson="medula">${esc(t('seeLesson'))}: ${esc(tx(LESSONS.find(l => l.id === 'medula').title))}</button></div>`;
  }
  el.innerHTML = h;
}
function chartBox(v) {
  if (!v.chart) return '';
  return `<div class="chartbox"><h4><svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/></svg>${esc(t('chartTitle'))}</h4>
    <dl><div><dt>${esc(t('chartArea'))}</dt><dd>${esc(tx(v.chart.area))}</dd></div><div><dt>${esc(t('chartSym'))}</dt><dd>${esc(tx(v.chart.sympt))}</dd></div></dl>
    <p class="note">${esc(t('chartNote'))}</p>
    <div class="actions" style="margin-top:8px"><button class="btn" data-mapchart="${v.id}">${esc(t('seeMap'))}</button></div></div>`;
}
$('#detail').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) { ensureVisible(b.dataset.go); select(b.dataset.go, { focus: true }); }
  if (b.dataset.lesson) openLesson(b.dataset.lesson, 0);
  if (b.dataset.mapseg) { app.map = { mode: 'anat', sel: { type: 'level', id: b.dataset.mapseg } }; setView('map'); }
  if (b.dataset.mapmyo) { app.map = { mode: 'myo', sel: { type: 'level', id: b.dataset.mapmyo } }; setView('map'); }
  if (b.dataset.mapderm) { app.map = { mode: 'derm', sel: { type: 'level', id: b.dataset.mapderm } }; setView('map'); }
  if (b.dataset.mapchart) { app.map = { mode: 'chart', sel: { type: 'level', id: b.dataset.mapchart } }; setView('map'); }
  if (b.dataset.act === 'isolate') { app.iso = app.sel; app.parts = false; scene.set({ iso: app.iso, parts: false, explode: 0 }); $('#tExplode').value = 0; scene.view(app.sel.startsWith('D_') ? 'top' : 'oblique', app.iso); renderDetail(); }
  if (b.dataset.act === 'unisolate') { app.iso = null; app.parts = false; scene.set({ iso: null, parts: false }); scene.view('oblique', app.sel); renderDetail(); }
  if (b.dataset.act === 'parts') {
    app.parts = !app.parts; if (app.parts && app.iso !== app.sel) { app.iso = app.sel; scene.view('oblique', app.sel); }
    scene.set({ iso: app.iso, parts: app.parts }); renderDetail();
  }
});

// ---------- controles del visor ----------
$('#camViews').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) scene.view(b.dataset.v, app.iso || (app.view === 'lessons' ? curStep()?.state.focus : null)); });
$('#colorModes').addEventListener('click', e => {
  const b = e.target.closest('[data-m]'); if (!b) return;
  $$('#colorModes button').forEach(x => x.setAttribute('aria-pressed', x === b)); scene.set({ color: b.dataset.m });
});
const toggles = { tNerves: 'nerves', tCord: 'cord', tDiscs: 'discs', tRibs: 'ribs', tCtx: 'ctx' };
Object.entries(toggles).forEach(([elId, k]) => $('#' + elId).addEventListener('change', e => scene.set({ show: { [k]: e.target.checked } })));
$('#tBone').addEventListener('input', e => scene.set({ boneOpacity: e.target.value / 100 }));
$('#tExplode').addEventListener('input', e => { if (app.iso) { app.iso = null; app.parts = false; renderDetail(); } scene.set({ explode: e.target.value / 100, iso: null, parts: false }); });
$('#tExplode').addEventListener('change', () => scene.view(scene.lastView || 'oblique', app.sel));
$('#tRotate').addEventListener('change', e => scene.setAutoRotate(e.target.checked));
function syncControls() {
  const s = scene.state;
  $('#tNerves').checked = s.show.nerves; $('#tCord').checked = s.show.cord; $('#tDiscs').checked = s.show.discs; $('#tRibs').checked = s.show.ribs; $('#tCtx').checked = s.show.ctx;
  $('#tBone').value = Math.round(s.boneOpacity * 100); $('#tExplode').value = Math.round(s.explode * 100);
  $$('#colorModes button').forEach(x => x.setAttribute('aria-pressed', x.dataset.m === s.color));
}

// ---------- desafío ----------
const CHAL_POOL = [...VERTEBRAE.map(v => v.id), 'D_C5-C6', 'D_L4-L5', 'D_L5-S1', 'N_C6', 'N_C7', 'N_L4', 'N_L5', 'N_S1', 'cord'];
function startChal() {
  app.chal = { score: 0, total: 0, target: null, last: null };
  $('#chalBtn').setAttribute('aria-pressed', 'true'); $('#chalBtn').textContent = t('challengeStop');
  app.iso = null; app.parts = false; app.sel = null; showLabel(null);
  scene.set({ iso: null, parts: false, sel: [], primary: null, explode: 0, show: { nerves: true, cord: true, discs: true }, boneOpacity: 1 });
  syncControls(); scene.view('oblique'); renderList(); renderDetail(); nextChal();
}
function nextChal() {
  scene.set({ target: null });
  let id; do { id = CHAL_POOL[Math.floor(Math.random() * CHAL_POOL.length)]; } while (id === app.chal.target);
  app.chal.target = id; scene.set({ sel: [], primary: null });
  banner(`<span>${esc(t('find'))}:</span> <b>${esc(nameOf(id))}</b> <span class="sc">${esc(t('score'))}: ${app.chal.score}/${app.chal.total}</span> <button data-ch="stop">${esc(t('stop'))}</button>`);
}
function chalAnswer(id) {
  if (!id || !app.chal.target) return;
  const ok = id === app.chal.target; app.chal.total++; if (ok) app.chal.score++;
  const target = app.chal.target; app.chal.target = null;
  scene.set({ sel: [target], primary: null, target, dim: false });
  const ORD = [...VERTEBRAE.map(v => v.id)];
  const ia = ORD.indexOf(id.replace(/^D_|^N_/, '').split('-')[0]), ib = ORD.indexOf(target.replace(/^D_|^N_/, '').split('-')[0]);
  const dir = ia < 0 || ib < 0 || ia === ib ? t('elsewhere') : ib > ia ? t('down') : t('up');
  const ICK = '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>', IX = '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  banner(`${ok ? `<span class="ok">${ICK}${esc(t('correct'))}</span> <b>${esc(nameOf(target))}</b>` : `<span class="no">${IX}${esc(t('wrongIs')(nameOf(id), nameOf(target), dir))}</span>`} <span class="sc">${esc(t('score'))}: ${app.chal.score}/${app.chal.total}</span> <button class="primary" data-ch="next">${esc(t('next'))}</button> <button data-ch="stop">${esc(t('stop'))}</button>`);
}
function stopChal() { app.chal = null; $('#chalBtn').setAttribute('aria-pressed', 'false'); $('#chalBtn').textContent = t('challenge'); banner(''); scene.set({ sel: [], primary: null, target: null }); renderDetail(); }
function banner(html) { const b = $('#abanner'); b.innerHTML = html; b.style.display = html ? 'flex' : 'none'; }
$('#abanner').addEventListener('click', e => { const b = e.target.closest('[data-ch]'); if (!b) return; b.dataset.ch === 'next' ? nextChal() : stopChal(); });
$('#chalBtn').addEventListener('click', () => app.chal ? stopChal() : startChal());

// ---------- lecciones ----------
function renderLessonList() {
  let h = '', n = 0;
  Object.entries(LESSON_GROUPS).forEach(([g, gl]) => {
    h += `<li class="lgroup">${esc(tx(gl))}</li>`;
    LESSONS.filter(l => l.group === g).forEach(l => {
      n++; const cur = app.lesson && app.lesson.id === l.id;
      h += `<li><button class="lesson-btn${cur ? ' cur' : ''}" data-l="${l.id}"><span class="n">${String(n).padStart(2, '0')}</span><span><b>${esc(tx(l.title))}</b><small>${esc(tx(l.sub))}</small></span></button>`;
      if (cur) h += `<ol class="lsteps">${l.steps.map((s, i) => `<li class="${i < app.step ? 'done' : ''}${i === app.step ? ' cur' : ''}" data-s="${i}"><span class="sn">${i + 1}</span><span>${esc(tx(s.title))}</span></li>`).join('')}</ol>`;
      h += '</li>';
    });
  });
  $('#lessonList').innerHTML = h;
}
$('#lessonList').addEventListener('click', e => {
  const s = e.target.closest('[data-s]'); if (s) { goStep(+s.dataset.s); return; }
  const b = e.target.closest('[data-l]'); if (b) openLesson(b.dataset.l, 0);
});
const curStep = () => app.lesson && app.lesson.steps[app.step];
function openLesson(id, step = 0) {
  app.lesson = LESSONS.find(l => l.id === id) || LESSONS[0]; app.step = Math.min(step, app.lesson.steps.length - 1);
  if (app.view !== 'lessons') setView('lessons', true);
  applyStep();
}
function goStep(i) { if (!app.lesson) return; app.step = Math.max(0, Math.min(app.lesson.steps.length - 1, i)); applyStep(); }
function applyStep() {
  const s = curStep(); const st = s.state;
  const show = { ribs: false, ctx: true, nerves: false, cord: false, discs: true, ...(st.show || {}) };
  if ((st.sel || []).some(x => x.startsWith('N_'))) show.nerves = true;
  if ((st.sel || []).includes('cord')) show.cord = true;
  scene.set({ color: st.color || 'natural', show, sel: st.sel || [], primary: null, dim: !!(st.sel && st.sel.length), iso: st.iso || null, parts: st.parts || false, explode: st.explode || 0, ghost: !!st.ghost, boneOpacity: 1 });
  scene.view(st.cam || 'oblique', st.iso || st.focus || null);
  app.sel = null; showLabel(st.sel && st.sel.length === 1 ? st.sel[0] : null);
  syncControls();
  renderLessonList(); renderStepCard(); renderPresentCap(); updateHash();
}
function renderStepCard() {
  const l = app.lesson, s = curStep(); const n = l.steps.length;
  $('#rightTitle').textContent = t('step');
  const dia = s.state.dia ? (s.state.dia[0] === 'derm'
    ? dermFigure({ lang: app.lang, hl: { all: Object.keys(NERVES), arm: ['C5','C6','C7','C8','T1'], trunk: ['T4','T10'], leg: ['L1','L2','L3','L4','L5','S1'] }[s.state.dia[1]] || [], t })
    : lessonDiagram(s.state.dia[0], s.state.dia[1], app.lang, t)) : '';
  $('#detail').innerHTML = `<div class="stepk"><span>${esc(tx(l.title))}</span><span>${esc(t('stepOf')(app.step + 1, n))}</span></div>
    <div class="steph">${esc(tx(s.title))}</div><p class="steptext">${esc(tx(s.text))}</p>
    <div class="progress"><i style="width:${(app.step + 1) / n * 100}%"></i></div>
    ${dia ? `<div class="diabox">${dia}</div>` : ''}
    ${s.state.link === 'map' ? `<div class="actions"><button class="btn" data-openmap>${esc(t('openMap'))}</button></div>` : ''}`;
  $('#stepDots').innerHTML = l.steps.map((_, i) => `<button class="${i === app.step ? 'on' : ''}" data-dot="${i}" aria-label="${esc(t('aStep'))} ${i + 1}"${i === app.step ? ' aria-current="step"' : ''}></button>`).join('');
  $('#prevStep').disabled = app.step === 0; $('#nextStep').disabled = app.step === n - 1;
}
$('#detail').addEventListener('click', e => { if (e.target.closest('[data-openmap]')) { app.map = { mode: 'anat', sel: null }; setView('map'); } });
$('#stepDots').addEventListener('click', e => { const b = e.target.closest('[data-dot]'); if (b) goStep(+b.dataset.dot); });
$('#prevStep').addEventListener('click', () => { stopPlay(); goStep(app.step - 1); });
$('#nextStep').addEventListener('click', () => { stopPlay(); goStep(app.step + 1); });
$('#playBtn').addEventListener('click', () => app.playing ? stopPlay() : startPlay());
function startPlay() {
  app.playing = true; setPlayBtn();
  if (app.step === app.lesson.steps.length - 1) goStep(0);
  app.timer = setInterval(() => { if (app.step >= app.lesson.steps.length - 1) return stopPlay(); goStep(app.step + 1); }, 9000);
}
function stopPlay() { app.playing = false; clearInterval(app.timer); setPlayBtn(); }
function setPlayBtn() {
  $('#playIcon').innerHTML = app.playing ? '<path d="M8 5v14M16 5v14"/>' : '<path d="M8 5l11 7-11 7z"/>';
  $('#playBtn span').textContent = app.playing ? t('pause') : t('play');
}

// ---------- mapa de inervación ----------
function renderMap() {
  const m = app.map;
  $$('#mapModes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mm === m.mode));
  $('#mapIntro').textContent = t({ anat: 'mapIntroAnat', chart: 'mapIntroChart', derm: 'mapIntroDerm', myo: 'mapIntroMyo' }[m.mode]);
  $('#olistTitle').textContent = t({ derm: 'dermList', myo: 'myoRoots' }[m.mode] || 'organsList');
  if (m.mode === 'myo') {
    $('#mapLegend').innerHTML = ['cervical', 'thoracic', 'lumbar', 'sacral'].map(r => `<span><i class="swd" style="background:${REGIONS[r].color}"></i>${esc(tx(REGIONS[r].name))}</span>`).join('');
    const s = m.sel || {};
    const roots = MYO_ROOTS.map(id => `<li><button data-level="${id}" class="${s.type === 'level' && s.id === id ? 'sel' : ''}" aria-pressed="${s.type === 'level' && s.id === id}"><i class="swd" style="background:${REGIONS[nerveRegion(id)].color}"></i>${esc(id)}<small>${esc(KEY_MUS[id] ? tx(MUS[KEY_MUS[id]].name) : rootMuscles(id).slice(0, 2).map(x => tx(x.name)).join(', ') || '—')}</small></button></li>`).join('');
    const mus = [...MUSCLES].sort((a, b) => tx(a.name).localeCompare(tx(b.name))).map(x => `<li><button data-muscle="${x.id}" class="${selIds(s).includes(x.id) ? 'sel' : ''}" aria-pressed="${selIds(s).includes(x.id)}">${esc(tx(x.name))}<small>${esc(x.roots.length > 4 ? x.roots[0] + '–' + x.roots[x.roots.length - 1] : x.roots.join(' '))}</small></button></li>`).join('');
    $('#olist').innerHTML = roots + `<li class="lh" aria-hidden="true">${esc(t('myoMuscles'))}</li>` + mus;
    setStage(musMap({ sel: m.sel, t, lang: app.lang }));
    renderMapDetail(); return;
  }
  if (m.mode === 'derm') {
    $('#mapLegend').innerHTML = ['cervical', 'thoracic', 'lumbar', 'sacral'].map(r => `<span><i class="swd" style="background:${REGIONS[r].color}"></i>${esc(tx(REGIONS[r].name))}</span>`).join('') + `<span><i class="swd" style="background:var(--region-nervio)"></i>${esc(t('trig'))}</span>`;
    const cur = m.sel && m.sel.id;
    $('#olist').innerHTML = DERM_ORDER.map(id => `<li><button data-level="${id}" class="${cur === id ? 'sel' : ''}" aria-pressed="${cur === id}"><i class="swd" style="background:${dermColor(id)}"></i>${esc(dermName(id))}<small>${esc(id[0] === 'V' ? t('trig') : tx(NERVES[id].derm))}</small></button></li>`).join('');
    setStage(dermMap({ sel: cur, t }));
    renderMapDetail(); return;
  }
  const sw = (cls, col = 'var(--ink)') => `<svg viewBox="0 0 34 8"><path class="lk on ${cls}" d="M1 4 H33" style="--lc:${col};opacity:1"/></svg>`;
  $('#mapLegend').innerHTML = m.mode === 'anat'
    ? `<span>${sw('symp')}${esc(t('legSymp'))}</span><span>${sw('para')}${esc(t('legPara'))}</span><span>${sw('soma')}${esc(t('legSoma'))}</span>`
    : `<span>${sw('chart', 'var(--region-lumbar)')}${esc(t('legChart'))}</span>`;
  const inChart = (id) => Object.values(CHART_LINKS).some(a => a.includes(id));
  $('#olist').innerHTML = ORGANS.filter(o => m.mode === 'anat' || inChart(o.id)).map(o => {
    const segs = m.mode === 'anat' ? segRange(o) : Object.entries(CHART_LINKS).filter(([, a]) => a.includes(o.id)).map(([k]) => k).join(', ');
    return `<li><button data-organ="${o.id}" class="${m.sel && m.sel.type === 'organ' && m.sel.id === o.id ? 'sel' : ''}">${esc(tx(o.name))}<small>${esc(segs)}</small></button></li>`;
  }).join('');
  setStage(organMap({ lang: app.lang, mode: m.mode, sel: m.sel, t }));
  renderMapDetail();
}
function segRange(o) {
  const a = o.symp && o.symp.length ? (o.symp.length > 1 ? `${o.symp[0]}–${o.symp[o.symp.length - 1]}` : o.symp[0]) : '';
  const b = o.soma && o.soma.length && !a ? `${o.soma[0]}–${o.soma[o.soma.length - 1]}` : '';
  return a || b;
}
function renderMapDetail() {
  const m = app.map, el = $('#mapDetail');
  if (m.mode === 'derm') { el.innerHTML = dermDetail(m.sel && m.sel.id); return; }
  if (m.mode === 'myo') { el.innerHTML = myoDetail(m.sel); return; }
  if (!m.sel) { el.innerHTML = `<p class="empty">${esc(t('pickMap'))}</p>${m.mode === 'chart' ? `<div class="chartbox"><p class="note" style="margin:0!important">${esc(t('chartNote'))}</p></div>` : ''}`; return; }
  const segChips = (arr) => `<div class="segs">${arr.map(s => `<b>${esc(s)}</b>`).join('')}</div>`;
  if (m.sel.type === 'organ') {
    const o = OMAP[m.sel.id];
    let h = `<span class="chip">${esc(t(o.kind === 'visceral' ? 'auto' : 'somaT'))}</span><h3>${esc(tx(o.name))}</h3>`;
    if (m.mode === 'anat') {
      h += '<dl>';
      if (o.symp && o.symp.length) h += `<div><dt>${esc(t('sympT'))}</dt><dd>${segChips(o.symp)}</dd></div>`;
      if (o.para) h += `<div><dt>${esc(t('paraT'))}</dt><dd>${esc(tx(o.para.label))}</dd></div>`;
      if (o.soma && o.soma.length) h += `<div><dt>${esc(t('somaT'))}</dt><dd>${segChips(o.soma)}</dd></div>`;
      h += `<div><dt>${esc(t('effect'))}</dt><dd>${esc(tx(o.effect))}</dd></div>`;
      if (o.referred) h += `<div><dt>${esc(t('referred'))}</dt><dd>${esc(tx(o.referred))}</dd></div>`;
      h += '</dl>';
    } else {
      const lv = Object.entries(CHART_LINKS).filter(([, a]) => a.includes(o.id)).map(([k]) => k);
      h += `<dl><div><dt>${esc(t('chartTitle'))}</dt><dd>${segChips(lv)}</dd></div>${lv.map(k => VMAP[k] ? `<div><dt>${esc(tx(VMAP[k].name))}</dt><dd>${esc(tx(VMAP[k].chart.area))}<br><span style="color:var(--ink-muted)">${esc(tx(VMAP[k].chart.sympt))}</span></dd></div>` : '').join('')}</dl>
        <div class="chartbox"><p class="note" style="margin:0!important">${esc(t('chartNote'))}</p></div>`;
    }
    el.innerHTML = h; return;
  }
  const lv = m.sel.id;
  if (m.mode === 'chart') {
    const v = VMAP[lv];
    el.innerHTML = `<span class="chip"><i style="background:${REGIONS[v.region].color}"></i>${esc(tx(REGIONS[v.region].name))}</span><h3>${esc(tx(v.name))}</h3>
      <dl><div><dt>${esc(t('chartArea'))}</dt><dd>${esc(tx(v.chart.area))}</dd></div><div><dt>${esc(t('chartSym'))}</dt><dd>${esc(tx(v.chart.sympt))}</dd></div></dl>
      <div class="chartbox"><p class="note" style="margin:0!important">${esc(t('chartNote'))}</p></div>
      <div class="actions"><button class="btn" data-atlas="${lv}">${esc(t('navAtlas'))}: ${esc(tx(v.name))}</button></div>`;
    return;
  }
  if (lv === 'CN') {
    const os = ORGANS.filter(o => o.para && o.para.cn);
    el.innerHTML = `<h3>${esc(t('cnChip'))}</h3><p class="lead">${esc(app.lang === 'es' ? 'El nervio vago y otros pares craneales salen del tronco encefálico, no de la columna. Llevan la mayor parte del parasimpático de los órganos del tórax y del abdomen.' : 'The vagus and other cranial nerves leave the brainstem, not the spine. They carry most of the parasympathetic supply to the chest and abdominal organs.')}</p>
      <h4>${esc(t('levelOrgans'))}</h4><ul>${os.map(o => `<li>${esc(tx(o.name))}</li>`).join('')}</ul>`;
    return;
  }
  const N = NERVES[lv]; const os = ORGANS.filter(o => (o.symp || []).includes(lv) || (o.para && o.para.segs.includes(lv)) || (o.soma || []).includes(lv));
  el.innerHTML = `<span class="chip"><i style="background:${REGIONS[nerveRegion(lv)].color}"></i>${esc(tx(REGIONS[nerveRegion(lv)].name))}</span><h3>${esc(t('nerve'))} ${lv}</h3>
    <h4>${esc(t('anatSays'))}</h4><ul>${os.length ? os.map(o => `<li><b>${esc(tx(o.name))}</b> · ${esc(t((o.symp || []).includes(lv) ? 'sympT' : (o.para && o.para.segs.includes(lv)) ? 'paraT' : 'somaT'))}</li>`).join('') : `<li>${esc(t('none'))}</li>`}</ul>
    <dl>${N.derm ? `<div><dt>${esc(t('derm'))}</dt><dd>${esc(tx(N.derm))}</dd></div>` : ''}${N.myo ? `<div><dt>${esc(t('myo'))}</dt><dd>${esc(tx(N.myo))}</dd></div>` : ''}</dl>
    <div class="actions"><button class="btn" data-atlas="N_${lv}">${esc(t('navAtlas'))}: ${esc(t('nerve'))} ${lv}</button></div>`;
}
const MYO_ROOTS = ['C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4'];
const KEY_MUS = { C5: 'biceps', C6: 'ecrl', C7: 'triceps', C8: 'fds', T1: 'adm', L2: 'iliopsoas', L3: 'quads', L4: 'tibant', L5: 'ehl', S1: 'gastroc' };
const rootMuscles = (id) => MUSCLES.filter(x => x.roots.includes(id)).map(x => ({ ...x, main: x.primary.includes(id) || (!x.primary.length) })).sort((a, b) => b.main - a.main);
const IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const selIds = (sel) => sel && sel.type === 'muscle' ? (sel.ids || [sel.id]) : [];
const multiHint = () => `<p class="muted mhint">${esc(t('multiHint').replace('{k}', IS_MAC ? '⌘' : 'Ctrl'))}</p>`;
function myoMulti(ids) {
  const ms = ids.map(id => MUS[id]);
  const union = MYO_ROOTS.filter(r => ms.some(x => x.roots.includes(r)));
  const shared = union.filter(r => ms.every(x => x.roots.includes(r)));
  const X = `<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.6"/></svg>`;
  return `<span class="chip">${esc(t('myoMuscles'))}</span><h3>${esc(t('nMuscles').replace('{n}', ids.length))}</h3>
    <h4 class="sub">${esc(t('shared'))}</h4>
    ${shared.length ? `<div class="segs">${shared.map(r => `<b class="p" data-level="${r}" role="button" tabindex="0">${esc(r)}</b>`).join('')}</div><p class="muted">${esc(t('sharedNote'))}</p>` : `<p class="muted">${esc(t('noShared'))}</p>`}
    <dl class="mmulti">${ms.map(x => `<div><dt><button class="linkbtn" data-muscle="${x.id}">${esc(tx(x.name))}</button></dt><dd><div class="segs">${x.roots.map(r => `<b class="${shared.includes(r) ? 'p' : ''}" data-level="${r}" role="button" tabindex="0">${esc(r)}</b>`).join('')}</div><small class="muted">${esc(tx(x.nerve))}</small></dd><button class="mrm" data-unmuscle="${x.id}" aria-label="${esc(t('removeMus'))}: ${esc(tx(x.name))}" title="${esc(t('removeMus'))}">${X}</button></div>`).join('')}</dl>
    <h4 class="sub">${esc(t('byRoot'))}</h4>
    <dl>${union.map(r => `<div><dt><b class="segs1" data-level="${r}" role="button" tabindex="0">${esc(r)}</b></dt><dd>${ms.filter(x => x.roots.includes(r)).map(x => esc(tx(x.name))).join(' · ')}</dd></div>`).join('')}</dl>
    <div class="diabox">${musFigure({ sel: { type: 'muscle', id: ids[ids.length - 1], ids }, t, lang: app.lang })}</div>${multiHint()}`;
}
function myoDetail(sel) {
  const note = `<div class="chartbox"><p class="note" style="margin:0!important">${esc(t('myoNote'))}</p></div>`;
  if (!sel) return `<p class="empty">${esc(t('pickMyo'))}</p>${multiHint()}${note}`;
  if (selIds(sel).length > 1) return myoMulti(selIds(sel));
  if (sel.type === 'level') {
    const id = sel.id, r = nerveRegion(id), N = NERVES[id], col = REGIONS[r].color, list = rootMuscles(id);
    const km = KEY_MUS[id] && MUS[KEY_MUS[id]];
    return `<span class="chip"><i style="background:${col}"></i>${esc(tx(REGIONS[r].name))}</span><h3>${esc(t('myoTitle'))} ${esc(id)}</h3>
      <dl>${N && N.myo ? `<div><dt>${esc(t('myo'))}</dt><dd>${esc(tx(N.myo))}</dd></div>` : ''}${km ? `<div><dt>${esc(t('keyMuscle'))}</dt><dd>${esc(tx(km.test))}</dd></div>` : ''}${N && N.reflex ? `<div><dt>${esc(t('reflex'))}</dt><dd>${esc(tx(N.reflex))}</dd></div>` : ''}</dl>
      ${list.length ? `<h4 class="sub">${esc(t('musSee'))}</h4><ul class="mlist" style="--mc:${col}">${list.map(x => `<li><button data-muscle="${x.id}" class="${x.main ? 'p' : ''}">${esc(tx(x.name))}</button></li>`).join('')}</ul>
      <div class="diabox">${musFigure({ sel, t, lang: app.lang })}</div>` : `<p class="lead">${esc(t('noVisible'))}</p>`}${note}
      <div class="actions"><button class="btn" data-atlas="N_${id}">${esc(t('navAtlas'))}: ${esc(t('nerve'))} ${esc(id)}</button>${DERM_ORDER.includes(id) ? `<button class="btn" data-mapderm="${id}">${esc(t('seeDerm'))}</button>` : ''}</div>`;
  }
  const x = MUS[sel.id];
  return `<span class="chip">${esc(t('myoMuscles'))}</span><h3>${esc(tx(x.name))}</h3>
    <dl><div><dt>${esc(t('roots'))}</dt><dd><div class="segs">${x.roots.map(r => `<b class="${x.primary.includes(r) ? 'p' : ''}" data-level="${r}" role="button" tabindex="0">${esc(r)}</b>`).join('')}</div>${x.primary.length ? `<small class="muted">${esc(t('mainRoots'))}</small>` : ''}</dd></div>
    <div><dt>${esc(t('pNerve'))}</dt><dd>${esc(tx(x.nerve))}</dd></div><div><dt>${esc(t('action'))}</dt><dd>${esc(tx(x.action))}</dd></div><div><dt>${esc(t('test'))}</dt><dd>${esc(tx(x.test))}</dd></div></dl>
    <div class="diabox">${musFigure({ sel, t, lang: app.lang })}</div>${multiHint()}`;
}
const TRIG = {
  V1: [L2('Oftálmico (V1)', 'Ophthalmic (V1)'), L2('Frente, párpado superior, cuero cabelludo de adelante y dorso de la nariz', 'Forehead, upper eyelid, front of the scalp and bridge of the nose')],
  V2: [L2('Maxilar (V2)', 'Maxillary (V2)'), L2('Mejilla, párpado inferior, labio superior y costado de la nariz', 'Cheek, lower eyelid, upper lip and side of the nose')],
  V3: [L2('Mandibular (V3)', 'Mandibular (V3)'), L2('Mentón, labio inferior, mandíbula y parte de la sien (no el ángulo de la mandíbula, que es C2–C3)', 'Chin, lower lip, jaw and part of the temple (not the angle of the jaw, which is C2–C3)')]
};
function L2(es, en) { return { es, en }; }
function dermDetail(id) {
  const note = `<div class="chartbox"><p class="note" style="margin:0!important">${esc(t('dermNote'))}</p></div>`;
  if (!id) return `<p class="empty">${esc(t('pickDerm'))}</p>${note}`;
  if (id[0] === 'V') {
    const [nm, area] = TRIG[id];
    return `<span class="chip"><i style="background:var(--region-nervio)"></i>${esc(t('trig'))}</span><h3>${esc(tx(nm))}</h3>
      <dl><div><dt>${esc(t('derm'))}</dt><dd>${esc(tx(area))}</dd></div></dl><p class="lead">${esc(t('trigNote'))}</p>`;
  }
  const N = NERVES[id], r = nerveRegion(id);
  return `<span class="chip"><i style="background:${REGIONS[r].color}"></i>${esc(tx(REGIONS[r].name))}</span><h3>${esc(t('dermTitle'))} ${esc(dermName(id))}</h3>
    <dl>${N.derm ? `<div><dt>${esc(t('derm'))}</dt><dd>${esc(tx(N.derm))}</dd></div>` : ''}${N.key ? `<div><dt>${esc(t('keyPoint'))}</dt><dd>${esc(tx(N.key))}</dd></div>` : ''}${N.myo ? `<div><dt>${esc(t('myo'))}</dt><dd>${esc(tx(N.myo))}</dd></div>` : ''}${N.reflex ? `<div><dt>${esc(t('reflex'))}</dt><dd>${esc(tx(N.reflex))}</dd></div>` : ''}</dl>
    <div class="diabox">${dermFigure({ lang: app.lang, hl: id === 'S4' ? ['S4', 'S5'] : [id], t, single: true })}</div>${note}
    <div class="actions"><button class="btn" data-atlas="N_${id}">${esc(t('navAtlas'))}: ${esc(t('nerve'))} ${esc(id)}</button><button class="btn" data-mapmyo="${id === 'S4' ? 'S4' : id}">${esc(t('seeMyo'))}</button></div>`;
}
$('#mapModes').addEventListener('click', e => { const b = e.target.closest('[data-mm]'); if (!b) return; Z.k = 1; app.map = { mode: b.dataset.mm, sel: null }; renderMap(); updateHash(); });
function mapPick(e) {
  const lv = e.target.closest('[data-level]'), og = e.target.closest('[data-organ]'), mu = e.target.closest('[data-muscle]');
  let sel = null;
  if (mu) {
    const id = mu.dataset.muscle, cur = selIds(app.map.sel);
    if ((e.metaKey || e.ctrlKey) && app.map.mode === 'myo') {
      const ids = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
      app.map.sel = ids.length ? { type: 'muscle', id: ids[ids.length - 1], ids } : null; renderMap(); return;
    }
    if (cur.length > 1) { app.map.sel = { type: 'muscle', id, ids: [id] }; renderMap(); return; }
    sel = { type: 'muscle', id, ids: [id] };
  }
  else if (lv) sel = { type: 'level', id: lv.dataset.level };
  else if (og) sel = { type: 'organ', id: og.dataset.organ };
  else return;
  if (app.map.sel && app.map.sel.type === sel.type && app.map.sel.id === sel.id) sel = null;
  app.map.sel = sel; renderMap();
}
// ---------- zoom y paneo del mapa ----------
const Z = { k: 1, cx: null, cy: null, max: 6 }; // cx, cy: centro de la vista en unidades del SVG
const ICON_FIT = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
function setStage(html) {
  $('#mapStage').innerHTML = html + `<div class="zoomctl" role="group" aria-label="${esc(t('zoomHint'))}" title="${esc(t('zoomHint'))}">
    <button type="button" data-z="in" aria-label="${esc(t('zoomIn'))}" title="${esc(t('zoomIn'))}">+</button>
    <button type="button" data-z="out" aria-label="${esc(t('zoomOut'))}" title="${esc(t('zoomOut'))}">−</button>
    <button type="button" data-z="fit" aria-label="${esc(t('zoomFit'))}" title="${esc(t('zoomFit'))}">${ICON_FIT}</button></div>`;
  applyZoom();
}
const stageSvg = () => $('#mapStage > svg');
const baseVB = (svg) => (svg.dataset.vb || (svg.dataset.vb = svg.getAttribute('viewBox'))).split(/[ ,]+/).map(Number);
function applyZoom() {
  const svg = stageSvg(); if (!svg) return;
  const [bx, by, bw, bh] = baseVB(svg); Z.k = Math.min(Z.max, Math.max(1, Z.k));
  const w = bw / Z.k, h = bh / Z.k;
  if (Z.cx == null || Z.k === 1) { Z.cx = bx + bw / 2; Z.cy = by + bh / 2; }
  Z.cx = Math.min(bx + bw - w / 2, Math.max(bx + w / 2, Z.cx)); Z.cy = Math.min(by + bh - h / 2, Math.max(by + h / 2, Z.cy));
  svg.setAttribute('viewBox', `${Z.cx - w / 2} ${Z.cy - h / 2} ${w} ${h}`); svg.style.setProperty('--zk', Math.sqrt(Z.k));
  $('#mapStage').classList.toggle('zoomed', Z.k > 1.001);
  const zi = $('#mapStage [data-z=in]'), zo = $('#mapStage [data-z=out]'), zf = $('#mapStage [data-z=fit]');
  if (zi) { zi.disabled = Z.k >= Z.max - 1e-3; zo.disabled = zf.disabled = Z.k <= 1.001; }
}
const toSvg = (inv, cx, cy) => new DOMPoint(cx, cy).matrixTransform(inv);
function zoomAt(f, cx, cy) {
  const svg = stageSvg(); if (!svg) return;
  const inv = svg.getScreenCTM().inverse(); const p = toSvg(inv, cx, cy);
  const k0 = Z.k; Z.k = Math.min(Z.max, Math.max(1, Z.k * f));
  Z.cx = p.x - (p.x - Z.cx) * (k0 / Z.k); Z.cy = p.y - (p.y - Z.cy) * (k0 / Z.k); applyZoom();
}
const ptrs = new Map(); let gest = null, dragged = false;
function gestStart() {
  const svg = stageSvg(); if (!svg) return;
  const pts = [...ptrs.values()]; const mid = pts.reduce((a, q) => [a[0] + q[0] / pts.length, a[1] + q[1] / pts.length], [0, 0]);
  const d = pts.length > 1 ? Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]) : 0;
  const inv = svg.getScreenCTM().inverse();
  gest = { inv, k0: Z.k, x0: Z.cx, y0: Z.cy, d0: d, m0: toSvg(inv, mid[0], mid[1]), c0: mid };
}
$('#mapStage').addEventListener('pointerdown', e => {
  if (e.target.closest('.zoomctl') || !e.target.closest('svg') || (e.pointerType === 'mouse' && e.button !== 0)) return;
  ptrs.set(e.pointerId, [e.clientX, e.clientY]); dragged = false; gestStart();
});
$('#mapStage').addEventListener('pointermove', e => {
  if (!ptrs.has(e.pointerId) || !gest) return;
  ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  const pts = [...ptrs.values()]; const mid = pts.reduce((a, q) => [a[0] + q[0] / pts.length, a[1] + q[1] / pts.length], [0, 0]);
  if (!dragged && Math.hypot(mid[0] - gest.c0[0], mid[1] - gest.c0[1]) < 5 && pts.length < 2) return;
  if (!dragged) { dragged = true; try { e.target.setPointerCapture && $('#mapStage').setPointerCapture(e.pointerId); } catch (_) {} }
  if (pts.length > 1 && window.GestureEvent) return; // Safari: el pellizco lo maneja gesturechange
  let k = gest.k0;
  if (pts.length > 1 && gest.d0) k = Math.min(Z.max, Math.max(1, gest.k0 * Math.hypot(pts[0][0] - pts[1][0], pts[0][1] - pts[1][1]) / gest.d0));
  const pm = toSvg(gest.inv, mid[0], mid[1]);
  Z.k = k; Z.cx = gest.m0.x - (pm.x - gest.x0) * (gest.k0 / k); Z.cy = gest.m0.y - (pm.y - gest.y0) * (gest.k0 / k);
  applyZoom();
});
const ptrEnd = e => { if (!ptrs.delete(e.pointerId)) return; if (ptrs.size) gestStart(); else gest = null; };
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => $('#mapStage').addEventListener(ev, ptrEnd));
$('#mapStage').addEventListener('click', e => { if (dragged) { e.stopImmediatePropagation(); e.preventDefault(); dragged = false; } }, true);
$('#mapStage').addEventListener('wheel', e => {
  if (!stageSvg() || e.target.closest('.zoomctl')) return;
  if (!e.ctrlKey && !e.metaKey && Z.k <= 1.001 && e.deltaY > 0) return; // sin zoom, la rueda hacia abajo sigue bajando la página
  e.preventDefault(); zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), e.clientX, e.clientY);
}, { passive: false });
$('#mapStage').addEventListener('click', e => {
  const b = e.target.closest('[data-z]'); if (!b) return;
  if (b.dataset.z === 'fit') { Z.k = 1; applyZoom(); return; }
  const r = stageSvg().getBoundingClientRect(); zoomAt(b.dataset.z === 'in' ? 1.6 : 1 / 1.6, r.left + r.width / 2, r.top + r.height / 2);
});
// gesto de Safari (iPad/Mac) para pellizcar
let gs0 = 1;
$('#mapStage').addEventListener('gesturestart', e => { e.preventDefault(); gs0 = Z.k; });
$('#mapStage').addEventListener('gesturechange', e => { e.preventDefault(); const k0 = Z.k; zoomAt((gs0 * e.scale) / k0, e.clientX, e.clientY); });
$('#mapStage').addEventListener('click', mapPick);
$('#mapStage').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); mapPick(e); } });
$('#olist').addEventListener('click', mapPick);
$('#mapDetail').addEventListener('click', e => {
  const x = e.target.closest('[data-mapmyo],[data-mapderm]');
  if (x) { app.map = x.dataset.mapmyo ? { mode: 'myo', sel: { type: 'level', id: x.dataset.mapmyo } } : { mode: 'derm', sel: { type: 'level', id: x.dataset.mapderm } }; renderMap(); updateHash(); return; }
  const rm = e.target.closest('[data-unmuscle]');
  if (rm) { const ids = selIds(app.map.sel).filter(x => x !== rm.dataset.unmuscle); app.map.sel = ids.length ? { type: 'muscle', id: ids[ids.length - 1], ids } : null; renderMap(); return; }
  if (app.map.mode === 'myo' && e.target.closest('[data-muscle],[data-level]')) { mapPick(e); if (!(e.metaKey || e.ctrlKey)) $('#mapDetail').scrollTop = 0; }
});
$('#mapDetail').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && app.map.mode === 'myo' && e.target.closest('[data-level]')) { e.preventDefault(); mapPick(e); } });
$('#mapDetail').addEventListener('click', e => { const b = e.target.closest('[data-atlas]'); if (!b) return; setView('atlas'); ensureVisible(b.dataset.atlas); select(b.dataset.atlas, { focus: true }); });

// ---------- repaso ----------
function renderQuiz() {
  const answered = Object.keys(app.quiz).length, right = Object.entries(app.quiz).filter(([i, a]) => QUIZ[i].a === a).length;
  $('#score').textContent = t('quizScore')(right, answered) + ` · ${answered}/${QUIZ.length}`;
  $('#qgrid').innerHTML = QUIZ.map((q, i) => {
    const a = app.quiz[i];
    return `<div class="q"><h3>${i + 1}. ${esc(tx(q.q))}</h3>${q.o.map((o, j) => {
      const cls = a == null ? '' : j === q.a ? ' right' : j === a ? ' wrong' : '';
      return `<button class="opt${cls}" data-q="${i}" data-o="${j}" ${a != null ? 'disabled' : ''}>${esc(tx(o))}</button>`;
    }).join('')}${a != null ? `<div class="verdict ${a === q.a ? 'ok' : 'no'}">${a === q.a ? '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>' + esc(t('right')) : '<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>' + esc(t('notThis'))}</div><div class="why">${esc(tx(q.why))}</div>` : ''}</div>`;
  }).join('');
}
$('#qgrid').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; app.quiz[b.dataset.q] = +b.dataset.o; renderQuiz(); });
$('#resetQuiz').addEventListener('click', () => { app.quiz = {}; renderQuiz(); });
$('#goChal').addEventListener('click', () => { setView('atlas'); startChal(); });

// ---------- vistas ----------
// ---------- paneles laterales colapsables ----------
const CHEV = (d) => `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="${d === 'l' ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'}" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const PANELS = { l: $$('#leftCol, #viewMap .lcol'), r: $$('#rightCol, #viewMap .rcol') };
function setupPanels() {
  for (const side of ['l', 'r']) PANELS[side].forEach(aside => {
    aside.querySelectorAll('.ph-head').forEach(h => h.insertAdjacentHTML('beforeend', `<button type="button" class="pcollapse" data-panel="${side}" aria-expanded="true">${CHEV(side)}</button>`));
    aside.insertAdjacentHTML('afterbegin', `<button type="button" class="prail" data-panel="${side}" aria-expanded="false">${CHEV(side === 'l' ? 'r' : 'l')}<span></span></button>`);
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('.pcollapse,.prail'); if (!b) return;
    const side = b.dataset.panel, open = b.classList.contains('prail');
    document.body.classList.toggle('collapse-' + side, !open); store.set('se-collapse-' + side, open ? '0' : '1');
    updateRails();
    const aside = b.closest('aside');
    requestAnimationFrame(() => { const f = open ? [...aside.querySelectorAll('.pcollapse')].find(x => !x.closest('[hidden]')) : aside.querySelector('.prail'); if (f) f.focus(); });
  });
  ['l', 'r'].forEach(side => document.body.classList.toggle('collapse-' + side, store.get('se-collapse-' + side, '0') === '1'));
}
function updateRails() {
  for (const side of ['l', 'r']) PANELS[side].forEach(aside => {
    const h = [...aside.querySelectorAll('.ph-head h2')].find(x => !x.closest('[hidden]')) || aside.querySelector('.ph-head h2');
    const name = h ? h.textContent : '';
    const rail = aside.querySelector('.prail'); rail.querySelector('span').textContent = name;
    rail.setAttribute('aria-label', `${t('showPanel')}: ${name}`); rail.title = t('showPanel');
    aside.querySelectorAll('.pcollapse').forEach(b => { b.setAttribute('aria-label', `${t('hidePanel')}: ${name}`); b.title = t('hidePanel'); });
  });
}
setupPanels();
function setView(v, silent) {
  if (app.chal && v !== 'atlas') stopChal();
  if (v !== 'lessons') stopPlay();
  app.view = v; document.body.dataset.view = v;
  $$('#views [data-view]').forEach(b => b.setAttribute('aria-selected', b.dataset.view === v));
  $('#layout3d').hidden = !(v === 'atlas' || v === 'lessons');
  $('#viewMap').hidden = v !== 'map'; $('#viewQuiz').hidden = v !== 'quiz';
  $('#atlasList').hidden = v !== 'atlas'; $('#lessonListWrap').hidden = v !== 'lessons'; updateRails();
  if (v === 'atlas') {
    app.lesson = null;
    scene && scene.set({ dim: false, ghost: false, sel: app.sel ? [app.sel] : [], primary: app.sel, iso: app.iso, parts: app.parts, show: { nerves: $('#tNerves').checked, cord: $('#tCord').checked, discs: $('#tDiscs').checked, ribs: $('#tRibs').checked, ctx: $('#tCtx').checked }, explode: $('#tExplode').value / 100, boneOpacity: $('#tBone').value / 100 });
    showLabel(app.sel); renderList(); renderDetail();
  }
  if (v === 'lessons' && !silent) openLesson(app.lesson ? app.lesson.id : LESSONS[0].id, app.lesson ? app.step : 0);
  if (v === 'map') renderMap();
  if (v === 'quiz') renderQuiz();
  if (scene) requestAnimationFrame(() => scene.resize());
  updateHash();
}
$('#views').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) setView(b.dataset.view); });

// ---------- hash ----------
let hashLock = false;
function updateHash() {
  if (hashLock) return;
  let h = '#' + app.view;
  if (app.view === 'atlas' && app.sel) h += '/' + app.sel;
  if (app.view === 'lessons' && app.lesson) h += `/${app.lesson.id}/${app.step + 1}`;
  if (app.view === 'map') h += '/' + app.map.mode;
  if (location.hash !== h) history.replaceState(null, '', location.pathname + location.search + h);
}
function route() {
  const [v, a, b] = location.hash.slice(1).split('/');
  hashLock = true;
  if (v === 'lessons') { setView('lessons', true); openLesson(a || LESSONS[0].id, b ? +b - 1 : 0); }
  else if (v === 'map') { app.map.mode = ['chart', 'derm', 'myo'].includes(a) ? a : 'anat'; setView('map'); }
  else if (v === 'quiz') setView('quiz');
  else { setView('atlas'); if (a && scene.objects.has(a)) { ensureVisible(a); select(a, { focus: true }); } }
  hashLock = false; updateHash();
}

// ---------- búsqueda ----------
function searchItems() {
  const items = [];
  VERTEBRAE.forEach(v => items.push({ k: t('typeV'), label: tx(v.name), extra: v.id + ' ' + tx(v.plain), go: () => { setView('atlas'); select(v.id, { focus: true }); } }));
  DISCS.forEach(d => items.push({ k: t('typeD'), label: nameOf('D_' + d.id), extra: 'disco disc hernia ' + d.id, go: () => { setView('atlas'); ensureVisible('D_' + d.id); select('D_' + d.id, { focus: true }); } }));
  NERVE_ORDER.forEach(n => items.push({ k: t('typeN'), label: nameOf('N_' + n), extra: tx(NERVES[n].derm) + ' ' + tx(NERVES[n].myo) + (['L4','L5','S1','S2','S3'].includes(n) ? ' ciático sciatic' : ''), go: () => { setView('atlas'); ensureVisible('N_' + n); select('N_' + n, { focus: true }); } }));
  items.push({ k: t('typeC'), label: t('cordTitle'), extra: 'médula medula cord cauda cola', go: () => { setView('atlas'); ensureVisible('cord'); select('cord', { focus: true }); } });
  MUSCLES.forEach(x => items.push({ k: t('myoMuscles'), label: tx(x.name), extra: x.roots.join(' '), go: () => { app.map = { mode: 'myo', sel: { type: 'muscle', id: x.id } }; setView('map'); } }));
  ORGANS.forEach(o => items.push({ k: t('typeO'), label: tx(o.name), extra: '', go: () => { app.map = { mode: 'anat', sel: { type: 'organ', id: o.id } }; setView('map'); } }));
  LESSONS.forEach(l => items.push({ k: t('typeL'), label: tx(l.title), extra: tx(l.sub), go: () => openLesson(l.id, 0) }));
  return items;
}
let pItems = [], pAct = 0;
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function openPalette() { $('#scrim').classList.add('open'); $('#palette').classList.add('open'); $('#pinput').value = ''; renderPalette(); $('#pinput').focus(); }
function closePalette() { $('#scrim').classList.remove('open'); $('#palette').classList.remove('open'); }
function renderPalette() {
  const q = norm($('#pinput').value.trim());
  pItems = searchItems().filter(i => !q || norm(i.label + ' ' + i.extra).includes(q)).slice(0, 40); pAct = 0; drawPalette();
}
function drawPalette() {
  $('#plist').innerHTML = pItems.length ? pItems.map((i, j) => `<li><button class="${j === pAct ? 'act' : ''}" data-p="${j}">${esc(i.label)}<small>${esc(i.k)}</small></button></li>`).join('') : `<li class="empty" style="padding:12px">${esc(t('noResults'))}</li>`;
}
$('#openSearch').addEventListener('click', openPalette);
$('#scrim').addEventListener('click', closePalette);
$('#pinput').addEventListener('input', renderPalette);
$('#pinput').addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { pAct = Math.min(pItems.length - 1, pAct + 1); drawPalette(); e.preventDefault(); }
  if (e.key === 'ArrowUp') { pAct = Math.max(0, pAct - 1); drawPalette(); e.preventDefault(); }
  if (e.key === 'Enter' && pItems[pAct]) { closePalette(); pItems[pAct].go(); }
});
$('#plist').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { closePalette(); pItems[+b.dataset.p].go(); } });

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); return; }
  if (e.key === 'Escape') { if ($('#palette').classList.contains('open')) closePalette(); else if (document.body.classList.contains('present')) setPresent(false); else if (app.chal) stopChal(); return; }
  if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  if (app.view === 'lessons' && app.lesson) {
    if (e.key === 'ArrowRight') { stopPlay(); goStep(app.step + 1); }
    if (e.key === 'ArrowLeft') { stopPlay(); goStep(app.step - 1); }
    if (e.key === ' ' && !document.activeElement.closest('button')) { e.preventDefault(); app.playing ? stopPlay() : startPlay(); }
  }
});

// ---------- consulta (presentación) ----------
function setPresent(on) {
  document.body.classList.toggle('present', on);
  if (on && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
  if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {});
  renderPresentCap(); requestAnimationFrame(() => scene && scene.resize());
}
$('#presentBtn').addEventListener('click', () => { if (app.view !== 'atlas' && app.view !== 'lessons') setView('atlas'); setPresent(true); });
$('#presentExit').addEventListener('click', () => setPresent(false));
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('present')) setPresent(false); });

// ---------- idioma y tema ----------
function applyLang() {
  document.documentElement.lang = app.lang;
  $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  updateRails();
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = t('metaDesc');
  const cv = document.querySelector('#three canvas'); if (cv) cv.setAttribute('aria-label', t('aCanvas'));
  $$('#langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === app.lang));
  $('#presentBtn').title = t('present');
  document.title = app.lang === 'es' ? 'Spine Explorer · Atlas 3D de la columna vertebral' : 'Spine Explorer · 3D atlas of the spine';
  setPlayBtn();
  if (app.view === 'atlas') { renderList(); renderDetail(); showLabel(app.sel); }
  if (app.view === 'lessons' && app.lesson) { renderLessonList(); renderStepCard(); }
  if (app.view === 'map') renderMap();
  if (app.view === 'quiz') renderQuiz();
  if (app.chal) { $('#chalBtn').textContent = t('challengeStop'); nextChal(); }
  renderPresentCap();
}
$('#langs').addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (!b) return; app.lang = b.dataset.lang; store.set('se-lang', app.lang); applyLang(); });
function applyTheme() {
  document.documentElement.dataset.theme = app.theme;
  $$('#themes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.themeBtn === app.theme));
  scene && scene.setTheme(app.theme);
}
$('#themes').addEventListener('click', e => { const b = e.target.closest('[data-theme-btn]'); if (!b) return; app.theme = b.dataset.themeBtn; store.set('se-theme', app.theme); applyTheme(); });

// ---------- inicio ----------
applyTheme(); applyLang(); renderList(); renderDetail();
initScene();
window.addEventListener('hashchange', () => { if (!hashLock && scene && scene.lm) route(); });
