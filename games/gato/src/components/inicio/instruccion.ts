// Cómo se sube según el aparato: en pantallas táctiles se toca, en compu barra o click.
export function instruccionSubir() {
  const tactil = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  return tactil ? 'Tocá la pantalla para subir. ' : 'Usá la barra espaciadora o hacé click para subir. ';
}
