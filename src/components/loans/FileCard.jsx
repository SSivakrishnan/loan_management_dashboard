import { FileText, Trash2 } from 'lucide-react'

const FileCard = ({ file, onRemove }) => {
  return (
    <div className="relative group">
      <div className="bg-white border-2 border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center gap-3 hover:border-primary-300 transition-all">
        <div className="w-16 h-20 bg-red-50 rounded-lg flex items-center justify-center relative">
          <div className="absolute top-0 right-0 w-0 h-0 border-l-[12px] border-l-transparent border-t-[12px] border-t-red-500 rounded-tr-lg" />
          <FileText size={32} className="text-red-600" />
        </div>

        <p className="text-sm font-medium text-gray-900 text-center truncate w-full px-2">
          {file.name}
        </p>

        <button
          onClick={onRemove}
          className="absolute top-2 right-2 w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50 hover:border-red-300"
        >
          <Trash2 size={16} className="text-gray-600 hover:text-red-600" />
        </button>
      </div>
    </div>
  )
}

export default FileCard
