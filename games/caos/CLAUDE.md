# CAOS de color — contexto del juego

Ver primero el `CLAUDE.md` de la raíz del repo. Este archivo cubre solo lo propio de CAOS.

## Qué es
Herramienta de juego para dibujar: desde el inicio se elige un modo y da algo al azar.
- **Retos**: una carta con un desafío ("Modo noche", "Pasado por agua", "Navidad"…).
- **Paletas**: una paleta de colores con nombre ("Constructivismo"…). Tocando un color se ven marcadores parecidos.
- **Dado** (antes "Números"): un número del 1 al 6 con una consigna ("Nivel de detalle"…).
Se publica en `/caos/`.

## Estado
- **Limpio, sin nada de Figma** (nov 2026). Comparado contra caosdecolor.figma.site: portada igual en 1440px y 390px; los tres modos funcionan.
- Se sacaron 3 imports que no se usaban.
- Peso de imágenes: 37 MB → 2,8 MB.

## Diseño "D" (dic 2026)
Sale del canvas de Claude "CAOS" (versión D de celu, de Lucía, + la versión de compu).
- **Inicio** (`Inicio.tsx`): logo, "Un dibujo, mil posibilidades" / "Cada aventura es única" y 3 tarjetas (Retos, Paletas, Dado) con su imagen asomando arriba. Celu en columna; compu con el logo a la izquierda. Entrada suave (se apaga con "reducir movimiento").
- **Cada modo** usa `PantallaModo.tsx`: botón de volver arriba; selector de modos abajo en celu y arriba en compu; línea de ayuda. Sacar otro: tocar el resultado, deslizar a un costado (celu), barra espaciadora o botón "Otro reto / Otra paleta / Tirar otra vez" (compu). Colores de cada modo en `TEMAS`.
- En Paletas se sacó el cambio "Franjas/Fichas": queda solo franjas. El cartel de marcadores no cambió.
- **Animaciones al sacar otro** (CSS en `styles.css`; con "reducir movimiento" solo se funden, sin moverse):
  - Retos: la carta sale a la izquierda girando y la nueva entra desde la derecha con un rebote chico. La carta siguiente se precarga antes, así nunca aparece a medias.
  - Paletas: siempre hay 8 franjas. Los colores pasan al nuevo en ola, con un brillo suave; si la paleta tiene 4 colores, las otras 4 se achican hasta desaparecer.
  - Dado: el número salta y se bambolea mientras pasan números al azar, con una sombra abajo, y al final cae con un rebote. Las 6 imágenes se precargan.
  - En Retos y Dado la carta/número y la columna de texto tienen medidas fijas, para que nada se corra al cambiar.
- La frase de las tarjetas usa la clase `texto-libre` (en `games/_shared/botones.css`) para poder bajar de renglón.

## Marcadores parecidos (Paletas)
- Al tocar un color se muestran 3 sugerencias, una por marca: **Copic** (357 colores), **Ohuhu** (468) y **Posca** (50; sin metalizados ni glitter, que en pantalla no se parecen a la tinta).
- Para cada marca se elige su color más parecido "a ojo" (espacio de color Lab).
- Datos: los catálogos que juntó Lucía están en `assets-src/marcadores/*.html`. `node scripts/generar-marcadores.mjs` (desde la raíz) arma `src/marcadores.ts`. Para sumar o corregir colores: cambiar el catálogo y volver a correr el script.
- Los hex son aproximados (salen de muestras digitales o capturas).

## Estructura
```
assets-src/          originales PNG (NO se publican)
  retos/             32 cartas de retos (nombre = texto de la carta)
  numeros/           1.png … 6.png
  inicio/            paletas.png y dado.png (imágenes de las tarjetas del inicio)
  marcadores/        catálogos de colores de Copic, Ohuhu y Posca (de ahí sale src/marcadores.ts)
  logo-caos.png
  tamanos.json
public/              favicon.png y og.jpg
src/
  main.tsx, App.tsx
  marcadores.ts       colores de los marcadores (GENERADO, no editar a mano)
  components/
    CardsGame.tsx        modo Retos (lista de retos y sus textos)
    PalettesGame.tsx     modo Paletas (lista de paletas)
    DiceGame.tsx         modo Dado
    Inicio.tsx           pantalla de inicio
    PantallaModo.tsx     marco común de los 3 modos (volver, selector, ayuda, gestos)
  styles.css          Tailwind + fuentes compartidas + tema
```

## Cómo se trabaja
- Probar: `cd games/caos && npm install && npm run dev`.
- Agregar un reto: poner la imagen en `assets-src/retos/`, desde la raíz `npm run optimize -- games/caos`, y sumarlo en `CardsGame.tsx` con su texto.
- Librerías: React y Tailwind (`clsx` quedó en package.json pero ya no se usa).

## Pendientes / ideas
