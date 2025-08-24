import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { PurchasePage } from './pages/PurchasePage'
import { ConfirmationPage } from './pages/ConfirmationPage'
import { AdminPage } from './pages/AdminPage'
import { AdminLoginPage } from './pages/AdminLoginPage'
import { PaymentPage } from './pages/PaymentPage'
import { PaymentConfirmationPage } from './pages/PaymentConfirmationPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="sobre" element={<AboutPage />} />
          <Route path="comprar" element={<PurchasePage />} />
          <Route path="confirmacao" element={<ConfirmationPage />} />
          <Route path="pagamento" element={<PaymentPage />} />
          <Route path="confirmacao-pagamento" element={<PaymentConfirmationPage />} />
        </Route>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  )
}

export default App
