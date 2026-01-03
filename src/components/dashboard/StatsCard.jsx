import { useLoanContext } from '../../context/LoanContext'

const StatsCard = () => {
  const { stats } = useLoanContext()

  if (!stats) return null

  const { totalLoans, processed, inProgress, needsAttention } = stats

  const total = processed + inProgress + needsAttention
  const processedPercent = (processed / total) * 100
  const inProgressPercent = (inProgress / total) * 100
  const needsAttentionPercent = (needsAttention / total) * 100

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200">
      <h3 className="text-3xl font-bold text-gray-900 mb-1">{totalLoans}</h3>
      <p className="text-sm text-gray-600 mb-4">Total Loans</p>

      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4 flex">
        <div
          className="bg-purple-500 h-full"
          style={{ width: `${processedPercent}%` }}
        />
        <div
          className="bg-yellow-400 h-full"
          style={{ width: `${inProgressPercent}%` }}
        />
        <div
          className="bg-red-500 h-full"
          style={{ width: `${needsAttentionPercent}%` }}
        />
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-purple-500 rounded-full" />
            <span className="text-2xl font-bold text-gray-900">{processed}</span>
          </div>
          <p className="text-xs text-gray-600">Processed</p>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-yellow-400 rounded-full" />
            <span className="text-2xl font-bold text-gray-900">{inProgress}</span>
          </div>
          <p className="text-xs text-gray-600">In Progress</p>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-red-500 rounded-full" />
            <span className="text-2xl font-bold text-gray-900">{needsAttention}</span>
          </div>
          <p className="text-xs text-gray-600">Needs attention</p>
        </div>
      </div>
    </div>
  )
}

export default StatsCard
