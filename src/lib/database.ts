import { supabase } from './supabase'

// Asset data fetching functions with device catalog
export async function getAssets() {
  try {
    const { data, error } = await supabase
      .from('assets')
      .select(`
        *,
        device_catalog (
          id,
          image_url
        )
      `)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching assets with join:', error)
      
      // Fallback: get assets without join
      const { data: fallbackData, error: fallbackError } = await supabase
        .from('assets')
        .select('*')
        .order('created_at', { ascending: false })

      if (fallbackError) {
        console.error('Error fetching assets fallback:', fallbackError)
        return []
      }

      return fallbackData || []
    }

    return data || []
  } catch (error) {
    console.error('Error in getAssets:', error)
    return []
  }
}

// Device catalog data fetching functions
export async function getDeviceCatalog() {
  try {
    const { data, error } = await supabase
      .from('device_catalog')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching device catalog:', error)
      throw error
    }

    // Normalize category names to lowercase for consistency
    const normalizedData = (data || []).map(device => ({
      ...device,
      category: device.category?.toLowerCase() || 'unknown'
    }))

    return normalizedData
  } catch (error) {
    console.error('Error in getDeviceCatalog:', error)
    return []
  }
}

// Mock data fallback
function getMockDeviceCatalog() {
  return [
    {
      id: 1,
      name: "iPhone 16 Pro",
      vendor: "Apple",
      model: "A3294",
      category: "smartphone",
      image_url: "/iphone16pro.png",
      specifications: {
        "screen": "6.3 inches",
        "ram": "8GB",
        "storage": "256GB",
        "processor": "A18 Pro"
      },
      created_at: "2024-01-01T00:00:00Z"
    },
    {
      id: 2,
      name: "MacBook Pro M3",
      vendor: "Apple", 
      model: "MPHE3LL/A",
      category: "laptop",
      image_url: "/macbookpro.png",
      specifications: {
        "screen": "14 inches",
        "ram": "16GB",
        "storage": "512GB",
        "processor": "M3 Pro"
      },
      created_at: "2024-01-02T00:00:00Z"
    },
    {
      id: 3,
      name: "Dell UltraSharp U2723QE",
      vendor: "Dell",
      model: "U2723QE",
      category: "monitor", 
      image_url: "/DellU27.png",
      specifications: {
        "screen": "27 inches",
        "resolution": "4K",
        "connectivity": "USB-C, HDMI",
        "stand": "Height adjustable"
      },
      created_at: "2024-01-03T00:00:00Z"
    },
    {
      id: 4,
      name: "iPad Pro",
      vendor: "Apple",
      model: "MTHX3LL/A", 
      category: "tablet",
      image_url: "/ipadpro.png",
      specifications: {
        "screen": "12.9 inches",
        "ram": "16GB",
        "storage": "512GB",
        "processor": "M2"
      },
      created_at: "2024-01-04T00:00:00Z"
    }
  ]
}

// Assets with device info (joined query)
export async function getAssetsWithDeviceInfo() {
  try {
    const { data, error } = await supabase
      .from('assets')
      .select(`
        *,
        device:devicecatalog(*)
      `)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching assets with device info:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getAssetsWithDeviceInfo:', error)
    return []
  }
}

// Users data fetching
export async function getUsers() {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching users:', error)
      return []
    }

    return data || []
  } catch (error) {
    console.error('Error in getUsers:', error)
    return []
  }
}