# Juego de memoria — contexto del juego

Ver primero el `CLAUDE.md` de la raíz del repo. Este archivo cubre solo lo propio de Memoria.

## Qué es
Memotest con cartas hexagonales: hay que encontrar los pares antes de que se acabe el tiempo.
3 niveles (Fácil, Medio, Difícil) con 8 tableros cada uno, puntaje por nivel, y **cartas especiales**
(bomba, congelada, enterrada —se libera con el pico—, mágica, nube, pista, suerte, mezclar).
Se publica en `/memoria/`. El tema y el modo elegidos se guardan en el navegador (`localStorage`).

- **Temas de cartas** (`src/components/Configuracion.tsx`): monstruos, animales, huerto y gatos. Cada tema tiene 5 elementos (magia, fuego, aire, tierra, agua) × 4 cartas = 20 cartas.
- Hay una guía de cartas (`GuiaDeCartas.tsx` + `DetalleDeCarta.tsx`) y un botón para compartir.

## Estado
- **Hielo y tierra (dic 2026)**: el hielo se descongela a los 10 s de aparecer en medio (antes el reloj arrancaba con el primer toque) y a los 10 s de tocarlo en difícil (antes 20 s); el reloj revisa 4 veces por segundo. El nivel difícil 5 tenía tierra sin pico: se agregó, y además hay una regla al armar el mazo (si hay tierra, hay al menos un pico; un pico libera todas las enterradas).
- **Cartas que giran (dic 2026)**: componente `Volteo` en `src/components/Game.tsx`: al destapar o tapar, la carta gira hasta quedar de canto (0,16s), cambia de cara y termina de girar. Lo usan todas las cartas (normales y especiales). Con "reducir movimiento" cambia sin animar.
- **Efecto al formar un par (dic 2026)**: cada personaje suelta un efecto de su elemento cuando se forma su par (fila en la planilla de personajes: `monsterId` 0-3 mágicos → estrellitas, 4-7 fuego → chispas, 8-11 aire → soplidos de costado, 12-15 tierra → pétalos y hojas que caen, 16-19 agua → burbujas que suben). Usa la misma `Rafaga` (función `efectoDePar`). Las cartas quedan quietas al hacer par: se sacó el agrandarse y sacudirse que traía Figma (Lucía eligió "nada", solo partículas).
- **Efecto al destapar o desbloquear (dic 2026)**: las cartas especiales (hielo, fuego, tierra, magia, nube) sueltan una ráfaga de un instante cuando se dan vuelta o se desbloquean (se descongela, se apaga, se desentierra): esquirlas, chispas que suben, migas que caen, estrellitas o bocanadas. `GameCard` envuelve a `CartaBase` y mira el cambio de estado; `Rafaga` dibuja las partículas. Lucía NO quiere movimientos continuos en las cartas (los probamos y los sacamos). Con "reducir movimiento" no hay ráfaga.
- **Limpio, sin nada de Figma** (nov 2026). Comparado contra la versión publicada en Figma (juegodememoria.figma.site): inicio igual en 1440px y 390px; carga, tablero y cartas funcionan.
- **No faltaba ninguna imagen**: la pantalla de carga tenía anotadas versiones viejas de 40 cartas. Ahora usa exactamente las mismas cartas que el juego (la fuente de verdad son los mazos de `Configuracion.tsx`, que coinciden con `Game.tsx`). Antes la pantalla de carga se veía incompleta.
- Se sacaron 7 imports que no se usaban.
- Peso de imágenes: 71 MB → 6,2 MB.

- **Tablero auto-ajustable** (`Game.tsx`, "Cards Grid"): se mide el tamaño natural del tablero y se elige la escala más grande que entre debajo del encabezado (140px celular / 210px compu) en el alto real de la pantalla, centrado y sin scroll. La escala por nivel de `getCardScale()` es solo un tope (×1,2). Se sacaron los márgenes negativos a mano por nivel.
- **Inicio en celular** (`Home.tsx`): columna que fluye en `h-dvh` (logo + Ajustes, tarjetas de niveles, ilustración con "Compartilo" que se achica para entrar). Antes eran posiciones fijas desde el centro: en celulares altos quedaba un hueco y en bajos la tarjeta tapaba el logo. Probado en 375x667, 390x844 y 430x932.

## Estructura
```
assets-src/                 originales PNG (NO se publican)
  cartas/<tema>/<elemento>-<n>.png   80 cartas (monstruos, animales, huerto, gatos)
  especiales/               cartas especiales (bomba, congelada, enterrada, mágica, nube, pista, suerte, pico…)
  niveles/ hexagonos/       fondos de los hexágonos
  guia/                     imágenes de la guía de cartas
  decoracion/ carga/ inicio/ temas/ configuracion/
  logo.png, corazon-firma.png
  tamanos.json              ancho máximo por carpeta/imagen
public/                     favicon.png y og.jpg
src/
  main.tsx, App.tsx
  components/
    Home.tsx                inicio (niveles, compartir)
    Game.tsx                el juego — archivo muy grande (~2400 líneas)
    Configuracion.tsx       ajustes y MAZOS de cartas por tema
    TemaSelector / ModoSelector / GuiaDeCartas / DetalleDeCarta / GameOverModal / ShareBanner / LoadingScreen / Logo
  disenos/tableros/         formas de los tableros por nivel (exportadas de Figma)
  disenos/guia/             piezas de la guía
  svg/                      trazos vectoriales de íconos, por pantalla
  styles.css                Tailwind + fuentes compartidas + tema + animaciones
```

## Cómo se trabaja
- Probar: `cd games/memoria && npm install && npm run dev`.
- Cambiar una carta: reemplazar el PNG en `assets-src/cartas/<tema>/` y desde la raíz correr `npm run optimize -- games/memoria`.
- Librerías: React, `motion` (animaciones), `lucide-react` (íconos), `clsx` y Tailwind.

## Tablero: filas de cada nivel
- Cada nivel tiene un dibujo fijo de filas (`dibujoDelNivel` en `Game.tsx`) que tiene que sumar **exactamente** la cantidad de cartas del nivel: parejas × 2 + especiales (suerte, mezclar, ganaste, pico, bomba, sin pareja).
- Bug arreglado (dic 2026): en Difícil 4, 5 y 6 el dibujo tenía una carta menos, así que una quedaba sin dibujar y a veces no se podía ganar. En Medio 1 y 2 sobraban lugares.
- Red de seguridad: si un dibujo no coincide con la cantidad de cartas, `getGridLayout` arma filas de 2 y 3 para que entren todas. Si cambiás la configuración de un nivel, revisá su dibujo.

## Pendientes / ideas
- `Game.tsx` es enorme: separar lógica del tablero, cartas especiales e interfaz.
- Los mazos de cartas se importan en varios archivos (Configuracion, Game, LoadingScreen): conviene un solo archivo `cartas.ts`.
