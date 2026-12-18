import { Link } from 'react-router-dom'
import { useLayoutEffect, useRef, useState } from 'react'
import Arrow from './Arrow'
import styles from './Header.module.scss'

// eslint-disable-next-line react/prop-types
export default function Header({ home }) {
  const [plain, setPlain] = useState(false)
  const about = useRef(null)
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
    <>
      <header className={styles.header}>
        <Link to="/" aria-label="Native Habitat home">
          <img src="/crab.svg" width="40" height="40" alt="" />
        </Link>
        <nav>
          {home ? (
            <>
              <Link to="/#experiments">
                Experiments <Arrow direction={sectionDirection} />
              </Link>
              <Link to="/#defaults">
                Browser defaults <Arrow direction={sectionDirection} />
              </Link>
            </>
          ) : (
            <Link to="/#experiments">
              <Arrow direction="left" /> Back to index
            </Link>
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
      <dialog className={styles.dialog} ref={about}>
        <h2>Native Habitat</h2>
        <p>
          A playground for everyday HTML elements. Even this window is a native{' '}
          <code>&lt;dialog&gt;</code>. Try pressing Escape.
        </p>
        <form method="dialog">
          <button>Close</button>
        </form>
      </dialog>
    </>
  )
}
