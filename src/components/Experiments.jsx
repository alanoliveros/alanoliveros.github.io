import { useEffect, useRef, useState } from 'react'
import styles from './Experiments.module.scss'

export function TreasureHunt() {
  return (
    <div className={styles.hunt}>
      <h1>The nesting triangle</h1>
      <p>Somewhere inside this page is a pearl. Follow the triangles.</p>
      <details>
        <summary>Look under the dock</summary>
        <details>
          <summary>Lift a slippery rock</summary>
          <details>
            <summary>Open the oyster</summary>
            <pre>{`    .-~~~~~-.
   (    ◯    )
    '-------'`}</pre>
            You found it! Every hiding place is a native{' '}
            <code>&lt;details&gt;</code> element.
          </details>
        </details>
      </details>
    </div>
  )
}

function waveAt(i, phase, shape) {
  const sine = Math.sin(i * 0.39 - phase)
  const value =
    shape === 'Square'
      ? Math.sign(sine)
      : shape === 'Triangle'
        ? (2 * Math.asin(sine)) / Math.PI
        : sine
  return Math.round(50 + 43 * value)
}

export function WaveMachine() {
  const bars = useRef(null)
  const phase = useRef(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(4)
  const [shape, setShape] = useState('Sine')
  useEffect(() => {
    if (!playing) return
    let frame,
      last = performance.now()
    function tick(now) {
      phase.current += (now - last) * speed * 0.0006
      last = now
      Array.from(bars.current.children).forEach(
        (b, i) => (b.value = waveAt(i, phase.current, shape)),
      )
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, speed, shape])

  return (
    <>
      <h1>The wave machine</h1>
      <p>31 ordinary sliders. Press play, or pause and draw your own wave.</p>
      <fieldset>
        <legend>Experiment 03 / {'<input type="range">'}</legend>
        <div className={styles.wave} ref={bars}>
          {Array.from({ length: 31 }, (_, i) => (
            <input
              key={i}
              aria-label={'Slider ' + (i + 1)}
              type="range"
              defaultValue={waveAt(i, 0, 'Sine')}
              onInput={() => setPlaying(false)}
            />
          ))}
        </div>
        <div className={styles.controls}>
          <button onClick={() => setPlaying(!playing)}>
            {playing ? 'Ⅱ Pause' : '▶ Play'}
          </button>
          <label>
            Speed{' '}
            <input
              type="range"
              min="1"
              max="10"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
            />
          </label>
          <label>
            Shape{' '}
            <select
              value={shape}
              onChange={(e) => {
                setShape(e.target.value)
                Array.from(bars.current.children).forEach(
                  (b, i) =>
                    (b.value = waveAt(i, phase.current, e.target.value)),
                )
              }}
            >
              <option>Sine</option>
              <option>Square</option>
              <option>Triangle</option>
            </select>
          </label>
          <button
            onClick={() => {
              setPlaying(false)
              Array.from(bars.current.children).forEach((b) => (b.value = 50))
            }}
          >
            Flatten
          </button>
        </div>
      </fieldset>
      <details>
        <summary>Where’s the canvas?</summary>
        <p>
          There isn’t one. CSS turns each range input upright. JavaScript
          changes its value a little later than its neighbor’s, so the thumbs
          trace a traveling wave.
        </p>
      </details>
    </>
  )
}
