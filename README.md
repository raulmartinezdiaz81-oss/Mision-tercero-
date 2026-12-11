# 🦊 Misión Tercero

Juegos educativos para **cualquier niño o niña de 3º de Primaria**. Sin nombres propios, sin datos personales.

- **5 mundos, 25 misiones**: Matemáticas, Lengua, English, Valencià y Conocimiento del Medio.
- **Un plataformas de verdad, tipo Mario Bros, con un zorro**: corre, salta, coge estrellas, aplasta bichitos y golpea el bloque con la respuesta correcta para abrir cada puerta. Se resuelve mientras se juega.
- **Cada misión se abre en una ventana nueva** encima de la página (a pantalla completa en el móvil), con su título, las estrellas y una X para cerrar y volver donde estabas.
- **Tablas del 1 al 10**, mezcladas (con más peso en el 7 y el 8, que son las que más cuestan).
- **El progreso se guarda siempre**: estrellas, puntos, nivel, misiones completadas (con la mejor marca), medallas por mundo y la última misión jugada se guardan en el navegador (`localStorage`, clave `mision-tercero-progreso-v1`) y siguen ahí al volver. Cada guardado se comprueba leyendo de vuelta y la página avisa si el navegador no deja guardar. Además hay un **código de progreso** (`MT1-…`) para copiar y recuperar todo en otro móvil, tablet u ordenador. Hay un botón «Seguir jugando» para retomar la última misión y «Borrar mi progreso» en el pie (tocar dos veces para confirmar).
- **Corazones, sonidos y bandera final** con trofeo en cada nivel. Sin castigos duros: si golpea el bloque malo, se marca con una X y puede probar otro.
- **Móvil, tablet y ordenador** (controles táctiles y de teclado). Funciona sin conexión (PWA con `sw.js`).

## Cómo jugar

1. Abre `index.html` (o la web en GitHub Pages).
2. Elige un mundo del mapa o pulsa **«Jugar con el zorro»**.
3. Corre con ◀ ▶ (o las flechas del teclado), salta con el botón SALTAR (o Espacio) y golpea el bloque bueno.
4. Abre las 6 puertas, llega a la bandera y gana las estrellas de la misión.

## Estructura (bien organizada en subcarpetas)

```
Mision-tercero-/
├── index.html            # Portada, mapa de mundos, misiones y ventana del juego
├── css/
│   └── styles.css        # Todo el estilo
├── js/
│   ├── app.js            # Mundos, misiones y preguntas (WORLDS), sonidos, estrellas
│   └── games/            # El juego del zorro
│       ├── zorro.js      # Motor: correr, saltar, puertas, bichitos, corazones
│       └── zorro-draw.js # Dibujo del nivel (canvas) y bucle del juego
├── juegos/
│   ├── matematicas/README.md
│   ├── lengua/README.md
│   ├── english/README.md
│   ├── valencia/README.md
│   └── conocimiento/README.md
├── manifest.json         # PWA
└── sw.js                 # Service worker (sin conexión)
```

## Las 25 misiones

| Mundo | Misiones |
|---|---|
| 🔢 Valle de los Números (Matemáticas) | Bloques de tablas · Sumas y restas · El reloj del valle · La tienda del zorro · Jefe final numérico |
| 📖 Bosque de las Palabras (Lengua) | Bloques de ortografía · Río de sílabas · Atrapa la palabra · El tren de frases · Cuento a medias |
| 🇬🇧 English (English) | Animal blocks · School blocks · Colours and numbers · Frases locas · Simon says |
| 🍊 Valencià | El cofre valencià · Colors i números · Completa la frase · Traductor exprés · Llig i respon |
| 🌍 Conocimiento del Medio | Clasifica el animal · ¿Quién se come a quién? · Laboratorio del agua · Explorador de mapas · El cuerpo humano |

## Cómo añadir una misión o un juego nuevo

1. **Nueva misión con preguntas**: añade una línea en el mundo que toque en `WORLDS` (`js/app.js`), con su `gen` (tablas, sumas, reloj, dinero, mixto) o sus preguntas en el banco que toque. Aparece sola en el mapa, con su nivel del zorro listo.
2. **Nuevo generador de preguntas**: añade un `gen` nuevo en `genQuestion` (`js/app.js`).
3. **Nuevo mundo**: añade un objeto a `WORLDS` en `js/app.js` y su carpeta en `juegos/`.

## Publicar en GitHub Pages

Settings → Pages → Deploy from a branch → `main` / `/ (root)`. La web queda en `https://raulmartinezdiaz81-oss.github.io/Mision-tercero-/`.

Hecho para aprender jugando. 🦊
