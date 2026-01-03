import { useState, useEffect, useMemo } from 'react'
import { getLoans, addLoan, updateLoan, deleteLoan, calculateStats, initializeStorage } from '../utils/storage'
import { loansData } from '../data/mockData'

export const useLoans = () => {
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(true)

  const stats = useMemo(() => calculateStats(), [loans])

  useEffect(() => {
    initializeStorage(loansData)
    loadData()
    setLoading(false)
  }, [])

  const loadData = () => {
    const loansFromStorage = getLoans()
    setLoans(loansFromStorage)
  }

  const createLoan = (loanData) => {
    const newLoan = addLoan(loanData)
    if (newLoan) {
      loadData()
      return newLoan
    }
    return null
  }

  const modifyLoan = (loanId, updates) => {
    const success = updateLoan(loanId, updates)
    if (success) {
      loadData()
    }
    return success
  }

  const removeLoan = (loanId) => {
    const success = deleteLoan(loanId)
    if (success) {
      loadData()
    }
    return success
  }

  return {
    loans,
    stats,
    loading,
    createLoan,
    updateLoan: modifyLoan,
    deleteLoan: removeLoan,
    reloadData: loadData,
  }
}
