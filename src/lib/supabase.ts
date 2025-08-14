import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(
  'https://zlpddfjohiodqculygnz.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpscGRkZmpvaGlvZHFjdWx5Z256Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDkxNDY0NTQsImV4cCI6MjA2NDcyMjQ1NH0.TWEGGa45_FVMlKCLQc3s-rb3HZRJL4OYSG0luSSYBV0'
)

// Database types based on your actual Supabase schema
export interface Asset {
  id: number
  asset_name: string
  asset_tag: string
  category: string
  assigned_to?: string
  status: string
  purchase_date: string
  warranty_expiry: string
  created_at: string
  updated_at: string
  device_catalog_id: number
  manufacturer?: string
  model?: string
  serial_number?: string
  location?: string
  country_code?: string // ISO 3166-1 alpha-2 code for flag display
  purchase_price?: number
  notes?: string
  country?: string
  warranty_start_date?: string
  warranty_end_date?: string
  warranty_provider?: string
  warranty_type?: string
  warranty_notes?: string
  device_catalog?: DeviceCatalog
}

export interface DeviceCatalog {
  id: number
  manufacturer: string
  model: string
  release_year: number
  screen_size?: number
  ram?: string
  storage?: string
  colors?: string[]
  category: string
  price?: string
  image_url?: string
  created_at?: string
  updated_at?: string
  cpu?: string
  gpu?: string
  refresh_rate?: string
  resolution?: string
  panel_technology?: string
  stock?: number
}

export interface User {
  id: string
  email: string
  name?: string
  role?: string
  created_at: string
  updated_at: string
}