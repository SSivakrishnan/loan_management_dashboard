import Header from '../components/layout/Header'
import LoanTable from '../components/dashboard/LoanTable'

const AnalysedLoans = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="Analysed Loans" />
      <div className="p-8">
        <LoanTable />
      </div>
    </div>
  )
}

export default AnalysedLoans
