import { useState } from 'react';
import { Inicio } from './components/Inicio';
import { DiceGame } from './components/DiceGame';
import { CardsGame } from './components/CardsGame';
import { PalettesGame } from './components/PalettesGame';
import type { Modo } from './components/PantallaModo';
import { pantallaCompletaAlJugar } from '../../_shared/pantalla-completa';

type Pantalla = 'menu' | Modo;

export default function App() {
  const [pantalla, setPantalla] = useState<Pantalla>('menu');

  const elegirModo = (modo: Modo) => {
    pantallaCompletaAlJugar(); // en celular: sin barras del navegador
    setPantalla(modo);
  };
  const volver = () => setPantalla('menu');

  if (pantalla === 'dados') return <DiceGame onSelectMode={elegirModo} onVolver={volver} />;
  if (pantalla === 'cartas') return <CardsGame onSelectMode={elegirModo} onVolver={volver} />;
  if (pantalla === 'paletas') return <PalettesGame onSelectMode={elegirModo} onVolver={volver} />;
  return <Inicio onSelectMode={elegirModo} />;
}
