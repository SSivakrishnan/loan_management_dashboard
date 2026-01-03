import { AlertCircle, CheckCircle, AlertTriangle, Info } from 'lucide-react'

const Badge = ({ status, children }) => {
  const statusConfig = {
    'proceed-caution': {
      bg: 'bg-orange-50',
      text: 'text-orange-700',
      icon: AlertTriangle,
      iconColor: 'text-orange-500',
      label: 'Proceed with caution'
    },
    'action-required': {
      bg: 'bg-red-50',
      text: 'text-red-700',
      icon: AlertCircle,
      iconColor: 'text-red-500',
      label: 'Action Required'
    },
    'batch-processed': {
      bg: 'bg-green-50',
      text: 'text-green-700',
      icon: CheckCircle,
      iconColor: 'text-green-500',
      label: 'Batch Processed'
    },
    'in-progress': {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      icon: Info,
      iconColor: 'text-blue-500',
      label: 'In Progress'
    }
  }

  const config = statusConfig[status] || statusConfig['in-progress']
  const Icon = config.icon

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${config.bg}`}>
      <Icon size={14} className={config.iconColor} />
      <span className={`text-xs font-medium ${config.text}`}>
        {children || config.label}
      </span>
    </div>
  )
}

export default Badge
