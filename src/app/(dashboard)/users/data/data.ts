import {
  IconCash,
  IconShield,
  IconUserCheck,
  IconUserScan,
  IconUsersGroup,
  IconUserShield,
  IconUsersPlus,
  IconBriefcase,
  IconDeviceDesktop,
  IconCreditCard,
  IconChartBar,
  IconBuilding,
  IconTool,
  IconCode,
  IconCalculator,
  IconHeadphones,
  IconPalette,
  IconTrendingUp,
  IconDatabase,
  IconFileText,
  IconTruck,
  IconShoppingCart,
  IconSettings,
  IconCamera,
  IconChartLine,
  IconBook,
  IconCertificate,
  TablerIcon,
} from "@tabler/icons-react"
import { UserStatus } from "./schema"

export const callTypes = new Map<UserStatus, string>([
  ["active", "bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200"],
  ["inactive", "bg-neutral-300/40 border-neutral-300"],
  [
    "suspended",
    "bg-destructive/10 dark:bg-destructive/50 text-destructive dark:text-primary border-destructive/10",
  ],
])

export const userTypes = [
  {
    label: "Accountant",
    value: "accountant",
    icon: IconCalculator,
  },
  {
    label: "Service Technician",
    value: "service_technician",
    icon: IconTool,
  },
  {
    label: "Software Engineer",
    value: "software_engineer",
    icon: IconCode,
  },
  {
    label: "Customer Support Specialist",
    value: "customer_support",
    icon: IconHeadphones,
  },
  {
    label: "Marketing Specialist",
    value: "marketing_specialist",
    icon: IconPalette,
  },
  {
    label: "Sales Representative",
    value: "sales_representative",
    icon: IconTrendingUp,
  },
  {
    label: "HR Specialist",
    value: "hr_specialist",
    icon: IconUsersGroup,
  },
  {
    label: "Office Administrator",
    value: "office_administrator",
    icon: IconBuilding,
  },
  {
    label: "Data Analyst",
    value: "data_analyst",
    icon: IconDatabase,
  },
  {
    label: "Content Writer",
    value: "content_writer",
    icon: IconFileText,
  },
  {
    label: "Logistics Coordinator",
    value: "logistics_coordinator",
    icon: IconTruck,
  },
  {
    label: "E-commerce Specialist",
    value: "ecommerce_specialist",
    icon: IconShoppingCart,
  },
  {
    label: "Systems Administrator",
    value: "systems_administrator",
    icon: IconSettings,
  },
  {
    label: "Graphic Designer",
    value: "graphic_designer",
    icon: IconCamera,
  },
  {
    label: "Business Analyst",
    value: "business_analyst",
    icon: IconChartLine,
  },
  {
    label: "Training Specialist",
    value: "training_specialist",
    icon: IconBook,
  },
  {
    label: "Quality Assurance Specialist",
    value: "qa_specialist",
    icon: IconCertificate,
  },
  {
    label: "Project Coordinator",
    value: "project_coordinator",
    icon: IconBriefcase,
  },
] as const

/* ========== Departments ========== */

export const departments = [
  {
    label: "Information Technology",
    value: "it",
    icon: IconDeviceDesktop,
    color: "bg-blue-100/30 text-blue-900 dark:text-blue-200 border-blue-200",
  },
  {
    label: "Human Resources",
    value: "hr",
    icon: IconUsersGroup,
    color: "bg-green-100/30 text-green-900 dark:text-green-200 border-green-200",
  },
  {
    label: "Finance",
    value: "finance",
    icon: IconCreditCard,
    color: "bg-yellow-100/30 text-yellow-900 dark:text-yellow-200 border-yellow-200",
  },
  {
    label: "Marketing",
    value: "marketing",
    icon: IconChartBar,
    color: "bg-purple-100/30 text-purple-900 dark:text-purple-200 border-purple-200",
  },
  {
    label: "Sales",
    value: "sales",
    icon: IconTrendingUp,
    color: "bg-emerald-100/30 text-emerald-900 dark:text-emerald-200 border-emerald-200",
  },
  {
    label: "Operations",
    value: "operations",
    icon: IconBriefcase,
    color: "bg-orange-100/30 text-orange-900 dark:text-orange-200 border-orange-200",
  },
  {
    label: "Administration",
    value: "administration",
    icon: IconBuilding,
    color: "bg-gray-100/30 text-gray-900 dark:text-gray-200 border-gray-200",
  },
] as const

export const departmentColors = new Map<string, string>(
  departments.map(dept => [dept.value, dept.color])
)

/* ========== User Stats ========== */

export interface UserStatProps {
  title: string
  desc: string
  stat: string
  statDesc: string
  icon: TablerIcon
}

export const userStats: UserStatProps[] = [
  {
    title: "Total Users",
    desc: "Total number of users",
    stat: "12,000",
    statDesc: "+5% than last month",
    icon: IconUsersGroup,
    // icon: <IconUsersGroup size={16} />,
  },
  {
    title: "New Users",
    desc: "Total number of users who joined this month",
    stat: "+350",
    statDesc: "+10% vs last month",
    icon: IconUsersPlus,
  },
  {
    title: "Pending Verifications",
    desc: "Total number of users pending verification",
    stat: "42",
    statDesc: "2% of users",
    icon: IconUserScan,
  },
  {
    title: "Active Users",
    desc: "Number of active users in the last 30 days",
    stat: "7800",
    statDesc: "65% of all users",
    icon: IconUserCheck,
  },
  // {
  //   title: "New Users",
  //   desc: "Total number of users who joined this month",
  //   stat: "+350",
  //   statDesc: "+10% vs last month",
  //   icon: <IconUsersPlus size={16} />,
  // },
  // {
  //   title: "Pending Verifications",
  //   desc: "Total number of users pending verification",
  //   stat: "42",
  //   statDesc: "2% of users",
  //   icon: <IconUserScan size={16} />,
  // },
  // {
  //   title: "Active Users",
  //   desc: "Number of active users in the last 30 days",
  //   stat: "7800",
  //   statDesc: "65% of all users",
  //   icon: <IconUserCheck size={16} />,
  // },
]
