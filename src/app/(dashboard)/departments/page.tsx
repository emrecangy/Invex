"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { IconPlus, IconEdit, IconTrash } from "@tabler/icons-react"
import { departments } from "../users/data/data"
import { toast } from "@/hooks/use-toast"

interface Department {
  id: string
  name: string
  value: string
  description?: string
  userCount: number
}

export default function DepartmentsPage() {
  const [customDepartments, setCustomDepartments] = useState<Department[]>([])
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newDeptName, setNewDeptName] = useState("")
  const [newDeptDescription, setNewDeptDescription] = useState("")

  // Simulate predefined departments with user counts
  const predefinedDepartments: Department[] = departments.map((dept, index) => ({
    id: dept.value,
    name: dept.label,
    value: dept.value,
    description: `${dept.label} department`,
    userCount: Math.floor(Math.random() * 20) + 1, // Mock user count
  }))

  const handleAddDepartment = () => {
    if (!newDeptName.trim()) {
      toast({
        title: "Error",
        description: "Department name is required",
        variant: "destructive",
      })
      return
    }

    const newDept: Department = {
      id: `custom-${Date.now()}`,
      name: newDeptName.trim(),
      value: newDeptName.toLowerCase().replace(/\s+/g, '-'),
      description: newDeptDescription.trim() || `${newDeptName} department`,
      userCount: 0,
    }

    setCustomDepartments(prev => [...prev, newDept])
    setNewDeptName("")
    setNewDeptDescription("")
    setIsAddDialogOpen(false)
    
    toast({
      title: "Department Added",
      description: `${newDept.name} has been added successfully`,
    })
  }

  const handleDeleteCustomDepartment = (id: string) => {
    setCustomDepartments(prev => prev.filter(dept => dept.id !== id))
    toast({
      title: "Department Removed",
      description: "Department has been removed successfully",
    })
  }

  const allDepartments = [...predefinedDepartments, ...customDepartments]

  return (
    <>
      <div className="mb-4 flex flex-col gap-2">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Departments</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex-none text-xl font-bold tracking-tight">
              Department Management
            </h2>
            <p className="text-muted-foreground">
              Manage organizational departments and their settings
            </p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <IconPlus className="mr-2 h-4 w-4" />
                Add Department
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Department</DialogTitle>
                <DialogDescription>
                  Create a new department for your organization
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="dept-name">Department Name</Label>
                  <Input
                    id="dept-name"
                    value={newDeptName}
                    onChange={(e) => setNewDeptName(e.target.value)}
                    placeholder="e.g., Legal, Research & Development"
                  />
                </div>
                <div>
                  <Label htmlFor="dept-desc">Description (Optional)</Label>
                  <Input
                    id="dept-desc"
                    value={newDeptDescription}
                    onChange={(e) => setNewDeptDescription(e.target.value)}
                    placeholder="Brief description of the department"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddDepartment}>
                  Add Department
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="space-y-6">
        {/* Predefined Departments */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Standard Departments</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {predefinedDepartments.map((dept) => {
              const deptData = departments.find(d => d.value === dept.value)
              const IconComponent = deptData?.icon
              
              return (
                <Card key={dept.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {IconComponent && (
                          <IconComponent size={20} className="text-muted-foreground" />
                        )}
                        <CardTitle className="text-base">{dept.name}</CardTitle>
                      </div>
                      <Badge variant="secondary">
                        {dept.userCount} {dept.userCount === 1 ? 'user' : 'users'}
                      </Badge>
                    </div>
                    <CardDescription>{dept.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="outline" 
                        className={deptData?.color || "bg-secondary"}
                      >
                        {dept.value}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        Standard
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Custom Departments */}
        {customDepartments.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Custom Departments</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {customDepartments.map((dept) => (
                <Card key={dept.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{dept.name}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          {dept.userCount} {dept.userCount === 1 ? 'user' : 'users'}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteCustomDepartment(dept.id)}
                        >
                          <IconTrash size={16} />
                        </Button>
                      </div>
                    </div>
                    <CardDescription>{dept.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">
                        {dept.value}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        Custom
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State for Custom Departments */}
        {customDepartments.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <IconPlus className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Custom Departments</h3>
              <p className="text-muted-foreground text-center mb-4">
                You haven't created any custom departments yet. 
                <br />
                Click "Add Department" to create your first custom department.
              </p>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <IconPlus className="mr-2 h-4 w-4" />
                Add Your First Department
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  )
}