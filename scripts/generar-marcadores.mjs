// Arma games/caos/src/marcadores.ts con los colores reales de Copic, Ohuhu y Posca.
// Lee los catálogos guardados en games/caos/assets-src/marcadores/*.html (solo los datos, no ejecuta nada).
// Uso (desde la raíz): node scripts/generar-marcadores.mjs
import fs from 'node:fs';
const dir = 'games/caos/assets-src/marcadores/';
const leer = (f, inicio) => {
  const s = fs.readFileSync(dir + f, 'utf8');
  const i = s.indexOf(inicio) + inicio.length - 1; // posición del "["
  let prof = 0, j = i;
  for (; j < s.length; j++) { if (s[j] === '[') prof++; else if (s[j] === ']' && --prof === 0) break; }
  return JSON.parse(s.slice(i, j + 1));
};
const hex = (h) => ('#' + h.replace('#', '')).toUpperCase();

const copic = leer('copic.html', 'const RAW=[')
  .filter(([code]) => code !== '0') // el "Colorless Blender" no es un color
  .map(([code, name, , h]) => [code, name, hex(h)]);
const ohuhu = leer('ohuhu.html', 'const DATA=[')
  .map((d) => [d.code, d.name, hex(d.hex)]);
// Posca: sin metalizados ni glitter (en pantalla no se parecen a la tinta real)
const posca = leer('posca.html', 'const DATA=[')
  .filter((d) => d.group !== 'Metalizados' && d.group !== 'Glitter')
  .map((d) => [d.es, d.name, hex(d.hex)]);

const fila = (x) => JSON.stringify(x);
const ts = `// GENERADO por scripts/generar-marcadores.mjs: no editar a mano.
// Colores de referencia de cada marca: [código, nombre, hex]. En Posca: [nombre en español, nombre oficial, hex].
// Fuentes: catálogos en games/caos/assets-src/marcadores/. Los hex son aproximados.
export type Marca = 'Copic' | 'Ohuhu' | 'Posca';
export const MARCADORES: Record<Marca, [string, string, string][]> = {
  Copic: [\n${copic.map((x) => '    ' + fila(x)).join(',\n')}\n  ],
  Ohuhu: [\n${ohuhu.map((x) => '    ' + fila(x)).join(',\n')}\n  ],
  Posca: [\n${posca.map((x) => '    ' + fila(x)).join(',\n')}\n  ],
};
`;
fs.writeFileSync('games/caos/src/marcadores.ts', ts);
console.log(`Copic ${copic.length}, Ohuhu ${ohuhu.length}, Posca ${posca.length}`);
