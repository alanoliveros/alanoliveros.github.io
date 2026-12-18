import styles from './TreasureHunt.module.scss'

export default function TreasureHunt() {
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
