import { useState, useRef, useEffect } from 'react';

const FRANJAS = 8; // las paletas tienen 4 u 8 colores
import { PantallaModo, BotonOtra, type Modo } from './PantallaModo';
import { MARCADORES, type Marca } from '../marcadores';

type Palette = {
  name: string;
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
  // ===== Para colorear libros y escenas (dic 2026) =====
  // Cada una trae los "papeles" de un dibujo: fondo/cielo, suelo, piel o madera, sombra y acentos.
  // Todos los colores tienen un marcador real parecido (Copic, Ohuhu o Posca).
  {
    name: 'Tonos de Piel',
    colors: ['#FBE3CF', '#F5CBA7', '#E8B48A', '#D49A6A', '#B97A4E', '#9A5F3C', '#76442A', '#4E2C1C']
  },
  {
    name: 'Colores de Pelo',
    colors: ['#F6E3A1', '#E7C46A', '#C98B3F', '#B5542D', '#8A5A3B', '#5A3A26', '#2E2421', '#B9B6B1']
  },
  {
    name: 'Mascotas Peludas',
    colors: ['#FFF3DF', '#F2C48D', '#E08A3C', '#A9744F', '#8C8A87', '#3B3633', '#F4A7A3', '#7FB36A']
  },
  {
    name: 'Merienda en el Parque',
    colors: ['#BFE3F2', '#7DB9DE', '#9CCB6A', '#5E9A47', '#E2483D', '#FFF6E5', '#E8B86D', '#8A5A3B']
  },
  {
    name: 'Sierras de Córdoba',
    colors: ['#CFE6F2', '#8FB8D6', '#E9D29A', '#C9A65B', '#9AA36B', '#6E7F4E', '#A88A74', '#6B5A4E']
  },
  {
    name: 'Pueblo Costero',
    colors: ['#FFFFFF', '#F3EADB', '#9FD4E6', '#3D84C6', '#1F4E8C', '#E07A4F', '#F2C14E', '#7BAE7F']
  },
  {
    name: 'Casita en el Bosque',
    colors: ['#E8F0D8', '#A6C48A', '#5E8B4E', '#2F5236', '#D14041', '#A0714F', '#6B4A33', '#D9D2C5']
  },
  {
    name: 'Jardín de la Abuela',
    colors: ['#F7D6E0', '#EC8FB0', '#D6417B', '#B39DDB', '#5964C6', '#A5D6A7', '#4C8C4A', '#D2804F']
  },
  {
    name: 'Granja al Amanecer',
    colors: ['#FCE1C8', '#F6B38A', '#F7D56B', '#E3B23C', '#B23A2E', '#FFFFFF', '#9CCB6A', '#7A9F47']
  },
  {
    name: 'Huerta',
    colors: ['#E9453A', '#F0933D', '#F6D04D', '#A7D46F', '#56A155', '#503971', '#8A5A3B', '#5A4032']
  },
  {
    name: 'Día de Lluvia',
    colors: ['#D5DDE5', '#A3B3C2', '#6F849A', '#3E5266', '#F6C744', '#E2483D', '#7DB36A', '#8E8E8E']
  },
  {
    name: 'Picos Nevados',
    colors: ['#FFFFFF', '#DCEBF5', '#9EC3DE', '#F4C3C2', '#9AA5AE', '#5D6B77', '#4F7A5A', '#2E4A3A']
  },
  {
    name: 'Atardecer en el Mar',
    colors: ['#FFE8B0', '#FFC46B', '#EF9465', '#E85D75', '#9B5DA8', '#4B5DA8', '#1F3B73', '#EFD9B4']
  },
  {
    name: 'Fondo del Mar',
    colors: ['#BDEBF0', '#7EC9C3', '#1E8FA6', '#3C5676', '#F27A6B', '#F7D05A', '#6DAA5A', '#E9D7B0']
  },
  {
    name: 'Hojas en la Plaza',
    colors: ['#F6D36B', '#E9A23B', '#C9562C', '#8E2F23', '#8C8A3E', '#4C6B3A', '#9FC4DD', '#7A5A44']
  },
  {
    name: 'Verano en la Pileta',
    colors: ['#D4F3F7', '#7FD6E6', '#59A9BD', '#FFFFFF', '#FF7F6E', '#FFD15C', '#F7B7C9', '#E8B48A']
  },
  {
    name: 'Cabaña en Invierno',
    colors: ['#F7F1E6', '#E3D5C1', '#AC3E2E', '#8A2E2A', '#F29C38', '#A0714F', '#5A4032', '#A9C6DA']
  },
  {
    name: 'Desayuno Dulce',
    colors: ['#FFF6E5', '#F7E1B5', '#E8B86D', '#B97A4E', '#6B4A33', '#E95F7A', '#F6A6B6', '#9ED9C0']
  },
  {
    name: 'Cumpleaños',
    colors: ['#FF6B6B', '#FFB347', '#FFE066', '#7BD389', '#4DABF7', '#B37EDA', '#F783AC', '#FFF6E5']
  },
  {
    name: 'Cuento de Hadas',
    colors: ['#FFF4E6', '#F9D5E5', '#E8B6D9', '#C3A6E0', '#A6D8D2', '#B5E3B0', '#E8C872', '#9B7BB8']
  },
  {
    name: 'Castillo Medieval',
    colors: ['#E3DED6', '#B8B2A7', '#857F75', '#55524C', '#D14041', '#2F4F8F', '#D9A93C', '#5E7D4A']
  },
  {
    name: 'Viaje al Espacio',
    colors: ['#23324A', '#2E3A7A', '#6A4C9C', '#C8B6F0', '#F2A541', '#E0603F', '#FFE27A', '#5ECFC7']
  },
  {
    name: 'Dinosaurios',
    colors: ['#D9E8B0', '#9BBF5A', '#7A9F47', '#37603C', '#E0A23A', '#E55436', '#8C6A4A', '#B9A48A']
  },
  {
    name: 'Calesita',
    colors: ['#E2483D', '#F6C744', '#64B9AF', '#F7B7C9', '#FFF6E5', '#3D6FB6', '#A0714F', '#F0933D']
  },
  // ===== Paletas originales =====
  {
    name: 'Atardecer en el Desierto',
    colors: ['#4A154B', '#791E94', '#B8255F', '#DB4035', '#FF9933', '#FFC93C', '#FDE74C', '#FFF5C2']
  },
  {
    name: 'Magma Volcánico',
    colors: ['#330000', '#5C0000', '#8A0000', '#B30000', '#FF2200', '#FF6600', '#FFAA00', '#FFDDAA']
  },
  {
    name: 'Verano Tropical',
    colors: ['#C70039', '#FF5733', '#FFC300', '#DAF7A6', '#28B463', '#186A3B', '#900C3F', '#581845']
  },
  {
    name: 'Especias de la India',
    colors: ['#6E2C00', '#A04000', '#D35400', '#E67E22', '#F39C12', '#F1C40F', '#F5B041', '#FDEBD0']
  },
  {
    name: 'Coral Viviente',
    colors: ['#641E16', '#922B21', '#C0392B', '#E74C3C', '#F1948A', '#F5B7B1', '#FADBD8', '#FDEDEC']
  },
  {
    name: 'Fondo Oceánico',
    colors: ['#0B132B', '#1C2541', '#3A506B', '#5BC0BE', '#6FFFE9', '#9BF6FF', '#CAF0F8', '#E0F7FA']
  },
  {
    name: 'Bosque Encantado',
    colors: ['#013220', '#004d38', '#00664f', '#008066', '#43AA8B', '#90BE6D', '#F9C74F', '#F94144']
  },
  {
    name: 'Aurora Boreal',
    colors: ['#10002B', '#240046', '#3C096C', '#5A189A', '#7B2CBF', '#9D4EDD', '#C77DFF', '#E0AAFF']
  },
  {
    name: 'Selva Amazónica',
    colors: ['#145A32', '#1E8449', '#27AE60', '#58D68D', '#D4AC0D', '#D35400', '#8E44AD', '#2E86C1']
  },
  {
    name: 'Glaciar',
    colors: ['#002B36', '#004D40', '#00695C', '#00897B', '#26A69A', '#4DB6AC', '#80CBC4', '#E0F2F1']
  },
  {
    name: 'Cyberpunk Neon',
    colors: ['#0B032D', '#7B1FA2', '#E91E63', '#FF00CC', '#00E5FF', '#00B8D4', '#FDD835', '#FFFF00']
  },
  {
    name: 'Pop Art Comic',
    colors: ['#000000', '#150050', '#0000FF', '#3F00FF', '#FF0000', '#FFED00', '#00FF00', '#EAEAEA']
  },
  {
    name: 'Complementarios Púrpura y Amarillo',
    colors: ['#2E003E', '#4B0082', '#6A0DAD', '#9370DB', '#F4D03F', '#F1C40F', '#D4AC0D', '#9A7D0A']
  },
  {
    name: 'Complementarios Azul y Naranja',
    colors: ['#001F3F', '#003366', '#0074D9', '#7FDBFF', '#FF851B', '#FF4136', '#85144b', '#3D9970']
  },
  {
    name: 'Juguetería Retro',
    colors: ['#E74C3C', '#8E44AD', '#3498DB', '#2ECC71', '#F1C40F', '#E67E22', '#34495E', '#BDC3C7']
  },
  {
    name: 'Sueño de Unicornio',
    colors: ['#FF9AA2', '#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5EAD7', '#C7CEEA', '#E1BBFF', '#FCDFFF']
  },
  {
    name: 'Brujería',
    colors: ['#1A1A2E', '#16213E', '#0F3460', '#E94560', '#53354A', '#903749', '#E84545', '#2B2E4A']
  },
  {
    name: 'Steampunk',
    colors: ['#2C2C2C', '#4A3b2C', '#6D4C41', '#8D6E63', '#A1887F', '#D7CCC8', '#BCAAA4', '#FFCCBC']
  },
  {
    name: 'Sirena',
    colors: ['#230C33', '#592E83', '#9984D4', '#CAA8F5', '#218380', '#73D2DE', '#8F2D56', '#D81159']
  },
  {
    name: 'Galaxia Lejana',
    colors: ['#020122', '#070747', '#151868', '#2E2884', '#503B99', '#7C52A9', '#B16CB5', '#CF8FD1']
  },
  {
    name: 'Otoño Profundo',
    colors: ['#2D1E0C', '#4A2C08', '#783F04', '#A0522D', '#CD853F', '#DEB887', '#556B2F', '#808000']
  },
  {
    name: 'Invierno Ruso',
    colors: ['#00203F', '#ADEFD1', '#6A2C70', '#B83B5E', '#F08A5D', '#F9ED69', '#346751', '#ECDB54']
  },
  {
    name: 'Primavera Japonesa',
    colors: ['#2C3E50', '#E74C3C', '#ECF0F1', '#3498DB', '#2980B9', '#8E44AD', '#27AE60', '#F39C12']
  },
  {
    name: 'Halloween',
    colors: ['#191919', '#2D2D2D', '#FF6B6B', '#FF9F43', '#5F27CD', '#9B59B6', '#10AC84', '#55E6C1']
  },
  {
    name: 'Caramelo Ácido',
    colors: ['#FF006E', '#8338EC', '#3A86FF', '#FB5607', '#FFBE0B', '#FF006E', '#3A0CA3', '#EBEBEB']
  },
  {
    name: 'Ladrillo y Cemento',
    colors: ['#7B241C', '#922B21', '#C0392B', '#D98880', '#424949', '#566573', '#808B96', '#ABB2B9']
  },
  {
    name: 'Orquídea',
    colors: ['#4A0033', '#720044', '#9D0056', '#C70066', '#F20079', '#FF4D94', '#FF80B3', '#FFB3D1']
  },
  {
    name: 'Pavo Real',
    colors: ['#002642', '#840032', '#E59500', '#02040F', '#004E64', '#00A5CF', '#9FFFCB', '#25A18E']
  },
  {
    name: 'Vino y Queso',
    colors: ['#4A0404', '#722F37', '#9E1B32', '#C49A6C', '#E6C288', '#FFDB58', '#2E2E2E', '#595959']
  },
  {
    name: 'Avispa',
    colors: ['#111111', '#333333', '#FFD700', '#FFEA00']
  },
  {
    name: 'Náutico',
    colors: ['#001144', '#E63946', '#F1FAEE', '#457B9D']
  },
  {
    name: 'Navidad Moderna',
    colors: ['#084C61', '#DB3A34', '#E76F51', '#2A9D8F']
  },
  {
    name: 'Lakers',
    colors: ['#552583', '#FDB927', '#282828', '#EBEBEB']
  },
  {
    name: 'Cian y Naranja Oscuro',
    colors: ['#003049', '#D62828', '#F77F00', '#FCBF49']
  },
  {
    name: 'Matcha Latte',
    colors: ['#2D4628', '#537A5A', '#94B49F', '#D9EAD3']
  },
  {
    name: 'Café Expreso',
    colors: ['#3E2723', '#5D4037', '#8D6E63', '#D7CCC8']
  },
  {
    name: 'Berry Mix',
    colors: ['#4A148C', '#7B1FA2', '#AB47BC', '#E1BEE7']
  },
  {
    name: 'Cielo Nocturno',
    colors: ['#0D1B2A', '#1B263B', '#415A77', '#778DA9']
  },
  {
    name: 'Cítricos',
    colors: ['#FF5722', '#FF9800', '#FFC107', '#FFEB3B']
  },
  {
    name: 'Cuadrado Primario',
    colors: ['#E63946', '#457B9D', '#A8DADC', '#1D3557']
  },
  {
    name: 'Arlequín',
    colors: ['#660066', '#006600', '#FF9900', '#0099CC']
  },
  {
    name: 'Retro Gamer',
    colors: ['#2B2D42', '#8D99AE', '#EF233C', '#D90429']
  },
  {
    name: 'Flores Silvestres',
    colors: ['#5F0F40', '#FB8B24', '#E36414', '#9A031E']
  },
  {
    name: 'Pastel Punky',
    colors: ['#FF61A6', '#7BFFA3', '#61C0FF', '#FFF561']
  },
  {
    name: 'Vaporwave',
    colors: ['#7400B8', '#6930C3', '#5E60CE', '#4EA8DE']
  },
  {
    name: 'Tierra Quemada',
    colors: ['#603808', '#A85812', '#F08C3A', '#FFCF85']
  },
  {
    name: 'Mentolado',
    colors: ['#004b23', '#008000', '#38b000', '#ccff33']
  },
  {
    name: 'Drácula',
    colors: ['#2D3436', '#D63031', '#636E72', '#B2BEC3']
  },
  {
    name: 'Oro y Carbón',
    colors: ['#1C1C1C', '#4F4F4F', '#D4AF37', '#F8F8F8']
  },
  {
    name: 'Frecuencia Synthwave',
    colors: ['#240046', '#3C096C', '#5A189A', '#7B2CBF', '#9D4EDD', '#C77DFF', '#FF006E', '#FFBE0B']
  },
  {
    name: 'Dragón de Jade',
    colors: ['#081C15', '#1B4332', '#2D6A4F', '#40916C', '#52B788', '#74C69D', '#D4AF37', '#FFD700']
  },
  {
    name: 'Circo Nocturno',
    colors: ['#121212', '#1F1F1F', '#E63946', '#F1FAEE', '#A8DADC', '#457B9D', '#D62828', '#F4A261']
  },
  {
    name: 'Tormenta Eléctrica',
    colors: ['#03071E', '#370617', '#6A040F', '#9D0208', '#D00000', '#DC2F02', '#E85D04', '#FFBA08']
  },
  {
    name: 'Tucán',
    colors: ['#161616', '#262626', '#F9C74F', '#F9844A', '#F94144', '#90BE6D', '#43AA8B', '#577590']
  },
  {
    name: 'Minerales Preciosos',
    colors: ['#2E294E', '#541388', '#F1E9DA', '#FFD400', '#D90368', '#00A896', '#02C39A', '#05668D']
  },
  {
    name: 'Desierto de Atacama',
    colors: ['#582F0E', '#7F4F24', '#936639', '#A68A64', '#B6AD90', '#335C67', '#FFF3B0', '#E09F3E']
  },
  {
    name: 'Laboratorio Químico',
    colors: ['#0D0221', '#0F084B', '#26408B', '#A6CFD5', '#C2E7D9', '#0F9D58', '#76E015', '#CCFF00']
  },
  {
    name: 'Geisha',
    colors: ['#0B0C10', '#1F2833', '#C5C6C7', '#45A29E', '#66FCF1', '#800000', '#A52A2A', '#FFCCCC']
  },
  {
    name: 'Aurora Boreal 2.0',
    colors: ['#001219', '#005F73', '#0A9396', '#94D2BD', '#E9D8A6', '#EE9B00', '#CA6702', '#BB3E03']
  },
  {
    name: 'Bazar de Estambul',
    colors: ['#231F20', '#BB4430', '#7EBDC2', '#F3DFA2', '#EFE6DD', '#233D4D', '#FE7F2D', '#FCCA46']
  },
  {
    name: 'Vampiro Real',
    colors: ['#000000', '#2B0504', '#5A0B09', '#8C1C13', '#BF4342', '#E7D7C1', '#A78A7F', '#735751']
  },
  {
    name: 'Oasis',
    colors: ['#8D5524', '#C68642', '#E0AC69', '#F1C27D', '#FFDBAC', '#0077B6', '#0096C7', '#48CAE4']
  },
  {
    name: 'Mermelada de Frutos',
    colors: ['#4A051C', '#750D37', '#A4133C', '#C9184A', '#FF4D6D', '#FF758F', '#FF8FA3', '#FFB3C1']
  },
  {
    name: 'Camuflaje Urbano',
    colors: ['#2F3E46', '#354F52', '#52796F', '#84A98C', '#CAD2C5', '#3C403D', '#5C6B73', '#9DB4C0']
  },
  {
    name: 'Festival Holi',
    colors: ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3', '#FF1493']
  },
  {
    name: 'Chocolate con Menta',
    colors: ['#38220F', '#634832', '#967259', '#DBC1AC', '#006D77', '#83C5BE', '#EDF6F9', '#FFDDD2']
  },
  {
    name: 'Nebulosa Púrpura',
    colors: ['#10002B', '#240046', '#3C096C', '#5A189A', '#7B2CBF', '#9D4EDD', '#C77DFF', '#E0AAFF']
  },
  {
    name: 'Fuego Fatuo',
    colors: ['#010B13', '#02182B', '#002855', '#003E7E', '#0056A8', '#0072CE', '#0091EA', '#80D8FF']
  },
  {
    name: 'Safari',
    colors: ['#343A40', '#495057', '#6C757D', '#ADB5BD', '#D4A373', '#FAEDCD', '#CCD5AE', '#E9EDC9']
  },
  {
    name: 'Miami Vice',
    colors: ['#1C0221', '#7209B7', '#4CC9F0', '#F72585']
  },
  {
    name: 'Abeja Reina',
    colors: ['#0D0D0D', '#F2A900', '#FCE205', '#FFFACD']
  },
  {
    name: 'Sandía',
    colors: ['#0F380F', '#33691E', '#D32F2F', '#FFCDD2']
  },
  {
    name: 'Planos Arquitectónicos',
    colors: ['#002147', '#003366', '#3F729B', '#D0E4F5']
  },
  {
    name: 'Alerta de Peligro',
    colors: ['#1B1B1B', '#383838', '#FFD100', '#FFEE32']
  },
  {
    name: 'Rosa Espinoza',
    colors: ['#2E4600', '#486B00', '#A20021', '#F52F57']
  },
  {
    name: 'Jeans',
    colors: ['#0D1321', '#1D2D44', '#3E5C76', '#BFA181']
  },
  {
    name: 'Constructivismo',
    colors: ['#1A1A1A', '#8D0000', '#EAE0C8', '#6E6E6E']
  },
  {
    name: 'Pistacho',
    colors: ['#3E2723', '#795548', '#99BC85', '#E1EEDD']
  },
  {
    name: 'Cyber Hacker',
    colors: ['#000000', '#003B00', '#008F11', '#00FF41']
  }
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
          {/* Alto fijo para 2 renglones en celu: la paleta no se corre si el nombre es largo */}
          <div className="min-h-[77px] md:min-h-0 flex items-end justify-center">
            <p key={`nombre-${tanda}`} className={`m-0 font-['Capriola',sans-serif] text-[32px] md:text-[40px] leading-[1.2] text-center max-w-[340px] md:max-w-none ${tanda ? 'paleta-nombre' : ''}`}>
              {currentPalette.name}<span className="md:hidden">:</span>
            </p>
          </div>
          {/* Siempre 8 franjas: al cambiar de paleta cada una pasa a su color nuevo en ola, de izquierda a derecha.
              Si la paleta tiene 4 colores, las 4 que sobran se achican hasta desaparecer. */}
          <div className="flex w-[min(100%,350px)] md:w-[860px] h-[min(300px,36dvh)] md:h-[340px] rounded-[22px] md:rounded-[26px] overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,.3)]">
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
