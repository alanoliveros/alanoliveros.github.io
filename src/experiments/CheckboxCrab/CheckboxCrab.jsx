import { useLayoutEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import s from './CheckboxCrab.module.scss'

const pattern = [
  '00000000000000000',
  '01010000000001010',
  '11110010001001111',
  '11110010001001111',
  '01100111111100110',
  '00111111111111100',
  '00011101110111000',
  '00111110001111100',
  '01001111111110010',
  '01010000000001010',
  '00010000000001000',
].join('')
const initial = Array.from(pattern, (x) => x === '1')
export default function CheckboxCrab() {
  const drafts = useOutletContext()
  const [pixels, setPixels] = useState(
    () => drafts.current.crab?.pixels ?? initial,
  )
  const [color, setColor] = useState(() => drafts.current.crab?.color ?? null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    drafts.current.crab = { pixels, color }
  }, [drafts, pixels, color])

  function move(e, i) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -17, ArrowDown: 17 }[
      e.key
    ]
    if (!step) return
    e.preventDefault()
    e.currentTarget.parentElement.children[i + step]?.focus()
  }
  return (
    <section className={s.split} id="crab">
      <div className={s.tank}>
        <div
          className={s.crab}
          role="group"
          aria-label="Checkbox crab. Use arrow keys to move and space to toggle."
          style={{ '--shell': color }}
        >
          {pixels.map((checked, i) => (
            <input
              key={i}
              type="checkbox"
              aria-label={
                'Row ' + (Math.floor(i / 17) + 1) + ', column ' + ((i % 17) + 1)
              }
              checked={checked}
              tabIndex={active === i ? 0 : -1}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => move(e, i)}
              onChange={() =>
                setPixels(pixels.map((value, j) => (i === j ? !value : value)))
              }
            />
          ))}
        </div>
      </div>
      <div className={s.side}>
        <div className={s.bar}>
          <span>Fig. 01 / Interactive specimen</span>
          <code>{'<input type="checkbox">'}</code>
        </div>
        <div className={s.copy}>
          <h2>
            Meet the
            <br />
            checkbox crab.
          </h2>
          <p>
            187 checkboxes, one crab. Click a square to give him longer legs, a
            new smile or a very silly hat.
          </p>
        </div>
        <div className={s.tools}>
          <output>
            {pixels.filter(Boolean).length} / {pixels.length} checked
          </output>
          <label>
            Shell color{' '}
            <input
              type="color"
              value={color ?? '#0075ff'}
              onChange={(e) => setColor(e.target.value)}
            />
          </label>
          <div>
            <button onClick={() => setPixels(initial)}>Grow back</button>{' '}
            <button onClick={() => setPixels(initial.map(() => false))}>
              Clear all
            </button>
          </div>
        </div>
        <details>
          <summary>How does he work?</summary>
          <p>
            Each pixel is a checkbox. CSS lines them up in a grid. React counts
            them and restores the crab. Try disabling CSS above to set them
            free.
          </p>
        </details>
      </div>
    </section>
  )
}
