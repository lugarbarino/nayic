import { useEffect, useState } from "react";
import imgGato2 from "../assets/interfaz/ups.webp";

// Alto y ancho que ocupa el cartel entero (con el gato que asoma arriba).
// En pantallas más chicas (celular girado) se achica para que entre todo: logo, puntos y botón.
const ALTO_CARTEL = 500;
const ANCHO_CARTEL = 400;
function useEscalaCartel() {
  const medir = () => Math.min(1, (window.innerHeight - 16) / ALTO_CARTEL, (window.innerWidth - 16) / ANCHO_CARTEL);
  const [escala, setEscala] = useState(medir);
  useEffect(() => {
    const alCambiar = () => setEscala(medir());
    window.addEventListener("resize", alCambiar);
    return () => window.removeEventListener("resize", alCambiar);
  }, []);
  return escala;
}

interface GameOverModalProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

function Frame4({ score }: { score: number }) {
  return (
    <div className="content-stretch flex flex-col gap-px items-start relative shrink-0 text-[#23252d] text-center w-full">
      <p className="css-4hzbpn font-['SF_Pro:Medium',sans-serif] font-[510] leading-[21.155px] relative shrink-0 text-[13.462px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        PUNTOS DE LA PARTIDA:
      </p>
      <p className="css-4hzbpn font-['SF_Pro:Heavy',sans-serif] font-[860] h-[61.543px] leading-[59.619px] relative shrink-0 text-[64px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        {score}
      </p>
    </div>
  );
}

function Frame8({ highScore }: { highScore: number }) {
  return (
    <div className="content-stretch flex font-['SF_Pro:Medium',sans-serif] font-[510] gap-[5px] h-[30px] items-center justify-center leading-[0] relative shrink-0 text-[#343434] w-full">
      <div className="flex flex-col h-[14px] justify-center relative shrink-0 text-[13.462px] text-right w-[85px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="css-4hzbpn leading-[21.155px]">TU RECORD:</p>
      </div>
      <div className="flex flex-col h-[30px] justify-center relative shrink-0 text-[24px] w-[62px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="css-4hzbpn leading-[21.155px]">{highScore}</p>
      </div>
    </div>
  );
}

function Frame7({ score, highScore }: { score: number; highScore: number }) {
  return (
    <div className="content-stretch flex flex-col gap-[18px] items-start pb-[20px] pt-0 px-0 relative shrink-0 w-full">
      <div className="flex flex-col font-['Capriola:Regular',sans-serif] h-[42px] justify-center leading-[0] not-italic relative shrink-0 text-[#4e3767] text-[32px] text-center w-[298px]">
        <p className="css-4hzbpn leading-[36.4px]">¿Otra vez?</p>
      </div>
      <Frame4 score={score} />
      <Frame8 highScore={highScore} />
    </div>
  );
}

function Frame6({ score, highScore }: { score: number; highScore: number }) {
  return (
    <div className="content-stretch flex flex-col gap-[11.061px] items-center relative shrink-0 w-full">
      <div className="h-[199px] relative shrink-0 w-[365px]" data-name="gato 2">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[247.77%] left-[-17.37%] max-w-none top-[-69.29%] w-[135.45%]" src={imgGato2} />
        </div>
      </div>
      <Frame7 score={score} highScore={highScore} />
    </div>
  );
}

function Frame5({ score, highScore }: { score: number; highScore: number }) {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-full">
      <Frame6 score={score} highScore={highScore} />
    </div>
  );
}

function Frame({ onRestart }: { onRestart: () => void }) {
  return (
    <div 
      className="bg-[#8e3274] content-stretch flex h-[79.769px] items-center justify-center p-[26.59px] relative rounded-[31.908px] shrink-0 w-[288.231px] cursor-pointer hover:scale-105 transition-transform"
      onClick={onRestart}
    >
      <p className="css-4hzbpn font-['SF_Pro:Medium',sans-serif] font-[510] leading-[32.971px] relative shrink-0 text-[#ededed] text-[25.526px] text-center w-[181.461px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Volver a jugar 
      </p>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-14px_4px_0px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function Frame1({ score, highScore, onRestart }: GameOverModalProps) {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[297.803px]">
      <Frame5 score={score} highScore={highScore} />
      <Frame onRestart={onRestart} />
    </div>
  );
}

function Frame2({ score, highScore, onRestart }: GameOverModalProps) {
  return (
    <div className="bg-white h-[407px] relative rounded-[31.908px] shadow-[0px_1.064px_19.038px_4.254px_rgba(0,0,0,0.15)] shrink-0 w-full">
      <div className="flex flex-row items-end size-full">
        <div className="content-stretch flex items-end px-[30.844px] py-[34.035px] relative size-full">
          <Frame1 score={score} highScore={highScore} onRestart={onRestart} />
        </div>
      </div>
    </div>
  );
}

function Frame3({ score, highScore, onRestart }: GameOverModalProps) {
  const escala = useEscalaCartel();
  return (
    <div
      className="absolute content-stretch flex flex-col h-[388.225px] items-center left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] w-[368px]"
      style={{ scale: escala }}
    >
      <Frame2 score={score} highScore={highScore} onRestart={onRestart} />
    </div>
  );
}

function Group({ score, highScore, onRestart }: GameOverModalProps) {
  return (
    <div className="absolute contents left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Frame3 score={score} highScore={highScore} onRestart={onRestart} />
    </div>
  );
}

function Group1({ score, highScore, onRestart }: GameOverModalProps) {
  return (
    <div className="absolute contents left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Group score={score} highScore={highScore} onRestart={onRestart} />
    </div>
  );
}

function Group2({ score, highScore, onRestart }: GameOverModalProps) {
  return (
    <div className="absolute contents left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Group1 score={score} highScore={highScore} onRestart={onRestart} />
    </div>
  );
}

function Group3({ score, highScore, onRestart }: GameOverModalProps) {
  return (
    <div className="absolute contents left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Group2 score={score} highScore={highScore} onRestart={onRestart} />
    </div>
  );
}

// Celular girado (pantalla baja y apaisada): en vez de achicar el cartel vertical, se arma
// horizontal: el "¡UPS!" a la izquierda y los puntos y el botón a la derecha.
function useHorizontal() {
  const medir = () => window.innerHeight < 500 && window.innerWidth > window.innerHeight;
  const [horizontal, setHorizontal] = useState(medir);
  useEffect(() => {
    const alCambiar = () => setHorizontal(medir());
    window.addEventListener("resize", alCambiar);
    return () => window.removeEventListener("resize", alCambiar);
  }, []);
  return horizontal;
}

function CartelHorizontal({ score, highScore, onRestart }: GameOverModalProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center px-[4vw]">
      <div className="flex items-center gap-[3vw] bg-white rounded-[28px] shadow-[0px_1px_19px_4px_rgba(0,0,0,0.15)] px-[3vw] py-[4dvh] max-w-[680px]">
        <div className="relative shrink-0 w-[min(36vw,72dvh)] aspect-[365/199]" aria-hidden="true">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[247.77%] left-[-17.37%] max-w-none top-[-69.29%] w-[135.45%]" src={imgGato2} />
          </div>
        </div>
        <div className="flex flex-col items-center text-center gap-[1.5dvh] min-w-[190px]">
          <p className="font-['Capriola',sans-serif] text-[#4e3767] text-[clamp(22px,8dvh,32px)] leading-[1.1]">¿Otra vez?</p>
          <p className="font-['SF_Pro:Medium',sans-serif] font-[510] text-[#23252d] text-[clamp(11px,3.6dvh,13.5px)]">PUNTOS DE LA PARTIDA:</p>
          <p className="font-['SF_Pro:Heavy',sans-serif] font-[860] text-[#23252d] text-[clamp(36px,15dvh,60px)] leading-none">{score}</p>
          <p className="font-['SF_Pro:Medium',sans-serif] font-[510] text-[#343434] text-[clamp(11px,3.6dvh,13.5px)]">
            TU RECORD: <span className="text-[clamp(16px,6dvh,22px)] align-middle">{highScore}</span>
          </p>
          <button
            onClick={onRestart}
            className="relative w-full mt-[1dvh] h-[clamp(44px,14dvh,64px)] rounded-[22px] bg-[#8e3274] text-[#ededed] font-['SF_Pro:Medium',sans-serif] font-[510] text-[clamp(17px,5.5dvh,22px)] cursor-pointer hover:brightness-110 transition-all active:scale-95"
          >
            Volver a jugar
            <span className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-10px_4px_0px_rgba(0,0,0,0.25)]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GameOverModal({ score, highScore, onRestart }: GameOverModalProps) {
  const horizontal = useHorizontal();
  if (horizontal) {
    return (
      <div className="relative size-full">
        <CartelHorizontal score={score} highScore={highScore} onRestart={onRestart} />
      </div>
    );
  }
  return (
    <div className="relative size-full">
      <Group3 score={score} highScore={highScore} onRestart={onRestart} />
    </div>
  );
}