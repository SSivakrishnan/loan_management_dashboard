import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'

const CTACard = () => {
  const navigate = useNavigate()

  return (
    <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 text-white relative overflow-hidden">
      <div className="absolute right-0 top-0 w-64 h-64 opacity-20">
        <div className="absolute right-0 top-0 w-48 h-48 rounded-full border-8 border-white" />
        <div className="absolute right-12 top-12 w-32 h-32 rounded-full border-8 border-white" />
        <div className="absolute right-24 top-24 w-16 h-16 rounded-full border-8 border-white" />
      </div>

      <div className="relative z-10">
        <h2 className="text-xl font-semibold mb-2">
          Upload Bank Statements, Tax Forms<br />and more
        </h2>
        <Button
          variant="secondary"
          className="mt-4 bg-gray-800 text-white hover:bg-gray-800 border-0"
          icon
          onClick={() => navigate('/create-loan')}
        >
          Create New Loan
        </Button>
      </div>
    </div>
  )
}

export default CTACard
