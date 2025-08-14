"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { UserPrimaryActions } from "./components/user-primary-actions"
import { columns } from "./components/users-columns"
import { UsersStats } from "./components/users-stats"
import { UsersTable } from "./components/users-table"
import { userListSchema, User } from "./data/schema"
import { getUsers as getSupabaseUsers } from "@/lib/database"

// Helper function to map database status to expected status
const mapStatus = (dbStatus: string) => {
  const status = dbStatus?.toLowerCase()
  switch (status) {
    case 'active':
      return 'active'
    case 'inactive':
      return 'inactive'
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

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = async () => {
      try {
        setLoading(true)
        const supabaseUsers = await getSupabaseUsers()
        
        // Transform Supabase data to match the expected schema format
        const transformedUsers = supabaseUsers.map((user: any, index: number) => {
          // Add some demo data for display
          const demoCountryCodes = ['US', 'CA', 'GB', 'DE', 'FR', 'AU', 'JP', 'IN', 'BR', 'CN']
          const demoCountries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia', 'Japan', 'India', 'Brazil', 'China']
          const demoCostCenters = ['CC-1001', 'CC-2001', 'CC-3001', 'CC-4001', 'CC-5001', 'CC-6001', 'CC-7001', 'CC-8001', 'CC-9001', 'CC-1002']

          // Helper to ensure valid role
          const validRoles = ['superadmin', 'admin', 'cashier', 'manager']
          const mappedRole = validRoles.includes(mapRole(user.position)) ? mapRole(user.position) : 'admin'

          // Helper to ensure valid status
          const validStatuses = ['active', 'inactive', 'suspended']
          const mappedStatus = validStatuses.includes(mapStatus(user.status)) ? mapStatus(user.status) : 'active'

          // Helper to parse dates safely
          const safeDate = (val: any) => {
            const d = new Date(val)
            return isNaN(d.getTime()) ? new Date() : d
          }

          return {
            id: user.id ? user.id.toString() : crypto.randomUUID(),
            firstName: user.first_name || '',
            lastName: user.last_name || '',
            email: user.email || '',
            phoneNumber: user.phone || '',
            department: user.department || '',
            costCenter: user.cost_center !== undefined && user.cost_center !== null
              ? String(user.cost_center)
              : demoCostCenters[index % demoCostCenters.length],
            country: user.country || demoCountries[index % demoCountries.length],
            country_code: user.country_code || demoCountryCodes[index % demoCountryCodes.length],
            status: mappedStatus,
            role: mappedRole,
            createdAt: safeDate(user.created_at),
            lastLoginAt: safeDate(user.updated_at), // Using updated_at as lastLoginAt fallback
            updatedAt: safeDate(user.updated_at),
          }
        })
        
        console.log('Transformed users:', transformedUsers)
        // Validate the transformed data
        const userList = userListSchema.parse(transformedUsers)
        setUsers(userList)
      } catch (err) {
        console.error('Error fetching users:', err)
        if (err && typeof err === 'object' && 'issues' in err) {
          console.error('Zod issues:', err.issues)
        }
        setError(err instanceof Error ? err.message : 'Failed to load users')
      } finally {
        setLoading(false)
      }
    }

  useEffect(() => {
    fetchUsers()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-muted-foreground">Loading users...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-destructive mb-2">Error loading users</p>
          <p className="text-muted-foreground text-sm">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="mb-4 flex flex-col gap-2">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Users</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex-none text-xl font-bold tracking-tight">
            User List
          </h2>
          <UserPrimaryActions onUserCreated={fetchUsers} />
        </div>
        <UsersStats users={users} />
      </div>
      <div className="flex-1">
        <UsersTable data={users} columns={columns} />
      </div>
    </>
  )
}
