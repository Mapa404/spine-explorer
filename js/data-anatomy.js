// Contenido anatómico bilingüe de Spine Explorer.
// Cada texto es {es, en}. Fuentes: Gray's Anatomy, Moore (Anatomía con orientación clínica),
// ISNCSCI/ASIA (puntos sensitivos clave) y Netter.
const L = (es, en) => ({ es, en });

export const REGIONS = {
  cervical: { name: L('Cervical', 'Cervical'), color: 'var(--region-cervical)', count: L('7 vértebras · C1–C7', '7 vertebrae · C1–C7'),
    curve: L('Lordosis (curva hacia adelante)', 'Lordosis (curves forward)'),
    plain: L('El cuello. Sostiene la cabeza (unos 5 kg) y es la zona más móvil de la columna.', 'The neck. It holds up the head (about 5 kg / 11 lb) and is the most mobile part of the spine.') },
  thoracic: { name: L('Torácica (dorsal)', 'Thoracic'), color: 'var(--region-toracica)', count: L('12 vértebras · T1–T12', '12 vertebrae · T1–T12'),
    curve: L('Cifosis (curva hacia atrás)', 'Kyphosis (curves backward)'),
    plain: L('La espalda alta y media. Cada vértebra se une a un par de costillas, así que es la zona más estable.', 'The upper and middle back. Each vertebra joins a pair of ribs, which makes it the most stable region.') },
  lumbar: { name: L('Lumbar', 'Lumbar'), color: 'var(--region-lumbar)', count: L('5 vértebras · L1–L5', '5 vertebrae · L1–L5'),
    curve: L('Lordosis (curva hacia adelante)', 'Lordosis (curves forward)'),
    plain: L('La zona baja de la espalda. Soporta casi todo el peso del tronco, por eso sus vértebras son las más grandes.', 'The lower back. It carries most of the upper body’s weight, so its vertebrae are the largest.') },
  sacral: { name: L('Sacro', 'Sacrum'), color: 'var(--region-sacro)', count: L('5 vértebras fusionadas · S1–S5', '5 fused vertebrae · S1–S5'),
    curve: L('Cifosis sacra', 'Sacral kyphosis'),
    plain: L('Un hueso triangular que une la columna con la pelvis.', 'A triangular bone that joins the spine to the pelvis.') },
  coccygeal: { name: L('Cóccix', 'Coccyx'), color: 'var(--region-coccix)', count: L('3–5 vértebras fusionadas', '3–5 fused vertebrae'),
    curve: L('Continúa la curva del sacro', 'Continues the sacral curve'),
    plain: L('La "colita". Ancla músculos del piso pélvico.', 'The tailbone. It anchors pelvic floor muscles.') }
};

// Tabla quiropráctica tradicional (tabla de Meric / "nerve chart").
// Se muestra tal como la usan los consultorios, separada de la anatomía.
const CH = (area, sympt) => ({ area, sympt });

const cerv = (n) => ({
  es: [`Cuerpo vertebral chico y ancho`, `Agujeros transversos: por ahí sube la arteria vertebral hacia el cerebro`, `Apófisis espinosa corta y bífida (partida en dos)`],
  en: [`Small, wide vertebral body`, `Transverse foramina: the vertebral artery runs up through them to the brain`, `Short, bifid (split) spinous process`]
});
const thor = {
  es: ['Cuerpo con forma de corazón', 'Carillas para articular con las costillas', 'Apófisis espinosa larga, inclinada hacia abajo como tejas'],
  en: ['Heart-shaped body', 'Facets that articulate with the ribs', 'Long spinous process angled downward like roof tiles']
};
const lumb = {
  es: ['Cuerpo grande con forma de riñón', 'Apófisis espinosa corta, gruesa y horizontal', 'Carillas articulares orientadas para flexionar y extender, con poca rotación'],
  en: ['Large, kidney-shaped body', 'Short, thick, horizontal spinous process', 'Facet joints oriented for bending forward and back, with little rotation']
};

export const VERTEBRAE = [
  { id: 'C1', region: 'cervical', name: L('Atlas (C1)', 'Atlas (C1)'),
    plain: L('Es un anillo que sostiene el cráneo. Permite el gesto de decir "sí".', 'A ring of bone that holds up the skull. It lets you nod “yes”.'),
    features: { es: ['No tiene cuerpo vertebral ni apófisis espinosa', 'Masas laterales que reciben los cóndilos del occipital', 'Gira alrededor del diente (apófisis odontoides) de C2'],
      en: ['Has no vertebral body and no spinous process', 'Lateral masses cradle the occipital condyles of the skull', 'Pivots around the dens (odontoid process) of C2'] },
    above: 'C1', below: 'C2',
    clinical: { es: ['Fractura de Jefferson (por compresión axial, p. ej. un clavado)', 'Inestabilidad atlantoaxial (artritis reumatoide, síndrome de Down)'], en: ['Jefferson fracture (axial load, e.g. a diving injury)', 'Atlantoaxial instability (rheumatoid arthritis, Down syndrome)'] },
    chart: CH(L('Irrigación de la cabeza, hipófisis, cuero cabelludo, huesos de la cara, cerebro, oído medio e interno', 'Blood supply to the head, pituitary gland, scalp, facial bones, brain, inner and middle ear'), L('Dolores de cabeza (incluida migraña), dolor en la nuca', 'Headaches (including migraines), pain at the back of the head')) },
  { id: 'C2', region: 'cervical', name: L('Axis (C2)', 'Axis (C2)'),
    plain: L('Tiene un "diente" vertical sobre el que gira el atlas. De acá sale cerca de la mitad del giro del cuello (el gesto de "no").', 'It has an upright “tooth” the atlas spins around. About half of the neck’s rotation (shaking your head “no”) happens here.'),
    features: { es: ['Diente o apófisis odontoides', 'Apófisis espinosa grande y bífida, la primera que se palpa debajo del cráneo', 'Articulación atlantoaxial: rotación'], en: ['Dens (odontoid process)', 'Large bifid spinous process, the first one you can feel below the skull', 'Atlantoaxial joint: rotation'] },
    above: 'C2', below: 'C3',
    clinical: { es: ['Fractura del diente (frecuente en caídas de adultos mayores)', 'Fractura del ahorcado (espondilolistesis traumática de C2)'], en: ['Dens fracture (common in falls in older adults)', 'Hangman’s fracture (traumatic spondylolisthesis of C2)'] },
    chart: CH(L('Ojos, nervios ópticos y auditivos, senos paranasales, apófisis mastoides, lengua, frente', 'Eyes, optic and auditory nerves, sinuses, mastoid bones, tongue, forehead'), L('Dolores de cabeza en distintas zonas de la cabeza', 'Headaches in various areas of the head')) },
  { id: 'C3', region: 'cervical', name: L('C3', 'C3'),
    plain: L('Primera vértebra cervical "típica". Ayuda a sostener y mover el cuello.', 'The first “typical” cervical vertebra. It helps support and move the neck.'),
    features: cerv(3), above: 'C3', below: 'C4',
    clinical: { es: ['Los segmentos C3–C5 forman el nervio frénico, que mueve el diafragma: una lesión alta de médula puede afectar la respiración'], en: ['Segments C3–C5 form the phrenic nerve, which drives the diaphragm: a high spinal cord injury can affect breathing'] },
    chart: CH(L('Mejillas, oído externo, huesos de la cara, dientes, nervio trigémino', 'Cheeks, outer ear, facial bones, teeth, trigeminal nerve'), L('Dolor en el costado y frente del cuello', 'Pain at the side and front of the neck')) },
  { id: 'C4', region: 'cervical', name: L('C4', 'C4'),
    plain: L('Vértebra típica del cuello medio. A su altura sale el nervio C5, que inerva el hombro.', 'A typical mid-neck vertebra. The C5 nerve, which supplies the shoulder, exits just below it.'),
    features: cerv(4), above: 'C4', below: 'C5',
    clinical: { es: ['El segmento C4 inerva la piel de la parte alta del hombro', 'Frecuente en artrosis cervical (espondilosis)'], en: ['The C4 segment supplies the skin on top of the shoulder', 'Commonly involved in cervical arthritis (spondylosis)'] },
    chart: CH(L('Nariz, labios, boca, trompa de Eustaquio', 'Nose, lips, mouth, Eustachian tube'), L('Dolor en la parte alta de la nuca y en la mandíbula', 'Upper neck pain and jaw pain')) },
  { id: 'C5', region: 'cervical', name: L('C5', 'C5'),
    plain: L('Está en la zona del cuello que más se mueve, así que es de las que más se desgastan.', 'It sits in the most mobile part of the neck, so it is one of the most worn-down levels.'),
    features: cerv(5), above: 'C5', below: 'C6',
    clinical: { es: ['C5–C6 y C6–C7 son los niveles de hernia cervical más frecuentes (C5–C6 comprime la raíz C6)', 'Artrosis y osteofitos'], en: ['C5–C6 and C6–C7 are the most common cervical herniation levels (C5–C6 compresses the C6 root)', 'Arthritis and bone spurs'] },
    chart: CH(L('Cuerdas vocales, glándulas del cuello, faringe', 'Vocal cords, neck glands, pharynx'), L('Dolor en el medio del cuello y la parte alta de los brazos', 'Pain in the middle of the neck and upper arms')) },
  { id: 'C6', region: 'cervical', name: L('C6', 'C6'),
    plain: L('A la altura del cartílago cricoides. De su zona sale el nervio que da sensibilidad al pulgar.', 'Level with the cricoid cartilage. The nerve that gives feeling to the thumb comes out around here.'),
    features: { es: [...cerv(6).es, 'Tubérculo carotídeo: punto de referencia para comprimir la carótida'], en: [...cerv(6).en, 'Carotid tubercle: a landmark used to compress the carotid artery'] },
    above: 'C6', below: 'C7',
    clinical: { es: ['El disco C6–C7 es uno de los dos niveles de hernia cervical más frecuentes (comprime la raíz C7)'], en: ['The C6–C7 disc is one of the two most common cervical herniation levels (compresses the C7 root)'] },
    chart: CH(L('Músculos del cuello, hombros, amígdalas', 'Neck muscles, shoulders, tonsils'), L('Dolor en la parte baja del cuello, brazos y codos', 'Pain in the lower neck, arms and elbows')) },
  { id: 'C7', region: 'cervical', name: L('Vértebra prominente (C7)', 'Vertebra prominens (C7)'),
    plain: L('Es el "huesito" que más sobresale en la base del cuello cuando bajás la cabeza.', 'It is the bump that sticks out most at the base of your neck when you look down.'),
    features: { es: ['Apófisis espinosa larga y no bífida: la primera vértebra fácil de palpar', 'La arteria vertebral en general no pasa por su agujero transverso', 'Transición entre el cuello y el tórax'], en: ['Long, non-bifid spinous process: the first vertebra that is easy to feel', 'The vertebral artery usually does not pass through its transverse foramen', 'Transition between the neck and the chest'] },
    above: 'C7', below: 'C8',
    clinical: { es: ['Por debajo sale la raíz C8 (dedo meñique), aunque no exista vértebra C8', 'Puede tener una costilla cervical que comprime nervios o vasos (síndrome del desfiladero torácico)'], en: ['The C8 root exits below it, even though there is no C8 vertebra', 'May carry a cervical rib that compresses nerves or vessels (thoracic outlet syndrome)'] },
    chart: CH(L('Glándula tiroides, bursas de los hombros, codos', 'Thyroid gland, shoulder bursae, elbows'), L('Tensión en la nuca y la garganta, dolor en la parte baja de los brazos', 'Tension in the back of the neck and throat, pain in the lower arms')) },
  ...['T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','T12'].map((id, i) => {
    const n = i + 1;
    const notes = {
      1: [L('Se articula con la primera costilla completa', 'Articulates with the whole first rib'), L('La raíz T1 participa del plexo braquial (músculos chicos de la mano)', 'The T1 root joins the brachial plexus (small muscles of the hand)')],
      2: [L('Los segmentos T1–T2 controlan los nervios simpáticos de la cabeza: pupila, sudor, vasos', 'Segments T1–T2 drive the sympathetic supply to the head: pupil, sweat, blood vessels')],
      3: [L('Su apófisis espinosa queda a la altura de la espina de la escápula', 'Its spinous process is level with the spine of the scapula')],
      4: [L('El disco T4–T5 está a la altura del ángulo del esternón', 'The T4–T5 disc is level with the sternal angle'), L('El dermatoma T4 pasa por la línea de los pezones', 'The T4 dermatome runs across the nipple line')],
      5: [L('Zona media del tórax: el segmento T5 participa de la inervación simpática del corazón y los pulmones', 'Mid-chest level: segment T5 helps supply sympathetic nerves to the heart and lungs')],
      6: [L('El dermatoma T6 pasa por la apófisis xifoides', 'The T6 dermatome crosses the xiphoid process'), L('Desde T5–T9 sale el nervio esplácnico mayor (estómago, hígado, páncreas)', 'The greater splanchnic nerve (stomach, liver, pancreas) leaves from T5–T9')],
      7: [L('Su apófisis espinosa queda a la altura del ángulo inferior de la escápula', 'Its spinous process is level with the lower tip of the scapula')],
      8: [L('Zona de máxima cifosis torácica', 'Around the peak of the thoracic curve (kyphosis)')],
      9: [L('Zona frecuente de fracturas por osteoporosis (vértebra en cuña)', 'A common site of osteoporotic wedge fractures')],
      10: [L('El dermatoma T10 pasa por el ombligo', 'The T10 dermatome crosses the belly button'), L('Desde T10–T11 sale el nervio esplácnico menor (intestino delgado, riñones)', 'The lesser splanchnic nerve (small intestine, kidneys) leaves from T10–T11')],
      11: [L('Se articula con una costilla flotante', 'Articulates with a floating rib'), L('Empieza a parecerse a una vértebra lumbar', 'Starts to look like a lumbar vertebra')],
      12: [L('Unión toracolumbar: la zona más frecuente de fracturas por traumatismo', 'Thoracolumbar junction: the most common site of traumatic fractures'), L('El dermatoma T12 llega a la ingle', 'The T12 dermatome reaches the groin')]
    }[n];
    const charts = {
      1: CH(L('Antebrazos, muñecas, manos, dedos, esófago, tráquea', 'Forearms, wrists, hands, fingers, esophagus, trachea'), L('Dolor y rigidez en la zona del hombro', 'Pain, soreness and stiffness in the shoulder area')),
      2: CH(L('Corazón, válvulas cardíacas y arterias coronarias', 'Heart, heart valves and coronary arteries'), L('Bursitis, tendinitis', 'Bursitis, tendonitis')),
      3: CH(L('Pulmones, bronquios, pleura, pecho', 'Lungs, bronchial tubes, pleura, chest'), L('Dolor en brazos, codos, manos o dedos', 'Pain in the arms, elbows, hands or fingers')),
      4: CH(L('Vesícula biliar y conducto colédoco', 'Gallbladder and common bile duct'), L('Dolor en brazos, codos, manos o dedos', 'Pain in the arms, elbows, hands or fingers')),
      5: CH(L('Hígado, plexo solar, circulación', 'Liver, solar plexus, circulation'), L('Dolor u opresión en el pecho, asma, dificultad para respirar', 'Chest pain or tightness, asthma, difficulty breathing')),
      6: CH(L('Estómago, zona media de la espalda', 'Stomach, mid-back'), L('Dolor en la zona media y media-baja de la espalda', 'Pain in the middle and lower-middle back')),
      7: CH(L('Páncreas, duodeno', 'Pancreas, duodenum'), L('Síntomas atribuidos a varios órganos del abdomen', 'Symptoms attributed to several abdominal organs')),
      8: CH(L('Bazo', 'Spleen'), L('Síntomas atribuidos a varios órganos del abdomen', 'Symptoms attributed to several abdominal organs')),
      9: CH(L('Glándulas suprarrenales', 'Adrenal glands'), L('Síntomas atribuidos a varios órganos del abdomen', 'Symptoms attributed to several abdominal organs')),
      10: CH(L('Riñones', 'Kidneys'), L('Síntomas atribuidos a varios órganos del abdomen', 'Symptoms attributed to several abdominal organs')),
      11: CH(L('Riñones y uréteres', 'Kidneys and ureters'), L('Síntomas atribuidos a varios órganos del abdomen', 'Symptoms attributed to several abdominal organs')),
      12: CH(L('Intestino delgado, circulación linfática', 'Small intestine, lymph circulation'), L('Dolor en la espalda media y baja', 'Mid and lower back pain'))
    }[n];
    return { id, region: 'thoracic', name: L(id, id),
      plain: L(`Vértebra ${n} de la espalda. Se une a un par de costillas y protege la médula a la altura del tórax.`, `Thoracic vertebra number ${n}. It joins a pair of ribs and protects the spinal cord at chest level.`),
      features: { es: thor.es, en: thor.en }, above: n === 1 ? 'C8' : `T${n-1}`, below: id,
      clinical: { es: notes.map(x => x.es), en: notes.map(x => x.en) }, chart: charts };
  }),
  { id: 'L1', region: 'lumbar', name: L('L1', 'L1'),
    plain: L('Primera vértebra de la zona lumbar. A su altura termina la médula espinal; de acá para abajo siguen solo raíces nerviosas.', 'The first lower-back vertebra. The spinal cord ends around here; below it there are only nerve roots.'),
    features: lumb, above: 'T12', below: 'L1',
    clinical: { es: ['El cono medular termina entre L1 y L2', 'Fracturas por compresión en la unión toracolumbar'], en: ['The conus medullaris ends between L1 and L2', 'Compression fractures at the thoracolumbar junction'] },
    chart: CH(L('Intestino grueso, anillos inguinales', 'Large intestine, inguinal rings'), L('Síntomas atribuidos al intestino', 'Symptoms attributed to the intestines')) },
  { id: 'L2', region: 'lumbar', name: L('L2', 'L2'),
    plain: L('Por debajo de L2 ya no hay médula, solo la "cola de caballo". Por eso las punciones lumbares se hacen más abajo.', 'Below L2 there is no spinal cord, only the “horse’s tail” of nerve roots. That is why lumbar punctures are done lower down.'),
    features: lumb, above: 'L1', below: 'L2',
    clinical: { es: ['Las raíces L2–L4 forman el nervio femoral (cuádriceps)', 'Las punciones lumbares se hacen por debajo, en L3–L4 o L4–L5'], en: ['Roots L2–L4 form the femoral nerve (quadriceps)', 'Lumbar punctures are done below, at L3–L4 or L4–L5'] },
    chart: CH(L('Apéndice, abdomen, parte alta de la pierna', 'Appendix, abdomen, upper leg'), L('Calambres, dificultad para respirar', 'Cramps, difficulty breathing')) },
  { id: 'L3', region: 'lumbar', name: L('L3', 'L3'),
    plain: L('Está en la parte más adelantada de la curva lumbar. Su nervio ayuda a estirar la rodilla.', 'It sits at the front-most point of the lower-back curve. Its nerve helps straighten the knee.'),
    features: lumb, above: 'L2', below: 'L3',
    clinical: { es: ['La raíz L3–L4 participa del reflejo rotuliano', 'Estenosis lumbar en personas mayores'], en: ['Roots L3–L4 drive the knee-jerk reflex', 'Lumbar stenosis in older adults'] },
    chart: CH(L('Órganos sexuales, útero, vejiga, rodillas', 'Sex organs, uterus, bladder, knees'), L('Dolor de rodilla, problemas urinarios', 'Knee pain, bladder trouble')) },
  { id: 'L4', region: 'lumbar', name: L('L4', 'L4'),
    plain: L('Una línea entre las crestas de la cadera pasa a su altura. El disco de abajo (L4–L5) es de los que más se hernian.', 'A line across the tops of the hip bones crosses this level. The disc below it (L4–L5) is one of the most commonly herniated.'),
    features: lumb, above: 'L3', below: 'L4',
    clinical: { es: ['Línea de Tuffier (crestas ilíacas): referencia para la punción lumbar', 'Hernia L4–L5: comprime en general la raíz L5'], en: ['Tuffier’s line (iliac crests): landmark for lumbar puncture', 'L4–L5 herniation: usually compresses the L5 root'] },
    chart: CH(L('Próstata, músculos lumbares, nervio ciático', 'Prostate gland, lower back muscles, sciatic nerve'), L('Ciática, dolor lumbar, dificultad para caminar', 'Sciatica, low back pain, trouble walking')) },
  { id: 'L5', region: 'lumbar', name: L('L5', 'L5'),
    plain: L('La vértebra más grande. Apoya sobre el sacro y recibe mucha carga, así que es zona frecuente de dolor.', 'The largest vertebra. It rests on the sacrum and takes a lot of load, so it is a common source of pain.'),
    features: { es: [...lumb.es, 'Cuerpo en forma de cuña, más alto adelante'], en: [...lumb.en, 'Wedge-shaped body, taller in front'] }, above: 'L4', below: 'L5',
    clinical: { es: ['Hernia L5–S1: comprime en general la raíz S1', 'Espondilolisis y espondilolistesis (deslizamiento de L5 sobre S1)'], en: ['L5–S1 herniation: usually compresses the S1 root', 'Spondylolysis and spondylolisthesis (L5 slipping forward on S1)'] },
    chart: CH(L('Piernas, tobillos, pies', 'Lower legs, ankles, feet'), L('Mala circulación en piernas, tobillos débiles, calambres', 'Poor circulation in the legs, weak ankles, leg cramps')) },
  { id: 'S', region: 'sacral', name: L('Sacro (S1–S5)', 'Sacrum (S1–S5)'),
    plain: L('Cinco vértebras fusionadas en un solo hueso. Une la columna con la pelvis a través de las articulaciones sacroilíacas.', 'Five vertebrae fused into one bone. It connects the spine to the pelvis through the sacroiliac joints.'),
    features: { es: ['Cuatro pares de agujeros sacros por donde salen las raíces S1–S4', 'Articulaciones sacroilíacas a cada lado', 'Hiato sacro en la parte baja'], en: ['Four pairs of sacral foramina where roots S1–S4 exit', 'Sacroiliac joints on each side', 'Sacral hiatus at the bottom'] },
    above: 'S1', below: 'S5',
    clinical: { es: ['Los segmentos S2–S4 controlan la vejiga, el recto y la función sexual (parasimpático)', 'Dolor de la articulación sacroilíaca'], en: ['Segments S2–S4 control the bladder, rectum and sexual function (parasympathetic)', 'Sacroiliac joint pain'] },
    chart: CH(L('Huesos de la cadera, glúteos', 'Hip bones, buttocks'), L('Problemas sacroilíacos, curvaturas de la columna', 'Sacroiliac problems, spinal curvatures')) },
  { id: 'Co', region: 'coccygeal', name: L('Cóccix', 'Coccyx'),
    plain: L('La "colita": 3 a 5 vértebras chiquitas fusionadas. Ancla músculos y ligamentos del piso pélvico.', 'The tailbone: 3 to 5 tiny fused vertebrae. It anchors muscles and ligaments of the pelvic floor.'),
    features: { es: ['Restos de vértebras sin arco ni canal', 'Inserción del glúteo mayor y del músculo elevador del ano'], en: ['Vestigial vertebrae without arches or a canal', 'Attachment for gluteus maximus and levator ani'] },
    above: 'Co1', below: 'Co1',
    clinical: { es: ['Coccigodinia: dolor al sentarse, a menudo después de una caída'], en: ['Coccydynia: pain when sitting, often after a fall'] },
    chart: CH(L('Recto, ano', 'Rectum, anus'), L('Hemorroides, picazón, dolor al sentarse', 'Hemorrhoids, itching, pain when sitting')) }
];

// Nervios espinales: dermatoma (punto clave ISNCSCI), miotoma, reflejo, autónomo.
const N = (derm, key, myo, reflex, auto) => ({ derm, key, myo, reflex, auto });
export const NERVES = {
  C1: N(L('Sin dermatoma en la mayoría de las personas', 'No dermatome in most people'), null, L('Músculos suboccipitales: flexión y extensión de la cabeza', 'Suboccipital muscles: nodding the head'), null, null),
  C2: N(L('Nuca y parte de atrás del cuero cabelludo', 'Back of the head and scalp'), L('1 cm al costado de la protuberancia occipital', '1 cm lateral to the occipital protuberance'), L('Flexión y extensión del cuello', 'Neck flexion and extension'), null, null),
  C3: N(L('Costado y parte alta del cuello', 'Side and upper neck'), L('Fosa supraclavicular', 'Supraclavicular fossa'), L('Inclinación lateral del cuello · diafragma (nervio frénico C3–C5)', 'Side-bending of the neck · diaphragm (phrenic nerve C3–C5)'), null, L('Nervio frénico (diafragma)', 'Phrenic nerve (diaphragm)')),
  C4: N(L('Parte alta del hombro y clavícula', 'Top of the shoulder and collarbone'), L('Arriba de la articulación acromioclavicular', 'Top of the acromioclavicular joint'), L('Elevar los hombros · diafragma', 'Shrugging the shoulders · diaphragm'), null, L('Nervio frénico (diafragma)', 'Phrenic nerve (diaphragm)')),
  C5: N(L('Cara externa del brazo (zona del deltoides)', 'Outer upper arm (over the deltoid)'), L('Cara externa del pliegue del codo', 'Outer side of the elbow crease'), L('Separar el brazo (deltoides) · doblar el codo (bíceps)', 'Lifting the arm out to the side (deltoid) · bending the elbow (biceps)'), L('Bicipital (C5–C6)', 'Biceps reflex (C5–C6)'), L('Nervio frénico (diafragma)', 'Phrenic nerve (diaphragm)')),
  C6: N(L('Cara externa del antebrazo, pulgar e índice', 'Outer forearm, thumb and index finger'), L('Dorso del pulgar', 'Back of the thumb'), L('Extender la muñeca · doblar el codo', 'Extending the wrist · bending the elbow'), L('Braquiorradial (C6) y bicipital', 'Brachioradialis (C6) and biceps reflex'), null),
  C7: N(L('Dedo mayor', 'Middle finger'), L('Dorso del dedo mayor', 'Back of the middle finger'), L('Estirar el codo (tríceps) · flexionar la muñeca', 'Straightening the elbow (triceps) · flexing the wrist'), L('Tricipital (C7)', 'Triceps reflex (C7)'), null),
  C8: N(L('Dedo meñique y borde interno de la mano', 'Little finger and inner edge of the hand'), L('Dorso del meñique', 'Back of the little finger'), L('Flexión de los dedos (cerrar el puño)', 'Finger flexion (making a fist)'), null, null),
  T1: N(L('Cara interna del antebrazo', 'Inner forearm'), L('Cara interna del pliegue del codo', 'Inner side of the elbow crease'), L('Separar los dedos (interóseos)', 'Spreading the fingers (interossei)'), null, L('Simpático de la cabeza y el cuello (pupila, sudor) · corazón', 'Sympathetic supply to head and neck (pupil, sweat) · heart')),
  T2: N(L('Axila y cara interna del brazo', 'Armpit and inner upper arm'), L('Vértice de la axila', 'Apex of the armpit'), L('Músculos intercostales', 'Intercostal muscles'), null, L('Simpático de cabeza y cuello · corazón · pulmones', 'Sympathetic to head and neck · heart · lungs')),
  T3: N(L('Pecho, a la altura del 3.er espacio intercostal', 'Chest, at the 3rd rib space'), L('3.er espacio intercostal, línea medioclavicular', '3rd intercostal space, midclavicular line'), L('Músculos intercostales', 'Intercostal muscles'), null, L('Corazón · pulmones y bronquios', 'Heart · lungs and bronchi')),
  T4: N(L('Línea de los pezones', 'Nipple line'), L('4.º espacio intercostal (pezón)', '4th intercostal space (nipple)'), L('Músculos intercostales', 'Intercostal muscles'), null, L('Corazón · pulmones y bronquios · esófago', 'Heart · lungs and bronchi · esophagus')),
  T5: N(L('Pecho por debajo de los pezones', 'Chest below the nipples'), L('5.º espacio intercostal', '5th intercostal space'), L('Músculos intercostales', 'Intercostal muscles'), null, L('Pulmones · esófago · comienzo del esplácnico mayor', 'Lungs · esophagus · start of the greater splanchnic nerve')),
  T6: N(L('Apófisis xifoides (boca del estómago)', 'Xiphoid process (pit of the stomach)'), L('A la altura de la xifoides', 'Level of the xiphoid'), L('Intercostales · parte alta de los abdominales', 'Intercostals · upper abdominal muscles'), null, L('Estómago · hígado y vesícula · páncreas · bazo', 'Stomach · liver and gallbladder · pancreas · spleen')),
  T7: N(L('Parte alta del abdomen', 'Upper abdomen'), L('Entre T6 y T8', 'Between T6 and T8'), L('Abdominales', 'Abdominal muscles'), null, L('Estómago · hígado y vesícula · páncreas · bazo', 'Stomach · liver and gallbladder · pancreas · spleen')),
  T8: N(L('Abdomen alto, borde de las costillas', 'Upper abdomen, rib margin'), L('Entre T6 y T10', 'Between T6 and T10'), L('Abdominales', 'Abdominal muscles'), L('Cutáneo abdominal superior (T8–T10)', 'Upper abdominal reflex (T8–T10)'), L('Estómago · hígado · páncreas · bazo · suprarrenales', 'Stomach · liver · pancreas · spleen · adrenal glands')),
  T9: N(L('Abdomen, entre las costillas y el ombligo', 'Abdomen, between the ribs and the belly button'), L('Entre T8 y T10', 'Between T8 and T10'), L('Abdominales', 'Abdominal muscles'), L('Cutáneo abdominal superior', 'Upper abdominal reflex'), L('Estómago · hígado · páncreas · intestino delgado · suprarrenales', 'Stomach · liver · pancreas · small intestine · adrenal glands')),
  T10: N(L('Ombligo', 'Belly button'), L('Ombligo', 'Belly button'), L('Abdominales', 'Abdominal muscles'), L('Cutáneo abdominal (T10)', 'Abdominal reflex (T10)'), L('Intestino delgado · apéndice · colon · riñones · suprarrenales', 'Small intestine · appendix · colon · kidneys · adrenal glands')),
  T11: N(L('Abdomen bajo', 'Lower abdomen'), L('Entre T10 y T12', 'Between T10 and T12'), L('Abdominales', 'Abdominal muscles'), L('Cutáneo abdominal inferior (T10–T12)', 'Lower abdominal reflex (T10–T12)'), L('Intestino · riñones y uréteres · vejiga · órganos sexuales', 'Intestines · kidneys and ureters · bladder · sex organs')),
  T12: N(L('Ingle, por arriba del pliegue', 'Groin, just above the crease'), L('Punto medio del ligamento inguinal', 'Midpoint of the inguinal ligament'), L('Abdominales bajos', 'Lower abdominal muscles'), L('Cutáneo abdominal inferior', 'Lower abdominal reflex'), L('Riñones y uréteres · colon · vejiga · órganos sexuales', 'Kidneys and ureters · colon · bladder · sex organs')),
  L1: N(L('Ingle y parte alta del muslo', 'Groin and top of the thigh'), L('Mitad de distancia entre T12 y L2', 'Halfway between T12 and L2'), L('Flexión de cadera (psoas ilíaco)', 'Hip flexion (iliopsoas)'), L('Cremastérico (L1–L2)', 'Cremasteric reflex (L1–L2)'), L('Colon descendente y recto · vejiga · órganos sexuales', 'Descending colon and rectum · bladder · sex organs')),
  L2: N(L('Cara anterior del muslo', 'Front of the thigh'), L('Mitad del muslo, cara anterior', 'Middle of the front of the thigh'), L('Flexión de cadera · aducción', 'Hip flexion · bringing the leg inward'), L('Cremastérico', 'Cremasteric reflex'), L('Colon descendente y recto · vejiga · órganos sexuales', 'Descending colon and rectum · bladder · sex organs')),
  L3: N(L('Cara interna del muslo hasta la rodilla', 'Inner thigh down to the knee'), L('Cóndilo femoral interno (cara interna de la rodilla)', 'Medial femoral condyle (inner knee)'), L('Estirar la rodilla (cuádriceps)', 'Straightening the knee (quadriceps)'), L('Rotuliano (L3–L4)', 'Knee-jerk reflex (L3–L4)'), null),
  L4: N(L('Cara interna de la pierna y del tobillo', 'Inner shin and inner ankle'), L('Maléolo interno', 'Inner ankle bone (medial malleolus)'), L('Levantar la punta del pie (tibial anterior)', 'Lifting the foot up (tibialis anterior)'), L('Rotuliano (L4)', 'Knee-jerk reflex (L4)'), null),
  L5: N(L('Cara externa de la pierna, dorso del pie y dedo gordo', 'Outer shin, top of the foot and big toe'), L('Dorso del pie, en la 3.ª articulación metatarsofalángica', 'Top of the foot, at the 3rd toe joint'), L('Levantar el dedo gordo (extensor del hallux) · glúteo medio', 'Lifting the big toe (extensor hallucis) · gluteus medius'), L('Sin reflejo confiable (a veces isquiotibial interno)', 'No reliable reflex (sometimes medial hamstring)'), null),
  S1: N(L('Borde externo del pie, meñique del pie y planta', 'Outer edge of the foot, little toe and sole'), L('Cara externa del talón', 'Outer side of the heel'), L('Ponerse en puntas de pie (gemelos y sóleo) · glúteo mayor', 'Standing on tiptoes (calf muscles) · gluteus maximus'), L('Aquiliano (S1)', 'Ankle-jerk reflex (S1)'), null),
  S2: N(L('Parte de atrás del muslo', 'Back of the thigh'), L('Centro del hueco poplíteo (detrás de la rodilla)', 'Middle of the back of the knee'), L('Doblar la rodilla (isquiotibiales) · flexión de dedos', 'Bending the knee (hamstrings) · toe flexion'), L('Anal y bulbocavernoso (S2–S4)', 'Anal and bulbocavernosus reflexes (S2–S4)'), L('Parasimpático: vejiga, recto y función sexual', 'Parasympathetic: bladder, rectum and sexual function')),
  S3: N(L('Glúteos, zona del isquion', 'Buttocks, over the sitting bone'), L('Tuberosidad isquiática', 'Ischial tuberosity (sitting bone)'), L('Piso pélvico', 'Pelvic floor'), L('Anal y bulbocavernoso', 'Anal and bulbocavernosus reflexes'), L('Parasimpático: vejiga, recto y función sexual', 'Parasympathetic: bladder, rectum and sexual function')),
  S4: N(L('Zona perianal', 'Area around the anus'), L('Zona perianal, a menos de 1 cm del ano (punto clave S4–5 combinado)', 'Perianal area, within 1 cm of the anus (combined S4–5 key point)'), L('Esfínter anal externo · piso pélvico', 'External anal sphincter · pelvic floor'), L('Anal y bulbocavernoso', 'Anal and bulbocavernosus reflexes'), L('Parasimpático: vejiga, recto y función sexual', 'Parasympathetic: bladder, rectum and sexual function')),
  S5: N(L('Zona perianal más interna', 'Innermost area around the anus'), L('Zona perianal, a menos de 1 cm del ano (punto clave S4–5 combinado)', 'Perianal area, within 1 cm of the anus (combined S4–5 key point)'), L('Esfínter anal externo', 'External anal sphincter'), null, null),
  Co1: N(L('Piel sobre el cóccix', 'Skin over the coccyx'), null, L('Músculo coccígeo', 'Coccygeus muscle'), null, null)
};
export const NERVE_ORDER = Object.keys(NERVES);
export const nerveRegion = (id) => id.startsWith('Co') ? 'coccygeal' : ({ C: 'cervical', T: 'thoracic', L: 'lumbar', S: 'sacral' })[id[0]];

// Discos: qué raíz suele comprimir una hernia posterolateral (la más común).
export const DISCS = ['C2-C3','C3-C4','C4-C5','C5-C6','C6-C7','C7-T1','T1-T2','T2-T3','T3-T4','T4-T5','T5-T6','T6-T7','T7-T8','T8-T9','T9-T10','T10-T11','T11-T12','T12-L1','L1-L2','L2-L3','L3-L4','L4-L5','L5-S1'].map(id => {
  const [a, b] = id.split('-');
  let root;
  if (a[0] === 'C') root = b[0] === 'T' ? 'C8' : 'C' + (+b.slice(1));
  else if (a[0] === 'T') root = null;
  else root = b === 'S1' ? 'S1' : 'L' + (+b.slice(1));
  const freq = { 'C5-C6': L('Uno de los dos niveles de hernia cervical más frecuentes', 'One of the two most common cervical herniation levels'), 'C6-C7': L('Uno de los dos niveles de hernia cervical más frecuentes', 'One of the two most common cervical herniation levels'), 'L4-L5': L('Una de las dos hernias lumbares más frecuentes', 'One of the two most common lumbar herniations'), 'L5-S1': L('Una de las dos hernias lumbares más frecuentes', 'One of the two most common lumbar herniations') }[id];
  return { id, region: a[0] === 'C' ? 'cervical' : a[0] === 'T' ? 'thoracic' : 'lumbar', root, freq };
});

// Tabla quiropráctica tal como aparece en el póster de referencia de Mapa
// (columnas "Áreas y partes del cuerpo" y "Posibles síntomas"). Reemplaza los valores de arriba.
const HEAD = L('Dolores de cabeza (incluida migraña), dolor en la nuca, detrás de los ojos o en las sienes, tensión en la frente', 'Headaches (including migraines), aches at the back of the head, behind the eyes or in the temples, tension across the forehead');
const ABD = L('Síntomas atribuidos a tiroides, corazón, pulmones, vesícula, hígado, estómago, páncreas, bazo, suprarrenales y riñones', 'Symptoms attributed to the thyroid, heart, lungs, gallbladder, liver, stomach, pancreas, spleen, adrenal glands and kidneys');
const ARMS = L('Dolor en brazos, manos, codos o dedos', 'Pain and soreness in the arms, hands, elbows or fingers');
const GUT = L('Problemas atribuidos a intestinos, órganos sexuales, útero, vejiga y próstata', 'Trouble attributed to the intestines, sex organs, uterus, bladder and prostate');
export const CHART = {
  C1: CH(L('Parte de atrás de la cabeza', 'Back of the head'), HEAD),
  C2: CH(L('Distintas zonas de la cabeza', 'Various areas of the head'), HEAD),
  C3: CH(L('Costado y frente del cuello', 'Side and front of the neck'), HEAD),
  C4: CH(L('Parte alta de la nuca', 'Upper back of the neck'), L('Dolor en los músculos o la articulación de la mandíbula', 'Jaw muscle or joint aches and pains')),
  C5: CH(L('Medio del cuello y parte alta de los brazos', 'Middle of the neck and upper arms'), L('Dolor en los músculos o la articulación de la mandíbula', 'Jaw muscle or joint aches and pains')),
  C6: CH(L('Parte baja del cuello, brazos y codos', 'Lower neck, arms and elbows'), L('Mareos, nerviosismo, vértigo', 'Dizziness, nervousness, vertigo')),
  C7: CH(L('Parte baja de los brazos, hombros', 'Lower arms, shoulders'), L('Tensión y rigidez en la nuca y la garganta', 'Soreness, tension and tightness in the back of the neck and throat')),
  T1: CH(L('Manos, muñecas, dedos, tiroides', 'Hands, wrists, fingers, thyroid'), L('Dolor, molestia y rigidez en la zona del hombro', 'Pain, soreness and restriction in the shoulder area')),
  T2: CH(L('Corazón, válvulas y arterias coronarias', 'Heart, its valves and coronary arteries'), L('Bursitis, tendinitis', 'Bursitis, tendonitis')),
  T3: CH(L('Pulmones, bronquios, pleura, pecho', 'Lungs, bronchial tubes, pleura, chest'), ARMS),
  T4: CH(L('Vesícula y conducto colédoco', 'Gallbladder and common bile duct'), ARMS),
  T5: CH(L('Hígado, plexo solar', 'Liver, solar plexus'), L('Dolor u opresión en el pecho, asma, dificultad para respirar', 'Chest pain or tightness, asthma, difficulty breathing')),
  T6: CH(L('Estómago, zona media de la espalda', 'Stomach, mid-back'), L('Dolor y molestia en la espalda media o media-baja', 'Middle or lower-middle back pain and soreness')),
  T7: CH(L('Páncreas, duodeno', 'Pancreas, duodenum'), ABD),
  T8: CH(L('Bazo, espalda media-baja', 'Spleen, lower mid-back'), ABD),
  T9: CH(L('Glándulas suprarrenales', 'Adrenal glands'), ABD),
  T10: CH(L('Riñones', 'Kidneys'), ABD),
  T11: CH(L('Uréteres', 'Ureters'), ABD),
  T12: CH(L('Intestino delgado, espalda media y baja', 'Small intestine, mid and lower back'), ABD),
  L1: CH(L('Válvula ileocecal, intestino grueso', 'Ileocecal valve, large intestine'), GUT),
  L2: CH(L('Apéndice, abdomen, parte alta de la pierna', 'Appendix, abdomen, upper leg'), GUT),
  L3: CH(L('Órganos sexuales, útero, vejiga, rodillas', 'Sex organs, uterus, bladder, knees'), L('Dolor y molestia lumbar', 'Low back pain, aches and soreness')),
  L4: CH(L('Próstata, zona lumbar', 'Prostate gland, lower back'), L('Dificultad para caminar', 'Trouble walking')),
  L5: CH(L('Nervio ciático, piernas, tobillos, pies', 'Sciatic nerve, lower legs, ankles, feet'), L('Dolor en piernas, rodillas, tobillos y pies', 'Leg, knee, ankle and foot soreness and pain')),
  S: CH(L('Huesos de la cadera, glúteos', 'Hip bones, buttocks'), L('Ciática, dolor en la cadera y los glúteos', 'Sciatica, pain or soreness in the hips and buttocks')),
  Co: CH(L('Recto, ano', 'Rectum, anus'), L('Molestias rectales', 'Rectal trouble'))
};
VERTEBRAE.forEach(v => { v.chart = CHART[v.id]; });
