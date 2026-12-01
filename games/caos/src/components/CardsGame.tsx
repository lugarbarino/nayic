import { useState } from 'react';
import { PantallaModo, BotonOtra, type Modo } from './PantallaModo';
import img24661 from '../assets/retos/fuera-de-las-lineas.webp';
import img24662 from '../assets/retos/combina.webp';
import img24663 from '../assets/retos/modo-fantasma.webp';
import img24664 from '../assets/retos/hojas-por-todos-lados.webp';
import img24665 from '../assets/retos/truco-3d.webp';
import img24666 from '../assets/retos/todo-es-comida.webp';
import img24667 from '../assets/retos/modo-lujo.webp';
import img24668 from '../assets/retos/todo-helado.webp';
import img24669 from '../assets/retos/tema-halloween.webp';
import img24670 from '../assets/retos/multiverso.webp';
import img24672 from '../assets/retos/mensaje-secreto.webp';
import img24673 from '../assets/retos/mono-locura.webp';
import img24674 from '../assets/retos/agrega-patrones.webp';
import img24675 from '../assets/retos/los-opuestos-se-atraen.webp';
import img24676 from '../assets/retos/vision-de-sueno.webp';
import img24677 from '../assets/retos/regla-de-la-naturaleza.webp';
import img24678 from '../assets/retos/mano-opuesta.webp';
import img24679 from '../assets/retos/magia-de-mosaico.webp';
import img24680 from '../assets/retos/flor.webp';
import img24681 from '../assets/retos/brillo-extra.webp';
import img24682 from '../assets/retos/modo-noche.webp';
import img24683 from '../assets/retos/solo-puntos.webp';
import img24684 from '../assets/retos/vibras-de-graffiti.webp';
import img24685 from '../assets/retos/pasado-por-agua.webp';
import img24686 from '../assets/retos/logica-alienigena.webp';
import img24687 from '../assets/retos/navidad.webp';
import img24688 from '../assets/retos/lluvia-de-unicornios.webp';
import img24690 from '../assets/retos/sombras-cambiadas.webp';
import img24691 from '../assets/retos/estilo-vintage.webp';
import img24692 from '../assets/retos/doble-desafio.webp';
import img24659 from '../assets/retos/reglas-opuestas.webp';
import img24660 from '../assets/retos/upside-down.webp';

type CardData = {
  title: string;
  instruction: string;
  image: string;
};

type CardsGameProps = {
  onSelectMode: (mode: Modo) => void;
  onVolver: () => void;
};

const cards: CardData[] = [
  {
    title: 'Doble desafío',
    instruction: 'Sacá 2 cartas y seguí ambos retos',
    image: img24692
  },
  {
    title: 'Brillo extra',
    instruction: 'Agregá brillos, destellos o estrellitas en algún lugar',
    image: img24681
  },
  {
    title: 'Modo frío',
    instruction: 'No se permiten colores cálidos. Solo fríos, oscuros o apagados',
    image: img24663
  },
  {
    title: 'Fuera de las líneas',
    instruction: 'Olvidate de los bordes, dejá que el color se escape',
    image: img24661
  },
  {
    title: 'Combiná',
    instruction: 'Solo rivales permitidos. Usá colores complementarios',
    image: img24675
  },
  {
    title: 'Escena fantasma',
    instruction: 'Convertí la escena en una versión fantástica',
    image: img24676
  },
  {
    title: 'Hojas por todos lados',
    instruction: 'Agregá hojas en toda la escena',
    image: img24664
  },
  {
    title: 'Truco 3D',
    instruction: 'Hacé que algo resalte con sombreado o contraste',
    image: img24665
  },
  {
    title: 'Todo es comida',
    instruction: 'Casas de queso, cielos de caramelo, árboles brócoli',
    image: img24666
  },
  {
    title: 'Modo Halloween',
    instruction: 'Murciélagos, calabazas, brujas. Lo que quieras.',
    image: img24669
  },
  {
    title: 'Hallado y trazado',
    instruction: 'Agregá oro, gemas o cosas brillantes',
    image: img24667
  },
  {
    title: 'Tema estación',
    instruction: 'Elegí una estación y coloreá con su paleta.',
    image: img24677
  },
  {
    title: 'Multi verso',
    instruction: 'Dividí la página en 3 mundos: normal, oscuro y de golosinas.',
    image: img24670
  },
  {
    title: 'Regla de la naturaleza',
    instruction: 'Sumá flores a toda la escena',
    image: img24680
  },
  {
    title: 'Visión de invierno',
    instruction: 'Convertí la escena en invierno total.',
    image: img24668
  },
  {
    title: 'Mundo al revés',
    instruction: 'Coloreá todo al revés de lo que harías normalmente',
    image: img24659
  },
  {
    title: 'Reglas locas',
    instruction: 'Sumá texturas, estampados o diseños repetidos.',
    image: img24674
  },
  {
    title: 'Agregá patrones',
    instruction: 'Coloreá por fragmentos, como vitral o mosaico.',
    image: img24679
  },
  {
    title: 'Mano nocturna',
    instruction: 'Convertí la página en noche',
    image: img24682
  },
  {
    title: 'Mensaje secreto',
    instruction: 'Escondé una palabra o símbolo secreto',
    image: img24672
  },
  {
    title: 'Modo noche',
    instruction: 'Elegí un solo color y usá todos sus tonos',
    image: img24673
  },
  {
    title: 'Solo puntos',
    instruction: 'Coloreá solo usando puntos',
    image: img24683
  },
  {
    title: 'Lógica alienígena',
    instruction: 'Imaginá un planeta bizarro: pasto violeta, cielo verde.',
    image: img24686
  },
  {
    title: 'Pasado por agua',
    instruction: 'La escena está bajo el agua: burbujas, algas, peces.',
    image: img24685
  },
  {
    title: 'Vibras de graffiti',
    instruction: 'Agregá tags, sprays o doodles como arte urbano',
    image: img24684
  },
  {
    title: 'Lluvia de unicornios',
    instruction: 'Agregá rayos de colores cayendo del cielo',
    image: img24688
  },
  {
    title: 'Mano opuesta',
    instruction: 'Coloreá solo con tu mano no dominante.',
    image: img24678
  },
  {
    title: 'Estilo vintage',
    instruction: 'Dale un toque antiguo, gastado o retro',
    image: img24691
  },
  {
    title: 'Sombras raras',
    instruction: 'Las sombras van para el lado incorrecto o con colores raros',
    image: img24690
  },
  {
    title: 'Navidad',
    instruction: 'Agregá decoración navideña',
    image: img24687
  },
  {
    title: 'Realidad invertida',
    instruction: 'Realidad invertida. Girá la página y coloreá al revés.',
    image: img24660
  },
  {
    title: 'Outfit del día',
    instruction: 'Usá colores inspirados en tu outfit de hoy',
    image: img24662
  }
];

export function CardsGame({ onSelectMode, onVolver }: CardsGameProps) {
  const [currentCard, setCurrentCard] = useState<CardData>(() => {
    const randomIndex = Math.floor(Math.random() * cards.length);
    return cards[randomIndex];
  });
  const [isAnimating, setIsAnimating] = useState(false);

  const getNewCard = () => {
    setIsAnimating(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * cards.length);
      setCurrentCard(cards[randomIndex]);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <PantallaModo
      modo="cartas"
      onSelectMode={onSelectMode}
      onVolver={onVolver}
      onOtra={getNewCard}
      ayudaCelu="Deslizá o tocá la carta para sacar otra"
      ayudaCompu="Hacé click en la carta o apretá la barra espaciadora para sacar otra"
    >
      <div className={`resultado flex flex-col md:flex-row items-center justify-center gap-3.5 md:gap-16 transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
        <p className="md:hidden m-0 font-['Capriola',sans-serif] text-[32px] text-[#d7c1e8]">Tu reto es:</p>
        <button onClick={getNewCard} aria-label="Sacar otro reto" className="w-[min(290px,74vw)] h-[min(290px,74vw,38dvh)] md:w-[420px] md:h-[420px] transition-transform hover:scale-[1.03]">
          <img alt={currentCard.title} className="w-full h-full object-contain" src={currentCard.image} />
        </button>
        <div className="flex flex-col items-center md:items-start gap-4 max-w-[420px] text-center md:text-left">
          <p className="hidden md:block m-0 font-['Capriola',sans-serif] text-[40px] text-[#d7c1e8]">Tu reto es:</p>
          <p className="hidden md:block m-0 font-['Capriola',sans-serif] text-[34px]">{currentCard.title}</p>
          <p className="m-0 text-[18px] md:text-[22px] leading-[1.4]">{currentCard.instruction}</p>
          <BotonOtra modo="cartas" onClick={getNewCard}>Otro reto</BotonOtra>
        </div>
      </div>
    </PantallaModo>
  );
}