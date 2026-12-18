import { useLayoutEffect, useRef, useState } from 'react'
import CheckboxCrab from './components/CheckboxCrab'
import { TreasureHunt, WaveMachine } from './components/Experiments'
import log from './components/visitor-log.html?raw'
import styles from './App.module.scss'

const arrows = {
  right: '→',
  'up-right': '↗',
  'down-right': '↘',
  down: '↓',
  up: '↑',
  left: '←',
}

// eslint-disable-next-line react/prop-types
function Arrow({ direction }) {
  return <span aria-hidden="true">{arrows[direction]}</span>
}

const exhibits = [
  ['crab', 'Checkbox crab', '<input type="checkbox">'],
  ['hunt', 'Treasure hunt', '<details>'],
  ['wave', 'Wave machine', '<input type="range">'],
]

function VisitorLog() {
  const observer = useRef(null)
  useLayoutEffect(() => () => observer.current?.disconnect(), [])
  function resize({ currentTarget: frame }) {
    const body = frame.contentDocument.body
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
        <b aria-hidden="true">01</b>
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
            onLoad={resize}
          />
        </div>
      </div>
    </section>
  )
}

function Home() {
  return (
    <>
      <div className={styles.mast}>
        <h1>Native Habitat</h1>
        <a
          href="#wave"
          aria-label="Surprise me with an experiment"
          title="Surprise me"
          onClick={(e) => {
            e.currentTarget.hash = Math.random() < 0.5 ? 'wave' : 'hunt'
          }}
        >
          <svg viewBox="0 0 100 100" aria-hidden="true" width="70">
            <path
              stroke="currentColor"
              strokeWidth="14"
              d="M50 0V100M0 50H100M15 15L85 85M15 85L85 15"
            />
          </svg>
        </a>
      </div>
      <CheckboxCrab />
      <VisitorLog />
      <section id="experiments">
        <div className={styles.chapter}>
          <b aria-hidden="true">02</b>
          <h2>
            Experiment
            <br />
            index
          </h2>
        </div>
        {exhibits.map(([id, name, tag], i) => (
          <a className={styles.entry} key={id} href={'#' + id}>
            <code>00{i + 1}</code>
            <span>{name}</span>
            <code>{tag}</code>
            <Arrow direction={id === 'crab' ? 'up' : 'right'} />
          </a>
        ))}
      </section>
    </>
  )
}

export default function App() {
  const [hash, setHash] = useState(location.hash)
  const [plain, setPlain] = useState(false)
  const about = useRef(null)
  const home = hash !== '#wave' && hash !== '#hunt'
  const [mobile, setMobile] = useState(
    () => matchMedia('(max-width: 760px)').matches,
  )
  const sectionDirection = mobile ? 'down-right' : 'down'

  useLayoutEffect(() => {
    const query = matchMedia('(max-width: 760px)')
    const update = () => setMobile(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    const update = () => setHash(location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash])

  // Vite injects style tags in development and extracts links for production.
  useLayoutEffect(() => {
    if (!plain) return
    const sheets = Array.from(document.styleSheets).filter(
      (sheet) => !sheet.disabled,
    )
    sheets.forEach((sheet) => {
      sheet.disabled = true
    })
    return () =>
      sheets.forEach((sheet) => {
        sheet.disabled = false
      })
  }, [plain])

  return (
    <div className={styles.site} id="top">
      <header className={styles.header}>
        <a href="#top" aria-label="Native Habitat home">
          <strong>NH✳</strong>
        </a>
        <nav>
          {home ? (
            <>
              <a href="#experiments">
                Experiments <Arrow direction={sectionDirection} />
              </a>
              <a href="#defaults">
                Browser defaults <Arrow direction={sectionDirection} />
              </a>
            </>
          ) : (
            <a href="#experiments">
              <Arrow direction="left" /> Back to index
            </a>
          )}
        </nav>
        <button onClick={() => about.current.showModal()}>About</button>
        <label>
          <input
            type="checkbox"
            checked={plain}
            onChange={(e) => setPlain(e.target.checked)}
          />{' '}
          Disable CSS
        </label>
      </header>
      <main>
        <div hidden={!home}>
          <Home />
        </div>
        {!home && (
          <div className={styles.exhibit}>
            {hash === '#hunt' ? <TreasureHunt /> : <WaveMachine />}
            <a href="#top">
              <Arrow direction="left" /> Home
            </a>{' '}
            <a href={hash === '#hunt' ? '#wave' : '#hunt'}>
              {hash === '#hunt' ? (
                <>
                  Wave machine <Arrow direction="right" />
                </>
              ) : (
                <>
                  <Arrow direction="left" /> Treasure hunt
                </>
              )}
            </a>
          </div>
        )}
      </main>
      <footer className={styles.footer}>
        <span>Made by Alan Oliveros</span>
        {home ? (
          <a href="#top">
            Native Habitat <Arrow direction="up" />
          </a>
        ) : (
          <a href="#top">
            <Arrow direction="left" /> Home
          </a>
        )}
      </footer>
      <dialog ref={about}>
        <h2>Native Habitat</h2>
        <p>
          A playground for everyday HTML elements. Even this window is a native{' '}
          <code>&lt;dialog&gt;</code>. Try pressing Escape.
        </p>
        <form method="dialog">
          <button>Close</button>
        </form>
      </dialog>
    </div>
  )
}
