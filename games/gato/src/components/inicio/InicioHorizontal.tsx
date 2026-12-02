import imgLogo from "../../assets/logo-gato.webp";
import imgGato from "../../assets/inicio/gato.webp";
import imgBurbujas from "../../assets/inicio/burbujas.webp";
import imgCristal from "../../assets/carga/cristal-chico.webp";
import { instruccionSubir, esTactil } from "./instruccion";
import { FirmaNayic } from "./InicioEscritorio";

// Inicio para celular girado (pantallas bajas y apaisadas), según el diseño de Lucía en Figma
// (archivo "Gato", nodo 2005-6): cartel blanco ancho al centro, con el logo montado en el borde
// de arriba (mitad afuera), y el gato volando pegado al costado izquierdo del cartel.
// Los tamaños verticales van en dvh (alto visible) y los horizontales en vw, así entra en
// cualquier celular. El fondo de la cueva lo dibuja InicioEscritorio con `soloFondo`.
export default function InicioHorizontal({ onStartClick }: { onStartClick?: () => void }) {
  // En pantallas táctiles la frase es corta ("Tocá la pantalla para subir"): el cartel puede ser
  // más angosto. En compu la frase es larga (barra espaciadora o click) y necesita más ancho.
  const tactil = esTactil();
  return (
    <div className="absolute inset-0">
      {/* Cartel: centrado, un poco más arriba que el medio para dejar lugar al pie */}
      <div className={`absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 h-[62dvh] ${tactil ? "w-[clamp(300px,36vw,420px)]" : "w-[clamp(420px,54vw,660px)]"}`}>
        {/* Caja blanca */}
        <div className="absolute inset-0 bg-white rounded-[26px] shadow-[0px_1px_19px_4px_rgba(0,0,0,0.15)] flex flex-col items-center justify-end text-center px-[3vw] pb-[5dvh] gap-[2.2dvh]">
          <p className="whitespace-nowrap font-['Capriola',sans-serif] text-[#4e3767] text-[clamp(20px,7.5dvh,30px)] leading-[1.1]">
            Empezá tu aventura
          </p>
          <div className="font-['SF_Pro:Medium_Italic',sans-serif] italic text-[#3c3c3e] text-[clamp(12px,4.2dvh,17px)] leading-[1.45]">
            <p className="whitespace-nowrap">{instruccionSubir().trim()}</p>
            <p className="whitespace-nowrap">
              <b>¡Cuidado!</b> Si parás, te caés.
            </p>
          </div>
          <button
            onClick={onStartClick}
            className="relative mt-[0.5dvh] w-[min(56%,260px)] h-[clamp(44px,16dvh,64px)] rounded-[22px] bg-[#8e3274] text-[#ededed] font-['SF_Pro:Medium',sans-serif] font-[510] text-[clamp(16px,5.5dvh,22px)] cursor-pointer hover:brightness-110 transition-all active:scale-95"
          >
            Empezá a jugar
            <span className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-10px_4px_0px_rgba(0,0,0,0.25)]" />
          </button>
        </div>

        {/* Gato volando pegado al costado izquierdo, adelante del cartel */}
        <div
          className="flota-suave absolute z-10 right-[calc(100%-4vw)] top-[4%] h-[88%] aspect-[228.39/208.385] pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute left-[-14%] bottom-[-10%] w-[40%] aspect-[99.315/126.521] rotate-[8deg] overflow-hidden">
            <img alt="" className="absolute h-[220.45%] left-[-89.94%] max-w-none top-0 w-[305.27%]" src={imgBurbujas} />
          </div>
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[180.8%] left-[-22.26%] max-w-none top-[-39.6%] w-[164.96%]" src={imgGato} />
          </div>
        </div>

        {/* Cristal rosa adelante del cartel, en la esquina de arriba a la derecha (como en el diseño) */}
        <div className="flota-suave flota-suave--cristal absolute z-10 right-[-15%] top-[-4%] h-[50%] aspect-square overflow-hidden pointer-events-none" aria-hidden="true">
          <img alt="" className="absolute h-[145%] left-[-22.69%] max-w-none top-[-23.33%] w-[146.22%]" src={imgCristal} />
        </div>

        {/* Logo montado en el borde de arriba (mitad afuera) */}
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[55%] h-[42%] aspect-[400/169] pointer-events-none"
          role="img"
          aria-label="Gato"
        >
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[236.36%] left-[-0.16%] max-w-none top-[-68.99%] w-full" src={imgLogo} />
          </div>
        </div>
      </div>

      {/* Hecho con ❤ por Nayic: a tamaño real (no achicado como el fondo), un poco más grande */}
      <a
        href="https://nayic.com.ar/"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-1/2 bottom-[3.5dvh] -translate-x-1/2 flex gap-[8px] items-center group origin-bottom"
        style={{ scale: 1.15 }}
      >
        <FirmaNayic />
      </a>
    </div>
  );
}
