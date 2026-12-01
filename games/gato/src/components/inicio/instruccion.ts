// ¿Se juega con el dedo? Varias señales, porque algunos navegadores de celu no responden bien
// a "(pointer: coarse)" (por ejemplo con "versión de escritorio" o dentro de otras apps):
// alcanza con que una diga que es táctil y sin mouse, o que la pantalla sea de celu/tablet táctil.
export function esTactil() {
  if (typeof window === 'undefined') return false;
  const mm = (q: string) => window.matchMedia(q).matches;
  if (mm('(pointer: coarse)') || mm('(hover: none)')) return true;
  const tocaPantalla = navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
  const pantallaChica = Math.min(window.screen.width, window.screen.height) < 900;
  return tocaPantalla && pantallaChica;
}

// Cómo se sube según el aparato: en pantallas táctiles se toca, en compu barra o click.
export function instruccionSubir() {
  return esTactil() ? 'Tocá la pantalla para subir. ' : 'Usá la barra espaciadora o hacé click para subir. ';
}
