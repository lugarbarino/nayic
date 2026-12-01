import { useEffect, useRef, type ReactNode } from 'react';

// Pantalla común de los tres modos (diseño "D" de Lucía en el canvas, celu y compu):
// - arriba: volver al inicio (y en compu, el selector de modos centrado)
// - al medio: el resultado (lo pone cada modo)
// - abajo: la ayuda y, en celu, el selector de modos al alcance del dedo
// Sacar otro: tocar el resultado, deslizar a un costado (celu) o la barra espaciadora (compu).

export type Modo = 'cartas' | 'paletas' | 'dados';

export const NOMBRES: Record<Modo, string> = { cartas: 'Retos', paletas: 'Paletas', dados: 'Dado' };

type Tema = { fondo: string; texto: string; ayuda: string; activo: string; volver: string };
export const TEMAS: Record<Modo, Tema> = {
  cartas: { fondo: 'linear-gradient(180deg, #2a1838 0%, #6e3f8f 100%)', texto: '#ffffff', ayuda: '#ecdcf6', activo: '#3b2350', volver: 'rgba(255,255,255,.14)' },
  paletas: { fondo: 'linear-gradient(180deg, #093641 0%, #2b8a85 100%)', texto: '#ffffff', ayuda: '#d4f1ee', activo: '#093641', volver: 'rgba(255,255,255,.14)' },
  dados: { fondo: 'linear-gradient(180deg, #DA8040 0%, #FFBF90 100%)', texto: '#703811', ayuda: '#331F11', activo: '#703811', volver: 'rgba(255,255,255,.22)' },
};

type Props = {
  modo: Modo;
  onSelectMode: (m: Modo) => void;
  onVolver: () => void;
  onOtra: () => void;
  /** mientras haya un cartel abierto (marcadores) no se saca otra con la barra o deslizando */
  pausado?: boolean;
  ayudaCelu: string;
  ayudaCompu: string;
  children: ReactNode;
};

function Selector({ modo, onSelectMode, onOtra }: { modo: Modo; onSelectMode: (m: Modo) => void; onOtra: () => void }) {
  const tema = TEMAS[modo];
  return (
    <div className="flex gap-1.5 p-1 rounded-full bg-black/25 w-full md:w-[420px]" role="group" aria-label="Modos">
      {(Object.keys(NOMBRES) as Modo[]).map((m) => (
        <button
          key={m}
          onClick={() => (m === modo ? onOtra() : onSelectMode(m))}
          aria-pressed={m === modo}
          className="flex-1 min-h-[40px] rounded-full text-[14px] md:text-[15px] transition-colors"
          style={m === modo ? { background: '#ffffff', color: tema.activo, fontWeight: 700 } : { color: 'rgba(255,255,255,.88)', fontWeight: 600 }}
        >
          {NOMBRES[m]}
        </button>
      ))}
    </div>
  );
}

export function PantallaModo({ modo, onSelectMode, onVolver, onOtra, pausado = false, ayudaCelu, ayudaCompu, children }: Props) {
  const tema = TEMAS[modo];

  // Barra espaciadora (compu): sacar otro
  const otraRef = useRef(onOtra);
  otraRef.current = onOtra;
  const pausadoRef = useRef(pausado);
  pausadoRef.current = pausado;
  useEffect(() => {
    const alApretar = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat || pausadoRef.current) return;
      e.preventDefault();
      (document.activeElement as HTMLElement | null)?.blur?.();
      otraRef.current();
    };
    window.addEventListener('keydown', alApretar);
    return () => window.removeEventListener('keydown', alApretar);
  }, []);

  // Deslizar a un costado (celu): sacar otro
  const inicio = useRef<{ x: number; y: number } | null>(null);
  const alTocar = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') inicio.current = { x: e.clientX, y: e.clientY };
  };
  const alSoltar = (e: React.PointerEvent) => {
    const i = inicio.current;
    inicio.current = null;
    if (!i || pausado) return;
    const dx = e.clientX - i.x;
    const dy = e.clientY - i.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) onOtra();
  };

  return (
    <div
      className="relative min-h-dvh w-full flex flex-col box-border px-5 md:px-10 pt-[max(16px,env(safe-area-inset-top))] md:pt-7 pb-[max(20px,env(safe-area-inset-bottom))] md:pb-9"
      style={{ background: tema.fondo, color: tema.texto }}
    >
      {/* Arriba: volver + (en compu) selector */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={onVolver}
          aria-label="Volver al inicio"
          className="flex items-center gap-2 h-11 md:h-12 px-3 md:pl-3 md:pr-4 rounded-[14px] md:rounded-2xl text-white font-bold text-[15px]"
          style={{ background: tema.volver }}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          <span className="hidden md:inline">Inicio</span>
        </button>
        <div className="hidden md:block">
          <Selector modo={modo} onSelectMode={onSelectMode} onOtra={onOtra} />
        </div>
        <span className="hidden md:block w-[106px]" />
      </div>

      {/* Resultado */}
      <div className="flex-1 flex items-center justify-center py-4 touch-pan-y" onPointerDown={alTocar} onPointerUp={alSoltar}>
        {children}
      </div>

      {/* Ayuda */}
      <p className="m-0 mb-3 md:mb-0 text-[14px] md:text-[15px] text-center" style={{ color: tema.ayuda }}>
        <span className="md:hidden">{ayudaCelu}</span>
        <span className="hidden md:inline">{ayudaCompu}</span>
      </p>

      {/* Abajo (celu): selector */}
      <div className="md:hidden">
        <Selector modo={modo} onSelectMode={onSelectMode} onOtra={onOtra} />
      </div>
    </div>
  );
}

/** Botón "Otro reto / Otra paleta / Tirar otra vez" (se ve solo en compu) */
export function BotonOtra({ modo, onClick, children, icono = 'girar', centrado = false }: { modo: Modo; onClick: () => void; children: ReactNode; icono?: 'girar' | 'dado'; centrado?: boolean }) {
  const oscuro = modo === 'dados';
  const color = oscuro ? '#ffffff' : TEMAS[modo].activo;
  return (
    <button
      onClick={onClick}
      className={`hidden md:inline-flex ${centrado ? 'self-center' : 'self-start'} mt-4 items-center gap-2.5 h-[54px] px-6 rounded-[18px] font-['Capriola',sans-serif] text-[18px] transition-transform hover:-translate-y-0.5 active:translate-y-0`}
      style={{ background: oscuro ? '#703811' : '#ffffff', color }}
    >
      {icono === 'dado' ? (
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="3" /><circle cx="9" cy="9" r="1" /><circle cx="15" cy="15" r="1" /></svg>
      ) : (
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></svg>
      )}
      {children}
    </button>
  );
}
