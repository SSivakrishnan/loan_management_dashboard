import { createContext, useContext } from 'react'
import { useLoans } from '../hooks/useLoans'

const LoanContext = createContext(null)

export const LoanProvider = ({ children }) => {
  const loanData = useLoans()

  return (
    <LoanContext.Provider value={loanData}>
      {children}
    </LoanContext.Provider>
  )
}

export const useLoanContext = () => {
  const context = useContext(LoanContext)
  if (!context) {
    throw new Error('useLoanContext must be used within a LoanProvider')
  }
  return context
}
