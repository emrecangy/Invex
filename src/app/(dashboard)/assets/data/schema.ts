import { z } from "zod"

// Asset schema matching Supabase database structure
export const assetSchema = z.object({
  id: z.number(),
  asset_name: z.string(),
  asset_tag: z.string(),
  category: z.string(),
  assigned_to: z.string().optional(),
  status: z.string(),
  purchase_date: z.string(),
  warranty_expiry: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  device_catalog_id: z.number(),
  manufacturer: z.string().optional(),
  model: z.string().optional(),
  serial_number: z.string().optional(),
  location: z.string().optional(),
  purchase_price: z.number().optional(),
  notes: z.string().optional(),
  country: z.string().optional(),
  warranty_start_date: z.string().optional().nullable(),
  warranty_end_date: z.string().optional().nullable(),
  warranty_provider: z.string().optional().nullable(),
  warranty_type: z.string().optional(),
  warranty_notes: z.string().optional().nullable(),
})

export type Asset = z.infer<typeof assetSchema>

export const assetListSchema = z.array(assetSchema)

// Keep task schema for backward compatibility if needed elsewhere
export const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  status: z.union([
    z.literal("in progress"),
    z.literal("backlog"),
    z.literal("todo"),
    z.literal("canceled"),
    z.literal("done"),
  ]),
  label: z.union([
    z.literal("documentation"),
    z.literal("bug"),
    z.literal("feature"),
  ]),
  priority: z.union([z.literal("high"), z.literal("medium"), z.literal("low")]),
  createdDate: z.coerce.date(),
  dueDate: z.coerce.date(),
  estimatedTime: z.string(),
  sprintCycle: z.string(),
})

export type Task = z.infer<typeof taskSchema>

export const taskListSchema = z.array(taskSchema)
