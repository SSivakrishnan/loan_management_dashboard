import { useState, useEffect, useMemo } from 'react'
import { getLoans, addLoan, calculateStats, initializeStorage } from '../utils/storage'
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
    loadData()
    return newLoan
  }

  return {
    loans,
    stats,
    loading,
    createLoan,
  }
}
