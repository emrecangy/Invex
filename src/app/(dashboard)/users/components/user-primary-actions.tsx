"use client"

import { IconMailPlus, IconUserPlus, IconSparkles } from "@tabler/icons-react"
import useDialogState from "@/hooks/use-dialog-state"
import { Button } from "@/components/ui/button"
import { UsersActionDialog } from "./users-action-dialog"
import { UsersInviteDialog } from "./users-invite-dialog"
import { PremiumAddUserDialog } from "./premium-add-user-dialog"
import { Button as StatefulButton } from "@/components/ui/stateful-button"

interface UserPrimaryActionsProps {
  onUserCreated?: () => void
}

export function UserPrimaryActions({ onUserCreated }: UserPrimaryActionsProps = {}) {
  const [open, setOpen] = useDialogState<"invite" | "add" | "premium-add">(null)
  return (
    <>
      <div className="flex justify-end gap-3">
        <Button
          variant="outline"
          className="group transition-all duration-200 hover:scale-[1.02] hover:shadow-md h-10 px-4"
          onClick={() => setOpen("invite")}
        >
          <IconMailPlus size={18} className="mr-2 transition-transform group-hover:scale-110" />
          <span>Invite User</span>
        </Button>
        
        {/* Enhanced Premium Add User Button */}
        <Button
          variant="outline"
          className="group transition-all duration-200 hover:scale-[1.02] hover:shadow-md h-10 px-4"
          onClick={() => setOpen("premium-add")}
        >
          <IconUserPlus size={18} className="mr-2 transition-transform group-hover:scale-110" />
          <span>Add User</span>
        </Button>
      </div>

      <PremiumAddUserDialog
        key="premium-user-add"
        open={open === "premium-add"}
        onOpenChange={() => setOpen("premium-add")}
        onUserCreated={onUserCreated}
      />

      <UsersActionDialog
        key="user-add"
        open={open === "add"}
        onOpenChange={() => setOpen("add")}
      />

      <UsersInviteDialog
        key="user-invite"
        open={open === "invite"}
        onOpenChange={() => setOpen("invite")}
      />
    </>
  )
}
