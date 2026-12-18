import TreasureHunt from './TreasureHunt/TreasureHunt'
import WaveMachine from './WaveMachine/WaveMachine'

export const experiments = [
  {
    slug: 'treasure-hunt',
    legacy: 'hunt',
    name: 'Treasure hunt',
    tag: '<details>',
    Component: TreasureHunt,
  },
  {
    slug: 'wave-machine',
    legacy: 'wave',
    name: 'Wave machine',
    tag: '<input type="range">',
    Component: WaveMachine,
  },
]
