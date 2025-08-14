"use client"

import { useEffect, useState } from "react"
import { columns } from "./components/tasks-columns"
import { TasksPrimaryActions } from "./components/tasks-primary-actions"
import { TasksTable } from "./components/tasks-table"
import { getAssets } from "@/lib/database"
import { Asset } from "@/lib/supabase"

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchAssets()
  }, [])

  const fetchAssets = async () => {
    try {
      setLoading(true)
      const data = await getAssets()
      console.log('Fetched assets data:', data)
      setAssets(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load assets')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-muted-foreground">Loading assets...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-destructive mb-2">Error loading assets</p>
          <p className="text-muted-foreground text-sm">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Assets</h2>
          <p className="text-muted-foreground">
            Manage your organization&apos;s assets and track warranty information.
          </p>
        </div>
        <TasksPrimaryActions onAssetAssigned={fetchAssets} />
      </div>
      <div className="flex-1">
        <TasksTable data={assets} columns={columns} />
      </div>
    </>
  )
}
