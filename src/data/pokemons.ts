// src/data/pokemons.ts
import type { Pokemon } from '../types/pokemon'

export const POKEMONS: Pokemon[] = [
  {
    id: 52,
    name: 'Meowth',
    type: 'Normal',
    emoji: '🐱',
    description: 'Adora los objetos brillantes. Junta monedas por la noche.',
  },
  {
    id: 54,
    name: 'Psyduck',
    type: 'Agua',
    emoji: '🦆',
    description: 'Sufre dolores de cabeza constantes que despiertan poderes psíquicos.',
  },
  {
    id: 66,
    name: 'Machop',
    type: 'Lucha',
    emoji: '💪',
    description: 'Levanta cien veces su propio peso para entrenar todos los días.',
  },
  {
    id: 94,
    name: 'Gengar',
    type: 'Fantasma',
    emoji: '👻',
    description: 'Se esconde en las sombras y se ríe de sus travesuras.',
  },
  {
    id: 133,
    name: 'Eevee',
    type: 'Normal',
    emoji: '🦊',
    description: 'Su código genético inestable le permite evolucionar de muchas formas.',
  },
  {
    id: 143,
    name: 'Snorlax',
    type: 'Normal',
    emoji: '😴',
    description: 'Come 400 kg de comida por día y luego duerme. Un ídolo.',
  },
  {
    id: 150,
    name: 'Mewtwo',
    type: 'Psíquico',
    emoji: '🧬',
    description: 'Creado por ingeniería genética. Increíblemente poderoso.',
  },
]
