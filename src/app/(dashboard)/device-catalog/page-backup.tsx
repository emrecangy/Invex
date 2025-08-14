"use client"

import { useState, useEffect } from "react"
import { Monitor, Laptop, Smartphone, Tablet, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getDeviceCatalog } from "@/lib/database"
import { DeviceCatalog, supabase } from "@/lib/supabase"
import DeviceCarousel from "@/components/DeviceCarousel"
import { FileUpload } from "@/components/ui/file-upload"

interface Device extends DeviceCatalog {
  id: number
}


export default function DeviceCatalogPage() {
  const [devices, setDevices] = useState<Device[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    manufacturer: "",
    model: "",
    release_year: new Date().getFullYear(),
    screen_size: "",
    ram: "",
    storage: "",
    category: "",
    price: "",
    image_url: "",
    cpu: "",
    gpu: "",
    refresh_rate: "",
    resolution: "",
    panel_technology: "",
    colors: ""
  })
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [deletingDeviceId, setDeletingDeviceId] = useState<number | null>(null)

  useEffect(() => {
    async function fetchDevices() {
      try {
        setLoading(true)
        // console.log('Starting to fetch device catalog...')
        const data = await getDeviceCatalog()
        // console.log('Fetched device catalog:', data)
        // console.log('Number of devices:', data.length)
        setDevices(data)
      } catch (err) {
        // console.error('Error fetching devices:', err)
        setError(err instanceof Error ? err.message : 'Failed to load devices')
      } finally {
        setLoading(false)
      }
    }

    fetchDevices()
  }, [])

  const resetForm = () => {
    setFormData({
      manufacturer: "",
      model: "",
      release_year: new Date().getFullYear(),
      screen_size: "",
      ram: "",
      storage: "",
      category: "",
      price: "",
      image_url: "",
      cpu: "",
      gpu: "",
      refresh_rate: "",
      resolution: "",
      panel_technology: "",
      colors: ""
    })
    setUploadedFiles([])
  }

  const getCategorySpecificFields = () => {
    switch (formData.category) {
      case "smartphone":
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="screen_size">Screen Size (inches)</Label>
                <Input
                  id="screen_size"
                  type="number"
                  step="0.1"
                  value={formData.screen_size}
                  onChange={(e) => setFormData(prev => ({ ...prev, screen_size: e.target.value }))}
                  placeholder="6.3, 6.7..."
                />
              </div>
              <div>
                <Label htmlFor="resolution">Resolution</Label>
                <Input
                  id="resolution"
                  value={formData.resolution}
                  onChange={(e) => setFormData(prev => ({ ...prev, resolution: e.target.value }))}
                  placeholder="2556×1179, 1920×1080..."
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cpu">Processor</Label>
                <Input
                  id="cpu"
                  value={formData.cpu}
                  onChange={(e) => setFormData(prev => ({ ...prev, cpu: e.target.value }))}
                  placeholder="A18 Pro, Snapdragon 8 Gen 3..."
                />
              </div>
              <div>
                <Label htmlFor="ram">RAM</Label>
                <Input
                  id="ram"
                  value={formData.ram}
                  onChange={(e) => setFormData(prev => ({ ...prev, ram: e.target.value }))}
                  placeholder="8GB, 12GB, 16GB..."
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="storage">Storage</Label>
                <Input
                  id="storage"
                  value={formData.storage}
                  onChange={(e) => setFormData(prev => ({ ...prev, storage: e.target.value }))}
                  placeholder="128GB, 256GB, 512GB..."
                />
              </div>
              <div>
                <Label htmlFor="refresh_rate">Refresh Rate</Label>
                <Input
                  id="refresh_rate"
                  value={formData.refresh_rate}
                  onChange={(e) => setFormData(prev => ({ ...prev, refresh_rate: e.target.value }))}
                  placeholder="60Hz, 120Hz..."
                />
              </div>
            </div>
          </>
        )
      case "laptop":
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="screen_size">Screen Size (inches)</Label>
                <Input
                  id="screen_size"
                  type="number"
                  step="0.1"
                  value={formData.screen_size}
                  onChange={(e) => setFormData(prev => ({ ...prev, screen_size: e.target.value }))}
                  placeholder="13.3, 14.0, 16.0..."
                />
              </div>
              <div>
                <Label htmlFor="resolution">Resolution</Label>
                <Input
                  id="resolution"
                  value={formData.resolution}
                  onChange={(e) => setFormData(prev => ({ ...prev, resolution: e.target.value }))}
                  placeholder="2560×1600, 3024×1964..."
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cpu">CPU</Label>
                <Input
                  id="cpu"
                  value={formData.cpu}
                  onChange={(e) => setFormData(prev => ({ ...prev, cpu: e.target.value }))}
                  placeholder="M3 Pro, Intel i7, AMD Ryzen..."
                />
              </div>
              <div>
                <Label htmlFor="gpu">GPU</Label>
                <Input
                  id="gpu"
                  value={formData.gpu}
                  onChange={(e) => setFormData(prev => ({ ...prev, gpu: e.target.value }))}
                  placeholder="M3 Pro GPU, RTX 4060..."
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="ram">RAM</Label>
                <Input
                  id="ram"
                  value={formData.ram}
                  onChange={(e) => setFormData(prev => ({ ...prev, ram: e.target.value }))}
                  placeholder="16GB, 32GB, 64GB..."
                />
              </div>
              <div>
                <Label htmlFor="storage">Storage</Label>
                <Input
                  id="storage"
                  value={formData.storage}
                  onChange={(e) => setFormData(prev => ({ ...prev, storage: e.target.value }))}
                  placeholder="512GB SSD, 1TB SSD..."
                />
              </div>
            </div>
          </>
        )
      case "monitor":
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="screen_size">Screen Size (inches)</Label>
                <Input
                  id="screen_size"
                  type="number"
                  step="0.1"
                  value={formData.screen_size}
                  onChange={(e) => setFormData(prev => ({ ...prev, screen_size: e.target.value }))}
                  placeholder="24.0, 27.0, 32.0..."
                />
              </div>
              <div>
                <Label htmlFor="resolution">Resolution</Label>
                <Input
                  id="resolution"
                  value={formData.resolution}
                  onChange={(e) => setFormData(prev => ({ ...prev, resolution: e.target.value }))}
                  placeholder="1920×1080, 2560×1440, 4K..."
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="refresh_rate">Refresh Rate</Label>
                <Input
                  id="refresh_rate"
                  value={formData.refresh_rate}
                  onChange={(e) => setFormData(prev => ({ ...prev, refresh_rate: e.target.value }))}
                  placeholder="60Hz, 144Hz, 240Hz..."
                />
              </div>
              <div>
                <Label htmlFor="panel_technology">Panel Technology</Label>
                <Input
                  id="panel_technology"
                  value={formData.panel_technology}
                  onChange={(e) => setFormData(prev => ({ ...prev, panel_technology: e.target.value }))}
                  placeholder="IPS, OLED, VA..."
                />
              </div>
            </div>
          </>
        )
      case "tablet":
        return (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="screen_size">Screen Size (inches)</Label>
                <Input
                  id="screen_size"
                  type="number"
                  step="0.1"
                  value={formData.screen_size}
                  onChange={(e) => setFormData(prev => ({ ...prev, screen_size: e.target.value }))}
                  placeholder="10.5, 11.0, 12.9..."
                />
              </div>
              <div>
                <Label htmlFor="resolution">Resolution</Label>
                <Input
                  id="resolution"
                  value={formData.resolution}
                  onChange={(e) => setFormData(prev => ({ ...prev, resolution: e.target.value }))}
                  placeholder="2388×1668, 2732×2048..."
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="cpu">Processor</Label>
                <Input
                  id="cpu"
                  value={formData.cpu}
                  onChange={(e) => setFormData(prev => ({ ...prev, cpu: e.target.value }))}
                  placeholder="M4, Snapdragon 8cx..."
                />
              </div>
              <div>
                <Label htmlFor="storage">Storage</Label>
                <Input
                  id="storage"
                  value={formData.storage}
                  onChange={(e) => setFormData(prev => ({ ...prev, storage: e.target.value }))}
                  placeholder="128GB, 256GB, 512GB..."
                />
              </div>
            </div>
          </>
        )
      default:
        return (
          <div className="text-center p-4 text-muted-foreground">
            Please select a category to see relevant hardware specifications
          </div>
        )
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.manufacturer || !formData.model || !formData.category) {
      alert("Please fill in required fields: Manufacturer, Model, and Category")
      return
    }

    setIsSubmitting(true)
    
    try {
      let imageUrl = formData.image_url
      
      // Handle file upload if a file was selected
      if (uploadedFiles.length > 0) {
        const file = uploadedFiles[0]
        const fileExt = file.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
        const filePath = `device-images/${fileName}`

        // Upload file to Supabase Storage
        const { error: uploadError } = await supabase.storage
          .from('device-images')
          .upload(filePath, file)

        if (uploadError) {
          // If storage bucket doesn't exist or upload fails, continue with URL-based approach
          // File upload failed, continuing without image
          console.warn('File upload failed:', uploadError.message)
          imageUrl = ''
        } else {
          // Get public URL for the uploaded file
          const { data: { publicUrl } } = supabase.storage
            .from('device-images')
            .getPublicUrl(filePath)
          imageUrl = publicUrl
        }
      }
      
      // Prepare the data for insertion
      const deviceData = {
        manufacturer: formData.manufacturer,
        model: formData.model,
        release_year: formData.release_year,
        screen_size: formData.screen_size ? parseFloat(formData.screen_size) : null,
        ram: formData.ram || null,
        storage: formData.storage || null,
        category: formData.category,
        price: formData.price || null,
        image_url: imageUrl || null,
        cpu: formData.cpu || null,
        gpu: formData.gpu || null,
        refresh_rate: formData.refresh_rate || null,
        resolution: formData.resolution || null,
        panel_technology: formData.panel_technology || null,
        colors: formData.colors ? formData.colors.split(',').map(c => c.trim()).filter(c => c) : null
      }

      const { data, error } = await supabase
        .from('device_catalog')
        .insert([deviceData])
        .select()

      if (error) {
        throw error
      }

      // Add the new device to the local state
      if (data && data[0]) {
        setDevices(prev => [data[0], ...prev])
      }

      // Reset form and close dialog
      resetForm()
      setIsAddDialogOpen(false)
      
      alert("Device added successfully!")
      
    } catch (error) {
      // Error adding device
      console.error('Error adding device:', error)
      alert(`Error adding device: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteDevice = async (deviceId: number) => {
    try {
      setDeletingDeviceId(deviceId)
      
      // Optimistically remove from UI
      const originalDevices = [...devices]
      setDevices(prev => prev.filter(device => device.id !== deviceId))
      
      // Delete from Supabase
      const { error } = await supabase
        .from('device_catalog')
        .delete()
        .eq('id', deviceId)
      
      if (error) {
        // Rollback on error
        setDevices(originalDevices)
        throw error
      }
      
      // Success notification could be added here
      
    } catch (error) {
      console.error('Error deleting device:', error)
      alert(`Error deleting device: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setDeletingDeviceId(null)
    }
  }

  // Reusable Device Card Component with Delete Functionality
  const DeviceCardWithDelete = ({ device, tall = false }: { device: Device; tall?: boolean }) => {
    const fallbackImage = "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=300&fit=crop"
    const isDeleting = deletingDeviceId === device.id
    
    return (
      <div className={`relative ${tall ? 'h-[40rem]' : 'h-64'} rounded-2xl shadow-lg overflow-hidden group cursor-pointer transform transition-all duration-300 hover:scale-105`}>
        {/* Delete Button */}
        <div className="absolute top-2 right-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                size="sm"
                className="h-8 w-8 p-0 bg-red-500/90 hover:bg-red-600/90 backdrop-blur-sm"
                disabled={isDeleting}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Device</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete "{device.manufacturer} {device.model}"? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => handleDeleteDevice(device.id)}
                  className="bg-red-500 hover:bg-red-600"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {/* Loading Overlay */}
        {isDeleting && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-40 rounded-2xl">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        )}

        {/* Background Image */}
        <div className="absolute inset-4 bg-white dark:bg-gray-950 rounded-xl flex items-center justify-center p-4">
          <div 
            className="w-full h-full bg-contain bg-center bg-no-repeat transition-transform duration-300 group-hover:scale-105"
            style={{ 
              backgroundImage: `url('${device.image_url || fallbackImage}')` 
            }}
          />
        </div>
        
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-2xl"></div>
        
        {/* Default Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transition-opacity duration-300 group-hover:opacity-0">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold leading-tight line-clamp-2">
              {device.manufacturer} {device.model}
            </h3>
            <p className="text-sm text-gray-200 line-clamp-1">
              {device.category} • {device.release_year}
            </p>
            {device.price && (
              <Badge variant="default" className="text-xs">
                {device.price}
              </Badge>
            )}
          </div>
        </div>

        {/* Hover Overlay with Detailed Information */}
        <div className="absolute inset-0 bg-black/95 rounded-2xl p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 overflow-y-auto">
          <div className="space-y-4">
            <div className="text-center border-b border-gray-600 pb-4">
              <h3 className="text-xl font-bold">{device.manufacturer} {device.model}</h3>
              <p className="text-sm text-gray-300">{device.category} • {device.release_year}</p>
            </div>
            
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-400">Brand:</span>
                  <p className="font-medium">{device.manufacturer}</p>
                </div>
                <div>
                  <span className="text-gray-400">Model:</span>
                  <p className="font-medium">{device.model}</p>
                </div>
                <div>
                  <span className="text-gray-400">Release Year:</span>
                  <p className="font-medium">{device.release_year}</p>
                </div>
                <div>
                  <span className="text-gray-400">Price:</span>
                  <p className="font-medium">{device.price || "N/A"}</p>
                </div>
              </div>
              
              <div>
                <span className="text-gray-400 text-sm">Hardware Specifications:</span>
                <div className="mt-2 space-y-2">
                  {device.screen_size && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Screen Size:</span>
                      <span className="font-medium">{device.screen_size}&quot;</span>
                    </div>
                  )}
                  {device.resolution && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Resolution:</span>
                      <span className="font-medium">{device.resolution}</span>
                    </div>
                  )}
                  {device.cpu && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">CPU:</span>
                      <span className="font-medium">{device.cpu}</span>
                    </div>
                  )}
                  {device.gpu && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">GPU:</span>
                      <span className="font-medium">{device.gpu}</span>
                    </div>
                  )}
                  {device.ram && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Memory:</span>
                      <span className="font-medium">{device.ram}</span>
                    </div>
                  )}
                  {device.storage && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Storage:</span>
                      <span className="font-medium">{device.storage}</span>
                    </div>
                  )}
                  {device.refresh_rate && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Refresh Rate:</span>
                      <span className="font-medium">{device.refresh_rate}</span>
                    </div>
                  )}
                  {device.panel_technology && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Panel:</span>
                      <span className="font-medium">{device.panel_technology}</span>
                    </div>
                  )}
                  {device.colors && device.colors.length > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Colors:</span>
                      <span className="font-medium">{device.colors.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
              
              {device.created_at && (
                <div>
                  <span className="text-gray-400 text-sm">Added:</span>
                  <p className="text-sm font-medium">
                    {new Date(device.created_at).toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Fallback icon for missing images */}
        {!device.image_url && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-30 z-10">
            <Monitor className="h-16 w-16 text-white" />
          </div>
        )}
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p className="text-muted-foreground">Loading device catalog...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-destructive mb-2">Error loading device catalog</p>
          <p className="text-muted-foreground text-sm">{error}</p>
        </div>
      </div>
    )
  }

  // Filter devices by category
  const smartphones = devices.filter((device) => device.category === "smartphone")
  const laptops = devices.filter((device) => device.category === "laptop")
  const monitors = devices.filter((device) => device.category === "monitor")

  const features = []

  return (
    <div className="container mx-auto p-6">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Device Catalog</h1>
          <p className="text-muted-foreground">
            Manage device models for your asset inventory
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Asset
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Device to Catalog</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="manufacturer">Manufacturer *</Label>
                  <Input
                    id="manufacturer"
                    value={formData.manufacturer}
                    onChange={(e) => setFormData(prev => ({ ...prev, manufacturer: e.target.value }))}
                    placeholder="Apple, Samsung, Dell..."
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="model">Model *</Label>
                  <Input
                    id="model"
                    value={formData.model}
                    onChange={(e) => setFormData(prev => ({ ...prev, model: e.target.value }))}
                    placeholder="iPhone 16 Pro, MacBook Pro..."
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="smartphone">Smartphone</SelectItem>
                      <SelectItem value="laptop">Laptop</SelectItem>
                      <SelectItem value="monitor">Monitor</SelectItem>
                      <SelectItem value="tablet">Tablet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="release_year">Release Year</Label>
                  <Input
                    id="release_year"
                    type="number"
                    value={formData.release_year}
                    onChange={(e) => setFormData(prev => ({ ...prev, release_year: parseInt(e.target.value) || new Date().getFullYear() }))}
                    min="2000"
                    max={new Date().getFullYear() + 1}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="price">Price</Label>
                <Input
                  id="price"
                  value={formData.price}
                  onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                  placeholder="$999, €1200..."
                />
              </div>

              {/* File Upload Section */}
              <div>
                <Label>Device Image</Label>
                <FileUpload onChange={setUploadedFiles} />
                {uploadedFiles.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-2">
                    Selected: {uploadedFiles[0].name}
                  </p>
                )}
              </div>

              {/* Hardware Specifications */}
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold mb-4">Hardware Specifications</h3>
                {getCategorySpecificFields()}
                
                {formData.category && (
                  <div className="mt-4">
                    <Label htmlFor="colors">Available Colors</Label>
                    <Input
                      id="colors"
                      value={formData.colors}
                      onChange={(e) => setFormData(prev => ({ ...prev, colors: e.target.value }))}
                      placeholder="Natural Titanium, Blue Titanium, Space Black (comma separated)"
                    />
                    <p className="text-xs text-gray-500 mt-1">Separate multiple colors with commas</p>
                  </div>
                )}
              </div>

              {/* Form Actions */}
              <div className="flex gap-3 pt-4 border-t">
                <Button type="submit" disabled={isSubmitting} className="flex-1">
                  {isSubmitting ? "Adding..." : "Add Device"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    resetForm()
                    setIsAddDialogOpen(false)
                  }}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Device Counter */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Total devices: {devices.length}
        </p>
      </div>

      {devices.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground mb-4">No devices found</p>
          <Button 
            onClick={() => window.location.reload()} 
            variant="outline"
          >
            Reload Page
          </Button>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Laptops Carousel */}
          <section>
            <DeviceCarousel category="laptop" />
          </section>

          {/* Three Carousels Side by Side */}
          <section>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Monitors Carousel */}
              <div>
                <Carousel className="w-full max-w-md mx-auto">
                  <CarouselContent>
                    {Array.from({ length: 5 }).map((_, index) => {
                      const device = monitors[index % monitors.length]
                      return (
                        <CarouselItem key={index}>
                          <div className="p-1">
                            <Card className="h-[40rem] group relative"> {/* 25% larger: 640px vs 512px */}
                              <CardContent className="flex flex-col items-center justify-center p-6 h-full relative overflow-hidden">
                                {/* Device Image Background */}
                                <div className="absolute inset-4 bg-white dark:bg-gray-950 rounded-xl flex items-center justify-center p-4">
                                  <div 
                                    className="w-full h-full bg-contain bg-center bg-no-repeat transition-transform duration-300 group-hover:scale-105"
                                    style={{ 
                                      backgroundImage: `url('${device?.image_url || "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=600&fit=crop"}')` 
                                    }}
                                  />
                                </div>
                                
                                {/* Dark Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-xl"></div>
                                
                                {/* Default Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10 transition-opacity duration-300 group-hover:opacity-0">
                                  <div className="space-y-2">
                                    <h3 className="text-lg font-semibold leading-tight">
                                      {device?.manufacturer} {device?.model}
                                    </h3>
                                    <p className="text-sm text-gray-200">
                                      {device?.category} • {device?.release_year}
                                    </p>
                                    {device?.price && (
                                      <Badge variant="default" className="text-xs">
                                        {device.price}
                                      </Badge>
                                    )}
                                  </div>
                                </div>

                                {/* Hover Overlay with Detailed Information */}
                                <div className="absolute inset-0 bg-black/95 rounded-xl p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 overflow-y-auto">
                                  <div className="space-y-4">
                                    <div className="text-center border-b border-gray-600 pb-4">
                                      <h3 className="text-xl font-bold">{device?.manufacturer} {device?.model}</h3>
                                      <p className="text-sm text-gray-300">{device?.category} • {device?.release_year}</p>
                                    </div>
                                    
                                    <div className="space-y-3">
                                      <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div>
                                          <span className="text-gray-400">Brand:</span>
                                          <p className="font-medium">{device?.manufacturer}</p>
                                        </div>
                                        <div>
                                          <span className="text-gray-400">Model:</span>
                                          <p className="font-medium">{device?.model}</p>
                                        </div>
                                        <div>
                                          <span className="text-gray-400">Release Year:</span>
                                          <p className="font-medium">{device?.release_year}</p>
                                        </div>
                                        <div>
                                          <span className="text-gray-400">Price:</span>
                                          <p className="font-medium">{device?.price || "N/A"}</p>
                                        </div>
                                      </div>
                                      
                                      <div>
                                        <span className="text-gray-400 text-sm">Hardware Specifications:</span>
                                        <div className="mt-2 space-y-2">
                                          {device?.screen_size && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Screen Size:</span>
                                              <span className="font-medium">{device.screen_size}&quot;</span>
                                            </div>
                                          )}
                                          {device?.resolution && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Resolution:</span>
                                              <span className="font-medium">{device.resolution}</span>
                                            </div>
                                          )}
                                          {device?.cpu && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">CPU:</span>
                                              <span className="font-medium">{device.cpu}</span>
                                            </div>
                                          )}
                                          {device?.gpu && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">GPU:</span>
                                              <span className="font-medium">{device.gpu}</span>
                                            </div>
                                          )}
                                          {device?.ram && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Memory:</span>
                                              <span className="font-medium">{device.ram}</span>
                                            </div>
                                          )}
                                          {device?.storage && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Storage:</span>
                                              <span className="font-medium">{device.storage}</span>
                                            </div>
                                          )}
                                          {device?.refresh_rate && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Refresh Rate:</span>
                                              <span className="font-medium">{device.refresh_rate}</span>
                                            </div>
                                          )}
                                          {device?.panel_technology && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Panel:</span>
                                              <span className="font-medium">{device.panel_technology}</span>
                                            </div>
                                          )}
                                          {device?.colors && device.colors.length > 0 && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Colors:</span>
                                              <span className="font-medium">{device.colors.join(', ')}</span>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                      
                                      {device?.created_at && (
                                        <div>
                                          <span className="text-gray-400 text-sm">Added:</span>
                                          <p className="text-sm font-medium">
                                            {new Date(device.created_at).toLocaleDateString()}
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </CarouselItem>
                      )
                    })}
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
              </div>

              {/* Smartphones Carousel */}
              <div>
                <Carousel className="w-full max-w-md mx-auto">
                  <CarouselContent>
                    {Array.from({ length: 5 }).map((_, index) => {
                      // Create a diverse smartphone selection
                      const defaultSmartphones = [
                        {
                          id: `default-${index}`,
                          manufacturer: "Apple",
                          model: "iPhone 15 Pro",
                          category: "smartphone",
                          release_year: 2023,
                          screen_size: 6.1,
                          resolution: "2556×1179",
                          cpu: "A17 Pro",
                          ram: "8GB",
                          storage: "256GB",
                          price: "$999",
                          image_url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=600&fit=crop",
                          colors: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"]
                        },
                        {
                          id: `default-${index + 1}`,
                          manufacturer: "Samsung",
                          model: "Galaxy S24 Ultra",
                          category: "smartphone",
                          release_year: 2024,
                          screen_size: 6.8,
                          resolution: "3120×1440",
                          cpu: "Snapdragon 8 Gen 3",
                          ram: "12GB",
                          storage: "512GB",
                          price: "$1,199",
                          image_url: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=600&fit=crop",
                          colors: ["Titanium Gray", "Titanium Black", "Titanium Violet", "Titanium Yellow"]
                        },
                        {
                          id: `default-${index + 2}`,
                          manufacturer: "Google",
                          model: "Pixel 8 Pro",
                          category: "smartphone",
                          release_year: 2023,
                          screen_size: 6.7,
                          resolution: "2992×1344",
                          cpu: "Google Tensor G3",
                          ram: "12GB",
                          storage: "256GB",
                          price: "$999",
                          image_url: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=600&fit=crop",
                          colors: ["Obsidian", "Porcelain", "Bay"]
                        },
                        {
                          id: `default-${index + 3}`,
                          manufacturer: "OnePlus",
                          model: "12 Pro",
                          category: "smartphone",
                          release_year: 2024,
                          screen_size: 6.82,
                          resolution: "3168×1440",
                          cpu: "Snapdragon 8 Gen 3",
                          ram: "16GB",
                          storage: "512GB",
                          price: "$899",
                          image_url: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=600&fit=crop",
                          colors: ["Silky Black", "Flowy Emerald"]
                        },
                        {
                          id: `default-${index + 4}`,
                          manufacturer: "Xiaomi",
                          model: "14 Ultra",
                          category: "smartphone",
                          release_year: 2024,
                          screen_size: 6.73,
                          resolution: "3200×1440",
                          cpu: "Snapdragon 8 Gen 3",
                          ram: "16GB",
                          storage: "512GB",
                          price: "$1,299",
                          image_url: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b2290?w=400&h=600&fit=crop",
                          colors: ["Black", "White"]
                        }
                      ]
                      
                      // Use real smartphone data if available, otherwise use default data
                      const device = smartphones.length > index 
                        ? smartphones[index] 
                        : defaultSmartphones[index % defaultSmartphones.length]
                      return (
                        <CarouselItem key={index}>
                          <div className="p-1">
                            <Card className="h-[40rem] group relative"> {/* 25% larger: 640px vs 512px */}
                              <CardContent className="flex flex-col items-center justify-center p-6 h-full relative overflow-hidden">
                                {/* Device Image Background */}
                                <div className="absolute inset-4 bg-white dark:bg-gray-950 rounded-xl flex items-center justify-center p-4">
                                  <div 
                                    className="w-full h-full bg-contain bg-center bg-no-repeat transition-transform duration-300 group-hover:scale-105"
                                    style={{ 
                                      backgroundImage: `url('${device?.image_url || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=600&fit=crop"}')` 
                                    }}
                                  />
                                </div>
                                
                                {/* Dark Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-xl"></div>
                                
                                {/* Default Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10 transition-opacity duration-300 group-hover:opacity-0">
                                  <div className="space-y-2">
                                    <h3 className="text-lg font-semibold leading-tight">
                                      {device?.manufacturer} {device?.model}
                                    </h3>
                                    <p className="text-sm text-gray-200">
                                      {device?.category} • {device?.release_year}
                                    </p>
                                    {device?.price && (
                                      <Badge variant="default" className="text-xs">
                                        {device.price}
                                      </Badge>
                                    )}
                                  </div>
                                </div>

                                {/* Hover Overlay with Detailed Information */}
                                <div className="absolute inset-0 bg-black/95 rounded-xl p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 overflow-y-auto">
                                  <div className="space-y-4">
                                    <div className="text-center border-b border-gray-600 pb-4">
                                      <h3 className="text-xl font-bold">{device?.manufacturer} {device?.model}</h3>
                                      <p className="text-sm text-gray-300">{device?.category} • {device?.release_year}</p>
                                    </div>
                                    
                                    <div className="space-y-3">
                                      <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div>
                                          <span className="text-gray-400">Brand:</span>
                                          <p className="font-medium">{device?.manufacturer}</p>
                                        </div>
                                        <div>
                                          <span className="text-gray-400">Model:</span>
                                          <p className="font-medium">{device?.model}</p>
                                        </div>
                                        <div>
                                          <span className="text-gray-400">Release Year:</span>
                                          <p className="font-medium">{device?.release_year}</p>
                                        </div>
                                        <div>
                                          <span className="text-gray-400">Price:</span>
                                          <p className="font-medium">{device?.price || "N/A"}</p>
                                        </div>
                                      </div>
                                      
                                      <div>
                                        <span className="text-gray-400 text-sm">Hardware Specifications:</span>
                                        <div className="mt-2 space-y-2">
                                          {device?.screen_size && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Screen Size:</span>
                                              <span className="font-medium">{device.screen_size}&quot;</span>
                                            </div>
                                          )}
                                          {device?.resolution && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Resolution:</span>
                                              <span className="font-medium">{device.resolution}</span>
                                            </div>
                                          )}
                                          {device?.cpu && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">CPU:</span>
                                              <span className="font-medium">{device.cpu}</span>
                                            </div>
                                          )}
                                          {device?.gpu && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">GPU:</span>
                                              <span className="font-medium">{device.gpu}</span>
                                            </div>
                                          )}
                                          {device?.ram && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Memory:</span>
                                              <span className="font-medium">{device.ram}</span>
                                            </div>
                                          )}
                                          {device?.storage && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Storage:</span>
                                              <span className="font-medium">{device.storage}</span>
                                            </div>
                                          )}
                                          {device?.refresh_rate && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Refresh Rate:</span>
                                              <span className="font-medium">{device.refresh_rate}</span>
                                            </div>
                                          )}
                                          {device?.panel_technology && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Panel:</span>
                                              <span className="font-medium">{device.panel_technology}</span>
                                            </div>
                                          )}
                                          {device?.colors && device.colors.length > 0 && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Colors:</span>
                                              <span className="font-medium">{device.colors.join(', ')}</span>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                      
                                      {device?.created_at && (
                                        <div>
                                          <span className="text-gray-400 text-sm">Added:</span>
                                          <p className="text-sm font-medium">
                                            {new Date(device.created_at).toLocaleDateString()}
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </CarouselItem>
                      )
                    })}
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
              </div>

              {/* MacBooks Carousel */}
              <div>
                <Carousel className="w-full max-w-md mx-auto">
                  <CarouselContent>
                    {Array.from({ length: 5 }).map((_, index) => {
                      const device = laptops.filter(laptop => laptop.manufacturer?.toLowerCase().includes('apple'))[index % laptops.filter(laptop => laptop.manufacturer?.toLowerCase().includes('apple')).length] || laptops[index % laptops.length]
                      return (
                        <CarouselItem key={index}>
                          <div className="p-1">
                            <Card className="h-[40rem] group relative"> {/* 25% larger: 640px vs 512px */}
                              <CardContent className="flex flex-col items-center justify-center p-6 h-full relative overflow-hidden">
                                {/* Device Image Background */}
                                <div className="absolute inset-4 bg-white dark:bg-gray-950 rounded-xl flex items-center justify-center p-4">
                                  <div 
                                    className="w-full h-full bg-contain bg-center bg-no-repeat transition-transform duration-300 group-hover:scale-105"
                                    style={{ 
                                      backgroundImage: `url('${device?.image_url || "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=600&fit=crop"}')` 
                                    }}
                                  />
                                </div>
                                
                                {/* Dark Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent rounded-xl"></div>
                                
                                {/* Default Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10 transition-opacity duration-300 group-hover:opacity-0">
                                  <div className="space-y-2">
                                    <h3 className="text-lg font-semibold leading-tight">
                                      {device?.name || "MacBook Device"}
                                    </h3>
                                    <p className="text-sm text-gray-200">
                                      {device?.model || "Professional Laptop"}
                                    </p>
                                    <p className="text-xs text-gray-300">
                                      {device?.vendor || "Apple"}
                                    </p>
                                    {device?.status && (
                                      <Badge 
                                        variant={device.status === "active" ? "default" : "secondary"}
                                        className="text-xs"
                                      >
                                        {device.status}
                                      </Badge>
                                    )}
                                  </div>
                                </div>

                                {/* Hover Overlay with Detailed Information */}
                                <div className="absolute inset-0 bg-black/95 rounded-xl p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 overflow-y-auto">
                                  <div className="space-y-4">
                                    <div className="text-center border-b border-gray-600 pb-4">
                                      <h3 className="text-xl font-bold">{device?.name || "MacBook Device"}</h3>
                                      <p className="text-sm text-gray-300">{device?.category || "laptop"}</p>
                                    </div>
                                    
                                    <div className="space-y-3">
                                      <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div>
                                          <span className="text-gray-400">Brand:</span>
                                          <p className="font-medium">{device?.vendor || "Apple"}</p>
                                        </div>
                                        <div>
                                          <span className="text-gray-400">Model:</span>
                                          <p className="font-medium">{device?.model || "Professional Laptop"}</p>
                                        </div>
                                        <div>
                                          <span className="text-gray-400">Status:</span>
                                          <Badge 
                                            variant={device?.status === "active" ? "default" : "secondary"}
                                            className="text-xs mt-1"
                                          >
                                            {device?.status || "Available"}
                                          </Badge>
                                        </div>
                                        <div>
                                          <span className="text-gray-400">ID:</span>
                                          <p className="font-medium">#{device?.id || "N/A"}</p>
                                        </div>
                                      </div>
                                      
                                      <div>
                                        <span className="text-gray-400 text-sm">Hardware Specifications:</span>
                                        <div className="mt-2 space-y-2">
                                          {device?.screen_size && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Screen Size:</span>
                                              <span className="font-medium">{device.screen_size}&quot;</span>
                                            </div>
                                          )}
                                          {device?.resolution && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Resolution:</span>
                                              <span className="font-medium">{device.resolution}</span>
                                            </div>
                                          )}
                                          {device?.cpu && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">CPU:</span>
                                              <span className="font-medium">{device.cpu}</span>
                                            </div>
                                          )}
                                          {device?.gpu && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">GPU:</span>
                                              <span className="font-medium">{device.gpu}</span>
                                            </div>
                                          )}
                                          {device?.ram && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Memory:</span>
                                              <span className="font-medium">{device.ram}</span>
                                            </div>
                                          )}
                                          {device?.storage && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Storage:</span>
                                              <span className="font-medium">{device.storage}</span>
                                            </div>
                                          )}
                                          {device?.refresh_rate && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Refresh Rate:</span>
                                              <span className="font-medium">{device.refresh_rate}</span>
                                            </div>
                                          )}
                                          {device?.panel_technology && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Panel:</span>
                                              <span className="font-medium">{device.panel_technology}</span>
                                            </div>
                                          )}
                                          {device?.colors && device.colors.length > 0 && (
                                            <div className="flex justify-between text-sm">
                                              <span className="text-gray-400">Colors:</span>
                                              <span className="font-medium">{device.colors.join(', ')}</span>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                      
                                      {device?.created_at && (
                                        <div>
                                          <span className="text-gray-400 text-sm">Added:</span>
                                          <p className="text-sm font-medium">
                                            {new Date(device.created_at).toLocaleDateString()}
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          </div>
                        </CarouselItem>
                      )
                    })}
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
              </div>
            </div>
          </section>

          {/* Rest of the BentoGrid */}
          <BentoGrid>
            {features.map((feature, idx) => (
              <BentoCard key={idx} {...feature} />
            ))}
          </BentoGrid>
        </div>
      )}
    </div>
  )
}