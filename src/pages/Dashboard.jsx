import Header from '../components/layout/Header'
import CTACard from '../components/dashboard/CTACard'
import StatsCard from '../components/dashboard/StatsCard'
import MetricCard from '../components/dashboard/MetricCard'
import LoanTable from '../components/dashboard/LoanTable'

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Hi, Robert Greene"
        subtitle="It's going be an amazing day"
      />

      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <CTACard />
          <div className="flex gap-6">
            <div className="flex-1">
              <StatsCard />
            </div>
            <div className="w-64">
              <MetricCard />
            </div>
          </div>
        </div>

        <LoanTable />
      </div>
    </div>
  )
}

export default Dashboard
