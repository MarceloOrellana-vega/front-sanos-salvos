import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout    from './components/Layout'
import Dashboard from './pages/Dashboard'
import CrearReporte from './pages/CrearReporte'
import Login from './pages/Login'

/**
 * App — Root component.
 * Wraps the entire application in the Layout shell and sets up Routing.
 */
function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/crear-reporte" element={<CrearReporte />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
