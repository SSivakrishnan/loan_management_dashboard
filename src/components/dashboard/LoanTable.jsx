import { useState, useMemo } from 'react'
import { Search, Filter, Info, Sparkles, ChevronDown } from 'lucide-react'
import { useLoanContext } from '../../context/LoanContext'
import Avatar from '../common/Avatar'
import Badge from '../common/Badge'
import Button from '../common/Button'
import Pagination from '../common/Pagination'

const LoanTable = () => {
  const { loans } = useLoanContext()
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const itemsPerPage = 5

  // Filter loans based on search query
  const filteredLoans = useMemo(() => {
    if (!searchQuery) return loans

    const query = searchQuery.toLowerCase()
    return loans.filter(loan =>
      loan.loanName?.toLowerCase().includes(query) ||
      loan.loanId?.toLowerCase().includes(query) ||
      loan.dateId?.toLowerCase().includes(query)
    )
  }, [loans, searchQuery])

  const totalPages = Math.ceil(filteredLoans.length / itemsPerPage)

  const getCurrentPageData = () => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredLoans.slice(startIndex, startIndex + itemsPerPage)
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-gray-700" />
            <h2 className="text-lg font-semibold text-gray-900">Analysed Loans</h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search loans..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
              />
            </div>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg">
              See All
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter size={16} />
              Filter
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Loan Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statement Period
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Qualified Income
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {getCurrentPageData().map((loan) => (
              <tr key={loan.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <Avatar name={loan.loanName} color={loan.avatar} />
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {loan.loanName}
                      </div>
                      <div className="text-xs text-gray-500">ID: {loan.dateId}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">{loan.statementPeriod}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-sm font-medium ${
                    loan.qualifiedIncome === 'Nil' ? 'text-gray-400' : 'text-gray-900'
                  }`}>
                    {loan.qualifiedIncome}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge status={loan.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {loan.action === 'details' ? (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-blue-600 text-blue-600 hover:bg-blue-50"
                    >
                      <Info size={16} />
                      View Details
                    </Button>
                  ) : (
                    <Button
                      variant="primary"
                      size="sm"
                    >
                      <Sparkles size={16} />
                      View Analysis
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Page {currentPage} of {totalPages}
        </div>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">5 / page</span>
          <button className="text-gray-400 hover:text-gray-600">
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default LoanTable
