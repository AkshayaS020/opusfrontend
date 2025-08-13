import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, AlertCircle } from "lucide-react"

type Status = "pending" | "processing" | "done" | "error"

interface StatusBadgeProps {
  status: Status
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    pending: {
      label: "Pending",
      variant: "secondary" as const,
      icon: Clock,
      className: "text-gray-600 bg-gray-100",
    },
    processing: {
      label: "Processing",
      variant: "default" as const,
      icon: Clock,
      className: "text-blue-600 bg-blue-100",
    },
    done: {
      label: "Complete",
      variant: "default" as const,
      icon: CheckCircle,
      className: "text-green-600 bg-green-100",
    },
    error: {
      label: "Error",
      variant: "destructive" as const,
      icon: AlertCircle,
      className: "text-red-600 bg-red-100",
    },
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Badge variant={config.variant} className={`${config.className} flex items-center space-x-1`}>
      <Icon className="w-3 h-3" />
      <span>{config.label}</span>
    </Badge>
  )
}
