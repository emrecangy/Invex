"use client"

import { useState } from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import SelectDropdown from "@/components/select-dropdown"
import { Progress } from "@/components/ui/progress"
import { 
  IconUser, 
  IconMail, 
  IconPhone, 
  IconMapPin, 
  IconBriefcase, 
  IconSettings,
  IconCheck,
  IconChevronRight,
  IconChevronLeft,
  IconSparkles,
  IconWorld,
  IconBuilding
} from "@tabler/icons-react"
import { userTypes, departments } from "../data/data"
import { countries } from "@/app/(dashboard)/assets/data/countries"
import { supabase } from "@/lib/supabase"

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  onUserCreated?: () => void
}

const userFormSchema = z.object({
  firstName: z.string().min(1, "First name is required").min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(1, "Last name is required").min(2, "Last name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
  phone: z.string().min(1, "Phone number is required").min(10, "Phone number must be at least 10 digits"),
  department: z.string().min(1, "Department is required"),
  costCenter: z.string().min(1, "Cost center is required").regex(/^\d{3,4}$/, "Cost center must be a 3 or 4-digit number"),
  country: z.string().min(1, "Country is required"),
  role: z.string().min(1, "Role is required"),
  status: z.enum(["active", "inactive", "suspended"]).default("active"),
})

type UserFormValues = z.infer<typeof userFormSchema>

export function PremiumAddUserDialog({ open, onOpenChange, onUserCreated }: Props) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    mode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      department: "",
      costCenter: "",
      country: "",
      role: "",
      status: "active",
    },
  })

  const steps = [
    { 
      id: 1, 
      title: "Personal Information", 
      icon: IconUser, 
      fields: ["firstName", "lastName"] as (keyof UserFormValues)[] 
    },
    { 
      id: 2, 
      title: "Contact Details", 
      icon: IconMail, 
      fields: ["email", "phone"] as (keyof UserFormValues)[] 
    },
    { 
      id: 3, 
      title: "Professional Info", 
      icon: IconBriefcase, 
      fields: ["department", "costCenter", "country"] as (keyof UserFormValues)[] 
    },
    { 
      id: 4, 
      title: "Account Setup", 
      icon: IconSettings, 
      fields: ["role", "status"] as (keyof UserFormValues)[] 
    },
  ]

  const currentStepData = steps[currentStep - 1]
  const progressPercentage = (currentStep / steps.length) * 100

  const isStepValid = (stepId: number) => {
    const step = steps[stepId - 1]
    const watchedFields = form.watch()
    const formState = form.formState
    
    return step.fields.every(field => {
      const fieldError = formState.errors[field]
      const fieldValue = watchedFields[field]
      return !fieldError && fieldValue && fieldValue.toString().trim() !== ""
    })
  }

  const handleNext = async () => {
    const isValid = await form.trigger(currentStepData.fields)
    if (isValid) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length))
    }
  }

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const onSubmit = async (data: UserFormValues) => {
    setIsSubmitting(true)
    try {
      const countryData = countries.find(c => c.name === data.country)
      
      console.log('Form data:', data);
      console.log('costCenter value:', data.costCenter)
      const userData = {
        id: crypto.randomUUID(),
        first_name: data.firstName,
        last_name: data.lastName,
        email: data.email,
        phone: data.phone,
        department: data.department,
        cost_center: data.costCenter && !isNaN(Number(data.costCenter)) ? Number(data.costCenter) : null,
        country_code: countryData?.code || "",
        role: data.role,
        status: data.status,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        notes: data.notes || "",
        manager: data.manager || "",
        location: data.location || "",
      }

      console.log('Attempting to insert user data:', userData)

      const { data: newUser, error } = await supabase
        .from('users')
        .insert([userData])
        .select()

      if (error) {
        console.error('Supabase error details:', error)
        throw new Error(error.message || 'Failed to create user')
      }

      toast({
        title: "User Created Successfully",
        description: `${data.firstName} ${data.lastName} has been added to the system`,
      })

      form.reset()
      setCurrentStep(1)
      onOpenChange(false)
      
      if (onUserCreated) {
        onUserCreated()
      }

    } catch (error) {
      console.error('Full error object:', error)
      console.error('Error type:', typeof error)
      console.error('Error JSON:', JSON.stringify(error, null, 2))
      
      let errorMessage = "Something went wrong. Please try again."
      
      if (error instanceof Error) {
        errorMessage = error.message
      } else if (error && typeof error === 'object') {
        errorMessage = JSON.stringify(error)
      } else if (typeof error === 'string') {
        errorMessage = error
      }
      
      toast({
        title: "Error Creating User",
        description: errorMessage,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDialogClose = (state: boolean) => {
    if (!state) {
      form.reset()
      setCurrentStep(1)
    }
    onOpenChange(state)
  }

  // Country items for dropdown
  const countryItems = countries.slice(0, 20).map(country => ({
    value: country.name,
    label: country.name,
  }))

  // Department items for dropdown
  const departmentItems = departments.map(dept => ({
    value: dept.value,
    label: dept.label,
  }))

  // Role items for dropdown
  const roleItems = userTypes.map(type => ({
    value: type.value,
    label: type.label,
  }))

  // Status items for dropdown
  const statusItems = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
    { value: "suspended", label: "Suspended" },
  ]

  return (
    <Dialog open={open} onOpenChange={handleDialogClose}>
      <DialogContent className="sm:max-w-4xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold">Create New User</DialogTitle>
              <DialogDescription>
                Add a new team member with complete profile information
              </DialogDescription>
            </div>
            <Badge variant="secondary" className="flex items-center gap-2">
              <IconSparkles size={16} />
              Step {currentStep} of {steps.length}
            </Badge>
          </div>
          
          {/* Progress Bar */}
          <div className="space-y-2">
            <Progress value={progressPercentage} className="h-2" />
            <div className="flex justify-between text-sm text-muted-foreground">
              {steps.map((step) => (
                <div key={step.id} className="flex items-center gap-2">
                  <step.icon size={16} />
                  <span className={currentStep >= step.id ? "text-foreground" : ""}>{step.title}</span>
                </div>
              ))}
            </div>
          </div>
        </DialogHeader>

        <Form {...form}>
          <form id="add-user-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <IconUser className="text-blue-600" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Personal Information</h3>
                    <p className="text-sm text-muted-foreground">Basic personal details</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter first name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter last name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Contact Details */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <IconMail className="text-green-600" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Contact Information</h3>
                    <p className="text-sm text-muted-foreground">Email and phone details</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="user@company.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="+1 (555) 123-4567" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            )}

            {/* Step 3: Professional Information */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                    <IconBriefcase className="text-orange-600" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Professional Details</h3>
                    <p className="text-sm text-muted-foreground">Department and location information</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Department</FormLabel>
                        <FormControl>
                          <SelectDropdown
                            defaultValue={field.value}
                            onValueChange={field.onChange}
                            placeholder="Select department"
                            items={departmentItems}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="costCenter"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cost Center</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="101 or 1001" 
                            maxLength={4}
                            {...field} 
                            onChange={(e) => {
                              const value = e.target.value.replace(/\D/g, '').slice(0, 4)
                              field.onChange(value)
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country</FormLabel>
                      <FormControl>
                        <SelectDropdown
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                          placeholder="Select country"
                          items={countryItems}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            {/* Step 4: Account Setup */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <IconSettings className="text-purple-600" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Account Configuration</h3>
                    <p className="text-sm text-muted-foreground">Role and status settings</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role</FormLabel>
                        <FormControl>
                          <SelectDropdown
                            defaultValue={field.value}
                            onValueChange={field.onChange}
                            placeholder="Select role"
                            items={roleItems}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Initial Status</FormLabel>
                        <FormControl>
                          <SelectDropdown
                            defaultValue={field.value}
                            onValueChange={field.onChange}
                            placeholder="Select status"
                            items={statusItems}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            )}
          </form>
        </Form>

        <DialogFooter className="gap-y-2">
          <div className="flex justify-between w-full">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrev}
              disabled={currentStep === 1}
              className="flex items-center gap-2"
            >
              <IconChevronLeft size={16} />
              Previous
            </Button>
            
            <div className="flex gap-2">
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              
              {currentStep < steps.length ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  disabled={!isStepValid(currentStep)}
                  className="flex items-center gap-2"
                >
                  Next
                  <IconChevronRight size={16} />
                </Button>
              ) : (
                <Button
                  type="submit"
                  form="add-user-form"
                  disabled={isSubmitting || !form.formState.isValid}
                  className="flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <IconCheck size={16} />
                      Create User
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}