import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLoanContext } from '../context/LoanContext'
import Header from '../components/layout/Header'
import CreateLoanForm from '../components/loans/CreateLoanForm'
import Modal from '../components/common/Modal'
import { Upload, Loader2 } from 'lucide-react'
import Button from '../components/common/Button'

const CreateLoan = () => {
  const navigate = useNavigate()
  const { createLoan } = useLoanContext()
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const handleFormSubmit = ({ formData, files }) => {
    setShowUploadModal(true)

    // Simulate upload progress
    let progress = 0
    const interval = setInterval(() => {
      progress += 10
      setUploadProgress(progress)

      if (progress >= 100) {
        clearInterval(interval)

        // Create the loan and save to localStorage
        const loanData = {
          loanName: formData.loanName,
          loanId: `#${98800 - Math.floor(Math.random() * 100)}`,
          statementPeriod: parseInt(formData.incomePeriod),
          qualifiedIncome: 'Nil', // Initial state, will be processed
          status: 'in-progress',
          avatar: ['pink', 'green', 'blue', 'yellow', 'purple'][Math.floor(Math.random() * 5)],
          action: 'details',
          files: files.map(f => f.name),
          comments: formData.additionalComments,
        }

        createLoan(loanData)

        setTimeout(() => {
          setShowUploadModal(false)
          navigate('/')
        }, 500)
      }
    }, 900)
  }

  const handleCancelUpload = () => {
    setShowUploadModal(false)
    setUploadProgress(0)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        title="Hi, Robert"
        subtitle="Welcome to Income Intelligence Platform ✨"
      />

      <div className="p-8">
        <CreateLoanForm onSubmit={handleFormSubmit} />
      </div>

      <Modal isOpen={showUploadModal} onClose={() => {}} showClose={false}>
        <div className="text-center py-6">
          <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Upload size={32} className="text-primary-600" />
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">Uploading Files</h3>
          <p className="text-sm text-gray-600 mb-6">
            Your files are being uploaded. Don't close this window. You<br />
            will be automatically reloaded once it is complete
          </p>

          <div className="flex items-center gap-3 justify-center">
            <Button
              variant="secondary"
              onClick={handleCancelUpload}
            >
              Cancel Upload
            </Button>
            <Button
              variant="primary"
              className="relative"
              disabled
            >
              <Loader2 size={18} className="animate-spin mr-2" />
              Wait for {Math.ceil((100 - uploadProgress) / 10)} seconds
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default CreateLoan
