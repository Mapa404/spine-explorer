# Spine Explorer

Atlas 3D interactivo de la columna vertebral, en español e inglés. Hermano de [Neuro Explorer](https://explorer-neuro.vercel.app/).

Pensado para pacientes, estudiantes y quiroprácticos: sirve para mostrar en consulta y para estudiar.

## Qué tiene

- **Atlas 3D**: las 24 vértebras móviles, sacro, cóccix, 23 discos, médula espinal y los 31 pares de nervios espinales. Ficha de cada estructura, vista aislada con las partes de la vértebra, separación de vértebras, colores por región y modo desafío.
- **Mapa de inervación**: qué segmentos inervan cada órgano según la anatomía (simpático, parasimpático y somático) y, por separado, cómo lo asocia la tabla quiropráctica tradicional.
- **Mapa de dermatomas**: frente y espalda pintados, con el trigémino en la cara; cada zona muestra su punto clave, miotoma y reflejo.
- **Mapa de músculos (miotomas)**: 45 músculos de frente y de espalda; cada raíz enciende los músculos que mueve (fuerte las principales, suave las secundarias) y cada músculo muestra raíces, nervio periférico, acción y cómo se prueba.
- **Lecciones guiadas** (10): regiones y curvas, anatomía de una vértebra, disco y hernia, médula y cola de caballo, raíces nerviosas, dermatomas y miotomas, reflejos, la columna y los órganos, postura, el ajuste quiropráctico.
- **Repaso**: 14 preguntas con explicación.
- **Modo consulta**: el modelo ocupa toda la pantalla con un texto simple, para mostrárselo a un paciente.

## Cómo está hecho

Sitio estático sin build: HTML, CSS y módulos JS. Three.js r170 está incluido en `/vendor`.

- `assets/spine.glb`: modelo armado con `tools/make_model.py` a partir de las mallas de BodyParts3D.
- `assets/landmarks.json`: puntos de referencia (canal vertebral, sacro, foramen magno) que usa la escena para generar la médula, las raíces nerviosas y el cóccix.
- `js/data-*.js`: todo el contenido bilingüe.

Para verlo en local: `python3 -m http.server` en la carpeta y abrir `http://localhost:8000`.

## Créditos

- Modelo 3D: [BodyParts3D](https://lifesciencedb.jp/bp3d/), © The Database Center for Life Science, licencia [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en). El archivo `assets/spine.glb` es una obra derivada (mallas simplificadas y reorientadas) y se comparte con la misma licencia.
- La figura del cuerpo del mapa de inervación y de los dermatomas sale de la malla de piel de BodyParts3D, y los órganos de sus mallas proyectadas de frente (`tools/organs2d.py`). El colon y la tiroides están dibujados a mano en su posición anatómica.
- El mapa de dermatomas se genera asignando cada zona de esa misma piel a su nervio según los mapas clínicos de referencia (`tools/dermatomes2d.py`). Los límites son aproximados.
- El mapa de músculos proyecta las mallas musculares de BodyParts3D de frente y de espalda (`tools/muscles2d.py`, datos en `tools/muscles_def.py`).
- Puntos sensitivos clave: estándar ISNCSCI (ASIA).
- Three.js © mrdoob y colaboradores, licencia MIT.

Contenido educativo: no reemplaza la consulta con un profesional de la salud.

Diseñado por [Mapa Bianchi](https://mapabianchi.online).

## Diseño

Usa el sistema de diseño **Spine Explorer (grafito)**: IBM Plex Mono, esquinas rectas, grilla de 24 px, bordes de 1 px y etiquetas en mayúsculas. La interfaz es grafito y neutra; el color lo ponen solo las regiones de la columna. Los tokens viven en `css/styles.css` y la escena 3D los lee en tiempo real (selección en grafito, hover y desafío en el color de resaltado).
