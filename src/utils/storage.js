const STORAGE_KEYS = {
  LOANS: 'prudent_loans',
}

export const initializeStorage = (defaultLoans) => {
  if (!localStorage.getItem(STORAGE_KEYS.LOANS)) {
    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(defaultLoans))
  }
}

export const getLoans = () => {
  try {
    const loans = localStorage.getItem(STORAGE_KEYS.LOANS)
    return loans ? JSON.parse(loans) : []
  } catch (error) {
    console.error('Error reading loans from localStorage:', error)
    return []
  }
}

export const addLoan = (loan) => {
  try {
    const loans = getLoans()
    const newLoan = {
      ...loan,
      id: Date.now(),
      dateId: `${98800 - loans.length} - ${new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })}`,
      createdAt: new Date().toISOString(),
    }
    loans.unshift(newLoan)
    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(loans))

    return newLoan
  } catch (error) {
    console.error('Error adding loan to localStorage:', error)
    return null
  }
}

export const updateLoan = (loanId, updates) => {
  try {
    const loans = getLoans()
    const updatedLoans = loans.map(loan =>
      loan.id === loanId ? { ...loan, ...updates } : loan
    )
    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(updatedLoans))
    return true
  } catch (error) {
    console.error('Error updating loan:', error)
    return false
  }
}

export const deleteLoan = (loanId) => {
  try {
    const loans = getLoans()
    const filteredLoans = loans.filter(loan => loan.id !== loanId)
    localStorage.setItem(STORAGE_KEYS.LOANS, JSON.stringify(filteredLoans))
    return true
  } catch (error) {
    console.error('Error deleting loan:', error)
    return false
  }
}

export const calculateStats = () => {
  try {
    const loans = getLoans()

    const processed = loans.filter(loan => loan.status === 'batch-processed').length
    const actionRequired = loans.filter(loan => loan.status === 'action-required').length
    const proceedCaution = loans.filter(loan => loan.status === 'proceed-caution').length
    const inProgress = loans.filter(loan => loan.status === 'in-progress').length

    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const thisWeekLoans = loans.filter(loan => {
      const loanDate = new Date(loan.createdAt || loan.dateId)
      return loanDate >= weekAgo
    }).length

    const twoWeeksAgo = new Date()
    twoWeeksAgo.setDate(twoWeeksAgo.getDate() - 14)
    const lastWeekLoans = loans.filter(loan => {
      const loanDate = new Date(loan.createdAt || loan.dateId)
      return loanDate >= twoWeeksAgo && loanDate < weekAgo
    }).length

    const weeklyChange = lastWeekLoans > 0
      ? Math.round(((thisWeekLoans - lastWeekLoans) / lastWeekLoans) * 100)
      : 0

    return {
      totalLoans: loans.length,
      processed,
      inProgress,
      needsAttention: actionRequired + proceedCaution,
      thisWeekLoans,
      weeklyChange,
    }
  } catch (error) {
    console.error('Error calculating stats:', error)
    return null
  }
}

export const clearStorage = () => {
  localStorage.removeItem(STORAGE_KEYS.LOANS)
}

export const exportData = () => {
  return {
    loans: getLoans(),
    stats: calculateStats(),
  }
}
