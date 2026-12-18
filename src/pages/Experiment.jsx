import { Link, Navigate, useParams } from 'react-router-dom'
import Arrow from '../components/Arrow'
import { experiments } from '../experiments/catalog'
import styles from './Experiment.module.scss'

export default function Experiment() {
  const { slug } = useParams()
  const index = experiments.findIndex((item) => item.slug === slug)
  if (index < 0) return <Navigate replace to="/#experiments" />

  const { Component } = experiments[index]
  const previous = experiments[index - 1]
  const next = experiments[index + 1]

  return (
    <div className={styles.exhibit}>
      <Component />
      <Link to="/">
        <Arrow direction="left" /> Home
      </Link>
      {previous && (
        <Link to={'/experiments/' + previous.slug}>
          <Arrow direction="left" /> {previous.name}
        </Link>
      )}
      {next && (
        <Link to={'/experiments/' + next.slug}>
          {next.name} <Arrow direction="right" />
        </Link>
      )}
    </div>
  )
}
