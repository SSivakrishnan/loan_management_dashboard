import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Crown } from 'lucide-react'
import FileUpload from './FileUpload'
import Button from '../common/Button'

const CreateLoanForm = ({ onSubmit }) => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    loanName: '',
    incomePeriod: '12 months',
    additionalComments: ''
  })
  const [files, setFiles] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ formData, files })
  }

  const handleCancel = () => {
    navigate('/')
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-6xl">
      <div className="bg-white rounded-2xl border border-gray-200 p-8">
        <div className="flex items-center gap-2 mb-6">
          <Crown size={24} className="text-gray-700" />
          <h2 className="text-xl font-semibold text-gray-900">Create a New Loan</h2>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Loan Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="eg: Loan name #1234"
              value={formData.loanName}
              onChange={(e) => setFormData({ ...formData, loanName: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Income Period
            </label>
            <select
              value={formData.incomePeriod}
              onChange={(e) => setFormData({ ...formData, incomePeriod: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none bg-white"
            >
              <option>12 months</option>
              <option>6 months</option>
              <option>24 months</option>
              <option>36 months</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Additional Comments
            </label>
            <input
              type="text"
              placeholder="Add notes"
              value={formData.additionalComments}
              onChange={(e) => setFormData({ ...formData, additionalComments: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <FileUpload files={files} setFiles={setFiles} />
      </div>

      <div className="flex items-center justify-end gap-4 mt-6">
        <Button
          type="button"
          variant="secondary"
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={!formData.loanName || files.length === 0}
        >
          <Crown size={18} />
          Create New Loan
        </Button>
      </div>
    </form>
  )
}

export default CreateLoanForm
