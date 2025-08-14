"use client"

import { useEffect, useState } from 'react'
import { getAssets, getDeviceCatalog, getUsers } from '@/lib/database'

export default function TestDatabasePage() {
  const [assets, setAssets] = useState<any[]>([])
  const [devices, setDevices] = useState<any[]>([])
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        
        console.log('Testing Supabase connection...')
        console.log('URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
        console.log('Key exists:', !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
        
        console.log('Fetching assets...')
        const assetsData = await getAssets()
        console.log('Assets result:', assetsData)
        
        console.log('Fetching devices...')
        const devicesData = await getDeviceCatalog()
        console.log('Devices result:', devicesData)
        
        console.log('Fetching users...')
        const usersData = await getUsers()
        console.log('Users result:', usersData)

        setAssets(assetsData)
        setDevices(devicesData)
        setUsers(usersData)
        
      } catch (err) {
        console.error('Error in fetchData:', err)
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="p-8">
        <div>Loading database data...</div>
        <div className="text-sm text-gray-500 mt-2">
          Check browser console for detailed logs
        </div>
      </div>
    )
  }

  if (error) {
    return <div className="p-8 text-red-500">Error: {error}</div>
  }

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-2xl font-bold">Database Test Page</h1>
      
      <div>
        <h2 className="text-xl font-semibold mb-4">Assets ({assets.length})</h2>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-60">
          {JSON.stringify(assets.slice(0, 2), null, 2)}
        </pre>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Device Catalog ({devices.length})</h2>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-60">
          {JSON.stringify(devices.slice(0, 2), null, 2)}
        </pre>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Users ({users.length})</h2>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto max-h-60">
          {JSON.stringify(users.slice(0, 2), null, 2)}
        </pre>
      </div>
    </div>
  )
}