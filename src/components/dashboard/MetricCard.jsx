import { BarChart3, ChevronDown } from 'lucide-react'
import { useLoanContext } from '../../context/LoanContext'
import { useState } from 'react'

const MetricCard = () => {
  const { stats } = useLoanContext()
  const [period, setPeriod] = useState('This week')

  if (!stats) return null

  const { thisWeekLoans, weeklyChange } = stats

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <BarChart3 size={20} className="text-gray-600" />
          <span className="text-sm font-medium text-gray-700">No of Loans</span>
        </div>
        <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-lg hover:bg-gray-50">
          {period}
          <ChevronDown size={16} />
        </button>
      </div>

      <div className="flex items-end gap-3">
        <h3 className="text-5xl font-bold text-gray-900">{thisWeekLoans}</h3>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg mb-2 ${
          weeklyChange < 0 ? 'bg-red-50' : 'bg-green-50'
        }`}>
          <span className={`text-sm font-semibold ${
            weeklyChange < 0 ? 'text-red-600' : 'text-green-600'
          }`}>
            {weeklyChange}%
          </span>
        </div>
      </div>
    </div>
  )
}

export default MetricCard
