# Nayic — contexto del proyecto

Leé esto primero. Resume todo lo decidido para no tener que re-explicar.

## Quién y cómo trabajar
- La dueña es diseñadora de producto (Lucía), de Córdoba, Argentina. **No es desarrolladora**: explicá en español, simple, con pasos numerados y sin jerga. Si algo requiere que ella haga algo (GitHub, Vercel, DNS), dale los pasos exactos.
- Ya no quiere depender de Figma: todo lo que se publique tiene que ser código editable en este repo.
- Repo privado: https://github.com/lugarbarino/nayic (rama `main`). Local: `~/Documents/GitHub/nayic`.
- No hay `gh` ni Homebrew en su Mac. El permiso de `git push` a veces lo bloquea el sistema: en ese caso dale el comando para pegar en la app Terminal.
- **Lucía sube los cambios ella misma con GitHub Desktop** (Commit to main + Push origin). Claude NO commitea ni pushea: cuando un trabajo está terminado y probado (build completo OK), avisale "listo para subir" y pasale el texto del commit listo para pegar: **Summary** (una línea corta) y **Description** (2-4 viñetas simples, en español).
- A veces sube con trabajo a medias: antes de empezar, mirá `git log`/`git status`, y avisale si algo quedó incompleto (rompe el build de Vercel).

## Qué es
Sitio de mini juegos en **nayic.com.ar**: una landing y 6 juegos, todos en este repo. Todo se publica junto en un único proyecto de Vercel (plan Hobby, cuenta personal).

```
/            -> landing/            (Vite, JS vanilla)
/viborita/   -> games/viborita      La Viborita
/tetris/     -> games/tetris        Tetris Texturas
/gato/       -> games/gato          Gato (corre y flota, evita rocas)
/memoria/    -> games/memoria       Juego de memoria
/tateti/     -> games/tateti        Tateti
/caos/       -> games/caos          CAOS de color (retos, paletas y números al azar para dibujar)
```

- Los juegos vienen de **Figma Make** (React + Vite + Tailwind). Son proyectos independientes con su propio `package.json`.
- La landing la reconstruí desde el sitio de Figma Sites publicado (que no permite exportar código).
- Hoy los links públicos van a `*.figma.site` (laviborita, ttris, gatovolador, juegodememoria, tateti, caosdecolor). La landing nueva ya apunta a `/<juego>/`; los juegos salen de Figma cuando el dominio pase a Vercel.
- **Exports nuevos de Figma Make** (como CAOS, nov 2026) ya traen su propio resolvedor de `figma:asset` en `vite.config.ts` y vienen con todas las imágenes. Re-exportar Gato y Memoria probablemente recupere sus imágenes faltantes.

## Build y deploy
- `node scripts/build.mjs` compila la landing y cada juego (`vite build --base=/<juego>/ --outDir dist`) y lo junta todo en `dist/`.
- `vercel.json` (raíz): `framework: null`, `installCommand: "echo skip"`, `buildCommand: "node scripts/build.mjs"`, `outputDirectory: "dist"`.
- En Vercel el proyecto debe importarse con **Root Directory = `./`** y **Application Preset = Other** (si no, detecta "Services" o solo la landing).
- Probar local: `node scripts/build.mjs` y servir `dist/` (por ejemplo `npx serve dist`).
- Dominio: pendiente de conectar. Agregar `nayic.com.ar` en Vercel → Settings → Domains y cargar los registros DNS donde esté el DNS del dominio (NIC Argentina u otro; hoy apunta a Figma Sites). Figma sigue online hasta cambiar el DNS.

## Landing (`landing/`)
- **Rediseño dic 2026 (Figma de Lucía, archivo "Gato")**: logo nuevo de Nayic en 3D (`assets-src/logo-nayic.png` → `public/img/logo-nayic.webp`) en todas las resoluciones. Bajada: "Mini juegos, hechos en Córdoba." + "Gratis, sin publicidad ni descargar nada." **Compu**: personajes según la captura de Lucía (flor arriba izq., L de Tetris arriba der., gato volando solo a la izquierda, monstruo abajo izq., cruz abajo der., víbora sobre el logo). **Hasta 900px** (tablet y celu) se usa el diseño de celu (nodo 2006-243, ancho 390): medidas en `--u` = 1px del diseño (`min(100vw,520px)/390`), todo centrado; en los juegos cada personaje asoma arriba de su ícono (`.asoma-<id>`).
- **Diseño actual: "patio de personajes"** (nov 2026, salió del canvas de Claude "Nayic landing pro", pantalla "patio v2"). Secciones:
  1. **Portada**: logo de Nayic al centro, con la víbora apoyada arriba y el gato (con estela de burbujas) llegando sobre la "N". Alrededor flotan la flor (CAOS), el monstruo (Memoria), la pieza L (Tetris) y la cruz (Tateti). Cada personaje es un link a su juego, muestra su nombre al pasar el mouse y se mueve un poco con el mouse (solo en compu). Bajada: "Mini juegos con acento propio…".
  2. **"¿Cuál elegís hoy?"**: los 6 juegos como mini apps (ícono con el LOGO del juego sobre el color de su pantalla + el personaje asomándose). Debajo solo tipo de juego y una frase (no se repite el nombre: ya lo dice el logo). Hover sutil: el ícono sube 4px y el personaje se asoma. 3 por fila; 2 en celular.
  3. **Instalar**: "Tené Nayic a mano, como una app", pestañas Safari / Chrome con 3 pasos (en Android arranca en Chrome).
  4. **Pie** en una línea: "Hecho con ❤ desde Córdoba, Argentina" (late al llegar) + "Dejar feedback →" (https://tally.so/r/0Qer7Z).
- Entradas: la portada aparece en cascada al cargar; el resto aparece al bajar (`.revelar`, IntersectionObserver en `main.js`). Todo se apaga con "reducir movimiento".
- Datos en `landing/src/games.js`: juegos (logo, color, textos, personaje), personajes flotantes y pasos de instalación. Posición de cada personaje en `style.css` (`.pj-<id>`), con valores propios para tablet (≤900px) y celular (≤600px).
- **Imágenes**: originales en `landing/assets-src/` (NO se publican): `logos/` (logos 3D de cada juego), `personajes/` (gato con burbujas, víbora), `og.png`. `npm run optimize` (en `landing/`) genera los WebP en `public/img/` (`logos/`, `personajes/`, `corazon.webp`, `og.jpg`). La flor, el monstruo, la cruz y el corazón se toman de los originales de los juegos (no se copian); la pieza L de Tetris se arma con la gomita roja del juego. Peso de imágenes: ~460 KB.
- La víbora es chica (viene del Figma de 266px): si aparece un original más grande, ponerlo en `assets-src/personajes/vibora.png`.
- **404, robots y sitemap** (dic 2026): `landing/public/404.html` (página "Uy, acá no hay nada" con el gato; Vercel la muestra sola), `robots.txt` y `sitemap.xml` con las 7 direcciones de nayic.com.ar. Si se agrega un juego, sumarlo al sitemap.
- **Caché** (en `vercel.json` → `headers`): `/assets/*` y `/<juego>/assets/*` (los 6 juegos, CAOS incluido) con `immutable` 1 año (Vite les pone hash en el nombre); `/img/*` y `/fonts/*` 30 días (sin hash en el nombre).
- Colores: fondo `#2b2031`, secciones `#1d171f`, lila `#d7c1e8`. Tipografías: Capriola (títulos) y Plus Jakarta Sans (texto). Giant Boss ya no se usa en la landing.
- Probar: `npx vite landing` (o `node scripts/build.mjs` y servir `dist/`). Probado a 390, 820 y 1440px.

## Favicons e imágenes para compartir
- Copiados de los sitios de Figma (nov 2026). Landing: `landing/public/favicon.png` y `landing/assets-src/og.png` (→ `public/img/og.jpg` con `npm run optimize`). Cada juego: `games/<juego>/public/favicon.png` y `public/og.jpg` (1200x630), más título, descripción y meta `og:` en su `index.html` (textos originales de Figma).
- Los favicons son de 48x48 (lo que publica Figma). Falta un ícono grande (512x512) para `apple-touch-icon` / pantalla de inicio del celular.
- Las `og:image` apuntan a `https://nayic.com.ar/...`: funcionan recién cuando el dominio apunte a Vercel.

## Logos de los juegos
- Los logos 3D nuevos (originales en `landing/assets-src/logos/`) ya están en cada juego (dic 2026): cada uno se colocó en el mismo lugar y tamaño que ocupaba el logo viejo dentro de su imagen, así no se movió ningún diseño. También los de las pantallas de carga de Memoria y Tetris.
- Quedan con el logo viejo, a propósito: CAOS (su portada usa la versión apilada, y el logo nuevo es horizontal), el logo apilado de Tetris en Ajustes y el recorte con fondo negro de Ajustes de Memoria.

## Fuentes de los juegos
- El código de Figma Make pide fuentes con nombres de Figma (`font-['SF_Pro:Bold',sans-serif]`, `Capriola:Regular`, `Inter`…). Figma Sites las cargaba solo; el código exportado no trae ninguna, así que fuera de Figma se veían con la letra genérica del sistema.
- Solución: `games/_shared/fuentes.css` + `games/_shared/fuentes/*.woff2` (Capriola, Plus Jakarta Sans, Inter; licencia SIL OFL, sacadas de los paquetes `@fontsource` instalados en la raíz). Cada juego lo importa al principio de su CSS (`@import '../../_shared/fuentes.css'`). Los juegos limpios tienen `server.fs.allow: ['..']` en `vite.config.ts` para que funcione en modo dev.
- **SF Pro** (la más usada) es de Apple y su licencia no permite publicarla: se reemplaza por **Inter**. Con eso Gato quedó igual a Figma salvo diferencias de 1-2px en textos.
- **Botones en una línea**: `games/_shared/botones.css` (importado en cada juego después de `fuentes.css`) hace que el texto de los botones nunca se parta: los textos de Figma tienen ancho fijo pensado para SF Pro y con Inter algunos no entraban ("Jugar de / nuevo"). OJO: la regla aplica solo a los textos (`p`, `span` sin imágenes), nunca al botón entero: con `min-width: max-content` en el botón, las casillas de Tateti (botones con imágenes grandes) se estiraban al ancho de la imagen y rompían el tablero en celu.

## Celular (todos los juegos)
- Cada juego tiene en su CSS un bloque "===== Celular =====": `html, body` con el **color de fondo del juego** (así al "rebotar" o en los costados no se ve blanco), `overscroll-behavior: none` (sin rebote ni tirar-para-recargar) y alto mínimo `100dvh`. También `theme-color` en `index.html` con ese color (tiñe la barra del navegador).
- Todos los `h-screen` / `min-h-screen` / `100vh` se pasaron a `h-dvh` / `min-h-dvh` / `100dvh`: el alto **real** visible (descuenta la barra del navegador del celular). No volver a usar `vh`.
- Botones táctiles: mínimo ~44px. No hacer pantallas como "cajas" de alto fijo con posiciones absolutas desde el centro: usar columnas que fluyan y ocupen `100dvh`.
- **App web instalable** ("Agregar a pantalla de inicio"): `landing/public/manifest.webmanifest` (display fullscreen, scope `/`, colores de Nayic) + íconos en `landing/public/icons/` generados con `node scripts/generar-iconos.mjs` desde `landing/assets-src/logo-nayic.svg` (el logo que pasó Lucía). La landing y cada juego enlazan el manifiesto y tienen las metas de iPhone (`apple-mobile-web-app-*`, `apple-touch-icon`). Abierta desde el ícono no muestra barras del navegador, también en iPhone.
- **Pantalla completa al jugar**: `games/_shared/pantalla-completa.ts` → `pantallaCompletaAlJugar()` se llama en el botón de empezar de cada juego (Gato con `{ horizontal: true }`, que además traba la orientación). Solo en pantallas táctiles; en iPhone/Safari no es posible (se usa la app web).

## Juegos y Figma Make (cosas raras)
- Ya no queda ningún import `figma:asset` en el repo (dic 2026): todos los juegos están limpios.
- **Imágenes faltantes**: el export de Figma Make no trajo 4 imágenes de Gato (pantalla de precarga) y 38 de Juego de memoria (pantalla de carga con hexágonos). El plugin las reemplaza por un píxel transparente y avisa en el build. Para recuperarlas hay que re-exportar esos juegos desde Figma Make (*Download code*) o conseguir las imágenes. Hasta entonces la pantalla de carga de memoria se ve incompleta.
- Memoria y Viborita traían `outDir: 'build'`; el script fuerza `--outDir dist`.
- No subir `node_modules`, `dist` ni `build` (están en `.gitignore`).
- Los juegos pesan mucho por las imágenes (viborita ~228 MB, memoria ~181 MB). Ningún archivo pasa los 100 MB de GitHub.

## Pendientes
1. ~~Optimizar el peso de los juegos~~ (hecho, dic 2026): todos en WebP; dist entre 0,7 y 7 MB por juego.
2. Revisar el responsive/uso en móvil de cada juego (solo se revisó la landing).
1b. ~~Traer CAOS al repo~~ (hecho y limpio). Detalle pendiente en `games/caos/CLAUDE.md`.
1c. Limpieza de los juegos: borrar lo que Figma agrega y no se usa (~75% de los archivos, los 48 componentes de `ui/`, la mayoría de `imports/`, casi todas las dependencias), renombrar imágenes con nombres legibles y pasarlas a WebP. Después: un solo proyecto para landing + juegos, carpeta `shared/` común y plantilla para juegos nuevos.
   - **Tateti: hecho** (ver `games/tateti/CLAUDE.md`). Es el modelo a seguir: `assets-src/` con originales PNG renombrados → `npm run optimize -- games/<juego>` (script en `scripts/optimize-images.mjs`, usa `sharp` instalado en la raíz) → `src/assets/*.webp`; código en `src/` (`App.tsx`, `components/`, `svg/`, `styles.css`), sin alias `@`, sin plugin `figma-assets`, `package.json` solo con lo que se usa. Verificación: "huella" de la página (textos, imágenes y posiciones) antes y después en 1440px y 390px, más jugar una partida.
   - **Tetris: hecho** (ver `games/tetris/CLAUDE.md`). 20 MB → 1,8 MB.
   - **Gato: hecho** (ver `games/gato/CLAUDE.md`). Estaba en blanco fuera de Figma (faltaba la altura); no le faltaban imágenes (el precargador apuntaba a versiones viejas). 47,7 MB → 4,5 MB.
   - **Memoria: hecho** (ver `games/memoria/CLAUDE.md`). Tampoco faltaban imágenes: la pantalla de carga apuntaba a versiones viejas de 40 cartas; ahora usa los mazos del juego. 71 MB → 6,2 MB.
   - **CAOS: hecho** (ver `games/caos/CLAUDE.md`). 37 MB → 2,8 MB.
   - **La Viborita: hecho** (ver `games/viborita/CLAUDE.md`). 52 MB → 5 MB. Con esto ningún juego tiene código de Figma.
   - Ojo al buscar "versiones correctas" de una imagen: usar solo los archivos que el juego usa de verdad, nunca los `imports/` viejos sin usar (ahí hay versiones desactualizadas con el mismo nombre).
   - El script de reorganizar falla (sin mover nada) si un archivo importa algo que no está en el mapa: suelen ser imports sin usar; borrarlos y volver a correr.
   - Referencia para comparar: el juego publicado en `*.figma.site` (mientras exista), porque la versión exportada puede tener errores que Figma tapaba.
   - **Herramientas** (en `scripts/`): `analizar-juego.mjs` (qué archivos, paquetes e imágenes se usan; los imports solo de tipos no aparecen, revisarlos a mano) y `reorganizar-juego.mjs` (mueve código e imágenes según un mapa viejo→nuevo y reescribe todos los imports). Para nombrar imágenes: armar una planilla numerada con `sharp` y mirarla.
   - Los exports de Figma traen cosas olvidadas: carteles de depuración, imports a archivos que no existen. Revisar al limpiar.
   - **Bug a revisar en Gato**: igual que Tateti, le falta `html, body, #root { height: 100% }`; en Tateti eso hacía que la pantalla de juego quedara cortada arriba. Tetris no lo tenía (probado).
2b. ~~Recuperar las imágenes faltantes~~ (no faltaban: eran referencias viejas, ya corregido en Gato y Memoria).
3. Conectar el dominio nayic.com.ar a Vercel.
4. Un `CLAUDE.md` por juego en `games/<juego>/` con lo propio de cada uno (qué hace, assets, pendientes).
5. Lista de tareas: decidir entre GitHub Issues (requiere instalar `gh` y loguearse) o un `TASKS.md` en el repo.
6. Revisar que cada juego funcione bien bajo su ruta (`/viborita/`, etc.) y en móvil.
