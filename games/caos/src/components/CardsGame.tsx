import { useState, useRef, useEffect } from 'react';
import { PantallaModo, BotonOtra, type Modo } from './PantallaModo';
import imgNoLevantes from '../assets/retos/no-levantes-la-mano.webp';
import imgColorFavorito from '../assets/retos/tu-color-favorito.webp';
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
  },
  {
    title: 'No levantes la mano',
    instruction: 'Coloreá cada parte sin levantar el marcador del papel: todo de un solo trazo',
    image: imgNoLevantes
  },
  {
    title: 'Tu color favorito',
    instruction: 'Tu color favorito tiene que aparecer en todo el dibujo, aunque sea un poquito',
    image: imgColorFavorito
  }
];

// Precarga y decodifica una imagen antes de mostrarla (así la carta nueva nunca aparece "a medias")
const precargadas = new Map<string, Promise<void>>();
function precargar(src: string) {
  if (!precargadas.has(src)) {
    const img = new Image();
    img.src = src;
    precargadas.set(src, img.decode().catch(() => {}));
  }
  return precargadas.get(src)!;
}
const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));
// Mazo mezclado: las cartas salen al azar pero no se repiten hasta que se vieron todas.
// Cada persona tiene su propio orden y se guarda en su navegador, así al volver sigue
// donde quedó. Cuando se termina el mazo se vuelve a mezclar (sin repetir la última carta).
const CLAVE_MAZO = 'caos-retos-mazo';
const leerMazo = (): string[] => {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_MAZO) || '[]');
    return Array.isArray(guardado) ? guardado.filter((t) => cards.some((c) => c.title === t)) : [];
  } catch { return []; }
};
const guardarMazo = (mazo: string[]) => {
  try { localStorage.setItem(CLAVE_MAZO, JSON.stringify(mazo)); } catch { /* sin almacenamiento: igual funciona, solo que no se recuerda */ }
};
let mazo: string[] | null = null;
const otraCarta = (actual?: CardData) => {
  if (!mazo) mazo = leerMazo();
  if (mazo.length === 0) {
    mazo = cards.map((c) => c.title);
    for (let i = mazo.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mazo[i], mazo[j]] = [mazo[j], mazo[i]];
    }
    if (actual && mazo[0] === actual.title) mazo.push(mazo.shift()!);
  }
  const titulo = mazo.shift()!;
  guardarMazo(mazo);
  return cards.find((c) => c.title === titulo)!;
};

// Cambio de carta: la carta actual sale hacia la izquierda girando y la nueva entra
// desde la derecha con un pequeño rebote (con "reducir movimiento": solo se funden).
export function CardsGame({ onSelectMode, onVolver }: CardsGameProps) {
  const [currentCard, setCurrentCard] = useState<CardData>(() => otraCarta());
  const [fase, setFase] = useState<'quieta' | 'sale' | 'entra'>('quieta');
  // La siguiente se saca del mazo una sola vez (no en cada render) y se precarga
  const siguiente = useRef<CardData | null>(null);
  if (!siguiente.current) siguiente.current = otraCarta(currentCard);
  const ocupado = useRef(false);

  useEffect(() => { precargar(siguiente.current!.image); }, []);

  const getNewCard = async () => {
    if (ocupado.current) return;
    ocupado.current = true;
    const nueva = siguiente.current!;
    setFase('sale');
    await Promise.all([esperar(240), precargar(nueva.image)]);
    setCurrentCard(nueva);
    setFase('entra');
    siguiente.current = otraCarta(nueva);
    precargar(siguiente.current.image);
    await esperar(200);
    ocupado.current = false;
  };

  const claseCarta = fase === 'sale' ? 'carta-sale' : fase === 'entra' ? 'carta-entra' : '';
  const claseTexto = fase === 'sale' ? 'texto-sale' : fase === 'entra' ? 'texto-entra' : '';

  return (
    <PantallaModo
      modo="cartas"
      onSelectMode={onSelectMode}
      onVolver={onVolver}
      onOtra={getNewCard}
      ayudaCelu="Deslizá o tocá la carta para sacar otra"
      ayudaCompu="Hacé click en la carta o apretá la barra espaciadora para sacar otra"
    >
      {/* Medidas fijas (carta y columna de texto) para que nada se corra al cambiar de reto */}
      <div className="resultado flex flex-col md:flex-row items-center justify-center gap-3.5 md:gap-16">
        <p className="md:hidden m-0 font-['Capriola',sans-serif] text-[32px] text-[#d7c1e8]">Tu reto es:</p>
        <button onClick={getNewCard} aria-label="Sacar otro reto" className="w-[min(290px,74vw)] h-[min(290px,74vw,38dvh)] md:w-[420px] md:h-[420px] shrink-0 transition-transform hover:scale-[1.03]">
          <img key={currentCard.title} alt={currentCard.title} className={`w-full h-full object-contain pointer-events-none ${claseCarta}`} src={currentCard.image} />
        </button>
        <div className="flex flex-col items-center md:items-start gap-4 w-[min(340px,88vw)] md:w-[440px] text-center md:text-left">
          <p className="hidden md:block m-0 font-['Capriola',sans-serif] text-[40px] text-[#d7c1e8]">Tu reto es:</p>
          <div key={currentCard.title} className={`flex flex-col gap-4 ${claseTexto}`}>
            <p className="hidden md:block m-0 font-['Capriola',sans-serif] text-[34px] leading-[1.2]">{currentCard.title}</p>
            <p className="m-0 text-[18px] md:text-[22px] leading-[1.4] min-h-[76px] md:min-h-[93px]">{currentCard.instruction}</p>
          </div>
          <BotonOtra modo="cartas" onClick={getNewCard}>Otro reto</BotonOtra>
        </div>
      </div>
    </PantallaModo>
  );
}
