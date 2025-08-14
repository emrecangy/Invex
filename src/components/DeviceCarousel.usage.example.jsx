// Example usage of DeviceCarousel component
// You can use this in your device catalog page or any other page

import DeviceCarousel from "@/components/DeviceCarousel"

export default function DeviceCatalogExample() {
  return (
    <div className="container mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-bold">Device Catalog</h1>
      
      {/* Laptops Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Laptops</h2>
        <DeviceCarousel category="Laptop" />
      </section>
      
      {/* Monitors Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Monitors</h2>
        <DeviceCarousel category="Monitor" />
      </section>
      
      {/* Smartphones Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Smartphones</h2>
        <DeviceCarousel category="Smartphone" />
      </section>
      
      {/* Tablets Section */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Tablets</h2>
        <DeviceCarousel category="Tablet" />
      </section>
    </div>
  )
}