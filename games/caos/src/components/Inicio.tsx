import imgLogo from '../assets/logo-caos.webp';
import imgReto from '../assets/retos/truco-3d.webp';
import imgPaletas from '../assets/inicio/paletas.webp';
import imgDado from '../assets/inicio/dado.webp';
import type { Modo } from './PantallaModo';

// Inicio (diseño "D" de Lucía en el canvas):
// celu: logo grande, título y bajada, y abajo las 3 tarjetas en fila;
// compu: logo a la izquierda; título, bajada y tarjetas a la derecha.

type Tarjeta = { modo: Modo; nombre: string; frase: string; fondo: string; img: string; imgClase: string };

const TARJETAS: Tarjeta[] = [
  { modo: 'cartas', nombre: 'Retos', frase: 'Para salir de la rutina', fondo: 'linear-gradient(180deg, #2C193A, #6C3E8D)', img: imgReto, imgClase: 'w-[70%] md:w-[140px] -top-[34%] md:-top-[46px]' },
  { modo: 'paletas', nombre: 'Paletas', frase: 'Combinaciones que despiertan ideas', fondo: 'linear-gradient(180deg, #0A3943, #2C8985)', img: imgPaletas, imgClase: 'w-[92%] md:w-[170px] -top-[22%] md:-top-[30px]' },
  { modo: 'dados', nombre: 'Dado', frase: 'Dejá que el azar te inspire', fondo: 'linear-gradient(180deg, #FEA86A 0%, #A46133 100%)', img: imgDado, imgClase: 'w-[58%] md:w-[110px] -top-[28%] md:-top-[40px]' },
];

export function Inicio({ onSelectMode }: { onSelectMode: (m: Modo) => void }) {
  return (
    <div
      className="min-h-dvh w-full box-border flex flex-col md:flex-row items-center md:justify-center gap-2 md:gap-14 px-4 md:px-24 pt-[max(20px,env(safe-area-inset-top))] pb-[max(20px,env(safe-area-inset-bottom))] text-white"
      style={{ background: 'radial-gradient(120% 70% at 50% 30%, #474E72 0%, #1E2241 70%)' }}
    >
      <img
        src={imgLogo}
        alt="CAOS de color"
        className="w-[min(86vw,360px)] h-[min(48dvh,480px)] md:w-[470px] md:h-[min(80dvh,640px)] object-contain shrink-0 inicio-logo"
      />
      <div className="w-full md:flex-1 md:max-w-[680px] flex flex-col items-center md:items-start text-center md:text-left">
        <h1 className="m-0 font-['Capriola',sans-serif] font-normal text-[24px] md:text-[52px] leading-[1.15]">Un dibujo, mil posibilidades</h1>
        <p className="m-0 mt-1 md:mt-3 text-[18px] md:text-[22px] text-[#e3e5f5]">Cada aventura es única</p>

        <div className="w-full grid grid-cols-3 gap-2.5 md:gap-5 mt-[clamp(44px,8dvh,64px)] md:mt-16">
          {TARJETAS.map((t, i) => (
            <button
              key={t.modo}
              onClick={() => onSelectMode(t.modo)}
              className="inicio-tarjeta relative flex flex-col items-center md:items-start justify-end text-center md:text-left rounded-[20px] md:rounded-[26px] px-2 pb-3 md:p-[22px] h-[clamp(120px,19dvh,150px)] md:h-[230px] text-white shadow-[0_14px_30px_rgba(0,0,0,.35)] transition-transform hover:-translate-y-1"
              style={{ background: t.fondo, animationDelay: `${i * 80}ms` }}
            >
              <img src={t.img} alt="" className={`absolute left-1/2 -translate-x-1/2 h-auto object-contain pointer-events-none ${t.imgClase}`} />
              <b className="font-['Capriola',sans-serif] font-normal text-[18px] md:text-[24px]">{t.nombre}</b>
              <span className="texto-libre text-[12px] md:text-[15px] leading-[1.25] mt-1 opacity-90">{t.frase}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
