import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'

// Each page is downloaded when it is first opened, which keeps the first load small
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'))
const ProgressPage = lazy(() => import('./pages/ProgressPage.jsx'))
const RecommendationsPage = lazy(() => import('./pages/RecommendationsPage.jsx'))
const SimulatorPage = lazy(() => import('./pages/SimulatorPage.jsx'))

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/recommendations" element={<RecommendationsPage />} />
        <Route path="/simulator" element={<SimulatorPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
