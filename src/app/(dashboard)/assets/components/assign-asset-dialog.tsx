"use client"

import { useState, useEffect } from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Progress } from "@/components/ui/progress"
import { getDeviceCatalog } from "@/lib/database"
import { getUsers } from "@/lib/database"
import { DeviceCatalog } from "@/lib/supabase"
import { User } from "@/app/(dashboard)/users/data/schema"
import { supabase } from "@/lib/supabase"
import { Search, Monitor, ArrowLeft, Check, User as UserIcon, Smartphone, Laptop, Tablet, ChevronDown } from "lucide-react"
import { countries, getCountryByCode, popularCountries } from "../data/countries"
import { FlagIconSVG } from "@/components/ui/flag-icon"
import { 
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAssetAssigned?: () => void
}

type WizardStep = 'device' | 'user' | 'details'

const formSchema = z.object({
  asset_name: z.string().min(1, "Asset name is required."),
  asset_tag: z.string().min(1, "Asset tag is required."),
  serial_number: z.string().optional(),
  location: z.string().optional(),
  country_code: z.string().optional(),
  purchase_date: z.string().optional(),
  warranty_expiry: z.string().optional(),
  notes: z.string().optional(),
})

type AssignAssetForm = z.infer<typeof formSchema>

export function AssignAssetDialog({ open, onOpenChange, onAssetAssigned }: Props) {
  const [currentStep, setCurrentStep] = useState<WizardStep>('device')
  const [devices, setDevices] = useState<DeviceCatalog[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [selectedDevice, setSelectedDevice] = useState<DeviceCatalog | null>(null)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [searchDevice, setSearchDevice] = useState("")
  const [searchUser, setSearchUser] = useState("")
  const [loading, setLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [countryOpen, setCountryOpen] = useState(false)

  const form = useForm<AssignAssetForm>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      asset_name: "",
      asset_tag: "",
      serial_number: "",
      location: "",
      country_code: "",
      purchase_date: new Date().toISOString().split('T')[0],
      warranty_expiry: "",
      notes: "",
    },
  })

  useEffect(() => {
    if (open) {
      fetchData()
      // Reset state when dialog opens
      setCurrentStep('device')
      setSelectedDevice(null)
      setSelectedUser(null)
      setSearchDevice("")
      setSearchUser("")
      form.reset()
    }
  }, [open])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [devicesData, supabaseUsers] = await Promise.all([
        getDeviceCatalog(),
        getUsers()
      ])
      
      // Transform Supabase users to expected User schema format
      const transformedUsers = supabaseUsers.map((user: any, index: number) => {
        const demoCountryCodes = ['US', 'CA', 'GB', 'DE', 'FR', 'AU', 'JP', 'IN', 'BR', 'CN']
        const demoCountries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia', 'Japan', 'India', 'Brazil', 'China']
        const demoCostCenters = ['CC-1001', 'CC-2001', 'CC-3001', 'CC-4001', 'CC-5001', 'CC-6001', 'CC-7001', 'CC-8001', 'CC-9001', 'CC-1002']
        
        return {
          id: user.id.toString(),
          firstName: user.first_name || '',
          lastName: user.last_name || '',
          email: user.email || '',
          phoneNumber: user.phone || '',
          department: user.department || '',
          costCenter: user.cost_center || demoCostCenters[index % demoCostCenters.length],
          country: user.country || demoCountries[index % demoCountries.length],
          country_code: user.country_code || demoCountryCodes[index % demoCountryCodes.length],
          status: mapStatus(user.status),
          role: mapRole(user.position),
          createdAt: new Date(user.created_at),
          lastLoginAt: new Date(user.updated_at),
          updatedAt: new Date(user.updated_at),
        }
      })
      
      setDevices(devicesData)
      setUsers(transformedUsers)
    } catch (error) {
      console.error('Error fetching data:', error)
      toast({
        title: "Error",
        description: "Failed to load devices and users",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleDeviceSelect = (device: DeviceCatalog) => {
    setSelectedDevice(device)
    // Auto-populate asset name with device info
    const assetName = `${device.manufacturer} ${device.model}`
    form.setValue("asset_name", assetName)
    // Auto-generate asset tag
    const assetTag = `${device.manufacturer.substring(0, 3).toUpperCase()}-${Date.now().toString().slice(-6)}`
    form.setValue("asset_tag", assetTag)
  }

  const handleUserSelect = (user: User) => {
    setSelectedUser(user)
  }

  // Helper function to map database status to expected status
  const mapStatus = (dbStatus: string) => {
    const status = dbStatus?.toLowerCase()
    switch (status) {
      case 'active':
        return 'active'
      case 'inactive':
        return 'inactive'
      case 'pending':
        return 'invited'
      case 'suspended':
        return 'suspended'
      default:
        return 'active'
    }
  }

  // Helper function to map database position/role to expected role
  const mapRole = (position: string) => {
    const role = position?.toLowerCase()
    if (role?.includes('admin') || role?.includes('administrator')) {
      return 'admin'
    } else if (role?.includes('manager') || role?.includes('director')) {
      return 'manager'
    } else if (role?.includes('super') || role?.includes('owner')) {
      return 'superadmin'
    } else {
      return 'cashier' // Default role for other positions
    }
  }

  const getStepProgress = () => {
    switch (currentStep) {
      case 'device': return 33
      case 'user': return 66
      case 'details': return 100
      default: return 0
    }
  }

  const getStepTitle = () => {
    switch (currentStep) {
      case 'device': return 'Choose Device'
      case 'user': return 'Select User'
      case 'details': return 'Asset Details'
      default: return ''
    }
  }

  const getDeviceIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'laptop': return Laptop
      case 'smartphone': return Smartphone
      case 'tablet': return Tablet
      default: return Monitor
    }
  }

  const onSubmit = async (data: AssignAssetForm) => {
    if (!selectedDevice || !selectedUser) return

    setIsSubmitting(true)
    try {
      // Prepare asset data for database
      const assetData = {
        asset_name: data.asset_name,
        asset_tag: data.asset_tag,
        category: selectedDevice.category,
        assigned_to: `${selectedUser.firstName} ${selectedUser.lastName}`,
        status: "active",
        purchase_date: data.purchase_date || new Date().toISOString().split('T')[0],
        warranty_expiry: data.warranty_expiry || "",
        device_catalog_id: selectedDevice.id,
        manufacturer: selectedDevice.manufacturer,
        model: selectedDevice.model,
        serial_number: data.serial_number || "",
        location: data.location || "",
        country_code: data.country_code || "",
        notes: data.notes || "",
      }

      // Insert asset into database
      const { error } = await supabase
        .from('assets')
        .insert([assetData])

      if (error) {
        throw error
      }

      // Update device stock if it exists
      if (selectedDevice.stock && selectedDevice.stock > 0) {
        const { error: stockError } = await supabase
          .from('device_catalog')
          .update({ stock: selectedDevice.stock - 1 })
          .eq('id', selectedDevice.id)

        if (stockError) {
          console.warn('Failed to update stock:', stockError)
        }
      }

      toast({
        title: "Asset Assigned Successfully",
        description: `${data.asset_name} has been assigned to ${selectedUser.firstName} ${selectedUser.lastName}`,
      })

      // Reset and close
      resetDialog()
      
      if (onAssetAssigned) {
        onAssetAssigned()
      }

    } catch (error) {
      console.error('Error assigning asset:', error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to assign asset",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetDialog = () => {
    setCurrentStep('device')
    setSelectedDevice(null)
    setSelectedUser(null)
    setSearchDevice("")
    setSearchUser("")
    form.reset()
    onOpenChange(false)
  }

  const filteredDevices = devices.filter(device => 
    device.manufacturer.toLowerCase().includes(searchDevice.toLowerCase()) ||
    device.model.toLowerCase().includes(searchDevice.toLowerCase()) ||
    device.category.toLowerCase().includes(searchDevice.toLowerCase())
  )

  const filteredUsers = users.filter(user => 
    user.firstName.toLowerCase().includes(searchUser.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchUser.toLowerCase()) ||
    user.email.toLowerCase().includes(searchUser.toLowerCase())
  )

  return (
    <Dialog open={open} onOpenChange={resetDialog}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader className="space-y-4">
          <DialogTitle className="text-2xl">{getStepTitle()}</DialogTitle>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Step {currentStep === 'device' ? '1' : currentStep === 'user' ? '2' : '3'} of 3</span>
              <span>{getStepProgress()}% Complete</span>
            </div>
            <Progress value={getStepProgress()} className="h-2" />
          </div>
        </DialogHeader>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Step 1: Device Selection */}
            {currentStep === 'device' && (
              <div className="space-y-6">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search devices by name or category..."
                    value={searchDevice}
                    onChange={(e) => setSearchDevice(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>

                <ScrollArea className="h-96">
                  <div className="grid gap-3">
                    {filteredDevices.map((device) => {
                      const DeviceIcon = getDeviceIcon(device.category)
                      return (
                        <Card
                          key={device.id}
                          className={`cursor-pointer transition-all hover:shadow-md ${
                            selectedDevice?.id === device.id
                              ? "ring-2 ring-primary border-primary bg-primary/5"
                              : "hover:bg-muted/50"
                          }`}
                          onClick={() => handleDeviceSelect(device)}
                        >
                          <CardContent className="p-6">
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                                {device.image_url ? (
                                  <img
                                    src={device.image_url}
                                    alt={device.model}
                                    className="w-full h-full object-cover rounded-lg"
                                  />
                                ) : (
                                  <DeviceIcon className="h-8 w-8 text-muted-foreground" />
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="text-lg font-semibold truncate">
                                  {device.manufacturer} {device.model}
                                </h3>
                                <p className="text-muted-foreground capitalize">
                                  {device.category} • {device.release_year}
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                  {device.price && (
                                    <Badge variant="secondary">
                                      {device.price}
                                    </Badge>
                                  )}
                                  {device.stock !== undefined && (
                                    <Badge 
                                      variant={device.stock > 0 ? "default" : "destructive"}
                                    >
                                      {device.stock > 0 ? `${device.stock} in stock` : 'Out of stock'}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                              {selectedDevice?.id === device.id && (
                                <Check className="h-6 w-6 text-primary" />
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </ScrollArea>

                <DialogFooter>
                  <Button
                    onClick={() => setCurrentStep('user')}
                    disabled={!selectedDevice}
                    className="w-full h-12 text-base"
                  >
                    Continue to User Selection
                  </Button>
                </DialogFooter>
              </div>
            )}

            {/* Step 2: User Selection */}
            {currentStep === 'user' && (
              <div className="space-y-6">
                {/* Selected Device Context */}
                {selectedDevice && (
                  <Card className="bg-muted/50">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-background rounded-md flex items-center justify-center">
                          {selectedDevice.image_url ? (
                            <img
                              src={selectedDevice.image_url}
                              alt={selectedDevice.model}
                              className="w-full h-full object-cover rounded-md"
                            />
                          ) : (
                            <Monitor className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium">
                            {selectedDevice.manufacturer} {selectedDevice.model}
                          </p>
                          <p className="text-sm text-muted-foreground capitalize">
                            {selectedDevice.category}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={searchUser}
                    onChange={(e) => setSearchUser(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>

                <ScrollArea className="h-80">
                  <div className="grid gap-3">
                    {filteredUsers.map((user) => (
                      <Card
                        key={user.id}
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          selectedUser?.id === user.id
                            ? "ring-2 ring-primary border-primary bg-primary/5"
                            : "hover:bg-muted/50"
                        }`}
                        onClick={() => handleUserSelect(user)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                              <span className="font-semibold text-primary">
                                {user.firstName[0]}{user.lastName[0]}
                              </span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-semibold truncate">
                                {user.firstName} {user.lastName}
                              </h3>
                              <p className="text-muted-foreground truncate">
                                {user.email}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge 
                                  variant={user.status === "active" ? "default" : "secondary"}
                                >
                                  {user.status}
                                </Badge>
                                <Badge variant="outline">
                                  {user.role}
                                </Badge>
                              </div>
                            </div>
                            {selectedUser?.id === user.id && (
                              <Check className="h-6 w-6 text-primary" />
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </ScrollArea>

                <DialogFooter className="gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentStep('device')}
                    className="flex-1"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                  </Button>
                  <Button
                    onClick={() => setCurrentStep('details')}
                    disabled={!selectedUser}
                    className="flex-1"
                  >
                    Continue to Details
                  </Button>
                </DialogFooter>
              </div>
            )}

            {/* Step 3: Asset Details */}
            {currentStep === 'details' && (
              <div className="space-y-6">
                {/* Context Cards */}
                <div className="grid grid-cols-2 gap-4">
                  {selectedDevice && (
                    <Card className="bg-muted/50">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Monitor className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-sm">Device</p>
                            <p className="text-xs text-muted-foreground">
                              {selectedDevice.manufacturer} {selectedDevice.model}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                  {selectedUser && (
                    <Card className="bg-muted/50">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <UserIcon className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-sm">Assignee</p>
                            <p className="text-xs text-muted-foreground">
                              {selectedUser.firstName} {selectedUser.lastName}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="asset_name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Asset Name *</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="asset_tag"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Asset Tag *</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="serial_number"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Serial Number</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Location</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Office, Building, Room..." />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="country_code"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country</FormLabel>
                            <Popover open={countryOpen} onOpenChange={setCountryOpen}>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant="outline"
                                    role="combobox"
                                    className={`w-full justify-between ${!field.value && "text-muted-foreground"}`}
                                  >
                                    {field.value ? (
                                      <div className="flex items-center gap-2">
                                        <FlagIconSVG 
                                          countryCode={field.value}
                                          title={getCountryByCode(field.value)?.name}
                                          className="shrink-0"
                                        />
                                        <span>{getCountryByCode(field.value)?.name}</span>
                                      </div>
                                    ) : (
                                      "Select country..."
                                    )}
                                    <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-full p-0" align="start">
                                <Command>
                                  <CommandInput placeholder="Search countries..." />
                                  <CommandList>
                                    <CommandEmpty>No country found.</CommandEmpty>
                                    <CommandGroup heading="Popular Countries">
                                      {popularCountries.map((country) => (
                                        <CommandItem
                                          key={country.code}
                                          value={country.name}
                                          onSelect={() => {
                                            form.setValue("country_code", country.code)
                                            setCountryOpen(false)
                                          }}
                                        >
                                          <div className="flex items-center gap-2">
                                            <FlagIconSVG 
                                              countryCode={country.code}
                                              title={country.name}
                                              className="shrink-0"
                                            />
                                            <span>{country.name}</span>
                                          </div>
                                          <Check
                                            className={`ml-auto h-4 w-4 ${
                                              field.value === country.code ? "opacity-100" : "opacity-0"
                                            }`}
                                          />
                                        </CommandItem>
                                      ))}
                                    </CommandGroup>
                                    <CommandGroup heading="All Countries">
                                      {countries
                                        .filter(country => !popularCountries.find(p => p.code === country.code))
                                        .map((country) => (
                                        <CommandItem
                                          key={country.code}
                                          value={country.name}
                                          onSelect={() => {
                                            form.setValue("country_code", country.code)
                                            setCountryOpen(false)
                                          }}
                                        >
                                          <div className="flex items-center gap-2">
                                            <FlagIconSVG 
                                              countryCode={country.code}
                                              title={country.name}
                                              className="shrink-0"
                                            />
                                            <span>{country.name}</span>
                                          </div>
                                          <Check
                                            className={`ml-auto h-4 w-4 ${
                                              field.value === country.code ? "opacity-100" : "opacity-0"
                                            }`}
                                          />
                                        </CommandItem>
                                      ))}
                                    </CommandGroup>
                                  </CommandList>
                                </Command>
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Selected Country Preview</label>
                        <div className="h-10 px-3 py-2 border border-input rounded-md bg-muted/50 flex items-center">
                          {form.watch("country_code") ? (
                            <div className="flex items-center gap-2 text-sm">
                              <FlagIconSVG 
                                countryCode={form.watch("country_code")}
                                title={getCountryByCode(form.watch("country_code"))?.name}
                                className="shrink-0"
                              />
                              <span className="text-muted-foreground">
                                {getCountryByCode(form.watch("country_code"))?.code}
                              </span>
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">No country selected</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="purchase_date"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Purchase Date</FormLabel>
                            <FormControl>
                              <Input {...field} type="date" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="warranty_expiry"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Warranty Expiry</FormLabel>
                            <FormControl>
                              <Input {...field} type="date" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="notes"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Notes</FormLabel>
                          <FormControl>
                            <textarea
                              {...field}
                              className="min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                              placeholder="Additional notes..."
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <DialogFooter className="gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setCurrentStep('user')}
                        disabled={isSubmitting}
                        className="flex-1"
                      >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="flex-1 h-12 text-base"
                      >
                        {isSubmitting ? "Assigning..." : "Assign Asset"}
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}