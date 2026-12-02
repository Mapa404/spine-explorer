// Mapa de inervación: anatomía (consenso) y tabla quiropráctica tradicional.
const L = (es, en) => ({ es, en });

export const SEGMENTS = ['C1','C2','C3','C4','C5','C6','C7','C8','T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12','L1','L2','L3','L4','L5','S1','S2','S3','S4','S5','Co1'];
export const rng = (a, b) => SEGMENTS.slice(SEGMENTS.indexOf(a), SEGMENTS.indexOf(b) + 1);

const VAGUS = L('Nervio vago (par craneal X)', 'Vagus nerve (cranial nerve X)');
const PELVIC = L('Nervios esplácnicos pélvicos (S2–S4)', 'Pelvic splanchnic nerves (S2–S4)');

// kind: visceral (sistema autónomo) o somatic (músculos y piel).
// x, y: punto de anclaje en la figura del cuerpo (viewBox 0 0 760 780).
export const ORGANS = [
  { id: 'head', kind: 'visceral', x: 480, y: 62, name: L('Cabeza: ojos y glándulas', 'Head: eyes and glands'),
    symp: rng('T1', 'T2'), para: { segs: [], label: L('Pares craneales III, VII y IX', 'Cranial nerves III, VII and IX'), cn: true },
    effect: L('El simpático dilata la pupila, activa el sudor y contrae los vasos. El parasimpático achica la pupila y produce lágrimas y saliva.', 'Sympathetic nerves widen the pupil, trigger sweating and narrow blood vessels. Parasympathetic nerves shrink the pupil and produce tears and saliva.'),
    referred: null },
  { id: 'neck', kind: 'somatic', x: 480, y: 118, name: L('Cuello', 'Neck'), soma: rng('C1', 'C4'),
    effect: L('El plexo cervical (C1–C4) mueve los músculos del cuello y da sensibilidad a la piel del cuello y la nuca.', 'The cervical plexus (C1–C4) moves the neck muscles and gives feeling to the skin of the neck and back of the head.'), referred: null },
  { id: 'thyroid', kind: 'visceral', x: 480, y: 129, name: L('Tiroides', 'Thyroid'),
    symp: rng('T1', 'T2'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('Los nervios regulan sobre todo sus vasos. La tiroides funciona principalmente por hormonas (TSH de la hipófisis), no por la columna.', 'Nerves mainly regulate its blood vessels. The thyroid is driven mostly by hormones (TSH from the pituitary), not by the spine.'), referred: null },
  { id: 'arm', kind: 'somatic', x: 352, y: 330, name: L('Brazo y mano', 'Arm and hand'), soma: rng('C5', 'T1'),
    effect: L('El plexo braquial (C5–T1) controla todos los músculos del brazo y la sensibilidad de la mano.', 'The brachial plexus (C5–T1) controls every arm muscle and the feeling in the hand.'), referred: null },
  { id: 'diaphragm', kind: 'somatic', x: 428, y: 222, name: L('Diafragma', 'Diaphragm'), soma: rng('C3', 'C5'),
    effect: L('El nervio frénico (C3, C4 y C5) es el que hace respirar. Por eso una lesión de médula a la altura de C3–C5 o más arriba compromete la respiración.', 'The phrenic nerve (C3, C4 and C5) makes you breathe. That is why a spinal cord injury at or above C3–C5 compromises breathing.'),
    referred: L('La irritación del diafragma se siente en la punta del hombro (dermatoma C4).', 'Irritation of the diaphragm is felt at the tip of the shoulder (C4 dermatome).') },
  { id: 'heart', kind: 'visceral', x: 488, y: 201, name: L('Corazón', 'Heart'),
    symp: rng('T1', 'T4'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('El simpático acelera el corazón y aumenta su fuerza. El vago lo frena.', 'Sympathetic nerves speed up the heart and make it pump harder. The vagus nerve slows it down.'),
    referred: L('Un infarto puede doler en el pecho y la cara interna del brazo izquierdo (dermatomas T1–T4), y también extenderse al cuello y la mandíbula.', 'A heart attack can hurt in the chest and the inner left arm (dermatomes T1–T4), and can also spread to the neck and jaw.') },
  { id: 'lungs', kind: 'visceral', x: 447, y: 190, name: L('Pulmones y bronquios', 'Lungs and bronchi'),
    symp: rng('T2', 'T5'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('El simpático abre los bronquios. El vago los cierra y aumenta la mucosidad.', 'Sympathetic nerves open the airways. The vagus nerve narrows them and increases mucus.'), referred: null },
  { id: 'liver', kind: 'visceral', x: 446, y: 250, name: L('Hígado', 'Liver'),
    symp: rng('T6', 'T9'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('El simpático libera glucosa a la sangre.', 'Sympathetic nerves release glucose into the blood.'),
    referred: L('Zona alta derecha del abdomen y hombro derecho (por el diafragma, C3–C5).', 'Upper right abdomen and right shoulder (through the diaphragm, C3–C5).') },
  { id: 'gallbladder', kind: 'visceral', x: 455, y: 272, name: L('Vesícula biliar', 'Gallbladder'),
    symp: rng('T6', 'T9'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('El vago la contrae para soltar bilis.', 'The vagus nerve makes it contract and release bile.'),
    referred: L('Debajo de las costillas derechas, la escápula derecha y el hombro derecho.', 'Below the right ribs, the right shoulder blade and the right shoulder.') },
  { id: 'stomach', kind: 'visceral', x: 506, y: 252, name: L('Estómago', 'Stomach'),
    symp: rng('T6', 'T9'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('El vago activa la digestión. El simpático la frena.', 'The vagus nerve turns digestion on. Sympathetic nerves slow it down.'),
    referred: L('Boca del estómago (epigastrio).', 'Pit of the stomach (epigastrium).') },
  { id: 'spleen', kind: 'visceral', x: 523, y: 256, name: L('Bazo', 'Spleen'),
    symp: rng('T6', 'T10'), para: { segs: [], label: L('Sin aporte parasimpático relevante', 'No significant parasympathetic supply'), cn: false },
    effect: L('El simpático contrae su cápsula y sus vasos.', 'Sympathetic nerves tighten its capsule and vessels.'),
    referred: L('Si sangra puede doler en el hombro izquierdo (signo de Kehr).', 'If it bleeds, pain may be felt in the left shoulder (Kehr’s sign).') },
  { id: 'pancreas', kind: 'visceral', x: 490, y: 278, name: L('Páncreas', 'Pancreas'),
    symp: rng('T6', 'T10'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('El vago estimula los jugos digestivos y la insulina.', 'The vagus nerve stimulates digestive juices and insulin.'),
    referred: L('Boca del estómago, con dolor que atraviesa hacia la espalda.', 'Pit of the stomach, with pain boring through to the back.') },
  { id: 'adrenals', kind: 'visceral', x: 463, y: 263, name: L('Glándulas suprarrenales', 'Adrenal glands'),
    symp: rng('T8', 'L1'), para: { segs: [], label: L('Sin aporte parasimpático', 'No parasympathetic supply'), cn: false },
    effect: L('Los nervios simpáticos llegan directo a la médula suprarrenal y liberan adrenalina.', 'Sympathetic nerves reach the adrenal medulla directly and release adrenaline.'), referred: null },
  { id: 'kidneys', kind: 'visceral', x: 450, y: 284, name: L('Riñones', 'Kidneys'),
    symp: rng('T10', 'L1'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('El simpático regula el flujo de sangre y la liberación de renina (presión arterial).', 'Sympathetic nerves regulate blood flow and renin release (blood pressure).'),
    referred: L('Flanco y zona lumbar.', 'Flank and lower back.') },
  { id: 'ureters', kind: 'visceral', x: 462, y: 330, name: L('Uréteres', 'Ureters'),
    symp: rng('T11', 'L2'), para: { segs: rng('S2', 'S4'), label: PELVIC, cn: false },
    effect: L('Llevan la orina de los riñones a la vejiga con ondas de contracción.', 'They carry urine from the kidneys to the bladder in waves of contraction.'),
    referred: L('Cálculo renal: dolor de la espalda baja que baja hacia la ingle.', 'Kidney stone: pain from the lower back running down to the groin.') },
  { id: 'smallint', kind: 'visceral', x: 482, y: 330, name: L('Intestino delgado', 'Small intestine'),
    symp: rng('T9', 'T11'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('El vago aumenta el movimiento y la secreción. El simpático los frena.', 'The vagus nerve increases movement and secretion. Sympathetic nerves slow them down.'),
    referred: L('Alrededor del ombligo (dermatoma T10).', 'Around the belly button (T10 dermatome).') },
  { id: 'appendix', kind: 'visceral', x: 452, y: 353, name: L('Apéndice', 'Appendix'),
    symp: ['T10'], para: { segs: [], label: VAGUS, cn: true },
    effect: L('Forma parte del intestino grueso.', 'It is part of the large intestine.'),
    referred: L('Apendicitis: empieza alrededor del ombligo (T10) y después se mueve a la fosa ilíaca derecha.', 'Appendicitis: starts around the belly button (T10), then moves to the lower right abdomen.') },
  { id: 'colonProx', kind: 'visceral', x: 444, y: 320, name: L('Colon ascendente y transverso', 'Ascending and transverse colon'),
    symp: rng('T10', 'L1'), para: { segs: [], label: VAGUS, cn: true },
    effect: L('El vago llega hasta los dos tercios del colon transverso.', 'The vagus nerve reaches as far as two-thirds of the transverse colon.'),
    referred: L('Alrededor y debajo del ombligo.', 'Around and below the belly button.') },
  { id: 'colonDist', kind: 'visceral', x: 524, y: 326, name: L('Colon descendente y sigmoides', 'Descending and sigmoid colon'),
    symp: rng('L1', 'L2'), para: { segs: rng('S2', 'S4'), label: PELVIC, cn: false },
    effect: L('Desde acá el parasimpático ya no viene del vago sino del sacro (S2–S4).', 'From here on, parasympathetic supply no longer comes from the vagus but from the sacrum (S2–S4).'),
    referred: L('Parte baja del abdomen.', 'Lower abdomen.') },
  { id: 'rectum', kind: 'visceral', x: 480, y: 372, name: L('Recto y ano', 'Rectum and anus'),
    symp: rng('L1', 'L2'), para: { segs: rng('S2', 'S4'), label: PELVIC, cn: false }, soma: rng('S2', 'S4'),
    effect: L('S2–S4 controlan la evacuación. El esfínter externo es voluntario (nervio pudendo).', 'S2–S4 control bowel emptying. The external sphincter is voluntary (pudendal nerve).'),
    referred: L('Zona perianal y sacra.', 'Perianal and sacral area.') },
  { id: 'bladder', kind: 'visceral', x: 480, y: 390, name: L('Vejiga', 'Bladder'),
    symp: rng('T11', 'L2'), para: { segs: rng('S2', 'S4'), label: PELVIC, cn: false }, soma: rng('S2', 'S4'),
    effect: L('El simpático ayuda a retener la orina. El parasimpático (S2–S4) contrae la vejiga para orinar.', 'Sympathetic nerves help hold urine in. Parasympathetic nerves (S2–S4) contract the bladder to empty it.'),
    referred: L('Encima del pubis.', 'Just above the pubic bone.') },
  { id: 'genitals', kind: 'visceral', x: 480, y: 405, name: L('Órganos sexuales y útero', 'Sex organs and uterus'),
    symp: rng('T11', 'L2'), para: { segs: rng('S2', 'S4'), label: PELVIC, cn: false }, soma: rng('S2', 'S4'),
    effect: L('El parasimpático (S2–S4) produce la erección. El simpático (T11–L2), la eyaculación.', 'Parasympathetic nerves (S2–S4) produce erection. Sympathetic nerves (T11–L2) produce ejaculation.'),
    referred: L('Parte baja del abdomen y zona lumbar.', 'Lower abdomen and lower back.') },
  { id: 'pelvis', kind: 'somatic', x: 420, y: 360, name: L('Cadera y glúteos', 'Hips and buttocks'), soma: rng('L4', 'S2'),
    effect: L('Los nervios glúteos (L4–S2) mueven los músculos de la cadera.', 'The gluteal nerves (L4–S2) move the hip muscles.'), referred: null },
  { id: 'leg', kind: 'somatic', x: 424, y: 560, name: L('Pierna y pie', 'Leg and foot'), soma: rng('L1', 'S3'),
    effect: L('El plexo lumbar (L1–L4) y el sacro (L4–S4) controlan los músculos y la piel de la pierna.', 'The lumbar (L1–L4) and sacral (L4–S4) plexuses control the muscles and skin of the leg.'), referred: null },
  { id: 'sciatic', kind: 'somatic', x: 512, y: 560, name: L('Nervio ciático', 'Sciatic nerve'), soma: rng('L4', 'S3'),
    effect: L('Es el nervio más grande del cuerpo: nace de L4 a S3 y baja por detrás del muslo hasta el pie.', 'The largest nerve in the body: it arises from L4 to S3 and runs down the back of the thigh to the foot.'), referred: null }
];

// En la tabla quiropráctica, cada vértebra se asocia con zonas del cuerpo.
// Se mapea cada vértebra a las figuras del cuerpo que corresponden.
export const CHART_LINKS = {
  C1: ['head'], C2: ['head'], C3: ['neck'], C4: ['neck'], C5: ['neck', 'arm'], C6: ['neck', 'arm'], C7: ['arm'],
  T1: ['arm', 'thyroid'], T2: ['heart'], T3: ['lungs'], T4: ['gallbladder'], T5: ['liver'], T6: ['stomach'], T7: ['pancreas'],
  T8: ['spleen'], T9: ['adrenals'], T10: ['kidneys'], T11: ['ureters'], T12: ['smallint'],
  L1: ['colonProx', 'colonDist'], L2: ['appendix', 'leg'], L3: ['genitals', 'bladder', 'leg'], L4: ['genitals'], L5: ['leg', 'sciatic'],
  S: ['pelvis'], Co: ['rectum']
};
// Vértebras que se muestran en la columna del mapa (modo tabla).
export const CHART_LEVELS = ['C1','C2','C3','C4','C5','C6','C7','T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12','L1','L2','L3','L4','L5','S','Co'];
