import { Routes, Route } from 'react-router-dom'
import { LoanProvider } from './context/LoanContext'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import CreateLoan from './pages/CreateLoan'
import AnalysedLoans from './pages/AnalysedLoans'

function App() {
  return (
    <LoanProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="create-loan" element={<CreateLoan />} />
          <Route path="analysed-loans" element={<AnalysedLoans />} />
        </Route>
      </Routes>
    </LoanProvider>
  )
}

export default App
