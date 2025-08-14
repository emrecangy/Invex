import {
  IconArrowDown,
  IconArrowRight,
  IconArrowUp,
  IconCircle,
  IconCircleCheck,
  IconCircleX,
  IconExclamationCircle,
  IconStopwatch,
} from "@tabler/icons-react"

// Asset categories for filtering (based on your real data)
export const assetCategories = [
  { value: "Laptop", label: "Laptop" },
  { value: "Desktop", label: "Desktop" },
  { value: "Monitor", label: "Monitor" },
  { value: "Phone", label: "Phone" },
  { value: "Tablet", label: "Tablet" },
  { value: "Server", label: "Server" },
  { value: "Network", label: "Network" },
  { value: "Printer", label: "Printer" },
  { value: "Other", label: "Other" },
]

// Asset statuses for filtering (based on your real data)
export const assetStatuses = [
  { value: "Available", label: "Available" },
  { value: "In Use", label: "In Use" },
  { value: "Maintenance", label: "Maintenance" },
  { value: "Retired", label: "Retired" },
  { value: "Lost", label: "Lost" },
]

// Warranty statuses for filtering
export const warrantyStatuses = [
  { value: "valid", label: "Valid" },
  { value: "expiring-soon", label: "Expiring Soon" },
  { value: "expired", label: "Expired" },
]

// Keep original data for backward compatibility
export const labels = [
  {
    value: "bug",
    label: "Bug",
  },
  {
    value: "feature",
    label: "Feature",
  },
  {
    value: "documentation",
    label: "Documentation",
  },
]

export const statuses = [
  {
    value: "backlog",
    label: "Backlog",
    icon: IconExclamationCircle,
  },
  {
    value: "todo",
    label: "Todo",
    icon: IconCircle,
  },
  {
    value: "in progress",
    label: "In Progress",
    icon: IconStopwatch,
  },
  {
    value: "done",
    label: "Done",
    icon: IconCircleCheck,
  },
  {
    value: "canceled",
    label: "Canceled",
    icon: IconCircleX,
  },
]

export const priorities = [
  {
    label: "Low",
    value: "low",
    icon: IconArrowDown,
  },
  {
    label: "Medium",
    value: "medium",
    icon: IconArrowRight,
  },
  {
    label: "High",
    value: "high",
    icon: IconArrowUp,
  },
]

// Helper function to generate dates for tasks
export const generateTaskDates = () => {
  const now = new Date()
  const createdDate = new Date(now)
  createdDate.setDate(now.getDate() - Math.floor(Math.random() * 30)) // Random date within last 30 days

  const dueDate = new Date(now)
  dueDate.setDate(now.getDate() + 14 + Math.floor(Math.random() * 60)) // Random date 14-74 days in future

  return { createdDate, dueDate }
}

// Sprint cycles for tasks
export const sprintCycles = [
  "Sprint 23 (April 2024)",
  "Sprint 24 (May 2024)",
  "Sprint 25 (June 2024)",
] as const

// Estimated times for tasks
export const estimatedTimes = [
  "1-2 days",
  "2-3 days",
  "3-4 days",
  "4-5 days",
  "1 week",
] as const
