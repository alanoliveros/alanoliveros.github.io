import { useLayoutEffect, useRef } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import Arrow from '../components/Arrow'
import { experiments } from '../experiments/catalog'
import CheckboxCrab from '../experiments/CheckboxCrab/CheckboxCrab'
import log from './visitor-log.html?raw'
import styles from './Home.module.scss'

const exhibits = [
  { to: '/#crab', name: 'Checkbox crab', tag: '<input type="checkbox">' },
  ...experiments.map(({ slug, name, tag }) => ({
    to: '/experiments/' + slug,
    name,
    tag,
  })),
]

function VisitorLog() {
  const drafts = useOutletContext()
  const form = useRef(null)
  const observer = useRef(null)
  useLayoutEffect(
    () => () => {
      observer.current?.disconnect()
      if (form.current) drafts.current.log = new FormData(form.current)
    },
    [drafts],
  )

  function loadLog({ currentTarget: frame }) {
    const body = frame.contentDocument.body
    form.current = body.querySelector('form')
    if (!form.current) return
    const saved = drafts.current.log
    if (saved) {
      for (const [name, value] of saved) {
        const field = form.current.elements.namedItem(name)
        if (field.type === 'checkbox') field.checked = true
        else field.value = value
      }
    }
    observer.current?.disconnect()
    observer.current = new ResizeObserver(() => {
      frame.height = body.offsetHeight + 24
    })
    observer.current.observe(body)
  }
  return (
    <section id="defaults">
      <div className={styles.chapter}>
        <h2>
          Look, Ma.
          <br />
          No CSS!
        </h2>
        <Link to="/#defaults" aria-label="Permalink to browser defaults">
          #01
        </Link>
      </div>
      <div className={styles.demo}>
        <div>
          <span className={styles.label}>Browser defaults / Visitor log</span>
          <p>
            Your browser brings its own design. Pick a date, open the secret or
            read the message in a bottle.
          </p>
          <details>
            <summary>What’s doing the work?</summary>
            <p>
              The visitor log is a separate HTML document with no CSS or
              JavaScript. Your browser supplies every font, border, picker and
              button inside it.
            </p>
          </details>
        </div>
        <div>
          <iframe
            title="Unstyled HTML tide pool visitor log"
            srcDoc={log}
            onLoad={loadLog}
          />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const surprise = experiments[Math.floor(Math.random() * experiments.length)]
  return (
    <>
      <div className={styles.mast}>
        <h1>Native Habitat</h1>
        <Link
          to={'/experiments/' + surprise.slug}
          aria-label="Surprise me with an experiment"
          title="Surprise me"
        >
          <svg viewBox="0 0 100 100" aria-hidden="true" width="70">
            <path
              stroke="currentColor"
              strokeWidth="13"
              d="M42 3L24 97M76 3L58 97M7 33H99M1 67H93"
            />
          </svg>
        </Link>
      </div>
      <CheckboxCrab />
      <VisitorLog />
      <section id="experiments">
        <div className={styles.chapter}>
          <Link to="/#experiments" aria-label="Permalink to experiment index">
            #02
          </Link>
          <h2>
            Experiment
            <br />
            index
          </h2>
        </div>
        {exhibits.map(({ to, name, tag }, i) => (
          <Link className={styles.entry} key={to} to={to}>
            <code>#{String(i + 1).padStart(3, '0')}</code>
            <span>{name}</span>
            <code>{tag}</code>
            <Arrow direction={to === '/#crab' ? 'up' : 'right'} />
          </Link>
        ))}
      </section>
    </>
  )
}
