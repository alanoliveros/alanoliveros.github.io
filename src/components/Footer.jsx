import { Link } from 'react-router-dom'
import Arrow from './Arrow'
import styles from './Footer.module.scss'

// eslint-disable-next-line react/prop-types
export default function Footer({ home }) {
  return (
    <footer className={styles.footer}>
      <span>Made by Alan Oliveros</span>
      {home ? (
        <Link to="/">
          Native Habitat <Arrow direction="up" />
        </Link>
      ) : (
        <Link to="/">
          <Arrow direction="left" /> Home
        </Link>
      )}
    </footer>
  )
}
