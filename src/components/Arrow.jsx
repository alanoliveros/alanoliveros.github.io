const arrows = {
  right: '→',
  'up-right': '↗',
  'down-right': '↘',
  down: '↓',
  up: '↑',
  left: '←',
}

// eslint-disable-next-line react/prop-types
export default function Arrow({ direction }) {
  return <span aria-hidden="true">{arrows[direction]}</span>
}
