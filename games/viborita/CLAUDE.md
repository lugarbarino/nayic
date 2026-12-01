# La Viborita — contexto del juego

Ver primero el `CLAUDE.md` de la raíz del repo. Este archivo cubre solo lo propio de La Viborita.

## Qué es
La víbora clásica: comé gemas para crecer y no te choques con vos misma. Cruza los bordes de la pantalla (sale por un lado y entra por el otro).
Tiene poderes (vida, estrella de inmunidad, reloj que frena, botella que achica, galleta que agranda, bomba que resta vidas), obstáculos (cactus y pozos) y modos de juego.
Se publica en `/viborita/`.

## Estado
- **Limpio, sin nada de Figma** (dic 2026). Comparado contra la versión anterior: inicio en 1440px y 390px, Ajustes y Comida (gemas y especiales) con los mismos textos e imágenes en las mismas posiciones; se jugó una partida comiendo gemas y doblando (curvas, dibujos, gestos de la cabeza y lengua) sin imágenes rotas.
- Antes: 141 archivos de código (se usaban 22), 43 paquetes (se usaban 4), 436 imágenes PNG (238 MB; se usaban 352). Ahora: 22 archivos, 4 paquetes, 352 imágenes. Publicado: 52 MB → 5 MB.
- Se cambió el logo viejo que quedaba en Ajustes y en la pantalla de carga por el nuevo (`assets-src/logo-ajustes.png`).
- La grilla llena la pantalla de punta a punta (casillas apenas estiradas, `medidasGrilla()` en `App.tsx`) y termina arriba de la barra del navegador del iPhone (`getPlayableHeight()` usa `100svh`).

## Estructura
```
assets-src/            originales PNG (NO se publican), con nombres legibles
  cabeza/              cabeza en 4 direcciones: neutral, pestañeando, lengua 1-3, chica/grande…
  cuerpo/              tramos rectos y codos de cada dibujo (patron-1 … patron-13), en tamaño normal, chico y grande
  cola/                cola en 4 direcciones (normal, chica, grande)
  gemas/               las 13 gemas que aparecen en el juego (gema-1 … gema-13)
  poderes/ obstaculos/ efectos/ interfaz/
  comida/              imágenes de la pantalla Comida (gemas y especiales)
  carga/ fin/ ajustes/ pantalla de carga, fin de partida y víbora de Ajustes
  logo.png, logo-ajustes.png
  tamanos.json         ancho máximo por carpeta (las cabezas medían 2876px y se dibujan a ~75px)
public/                favicon.png y og.jpg
src/
  main.tsx             arranque
  App.tsx              el juego (grilla, víbora, comida, poderes, modos) — archivo central, ~3800 líneas
  components/
    Inicio.tsx + BotonIniciar.tsx   pantalla de inicio
    FinDePartida.tsx                "Bueno… intentemos no morir ahora"
    Cargando.tsx                    pantalla de carga
    Ajustes.tsx + ViboraAjustes.tsx, Modo.tsx, Comida.tsx   pantallas de ajustes
    EncabezadoCelular.tsx           vidas/puntos en celular
    Temporizador.tsx, TemporizadorLento.tsx   reloj circular de la estrella y del reloj
  svg/                 trazos vectoriales de cada pantalla
  styles.css           Tailwind + fuentes y botones compartidos + tema y animaciones del juego
  assets/              WebP generados desde assets-src (no editar a mano)
```

## Cómo se trabaja
- Probar: `cd games/viborita && npm install && npm run dev`.
- Cambiar o agregar una imagen: ponerla en `assets-src/` y desde la raíz correr `npm run optimize -- games/viborita`.
- Librerías: React, `sonner` (avisos) y `clsx`.

## Pendientes / ideas
- `App.tsx` es enorme (~3800 líneas) y tiene cientos de imports de imágenes: se puede partir (víbora, comida, poderes, pantallas) y armar las listas de imágenes del cuerpo con un archivo aparte.
- Hay imágenes repetidas con distinto archivo (por ejemplo el corazón está en `interfaz/vida`, `comida/vida` y `carga/vida`; las gemas de `comida/` son otra copia de las de `gemas/`): se podrían unificar.
- La víbora de la landing (`landing/assets-src/personajes/vibora.png`) es chica (266px): `fin/vibora-enrollada.png` (2752px) podría servir como original más grande.
