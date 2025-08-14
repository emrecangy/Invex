import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { AlertCircle, Clock, CheckCircle } from "lucide-react"

export type WarrantyStatus = "expired" | "expiring-soon" | "valid"

interface WarrantyStatusBadgeProps {
  status: WarrantyStatus
  expiryDate: Date
  className?: string
}

export function WarrantyStatusBadge({ status, expiryDate, className }: WarrantyStatusBadgeProps) {
  const variants = {
    expired: {
      text: "Expired",
      icon: AlertCircle,
      className: "bg-destructive text-destructive-foreground hover:bg-destructive/80",
    },
    "expiring-soon": {
      text: "Soon",
      icon: Clock,
      className: "bg-orange-500 text-white hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-700",
    },
    valid: {
      text: "Valid",
      icon: CheckCircle,
      className: "bg-green-500 text-white hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700",
    },
  }

  const variant = variants[status]
  const Icon = variant.icon

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge
            variant="secondary"
            className={cn(variant.className, "flex items-center gap-1 w-fit cursor-help", className)}
          >
            <Icon className="h-3 w-3" />
            {variant.text}
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          <p>Expires: {expiryDate.toLocaleDateString()}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function getWarrantyStatus(warrantyEndDate: Date): WarrantyStatus {
  const today = new Date()
  const timeDiff = warrantyEndDate.getTime() - today.getTime()
  const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))

  if (daysDiff < 0) {
    return "expired"
  } else if (daysDiff <= 90) {
    return "expiring-soon"
  } else {
    return "valid"
  }
}