// La Viborita (todavía sin limpiar): convierte sus imágenes de Figma (PNG enormes) a WebP.
// Lee games/viborita/src/assets/*.png y escribe games/viborita/src/assets-webp/*.webp
// (mismo nombre, máximo 1400px). vite.config.ts apunta cada `figma:asset/<hash>.png` al WebP.
// Volver a correr si cambia o se agrega una imagen:  node scripts/viborita-webp.mjs
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

const origen = 'games/viborita/src/assets';
const destino = 'games/viborita/src/assets-webp';
await mkdir(destino, { recursive: true });
let antes = 0, despues = 0;
for (const f of (await readdir(origen)).filter((f) => f.endsWith('.png'))) {
  const salida = path.join(destino, f.replace(/\.png$/, '.webp'));
  await sharp(path.join(origen, f))
    .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 85, alphaQuality: 90, effort: 5 })
    .toFile(salida);
  antes += (await stat(path.join(origen, f))).size;
  despues += (await stat(salida)).size;
}
console.log(`Listo: ${(antes / 1e6).toFixed(1)} MB → ${(despues / 1e6).toFixed(1)} MB`);
