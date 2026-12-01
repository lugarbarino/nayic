import { useState, useEffect, useRef } from 'react';
import { PantallaModo, BotonOtra, type Modo } from './PantallaModo';
import imgNumber1 from "../assets/numeros/1.webp";
import imgNumber2 from "../assets/numeros/2.webp";
import imgNumber3 from "../assets/numeros/3.webp";
import imgNumber4 from "../assets/numeros/4.webp";
import imgNumber5 from "../assets/numeros/5.webp";
import imgNumber6 from "../assets/numeros/6.webp";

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
  text?: string;
};

// Todas las consignas del 1 al 16
const allChallenges: Challenge[] = [
  // Consigna 1
  {
    type: 'numbered',
    title: "Agregar",
    options: [
      "Polvo de hada ✨",
      "Grietas de lava 🔥",
      "Cristales 💎",
      "Chispas eléctricas ⚡",
      "Burbujas 🫧",
      "Baba alienígena 👽"
    ]
  },
  // Consigna 2
  {
    type: 'numbered',
    title: "Nivel de detalle",
    options: [
      "Mantenelo simple, rellenos planos",
      "Mantenelo simple, rellenos planos",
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
      "Puntos",
      "Rayas",
      "Olas",
      "Ladrillos",
      "Zig zag",
      "Animal print"
    ]
  },
  // Consigna 4
  {
    type: 'numbered',
    title: "Transformación del clima",
    options: [
      "Soleado intenso ☀️",
      "Tormenta eléctrica ⛈️",
      "Lluvia suave 🌧️",
      "Viento fuerte 💨",
      "Niebla espesa 🌫️",
      "Nieve pesada ❄️"
    ]
  },
  // Consigna 5
  {
    type: 'numbered',
    title: "Ambientaciones",
    options: [
      "Submarino 🌊",
      "Desierto 🏜️",
      "Montaña ⛰️",
      "Espacio exterior 🚀",
      "Bosque mágico 🌲✨",
      "Ciudad futurista 🌃"
    ]
  },
  // Consigna 6
  {
    type: 'numbered',
    title: "Intervención del tiempo",
    options: [
      "Amanecer",
      "Tarde dorada 🌇",
      "Noche profunda 🌌",
      "Tiempo acelerado ⏩",
      "Tiempo congelado 🧊",
      "Tiempo invertido 🔄"
    ]
  },
  // Consigna 7
  {
    type: 'numbered',
    title: "Restricciones divertidas",
    options: [
      "No podés usar azul ❌🔵",
      "Todo debe tener un borde oscuro 🖤",
      "Nada puede tocarse entre sí 🚫",
      "Todo debe tener una sombra de color raro 🌈",
      "Tenés que fusionar 2 objetos 💥",
      "Tenés que repetir algo 6 veces 🔁"
    ]
  },
  // Consigna 8
  {
    type: 'numbered',
    title: "Colores",
    options: [
      "Paleta cálida (rojos, naranjas, amarillos)",
      "Paleta fría (azules, verdes, violetas)",
      "Paleta pastel (suave, cremosa, tierna)",
      "Paleta neón (brillos, alto contraste)",
      "Paleta tierra (ocres, marrones, verdes apagados)",
      "Paleta arcoíris (todos los colores, pero una vez cada uno)"
    ]
  },
  // Consigna 9
  {
    type: 'single',
    text: "Ese número marca cuántas veces podés repetir un color, forma o figura"
  },
  // Consigna 10
  {
    type: 'single',
    text: "Ese número decide cuántos colores podés usar. Sin excepciones"
  },
  // Consigna 11
  {
    type: 'single',
    text: "Agregá esa cantidad de texturas distintas. Las que te inspiren"
  },
  // Consigna 12
  {
    type: 'single',
    text: "Agregá esa cantidad de globos"
  },
  // Consigna 13
  {
    type: 'single',
    text: "Agregá esa cantidad de nubes con caras. Felices, confundidas, lo que salga"
  },
  // Consigna 14
  {
    type: 'single',
    text: "Creá esa cantidad de puertas diminutas que parecen tener historias propias"
  },
  // Consigna 15
  {
    type: 'single',
    text: "Agregá esa cantidad de señales o flechas que apuntan a cualquier lado"
  },
  // Consigna 16
  {
    type: 'single',
    text: "Agregá esa cantidad de flores"
  }
];

const IMAGENES = [imgNumber1, imgNumber2, imgNumber3, imgNumber4, imgNumber5, imgNumber6];
const azar = (n: number) => Math.floor(Math.random() * n);
const menosMovimiento = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tirada: el número salta y se bambolea mientras pasan números al azar (sin repetir),
// y al final "cae" con un rebote; la sombra de abajo acompaña el salto.
// Con "reducir movimiento": el número y la consigna solo se funden.
export function DiceGame({ onSelectMode, onVolver }: DiceGameProps) {
  const [diceValue, setDiceValue] = useState(() => azar(6) + 1);
  const [fase, setFase] = useState<'quieta' | 'tirando' | 'cae'>('quieta');
  const [tirada, setTirada] = useState(0);
  const [currentChallenge, setCurrentChallenge] = useState<Challenge>(() => allChallenges[azar(allChallenges.length)]);
  const ocupado = useRef(false);

  // Las 6 imágenes listas desde el principio: al tirar no hay parpadeos
  useEffect(() => {
    IMAGENES.forEach((src) => { const i = new Image(); i.src = src; i.decode().catch(() => {}); });
  }, []);

  const rollDice = () => {
    if (ocupado.current) return;
    ocupado.current = true;
    const suave = menosMovimiento();
    setFase('tirando');

    let ultimo = diceValue;
    const otro = () => { let n = ultimo; while (n === ultimo) n = azar(6) + 1; ultimo = n; return n; };
    const intervalo = suave ? null : setInterval(() => setDiceValue(otro()), 90);

    setTimeout(() => {
      if (intervalo) clearInterval(intervalo);
      setDiceValue(otro());
      setCurrentChallenge(allChallenges[azar(allChallenges.length)]);
      setTirada((t) => t + 1);
      setFase('cae');
      setTimeout(() => { ocupado.current = false; }, 350);
    }, suave ? 220 : 650);
  };

  const claseNumero = fase === 'tirando' ? 'dado-gira' : fase === 'cae' ? 'dado-cae' : '';
  const claseSombra = fase === 'tirando' ? 'sombra-gira' : fase === 'cae' ? 'sombra-cae' : '';
  const claseTexto = fase === 'tirando' ? 'texto-sale' : fase === 'cae' ? 'texto-entra' : '';

  return (
    <PantallaModo
      modo="dados"
      onSelectMode={onSelectMode}
      onVolver={onVolver}
      onOtra={rollDice}
      ayudaCelu="Deslizá o tocá el número para tirar otra vez"
      ayudaCompu="Hacé click en el número o apretá la barra espaciadora para tirar otra vez"
    >
      {/* Medidas fijas (número y columna de texto) para que nada se corra al tirar */}
      <div className="resultado flex flex-col md:flex-row items-center justify-center gap-3.5 md:gap-16">
        <p className="md:hidden m-0 font-['Capriola',sans-serif] text-[32px] text-[#703811]">Tu número es:</p>
        <button onClick={rollDice} aria-label="Tirar otra vez" className="relative w-[min(240px,62vw)] h-[min(300px,40dvh)] md:w-[340px] md:h-[440px] shrink-0 flex items-center justify-center transition-transform hover:scale-[1.03]">
          <span aria-hidden="true" className={`dado-sombra absolute left-1/2 bottom-[2%] w-[56%] h-[7%] -translate-x-1/2 rounded-[50%] ${claseSombra}`} />
          <img key={fase === 'cae' ? `cae-${tirada}` : 'n'} alt={`Número ${diceValue}`} className={`relative max-h-full max-w-full object-contain pointer-events-none ${claseNumero}`} src={IMAGENES[diceValue - 1]} />
        </button>
        <div className="flex flex-col items-center md:items-start gap-3 w-[min(340px,88vw)] md:w-[440px] text-center md:text-left">
          <p className="hidden md:block m-0 font-['Capriola',sans-serif] text-[40px] text-[#703811]">Tu número es:</p>
          <div key={tirada} className={`flex flex-col gap-3 min-h-[92px] md:min-h-[124px] ${claseTexto}`}>
            {currentChallenge.type === 'numbered' && currentChallenge.options ? (
              <>
                <p className="m-0 font-['Capriola',sans-serif] text-[22px] md:text-[30px] leading-[1.2] text-[#703811]">{currentChallenge.title}</p>
                <p className="m-0 text-[18px] md:text-[24px] leading-[1.4] text-[#4a250b]">{currentChallenge.options[diceValue - 1]}</p>
              </>
            ) : (
              <p className="m-0 text-[18px] md:text-[24px] leading-[1.4] text-[#703811]">{currentChallenge.text}</p>
            )}
          </div>
          <BotonOtra modo="dados" onClick={rollDice} icono="dado">Tirar otra vez</BotonOtra>
        </div>
      </div>
    </PantallaModo>
  );
}
