# 🚀 Misión Tercero

Juegos educativos para **cualquier niño o niña de 3º de Primaria**. Sin nombres propios, sin datos personales.

- **5 mundos, 25 misiones**: Matemáticas, Lengua, English, Valencià y Conocimiento del Medio.
- **Juegos chulos, no ejercicios aburridos**: meteoritos, memory, clasificar animales, cofres de palabras, carreras de sumas, relojes, tiendas…
- **Tablas del 1 al 10**, mezcladas (nunca en orden) y con selector de tabla.
- **Estrellas, puntos y niveles**: Explorador novato → Cazador de estrellas → Héroe de tercero → Leyenda de la misión.
- **Progreso guardado** en el propio aparato (localStorage). Sonidos con WebAudio y confeti al ganar.
- **Móvil, tablet y ordenador**. Funciona offline (PWA con `sw.js`).

## Cómo jugar

1. Abre `index.html` (o la web en GitHub Pages).
2. Elige un mundo del mapa.
3. Juega sus 5 misiones. Cada misión superada da 3 estrellas.
4. El botón **«Seguir la misión»** te lleva a la primera misión que te falta.

## Estructura (bien organizada en subcarpetas)

```
Mision-tercero-/
├── index.html            # Portada, mapa de mundos, misiones y juegos
├── css/
│   └── styles.css        # Todo el estilo 2030 (cielo, neón, islas)
├── js/
│   ├── app.js            # Núcleo: mapa, progreso, sonidos, confeti, niveles
│   ├── data.js           # Catálogo de 5 mundos / 25 misiones + bancos de preguntas
│   └── games/            # ¡Un archivo por juego!
│       ├── meteoritos.js      # Tablas 1–10
│       ├── memory-english.js  # Memory de animales EN–ES
│       ├── clasifica.js       # Clasifica el animal
│       ├── cofre.js           # El cofre de palabras (Lengua y Valencià)
│       ├── sumas-restas.js    # Carrera de sumas y restas
│       ├── quiz.js            # Motor genérico de preguntas (resto de misiones)
│       ├── valencia.js        # Juegos de Valencià (usa quiz.js)
│       └── english-words.js   # Juegos de English (usa quiz.js)
├── juegos/
│   ├── matematicas/README.md
│   ├── lengua/README.md
│   ├── english/README.md
│   ├── valencia/README.md
│   └── conocimiento/README.md
├── manifest.json         # PWA
└── sw.js                 # Service worker (offline)
```

## Las 25 misiones

| Mundo | Misiones |
|---|---|
| 🔢 Galaxia Numérica (Matemáticas) | Meteoritos de tablas · Carrera de sumas y restas · El reloj loco · La tienda del espacio · Jefe final: desafío mixto |
| 📖 Reino de las Palabras (Lengua) | El cofre de palabras · Río de sílabas · Atrapa la palabra · El tren de frases · Cuento a medias |
| 🇬🇧 English Island (English) | Memory de animales · Escucha y toca · ¿Qué falta? · Frases locas · Simon says |
| 🍊 Terra Valenciana (Valencià) | El cofre valencià · Colors i números · Completa la frase · Traductor exprés · Llig i respon |
| 🌍 Planeta Vivo (Conocimiento) | Clasifica el animal · ¿Quién se come a quién? · Laboratorio del agua · Explorador de mapas · El cuerpo humano |

## Cómo añadir una misión o un juego nuevo

1. **Nueva misión con preguntas**: añade sus preguntas a `QUIZ_BANKS` en `js/data.js` (formato `{q, options:[...], a: índice}`) y una línea en el mundo que toque en `WORLDS`, con `game:'quiz'` y `bank:'tu-banco'`.
2. **Nuevo juego con mecánica propia**: crea un archivo en `js/games/mi-juego.js` con un objeto que tenga `start(area, mission, onDone)` —mira `meteoritos.js` como ejemplo—, añádelo con `<script>` en `index.html` y ponle una misión en `js/data.js`.
3. **Nuevo mundo**: añade un objeto a `WORLDS` en `js/data.js` y su carpeta en `juegos/`.

## Publicar en GitHub Pages

Settings → Pages → Deploy from a branch → `main` / `/ (root)`. La web queda en `https://raulmartinezdiaz81-oss.github.io/Mision-tercero-/`.

Hecho para aprender jugando. 🚀
