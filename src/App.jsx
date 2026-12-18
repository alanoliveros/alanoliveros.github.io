import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import Experiment from './pages/Experiment'
import { experiments } from './experiments/catalog'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="experiments/:slug" element={<Experiment />} />

          {/* Preserve bookmarks created before the router migration. */}
          {experiments.map(({ legacy, slug }) => (
            <Route
              key={legacy}
              path={legacy}
              element={<Navigate replace to={'/experiments/' + slug} />}
            />
          ))}
          {['defaults', 'experiments', 'crab'].map((section) => (
            <Route
              key={section}
              path={section}
              element={<Navigate replace to={'/#' + section} />}
            />
          ))}
          <Route path="*" element={<Navigate replace to="/" />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
