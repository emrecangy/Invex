"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { TasksImportDialog } from "./tasks-import-dialog"
import { AssignAssetDialog } from "./assign-asset-dialog"
import { UserPlus } from "lucide-react"

interface Props {
  onAssetAssigned?: () => void
}

export function TasksPrimaryActions({ onAssetAssigned }: Props) {
  const [openAssign, setOpenAssign] = useState(false)
  const [openImport, setOpenImport] = useState(false)
  
  return (
    <>
      <div className="flex flex-wrap justify-end gap-2">
        <Button
          variant="outline"
          className="font-semibold"
          onClick={() => setOpenImport(true)}
        >
          Import
        </Button>
        <Button className="font-semibold" onClick={() => setOpenAssign(true)}>
          <UserPlus className="mr-2 h-4 w-4" />
          Assign Asset
        </Button>
      </div>

      <AssignAssetDialog
        key="asset-assign"
        open={openAssign}
        onOpenChange={setOpenAssign}
        onAssetAssigned={onAssetAssigned}
      />
      <TasksImportDialog
        key="task-import"
        open={openImport}
        onOpenChange={setOpenImport}
      />
    </>
  )
}
