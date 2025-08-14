"use client"

import { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Asset } from "@/lib/supabase"
import { DataTableColumnHeader } from "./data-table-column-header"
import { DataTableRowActions } from "./data-table-row-actions"
import { WarrantyStatusBadge, getWarrantyStatus } from "./warranty-status-badge"
import { getCountryByCode, getCountryByName, getCountryCodeByName } from "../data/countries"
import { FlagIconSVG } from "@/components/ui/flag-icon"

export const columns: ColumnDef<Asset>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px]"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px]"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "device_catalog.image_url",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Image" />
    ),
    cell: ({ row }) => {
      const imageUrl = row.original.device_catalog?.image_url
      const deviceName = row.original.asset_name
      
      return (
        <div className="flex items-center justify-center">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={deviceName}
              className="w-12 h-12 object-cover rounded-md border"
              onError={(e) => {
                // Fallback if image fails to load
                e.currentTarget.style.display = 'none'
                e.currentTarget.parentElement!.innerHTML = `
                  <div class="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center">
                    <span class="text-xs text-gray-500">No img</span>
                  </div>
                `
              }}
            />
          ) : (
            <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-md flex items-center justify-center">
              <span className="text-xs text-gray-500">No img</span>
            </div>
          )}
        </div>
      )
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "category",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Category" />
    ),
    cell: ({ row }) => (
      <Badge variant="outline">{row.original.category}</Badge>
    ),
    filterFn: (row, columnId, value) => {
      return value.includes(row.getValue(columnId))
    },
  },
  {
    accessorKey: "asset_name",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Asset Name" />
    ),
    cell: ({ row }) => {
      return (
        <span className="max-w-32 truncate font-medium sm:max-w-72 md:max-w-[31rem]">
          {row.original.asset_name}
        </span>
      )
    },
    filterFn: (row, columnId, value) => {
      return value.includes(row.getValue(columnId))
    },
  },
  {
    accessorKey: "serial_number",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Serial Number" />
    ),
    cell: ({ row }) => (
      <span className="font-mono text-sm">
        {row.original.serial_number || "N/A"}
      </span>
    ),
  },
  {
    accessorKey: "assigned_to",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Assigned To" />
    ),
    cell: ({ row }) => {
      const assignedTo = row.getValue("assigned_to") as string | undefined
      return (
        <span className="text-sm">
          {assignedTo || <span className="text-muted-foreground">Unassigned</span>}
        </span>
      )
    },
  },
  {
    accessorKey: "country",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Country" />
    ),
    cell: ({ row }) => {
      const countryCode = row.original.country_code
      const countryName = row.original.country
      
      if (!countryCode && !countryName) {
        return <span className="text-muted-foreground">-</span>
      }
      
      // Try to get country data by code first, then by name
      let country = countryCode ? getCountryByCode(countryCode) : null
      if (!country && countryName) {
        country = getCountryByName(countryName)
      }
      
      // Get the country code for flag display
      const displayCode = countryCode || (countryName ? getCountryCodeByName(countryName) : null)
      
      return (
        <div className="flex items-center gap-2">
          {displayCode && (
            <FlagIconSVG 
              countryCode={displayCode} 
              title={country?.name || countryName}
              className="shrink-0"
            />
          )}
          <span className="text-sm">
            {country?.name || countryName || countryCode}
          </span>
        </div>
      )
    },
    filterFn: (row, columnId, value) => {
      const countryCode = row.original.country_code
      const countryName = row.original.country
      let country = countryCode ? getCountryByCode(countryCode) : null
      if (!country && countryName) {
        country = getCountryByName(countryName)
      }
      
      const searchText = (country?.name || countryName || countryCode || "").toLowerCase()
      return value.some((filterValue: string) => 
        searchText.includes(filterValue.toLowerCase())
      )
    },
  },
  {
    accessorKey: "location",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Location" />
    ),
    cell: ({ row }) => {
      const location = row.getValue("location") as string | undefined
      return (
        <span className="text-sm">
          {location || <span className="text-muted-foreground">-</span>}
        </span>
      )
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      const statusColors: Record<string, string> = {
        Available: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
        "In Use": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
        Maintenance: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
        Retired: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
        Lost: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      }

      return (
        <Badge className={statusColors[status] || "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"}>
          {status}
        </Badge>
      )
    },
    filterFn: (row, columnId, value) => {
      return value.includes(row.getValue(columnId))
    },
  },
  {
    accessorKey: "warranty_expiry",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Warranty Status" />
    ),
    cell: ({ row }) => {
      const warrantyExpiry = row.getValue("warranty_expiry") as string
      const warrantyEndDate = new Date(warrantyExpiry)
      const warrantyStatus = getWarrantyStatus(warrantyEndDate)
      
      return (
        <WarrantyStatusBadge 
          status={warrantyStatus} 
          expiryDate={warrantyEndDate}
        />
      )
    },
    filterFn: (row, columnId, value) => {
      const warrantyExpiry = row.getValue(columnId) as string
      const warrantyEndDate = new Date(warrantyExpiry)
      const warrantyStatus = getWarrantyStatus(warrantyEndDate)
      return value.includes(warrantyStatus)
    },
  },
  {
    id: "actions",
    cell: DataTableRowActions,
  },
]
