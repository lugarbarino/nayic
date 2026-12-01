import { useState, useEffect } from 'react';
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

export function DiceGame({ onSelectMode, onVolver }: DiceGameProps) {
  // Inicializar con una consigna aleatoria desde el principio
  const [diceValue, setDiceValue] = useState(Math.floor(Math.random() * 6) + 1);
  const [isRolling, setIsRolling] = useState(false);
  const [currentChallenge, setCurrentChallenge] = useState<Challenge>(() => {
    // Seleccionar una consigna aleatoria inicial
    return allChallenges[Math.floor(Math.random() * allChallenges.length)];
  });

  const rollDice = () => {
    if (isRolling) return;
    
    setIsRolling(true);
    
    const rollInterval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
    }, 100);
    
    setTimeout(() => {
      clearInterval(rollInterval);
      const finalValue = Math.floor(Math.random() * 6) + 1;
      
      // Seleccionar una consigna aleatoria de las 16
      const randomChallenge = allChallenges[Math.floor(Math.random() * allChallenges.length)];
      
      setDiceValue(finalValue);
      setCurrentChallenge(randomChallenge);
      setIsRolling(false);
    }, 600);
  };

  // Obtener la imagen correspondiente al número del dado
  const getDiceImage = () => {
    const images = {
      1: imgNumber1,
      2: imgNumber2,
      3: imgNumber3,
      4: imgNumber4,
      5: imgNumber5,
      6: imgNumber6
    };
    return images[diceValue as keyof typeof images];
  };

  return (
    <PantallaModo
      modo="dados"
      onSelectMode={onSelectMode}
      onVolver={onVolver}
      onOtra={rollDice}
      ayudaCelu="Deslizá o tocá el número para tirar otra vez"
      ayudaCompu="Hacé click en el número o apretá la barra espaciadora para tirar otra vez"
    >
      <div className="resultado flex flex-col md:flex-row items-center justify-center gap-3.5 md:gap-16">
        <p className="md:hidden m-0 font-['Capriola',sans-serif] text-[32px] text-[#703811]">Tu número es:</p>
        <button onClick={rollDice} aria-label="Tirar otra vez" className="w-[min(240px,62vw)] h-[min(300px,40dvh)] md:w-[340px] md:h-[440px] flex items-center justify-center transition-transform hover:scale-[1.03]">
          <img alt={`Número ${diceValue}`} className={`max-h-full max-w-full object-contain pointer-events-none ${isRolling ? 'animate-bounce' : ''}`} src={getDiceImage()} />
        </button>
        <div className={`flex flex-col items-center md:items-start gap-3 max-w-[420px] text-center md:text-left transition-opacity duration-200 ${isRolling ? 'opacity-0' : 'opacity-100'}`}>
          <p className="hidden md:block m-0 font-['Capriola',sans-serif] text-[40px] text-[#703811]">Tu número es:</p>
          {currentChallenge.type === 'numbered' && currentChallenge.options ? (
            <>
              <p className="m-0 font-['Capriola',sans-serif] text-[22px] md:text-[30px] text-[#703811]">{currentChallenge.title}</p>
              <p className="m-0 text-[18px] md:text-[24px] leading-[1.4] text-[#4a250b]">{currentChallenge.options[diceValue - 1]}</p>
            </>
          ) : (
            <p className="m-0 text-[18px] md:text-[24px] leading-[1.4] text-[#703811]">{currentChallenge.text}</p>
          )}
          <BotonOtra modo="dados" onClick={rollDice} icono="dado">Tirar otra vez</BotonOtra>
        </div>
      </div>
    </PantallaModo>
  );
}