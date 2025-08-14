"use client"

import { useState, useEffect } from "react"
import { Monitor } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getDeviceCatalog } from "@/lib/database"
import { DeviceCatalog } from "@/lib/supabase"

interface DeviceCarouselProps {
  category: string
  className?: string
  cardHeight?: "normal" | "tall"
}

interface Device extends DeviceCatalog {
  id: number
}

// Loading skeleton component
const DeviceCardSkeleton = ({ tall = false }: { tall?: boolean }) => (
  <div className={`relative ${tall ? 'h-[32rem]' : 'h-64'} bg-gray-200 dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden animate-pulse`}>
    <div className="absolute inset-0 bg-gradient-to-t from-gray-400 to-transparent"></div>
    <div className="absolute bottom-0 left-0 right-0 p-6">
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded mb-2"></div>
      <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
    </div>
  </div>
)

// Individual device card component
const DeviceCard = ({ device, tall = false, onDelete }: { device: Device; tall?: boolean; onDelete?: (id: number) => void }) => {
  const fallbackImage = "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=400&h=300&fit=crop"
  
  return (
    <div className={`relative ${tall ? 'h-[32rem]' : 'h-64'} rounded-2xl shadow-lg overflow-hidden group cursor-pointer transform transition-all duration-300 hover:scale-105`}>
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      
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
                    <span className="font-medium">{device.screen_size}"</span>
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

export default function DeviceCarousel({ category, className = "", cardHeight = "normal" }: DeviceCarouselProps) {
  const [devices, setDevices] = useState<Device[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchDevices() {
      try {
        setLoading(true)
        setError(null)
        
        const data = await getDeviceCatalog()
        const filteredDevices = data.filter(device => 
          device.category?.toLowerCase() === category.toLowerCase()
        )
        
        setDevices(filteredDevices || [])
      } catch (err) {
        // console.error('Error fetching devices:', err)
        setError(err instanceof Error ? err.message : 'Failed to load devices')
      } finally {
        setLoading(false)
      }
    }

    if (category) {
      fetchDevices()
    }
  }, [category])

  // Loading state
  if (loading) {
    return (
      <div className={`w-full ${className}`}>
        <Carousel className="w-full">
          <CarouselContent className="-ml-2 md:-ml-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <CarouselItem 
                key={index} 
                className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
              >
                <DeviceCardSkeleton tall={cardHeight === "tall"} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className={`w-full ${className}`}>
        <Card className="p-6">
          <CardContent className="text-center">
            <p className="text-destructive mb-2">Error loading devices</p>
            <p className="text-sm text-muted-foreground">{error}</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  // No devices found
  if (devices.length === 0) {
    return (
      <div className={`w-full ${className}`}>
        <Card className="p-6">
          <CardContent className="text-center">
            <Monitor className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              No {category.toLowerCase()} devices found
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className={`w-full ${className}`}>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {devices.map((device) => (
            <CarouselItem 
              key={device.id} 
              className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            >
              <DeviceCard device={device} tall={cardHeight === "tall"} />
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Navigation buttons - only show if there are multiple devices */}
        {devices.length > 1 && (
          <>
            <CarouselPrevious className="hidden sm:flex -left-4 lg:-left-6" />
            <CarouselNext className="hidden sm:flex -right-4 lg:-right-6" />
          </>
        )}
      </Carousel>
    </div>
  )
}