import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { PurchasePage } from './pages/PurchasePage'
import { AdminPage } from './pages/AdminPage'
import { ConfirmationPage } from './pages/ConfirmationPage'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sobre" element={<AboutPage />} />
        <Route path="/comprar" element={<PurchasePage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/confirmacao" element={<ConfirmationPage />} />
      </Routes>
    </Layout>
  )
}

export default App
