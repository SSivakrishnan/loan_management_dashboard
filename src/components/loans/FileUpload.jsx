import { useState, useRef } from 'react'
import { Upload } from 'lucide-react'
import FileCard from './FileCard'
import Button from '../common/Button'

const FileUpload = ({ files, setFiles }) => {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const droppedFiles = Array.from(e.dataTransfer.files)
    handleFiles(droppedFiles)
  }

  const handleFileInput = (e) => {
    const selectedFiles = Array.from(e.target.files)
    handleFiles(selectedFiles)
  }

  const handleFiles = (newFiles) => {
    const fileObjects = newFiles.map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      type: file.type,
      size: file.size,
      file: file
    }))
    setFiles([...files, ...fileObjects])
  }

  const removeFile = (fileId) => {
    setFiles(files.filter(f => f.id !== fileId))
  }

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
          isDragging
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 bg-white'
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center">
            <Upload size={28} className="text-primary-600" />
          </div>
          <div>
            <p className="text-base font-medium text-gray-900 mb-1">
              Choose bank statements, tax forms or drag & drop it here.
            </p>
            <p className="text-sm text-gray-500">PDF up to 50 MB.</p>
          </div>
          <Button
            variant="secondary"
            onClick={handleBrowseClick}
          >
            Browse File
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>
      </div>

      {files.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">
              Selected files to upload
            </h3>
            <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
              View All Files
              <span className="ml-1">▼</span>
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {files.map((file) => (
              <FileCard
                key={file.id}
                file={file}
                onRemove={() => removeFile(file.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default FileUpload
