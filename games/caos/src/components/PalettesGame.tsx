import { useState, useRef, useEffect } from 'react';

const FRANJAS = 8; // las paletas tienen de 4 a 8 colores; las franjas que sobran se achican
import { PantallaModo, BotonOtra, type Modo } from './PantallaModo';
import { MARCADORES, type Marca } from '../marcadores';

type Palette = {
  name: string;
  artista: string;
  colors: string[];
};

type PalettesGameProps = {
  onSelectMode: (mode: Modo) => void;
  onVolver: () => void;
};

type MarkerMatch = {
  brand: string;
  code: string;
  name: string;
  hex: string;
};

const palettes: Palette[] = [
  // Paletas de artistas (dic 2026): colores de obras conocidas, con mitad de artistas argentinos y latinoamericanos.
  // Entre 4 y 8 colores; todos tienen un marcador real parecido (Copic, Ohuhu o Posca).
  { name: "Día luminoso en La Boca", artista: "Quinquela Martín", colors: ['#D9442B', '#F2B134', '#2E6DB4', '#3E8C6F', '#2A2A2A'] },
  { name: "Puerto al atardecer", artista: "Quinquela Martín", colors: ['#2B2A3A', '#6B3E3A', '#D9542B', '#F2A03B', '#F6D27A', '#3E6E8C'] },
  { name: "Elevadores a pleno sol", artista: "Quinquela Martín", colors: ['#F2C14E', '#E0782F', '#9A4A2B', '#3F5E7A', '#D9D2C0', '#2A2A2A'] },
  { name: "Personajes", artista: "Antonio Seguí", colors: ['#F2C230', '#E0512F', '#2F6DB5', '#3E9A5A', '#F4EDE0'] },
  { name: "La ciudad", artista: "Antonio Seguí", colors: ['#2F6DB5', '#F2C230', '#E0512F', '#111111', '#F4EDE0', '#5BC26B', '#8C6E4E'] },
  { name: "Paisaje de Ischilín", artista: "Fernando Fader", colors: ['#8DB06A', '#C9A86A', '#6E8CA8', '#E8D9A8', '#7A5A44', '#3F6E3A'] },
  { name: "Paisaje", artista: "Xul Solar", colors: ['#E56A3A', '#F2C14E', '#3A7CA5', '#865596', '#56A68C'] },
  { name: "Drago", artista: "Xul Solar", colors: ['#2E5C8A', '#E2B13C', '#BC473C', '#6B9A5B', '#E8DCC0', '#865596'] },
  { name: "Vuel villa", artista: "Xul Solar", colors: ['#9BB7D4', '#F2C9A0', '#E07A5F', '#3D405B', '#81B29A', '#F2CC8F'] },
  { name: "Arlequín", artista: "Emilio Pettoruti", colors: ['#2B4C7E', '#C9A03C', '#B23A2E', '#E7DCC5', '#3D3D3D'] },
  { name: "El quinteto", artista: "Emilio Pettoruti", colors: ['#1F3A5F', '#D14041', '#E9C46A', '#56A68C', '#F4E9D8', '#264653'] },
  { name: "Sol argentino", artista: "Emilio Pettoruti", colors: ['#F2C230', '#E07B2F', '#2B4C7E', '#F4EDE0', '#8C2F2B'] },
  { name: "Juanito Laguna", artista: "Antonio Berni", colors: ['#3F4A55', '#8C6E4E', '#BE572F', '#D9C9A8', '#4F7FA6'] },
  { name: "Manifestación", artista: "Antonio Berni", colors: ['#5A4A3A', '#8C6E4E', '#C9A27A', '#3F4A55', '#B5372A', '#E2D3B5'] },
  { name: "Ramona Montiel", artista: "Antonio Berni", colors: ['#D6417B', '#2B2D42', '#F2C230', '#8D99AE', '#C9563A', '#E8D6C0'] },
  { name: "Partenón de libros", artista: "Marta Minujín", colors: ['#D6417B', '#F2C230', '#2EA3D9', '#5BC26B', '#F37A2B', '#F4EDE0'] },
  { name: "Colchones", artista: "Marta Minujín", colors: ['#D6417B', '#F37A2B', '#F2C230', '#2EA3D9', '#5BC26B', '#865596', '#F4EDE0'] },
  { name: "Gauchos en la pampa", artista: "Molina Campos", colors: ['#C9A86A', '#8C6E4E', '#6B8F4E', '#A9C6DA', '#B5372A', '#F2E6C9', '#3F3A35'] },
  { name: "Construcción universal", artista: "Torres García", colors: ['#E8D9B8', '#D14041', '#2B4C7E', '#F2C230', '#111111'] },
  { name: "Autorretrato con collar de espinas", artista: "Frida Kahlo", colors: ['#1F5E3B', '#C2362F', '#F2C94C', '#E8D3B9', '#4A2C2A'] },
  { name: "Las dos Fridas", artista: "Frida Kahlo", colors: ['#3B4A6B', '#8A9BB5', '#E9DCCB', '#B33A3A', '#5A3A2A', '#6C8F5B'] },
  { name: "Viva la vida", artista: "Frida Kahlo", colors: ['#2F6B3A', '#7DB36A', '#D93A3A', '#F2E6D0', '#1E1E1E', '#5B7FA8'] },
  { name: "Vendedora de alcatraces", artista: "Diego Rivera", colors: ['#F2EDE0', '#F2B134', '#3C8E4A', '#8C5A3A', '#2E3B4E', '#D9822B'] },
  { name: "Abaporu", artista: "Tarsila do Amaral", colors: ['#F2B53A', '#3C8E4A', '#2F6EB5', '#D96B2B', '#F4E1B5'] },
  { name: "Morro da Favela", artista: "Tarsila do Amaral", colors: ['#F2A3B8', '#F2C230', '#3C8E4A', '#2F6EB5', '#F4E1B5', '#D96B2B'] },
  { name: "La familia", artista: "Fernando Botero", colors: ['#ECC9A0', '#D4613E', '#99B6BD', '#B3A86A', '#5A3A2A', '#2E5A3A'] },
  { name: "La noche estrellada", artista: "Van Gogh", colors: ['#261D5B', '#1F4E8C', '#5C8FC7', '#F2D64B', '#E8A93B'] },
  { name: "Los girasoles", artista: "Van Gogh", colors: ['#E9B52F', '#C9781F', '#7A4A1E', '#9DAE5A', '#F6E7A6'] },
  { name: "Terraza de café por la noche", artista: "Van Gogh", colors: ['#1E2F5C', '#3F6FB0', '#F2C230', '#E08A2B', '#3E7A5E', '#F2E6C9'] },
  { name: "Los lirios", artista: "Van Gogh", colors: ['#3F4FA6', '#7B8FD0', '#3E8C6F', '#8DB06A', '#D9822B', '#F2E6C9'] },
  { name: "La habitación", artista: "Van Gogh", colors: ['#4C6EA8', '#9DB7D5', '#F2C230', '#D9542B', '#5C8F4E', '#C98B5A'] },
  { name: "Nenúfares", artista: "Monet", colors: ['#2F5D50', '#5CA082', '#9DB7D5', '#D98BA3', '#E8D9A0'] },
  { name: "Impresión, sol naciente", artista: "Monet", colors: ['#4C6E8C', '#8FA9B8', '#B9A9B8', '#F36218', '#2E3B4E'] },
  { name: "Amapolas", artista: "Monet", colors: ['#8DB06A', '#3F6E3A', '#D93A2B', '#A9C6DA', '#F2E6C9', '#2F4F6B'] },
  { name: "La gran ola", artista: "Hokusai", colors: ['#1D2F57', '#4C6E95', '#A9BFCB', '#F1E8D3', '#C4A574'] },
  { name: "Fuji rojo", artista: "Hokusai", colors: ['#B5372A', '#2E4A6B', '#7FA7C9', '#3E7A5E', '#F2E6C9'] },
  { name: "El beso", artista: "Klimt", colors: ['#D2960E', '#AA823E', '#2E3B2F', '#C4553A', '#EADFB4'] },
  { name: "El árbol de la vida", artista: "Klimt", colors: ['#D2960E', '#AA823E', '#2E3B2F', '#C4553A', '#EADFB4', '#6B8F4E', '#1E2A4A'] },
  { name: "Retrato de Adele", artista: "Klimt", colors: ['#D2A63B', '#AA823E', '#3E7A5E', '#C9563A', '#F2E6C9', '#2A2A2A'] },
  { name: "Rojo, amarillo y azul", artista: "Mondrian", colors: ['#ED1B27', '#F9CC17', '#1E4F9C', '#111111', '#F2F0EA'] },
  { name: "Broadway Boogie Woogie", artista: "Mondrian", colors: ['#F2D21B', '#ED1B27', '#1E4F9C', '#C9C2B5', '#F4F0E6'] },
  { name: "Composición VIII", artista: "Kandinsky", colors: ['#F2E6C9', '#1E3A8A', '#D93A2B', '#F2C230', '#111111'] },
  { name: "Varios círculos", artista: "Kandinsky", colors: ['#111111', '#1E3A8A', '#D93A2B', '#F2C230', '#3E8C6F', '#D6417B', '#F2E6C9'] },
  { name: "Amarillo, rojo, azul", artista: "Kandinsky", colors: ['#F2C230', '#D93A2B', '#1E3A8A', '#865596', '#F2E6C9', '#2A2A2A'] },
  { name: "La danza", artista: "Matisse", colors: ['#1E3F8C', '#2F7A3E', '#D7552C', '#E9C9A6', '#1E3C67'] },
  { name: "La habitación roja", artista: "Matisse", colors: ['#B5372A', '#1E3F8C', '#2F7A3E', '#F2C230', '#E9C9A6', '#111111'] },
  { name: "El caracol", artista: "Matisse", colors: ['#F36218', '#2F6DB5', '#3E9A5A', '#F2C230', '#D6417B', '#111111', '#F4EDE0'] },
  { name: "La joven de la perla", artista: "Vermeer", colors: ['#1E2A4A', '#3F6FB0', '#E8C46A', '#D8B89A', '#111111'] },
  { name: "La lechera", artista: "Vermeer", colors: ['#2C3E70', '#E8C46A', '#C9A86A', '#6B7A5A', '#E8DCC0', '#3F3A35'] },
  { name: "Los tres músicos", artista: "Picasso", colors: ['#2B4C7E', '#F2C230', '#C9A86A', '#8C6E4E', '#111111', '#F4EDE0', '#B5372A'] },
  { name: "El viejo guitarrista", artista: "Picasso", colors: ['#1E3C67', '#1E3F8C', '#4C6E95', '#8FA9B8', '#8C6E4E'] },
  { name: "La persistencia de la memoria", artista: "Dalí", colors: ['#2F6B8A', '#C9A86A', '#8C6E4E', '#E8C46A', '#3F3A35', '#9DB7D5'] },
  { name: "El hijo del hombre", artista: "Magritte", colors: ['#5B7FA8', '#9DB7D5', '#2A2A2A', '#B5372A', '#3E6E3A', '#E8DCC0'] },
  { name: "El grito", artista: "Munch", colors: ['#E05A2B', '#F2A03B', '#2F4F8C', '#3E7A5E', '#8C6E4E', '#111111'] },
  { name: "Halcones de la noche", artista: "Edward Hopper", colors: ['#2C3330', '#3E7A5E', '#E8D6A0', '#B5372A', '#22262B'] },
  { name: "Tarde de domingo", artista: "Seurat", colors: ['#3F6E3A', '#8DB06A', '#E8D9A8', '#5B7FA8', '#C9563A'] },
  { name: "Naranja y rojo", artista: "Rothko", colors: ['#E9583A', '#F2A93B', '#8A1E2B', '#4A1F2E', '#F2C9A0'] },
  { name: "Azul y verde", artista: "Rothko", colors: ['#1E3F8C', '#2F7A3E', '#4C6E95', '#1E3C67', '#8DB06A'] },
  { name: "Coronas y garabatos", artista: "Basquiat", colors: ['#F2D21B', '#C1272D', '#1E5AA8', '#111111', '#F4F0E6'] },
  { name: "El cisne", artista: "Hilma af Klint", colors: ['#E9A8B8', '#F0C24E', '#2C5E8C', '#C6532B', '#F2E9D8'] },
  { name: "Los diez más grandes", artista: "Hilma af Klint", colors: ['#E9A8B8', '#F2B134', '#D96B2B', '#9DB7D5', '#865596', '#F2E9D8', '#3E8C6F'] },
  { name: "El nacimiento de Venus", artista: "Botticelli", colors: ['#6F948F', '#B9C3A0', '#EFD5B8', '#D39A55', '#B86A4E'] },
  { name: "Cazadores en la nieve", artista: "Bruegel", colors: ['#E8E4DA', '#9DB7C0', '#5A6B5E', '#3F3A35', '#8C6E4E', '#B5372A'] },
  { name: "Manzanas y naranjas", artista: "Cézanne", colors: ['#D9542B', '#F2A03B', '#3E7A5E', '#E8DCC0', '#8C2F2B', '#2F4F6B'] },
  { name: "Mujeres de Tahití", artista: "Gauguin", colors: ['#D9822B', '#D6417B', '#3E8C6F', '#2F4F8C', '#F2C230', '#5A3A2A'] },
  { name: "Baile en el Moulin de la Galette", artista: "Renoir", colors: ['#2F4F6B', '#5B7FA8', '#E8C9A8', '#3E7A5E', '#F2E6D0', '#2A2A2A'] },
  { name: "Bailarinas", artista: "Degas", colors: ['#9DB7D5', '#E9A8B8', '#F2E6D0', '#C9A86A', '#3E7A5E', '#2A2A2A'] },
  { name: "Amapola roja", artista: "Georgia O'Keeffe", colors: ['#D93A2B', '#F36218', '#8A1E2B', '#111111', '#F2C9A0', '#3E7A5E'] },
  { name: "Bailarines", artista: "Keith Haring", colors: ['#ED1B27', '#F2C230', '#2EA3D9', '#5BC26B', '#111111', '#F4F0E6'] },
  { name: "Marilyn", artista: "Andy Warhol", colors: ['#D6417B', '#F2C230', '#2EA3D9', '#F37A2B', '#111111'] },
  { name: "Calabaza", artista: "Yayoi Kusama", colors: ['#F2C230', '#111111', '#D93A2B', '#F4F0E6'] }
];

// Marcadores parecidos: para cada marca (Copic, Ohuhu y Posca) se busca su color real más
// parecido al de la franja. Los colores salen de los catálogos (src/marcadores.ts).
// "Parecido" se mide como lo ve el ojo (espacio de color Lab), no con los números RGB.
function aLab(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  const lin = (v: number) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const r = lin(n >> 16), g = lin((n >> 8) & 255), b = lin(n & 255);
  const f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047);
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b);
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const LAB = Object.fromEntries(
  (Object.keys(MARCADORES) as Marca[]).map((m) => [m, MARCADORES[m].map(([code, name, hex]) => ({ code, name, hex, lab: aLab(hex) }))]),
) as Record<Marca, { code: string; name: string; hex: string; lab: [number, number, number] }[]>;

function findClosestMarkers(hexColor: string): MarkerMatch[] {
  const [l, a, b] = aLab(hexColor);
  return (Object.keys(LAB) as Marca[]).map((brand) => {
    let mejor = LAB[brand][0], dist = Infinity;
    for (const m of LAB[brand]) {
      const d = (m.lab[0] - l) ** 2 + (m.lab[1] - a) ** 2 + (m.lab[2] - b) ** 2;
      if (d < dist) { dist = d; mejor = m; }
    }
    return { brand, code: mejor.code, name: mejor.name, hex: mejor.hex };
  });
}

export function PalettesGame({ onSelectMode, onVolver }: PalettesGameProps) {
  const [currentPalette, setCurrentPalette] = useState<Palette>(() => {
    const randomIndex = Math.floor(Math.random() * palettes.length);
    return palettes[randomIndex];
  });
  // Cambia en cada paleta nueva: hace que las franjas/fichas vuelvan a entrar animadas
  const [tanda, setTanda] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [markerMatches, setMarkerMatches] = useState<MarkerMatch[]>([]);

  const getNewPalette = () => {
    let siguiente = currentPalette;
    // Nunca repetir la misma paleta dos veces seguidas
    while (siguiente === currentPalette && palettes.length > 1) {
      siguiente = palettes[Math.floor(Math.random() * palettes.length)];
    }
    setCurrentPalette(siguiente);
    setTanda((t) => t + 1);
  };

  // Al cambiar de paleta: un brillo suave recorre las franjas (con "reducir movimiento" solo cambian los colores)
  const franjas = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    if (!tanda || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    franjas.current.forEach((el, i) => el?.animate(
      [{ filter: 'brightness(1)' }, { filter: 'brightness(1.35)' }, { filter: 'brightness(1)' }],
      { duration: 520, delay: i * 45, easing: 'ease-out' },
    ));
  }, [tanda]);

  const handleColorClick = (color: string) => {
    setSelectedColor(color);
    setMarkerMatches(findClosestMarkers(color));
  };

  return (
    <>
      <PantallaModo
        modo="paletas"
        onSelectMode={onSelectMode}
        onVolver={onVolver}
        onOtra={getNewPalette}
        pausado={!!selectedColor}
        ayudaCelu="Deslizá para sacar otra paleta"
        ayudaCompu="También podés apretar la barra espaciadora para sacar otra"
      >
        <div className="resultado w-full flex flex-col items-center gap-4 md:gap-[22px]">
          {/* La paleta se muestra como un cuadro colgado: marco dorado, paspartú y una placa con la obra.
              Siempre 8 franjas: al cambiar de paleta cada una pasa a su color nuevo en ola, de izquierda a derecha.
              Si la paleta tiene menos colores, las que sobran se achican hasta desaparecer. */}
          <div className="cuadro-marco w-[min(100%,340px)] md:w-[820px]">
            <div className="cuadro-paspartu">
              <div className="cuadro-lienzo flex h-[min(250px,32dvh)] md:h-[300px]">
            {Array.from({ length: FRANJAS }, (_, index) => {
              const color = currentPalette.colors[index];
              const ultimo = currentPalette.colors[currentPalette.colors.length - 1];
              return (
                <button
                  key={index}
                  ref={(el) => { franjas.current[index] = el; }}
                  aria-label={color ? `Ver marcadores parecidos a ${color}` : undefined}
                  aria-hidden={color ? undefined : true}
                  tabIndex={color ? 0 : -1}
                  disabled={!color}
                  className="franja cursor-pointer min-w-0"
                  style={{
                    backgroundColor: color ?? ultimo,
                    flexGrow: color ? 1 : 0.0001,
                    flexBasis: 0,
                    animationDelay: `${index * 45}ms`,
                    transitionDelay: `${index * 45}ms, ${index * 45}ms, 0ms`,
                  }}
                  title={color}
                  onClick={() => color && handleColorClick(color)}
                />
              );
            })}
              </div>
            </div>
          </div>
          {/* Placa del museo: alto fijo para 2 renglones, así lo de abajo no se corre */}
          <div className="cuadro-placa min-h-[86px] md:min-h-[78px] w-[min(92%,300px)] md:w-[600px]">
            <div key={`nombre-${tanda}`} className={tanda ? 'paleta-nombre' : ''}>
              <p className="m-0 font-['Capriola',sans-serif] text-[19px] md:text-[24px] leading-[1.2]">{currentPalette.name}</p>
              <p className="m-0 mt-0.5 text-[14px] md:text-[16px] opacity-75">{currentPalette.artista}</p>
            </div>
          </div>
          <p className="m-0 text-[18px] md:text-[20px] text-center"><span className="md:hidden">Tocá un color para ver sus marcadores</span><span className="hidden md:inline">Hacé click en un color para ver sus marcadores</span></p>
          <BotonOtra modo="paletas" centrado onClick={getNewPalette}>Otra paleta</BotonOtra>
        </div>
      </PantallaModo>

        {/* Marker Matches Modal */}
        {selectedColor && (
          <>
            {/* Overlay */}
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20"
              onClick={() => setSelectedColor(null)}
            />
            
            {/* Modal */}
            <div className="fixed left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] bg-[#1a1a2e] rounded-[20px] p-[20px] sm:p-[25px] md:p-[30px] max-w-[350px] sm:max-w-[400px] md:max-w-[450px] w-[90%] shadow-2xl z-30 max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-[12px] sm:mb-[15px] md:mb-[18px]">
                <p className="font-['SF_Pro_Display:Regular',sans-serif] text-[16px] sm:text-[18px] md:text-[20px] text-white font-semibold">
                  Marcadores similares
                </p>
                <button
                  onClick={() => setSelectedColor(null)}
                  className="text-white text-[24px] sm:text-[28px] md:text-[32px] leading-none hover:scale-110 transition-transform"
                >
                  ×
                </button>
              </div>
              
              <div className="flex items-center gap-[10px] sm:gap-[12px] md:gap-[14px] mb-[16px] sm:mb-[20px] md:mb-[24px]">
                <div 
                  className="size-[35px] sm:size-[40px] md:size-[45px] rounded-[10px] shadow-md flex-shrink-0" 
                  style={{ backgroundColor: selectedColor }}
                />
                <p className="font-['SF_Pro:Regular',sans-serif] text-[13px] sm:text-[14px] md:text-[15px] text-white/80">
                  {selectedColor}
                </p>
              </div>
              
              <div className="space-y-[10px] sm:space-y-[12px] md:space-y-[14px]">
                {markerMatches.map((marker, index) => (
                  <div 
                    key={index} 
                    className="bg-[#252543] rounded-[12px] p-[10px] sm:p-[12px] md:p-[14px] flex items-center gap-[10px] sm:gap-[12px] md:gap-[14px] hover:bg-[#2d2d54] transition-colors"
                  >
                    <div 
                      className="size-[30px] sm:size-[35px] md:size-[40px] rounded-[8px] shadow-sm shrink-0" 
                      style={{ backgroundColor: marker.hex }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-['SF_Pro:Bold',sans-serif] text-[13px] sm:text-[14px] md:text-[15px] text-white font-bold">
                        {marker.brand} {marker.code}
                      </p>
                      <p className="font-['SF_Pro:Regular',sans-serif] text-[11px] sm:text-[12px] md:text-[13px] text-white/70 truncate">
                        {marker.name || 'Sin nombre'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {markerMatches.length === 0 && (
                <p className="font-['SF_Pro:Italic',sans-serif] italic text-[13px] sm:text-[14px] md:text-[15px] text-white/60 text-center py-[16px] sm:py-[20px] md:py-[24px]">
                  No se encontraron marcadores similares
                </p>
              )}
            </div>
          </>
        )}
    </>
  );
}
