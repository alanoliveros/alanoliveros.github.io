import { useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import styles from './Layout.module.scss'

export default function Layout() {
  // Keep drafts across route changes, but only for this page load.
  const drafts = useRef({})
  const location = useLocation()
  const home = location.pathname === '/'

  useLayoutEffect(() => {
    const section = document.getElementById(location.hash.slice(1))
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [location])

  return (
    <div className={styles.site} id="top">
      <Header home={home} />
      <main className={styles.main}>
        <Outlet context={drafts} />
      </main>
      <Footer home={home} />
    </div>
  )
}
