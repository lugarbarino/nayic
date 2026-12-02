import { useState, useEffect, useRef } from 'react';
import { PantallaModo, BotonOtra, type Modo } from './PantallaModo';
import cara1 from "../assets/dado/cara-1.webp";
import cara2 from "../assets/dado/cara-2.webp";
import cara3 from "../assets/dado/cara-3.webp";
import cara4 from "../assets/dado/cara-4.webp";
import cara5 from "../assets/dado/cara-5.webp";
import cara6 from "../assets/dado/cara-6.webp";

type CardType = {
  id: number;
  title: string;
  instruction: string;
  requiresDice: boolean;
  diceAction?: string;
};

type DiceGameProps = {
  onSelectMode: (mode: Modo) => void;
  onVolver: () => void;
};

type ChallengeCategory = {
  title: string;
  options: string[];
};

type Challenge = {
  type: 'numbered' | 'single';
  title?: string;
  options?: string[];
  text?: (n: number) => string;
};

// Singular o plural según el número
const pl = (n: number, uno: string, varios: string) => (n === 1 ? uno : varios);

// Todas las consignas del 1 al 16
// Consignas de lista: el número elige una opción (se muestra sola, como frase). De cantidad: el número es cuántas cosas agregar.
const allChallenges: Challenge[] = [
  // Consigna 1
  {
    type: 'numbered',
    title: "Un toque extra",
    options: [
      "Agregá polvo de hada ✨",
      "Agregá grietas de lava 🔥",
      "Agregá cristales 💎",
      "Agregá chispas eléctricas ⚡",
      "Agregá burbujas 🫧",
      "Agregá baba alienígena 👽"
    ]
  },
  // Consigna 2
  {
    type: 'numbered',
    title: "Nivel de detalle",
    options: [
      "Mantenelo simple, con rellenos planos",
      "Mantenelo simple, con rellenos planos",
      "Agregá texturas, sombras y capas",
      "Agregá texturas, sombras y capas",
      "Agregá detalles finos, luces realistas y texturas pulidas",
      "Agregá detalles finos, luces realistas y texturas pulidas"
    ]
  },
  // Consigna 3
  {
    type: 'numbered',
    title: "Patrones",
    options: [
      "Agregá puntos",
      "Agregá rayas",
      "Agregá olas",
      "Agregá ladrillos",
      "Agregá zig zag",
      "Agregá animal print"
    ]
  },
  // Consigna 4
  {
    type: 'numbered',
    title: "Transformación del clima",
    options: [
      "Agregá un sol intenso ☀️",
      "Agregá una tormenta eléctrica ⛈️",
      "Agregá lluvia suave 🌧️",
      "Agregá viento fuerte 💨",
      "Agregá niebla espesa 🌫️",
      "Agregá nieve ❄️"
    ]
  },
  // Consigna 5
  {
    type: 'numbered',
    title: "Ambientaciones",
    options: [
      "Llevá tu dibujo bajo el agua 🌊",
      "Llevá tu dibujo al desierto 🏜️",
      "Llevá tu dibujo a la montaña ⛰️",
      "Llevá tu dibujo al espacio exterior 🚀",
      "Llevá tu dibujo a un bosque mágico 🌲✨",
      "Llevá tu dibujo a una ciudad futurista 🌃"
    ]
  },
  // Consigna 6
  {
    type: 'numbered',
    title: "Intervención del tiempo",
    options: [
      "Que esté amaneciendo 🌅",
      "Que sea la tarde dorada 🌇",
      "Que sea noche profunda 🌌",
      "Que el tiempo vaya acelerado ⏩",
      "Congelá el tiempo 🧊",
      "Que el tiempo vaya al revés 🔄"
    ]
  },
  // Consigna 7
  {
    type: 'numbered',
    title: "Restricciones divertidas",
    options: [
      "No podés usar azul ❌🔵",
      "Todo tiene que tener un borde oscuro 🖤",
      "Nada puede tocarse entre sí 🚫",
      "Todo tiene que tener una sombra de color raro 🌈",
      "Fusioná 2 objetos 💥",
      "Repetí algo 6 veces 🔁"
    ]
  },
  // Consigna 8
  {
    type: 'numbered',
    title: "Colores",
    options: [
      "Usá una paleta cálida (rojos, naranjas, amarillos)",
      "Usá una paleta fría (azules, verdes, violetas)",
      "Usá una paleta pastel (suave, cremosa, tierna)",
      "Usá una paleta neón (brillos, alto contraste)",
      "Usá una paleta tierra (ocres, marrones, verdes apagados)",
      "Usá una paleta arcoíris (todos los colores, pero una vez cada uno)"
    ]
  },
  // Consigna 9
  {
    type: 'single',
    text: (n) => n === 1 ? 'No podés repetir ningún color, forma ni figura: cada cosa va 1 sola vez' : `Podés repetir un color, forma o figura hasta ${n} veces`
  },
  // Consigna 10
  {
    type: 'single',
    text: (n) => `Podés usar ${pl(n, '1 solo color', `${n} colores`)}. Sin excepciones`
  },
  // Consigna 11
  {
    type: 'single',
    text: (n) => `Agregá ${pl(n, '1 textura. La que te inspire', `${n} texturas distintas. Las que te inspiren`)}`
  },
  // Consigna 12
  {
    type: 'single',
    text: (n) => `Agregá ${pl(n, '1 globo', `${n} globos`)}`
  },
  // Consigna 13
  {
    type: 'single',
    text: (n) => `Agregá ${pl(n, '1 nube con cara. Feliz, confundida, lo que salga', `${n} nubes con caras. Felices, confundidas, lo que salga`)}`
  },
  // Consigna 14
  {
    type: 'single',
    text: (n) => `Creá ${pl(n, '1 puerta diminuta que parece tener su propia historia', `${n} puertas diminutas que parecen tener historias propias`)}`
  },
  // Consigna 15
  {
    type: 'single',
    text: (n) => `Agregá ${pl(n, '1 señal o flecha que apunta a cualquier lado', `${n} señales o flechas que apuntan a cualquier lado`)}`
  },
  // Consigna 16
  {
    type: 'single',
    text: (n) => `Agregá ${pl(n, '1 flor', `${n} flores`)}`
  }
];

const IMAGENES = [cara1, cara2, cara3, cara4, cara5, cara6];
const azar = (n: number) => Math.floor(Math.random() * n);
const menosMovimiento = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Dónde está cada cara en el cubo, igual que al doblar el imprimible de Figma:
// el 2 al medio, el 3 arriba, el 4 abajo, el 1 a la izquierda, el 6 a la derecha
// y el 5 atrás (opuestas suman 7: 1-6, 2-5, 3-4)
const CARAS: Record<number, string> = {
  2: 'rotateY(0deg)',
  5: 'rotateY(180deg)',
  1: 'rotateY(-90deg)',
  6: 'rotateY(90deg)',
  3: 'rotateX(90deg)',
  4: 'rotateX(-90deg)',
};
// Cuánto girar el cubo para que cada cara quede de frente
const GIRO: Record<number, { x: number; y: number }> = {
  2: { x: 0, y: 0 }, 5: { x: 0, y: 180 }, 1: { x: 0, y: 90 }, 6: { x: 0, y: -90 }, 3: { x: -90, y: 0 }, 4: { x: 90, y: 0 },
};
// El 1 (flor) y el 5 (mano) llevan el número chiquito abajo a la izquierda, como en el imprimible
const NUMERO_CHICO: Record<number, string> = { 1: '#ffffff', 5: '#000000' };
const DURACION = 1200; // igual que la transición de .dado-cubo en styles.css

// Tirada: el dado 3D da vueltas en el aire, salta y cae con un rebote mostrando
// la cara que salió; la consigna cambia cuando termina de caer.
// Con "reducir movimiento": el dado aparece ya girado y todo solo se funde.
export function DiceGame({ onSelectMode, onVolver }: DiceGameProps) {
  const [diceValue, setDiceValue] = useState(() => azar(6) + 1);
  const [giro, setGiro] = useState(() => GIRO[diceValue]);
  const [fase, setFase] = useState<'quieta' | 'tirando' | 'cae'>('quieta');
  const [tirada, setTirada] = useState(0);
  const [saltos, setSaltos] = useState(0);
  const [currentChallenge, setCurrentChallenge] = useState<Challenge>(() => allChallenges[azar(allChallenges.length)]);
  const ocupado = useRef(false);

  // Las 6 caras listas desde el principio
  useEffect(() => {
    IMAGENES.forEach((src) => { const i = new Image(); i.src = src; i.decode().catch(() => {}); });
  }, []);

  const rollDice = () => {
    if (ocupado.current) return;
    ocupado.current = true;
    const suave = menosMovimiento();

    // Puede salir el mismo número (como un dado de verdad), pero siempre da vueltas
    const n = azar(6) + 1;
    const vueltas = (actual: number, base: number, extra: number) =>
      base + 360 * (Math.ceil((actual - base) / 360) + extra);
    setGiro((g) => suave ? GIRO[n] : { x: vueltas(g.x, GIRO[n].x, 1 + azar(2)), y: vueltas(g.y, GIRO[n].y, 1 + azar(2)) });
    setSaltos((s) => s + 1);
    setFase('tirando');

    setTimeout(() => {
      setDiceValue(n);
      setCurrentChallenge(allChallenges[azar(allChallenges.length)]);
      setTirada((t) => t + 1);
      setFase('cae');
      ocupado.current = false;
    }, suave ? 220 : DURACION - 150);
  };

  const claseTexto = fase === 'tirando' ? 'texto-sale' : fase === 'cae' ? 'texto-entra' : '';

  return (
    <PantallaModo
      modo="dados"
      onSelectMode={onSelectMode}
      onVolver={onVolver}
      onOtra={rollDice}
      ayudaCelu="Deslizá o tocá el dado para tirar otra vez"
      ayudaCompu="Hacé click en el dado o apretá la barra espaciadora para tirar otra vez"
    >
      {/* Medidas fijas (número y columna de texto) para que nada se corra al tirar */}
      <div className="resultado flex flex-col md:flex-row items-center justify-center gap-3.5 md:gap-16">
        <p className="md:hidden m-0 font-['Capriola',sans-serif] text-[32px] text-[#703811]">El dado dice:</p>
        <button onClick={rollDice} aria-label={`Salió el ${diceValue}. Tirar otra vez`} className="dado-escena relative w-[min(240px,62vw)] h-[min(300px,40dvh)] md:w-[340px] md:h-[440px] shrink-0 flex items-center justify-center">
          <span aria-hidden="true" key={`s${saltos}`} className={`dado-sombra absolute left-1/2 bottom-[8%] w-[62%] h-[8%] -translate-x-1/2 rounded-[50%] ${saltos ? 'sombra-salta' : ''}`} />
          <div aria-hidden="true" className="dado-3d">
            {/* Sin key: si se volviera a crear, el cubo no giraría. Se alternan 2 clases iguales para reiniciar el salto */}
            <div className={`dado-salto ${saltos ? (saltos % 2 ? 'dado-salta' : 'dado-salta-b') : ''}`}>
              <div className="dado-inclinado">
                <div className="dado-cubo" style={{ transform: `rotateX(${giro.x}deg) rotateY(${giro.y}deg)` }}>
                  {/* Cubo dorado de adentro, con esquinas rectas: tapa los huecos de las esquinas redondeadas */}
                  {[1, 2, 3, 4, 5, 6].map((c) => (
                    <div key={`n${c}`} className="dado-nucleo" style={{ transform: `${CARAS[c]} translateZ(calc(var(--lado) / 2 - 1.5px))` }} />
                  ))}
                  {[1, 2, 3, 4, 5, 6].map((c) => (
                    <div key={c} className="dado-cara" style={{ transform: `${CARAS[c]} translateZ(calc(var(--lado) / 2))` }}>
                      <img src={IMAGENES[c - 1]} alt="" draggable={false} />
                      {NUMERO_CHICO[c] && <span className="dado-numero" style={{ color: NUMERO_CHICO[c] }}>{c}</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </button>
        <div className="flex flex-col items-center md:items-start gap-3 w-[min(340px,88vw)] md:w-[440px] text-center md:text-left">
          <p className="hidden md:block m-0 font-['Capriola',sans-serif] text-[40px] text-[#703811]">El dado dice:</p>
          <div key={tirada} className={`flex flex-col gap-3 min-h-[92px] md:min-h-[124px] ${claseTexto}`}>
            {currentChallenge.type === 'numbered' && currentChallenge.options ? (
              <>
                <p className="m-0 font-['Capriola',sans-serif] text-[22px] md:text-[30px] leading-[1.2] text-[#703811]">{currentChallenge.title}</p>
                <p className="m-0 text-[18px] md:text-[24px] leading-[1.4] text-[#4a250b]">{currentChallenge.options[diceValue - 1]}</p>
              </>
            ) : (
              <p className="m-0 text-[18px] md:text-[24px] leading-[1.4] text-[#703811]">{currentChallenge.text?.(diceValue)}</p>
            )}
          </div>
          <BotonOtra modo="dados" onClick={rollDice} icono="dado">Tirar otra vez</BotonOtra>
        </div>
      </div>
    </PantallaModo>
  );
}
