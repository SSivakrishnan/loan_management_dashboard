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
}

export const calculateStats = () => {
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
}
