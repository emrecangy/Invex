import Link from "next/link"
import { redirect } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { userListSchema } from "../data/schema"
import { getUsers } from "@/lib/database"
import { UserDetailForm } from "./components/user-detail-form"

interface Props {
  params: Promise<{ id: string }>
}

// Helper function to map database status to expected status
const mapStatus = (dbStatus: string) => {
  const status = dbStatus?.toLowerCase()
  switch (status) {
    case 'active':
      return 'active'
    case 'inactive':
      return 'inactive'
    case 'pending':
      return 'invited'
    case 'suspended':
      return 'suspended'
    default:
      return 'active'
  }
}

// Helper function to map database position/role to expected role
const mapRole = (position: string) => {
  const role = position?.toLowerCase()
  if (role?.includes('admin') || role?.includes('administrator')) {
    return 'admin'
  } else if (role?.includes('manager') || role?.includes('director')) {
    return 'manager'
  } else if (role?.includes('super') || role?.includes('owner')) {
    return 'superadmin'
  } else {
    return 'cashier' // Default role for other positions
  }
}

export default async function UserDetailPage({ params }: Props) {
  const id = (await params).id

  try {
    const supabaseUsers = await getUsers()
    
    // Transform Supabase data to match the expected schema format
    const transformedUsers = supabaseUsers.map((user: any, index: number) => {
      const demoCountryCodes = ['US', 'CA', 'GB', 'DE', 'FR', 'AU', 'JP', 'IN', 'BR', 'CN']
      const demoCountries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia', 'Japan', 'India', 'Brazil', 'China']
      const demoCostCenters = ['CC-1001', 'CC-2001', 'CC-3001', 'CC-4001', 'CC-5001', 'CC-6001', 'CC-7001', 'CC-8001', 'CC-9001', 'CC-1002']
      
      return {
        id: user.id.toString(),
        firstName: user.first_name || '',
        lastName: user.last_name || '',
        email: user.email || '',
        phoneNumber: user.phone || '',
        department: user.department || '',
        costCenter: user.cost_center || demoCostCenters[index % demoCostCenters.length],
        country: user.country || demoCountries[index % demoCountries.length],
        country_code: user.country_code || demoCountryCodes[index % demoCountryCodes.length],
        status: mapStatus(user.status),
        role: mapRole(user.position),
        createdAt: new Date(user.created_at),
        lastLoginAt: new Date(user.updated_at),
        updatedAt: new Date(user.updated_at),
      }
    })
    
    const userList = userListSchema.parse(transformedUsers)
    const user = userList.find((user) => user.id === id)

    if (!user) {
      return redirect(`/users`)
    }

    return (
      <div>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/users">Users</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Details</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="mt-4 space-y-1">
          <div className="flex flex-wrap gap-2">
            <h1 className="text-lg font-bold">
              User Details: {`${user.firstName} ${user.lastName}`}
            </h1>
            <Badge variant="outline" className="text-muted-foreground">
              {user.id}
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Comprehensive user information, including details, role, status, and
            management options.
          </p>
        </div>

        <div className="mt-4">
          <UserDetailForm user={user} />
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error fetching user:', error)
    return redirect(`/users`)
  }
}
