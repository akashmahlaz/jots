"use client"

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import {
  Eye,
  Edit,
  Trash2,
  MoreHorizontal,
  Calendar,
  DollarSign,
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Filter,
  Search,
  Download,
  RefreshCw
} from 'lucide-react'

interface ProjectSubmission {
  _id: string
  name: string
  email: string
  phone?: string
  company?: string
  projectType: string
  services: string[]
  budget: string
  timeline: string
  description: string
  requirements?: string
  hasContent: boolean
  needsHosting: boolean
  needsMaintenance: boolean
  referralSource?: string
  status: 'new' | 'in-review' | 'approved' | 'in-progress' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  assignedTo?: string
  notes?: string
  estimatedCost?: number
  createdAt: string
  updatedAt: string
}

interface ProjectStats {
  total: number
  new: number
  inReview: number
  approved: number
  inProgress: number
  completed: number
  cancelled: number
}

const statusColors = {
  new: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
  'in-review': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
  approved: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
  'in-progress': 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400',
  completed: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
}

const priorityColors = {
  low: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400',
  medium: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400',
  urgent: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectSubmission[]>([])
  const [stats, setStats] = useState<ProjectStats>({
    total: 0,
    new: 0,
    inReview: 0,
    approved: 0,
    inProgress: 0,
    completed: 0,
    cancelled: 0
  })
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProject, setSelectedProject] = useState<ProjectSubmission | null>(null)
  const [editingProject, setEditingProject] = useState<ProjectSubmission | null>(null)

  const fetchProjects = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/projects?status=${statusFilter}&search=${searchTerm}`)
      const data = await response.json()
      
      if (response.ok) {
        setProjects(data.projects)
        setStats(data.stats)
      } else {
        console.error('Failed to fetch projects:', data.error)
      }
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateProject = async (projectId: string, updates: Partial<ProjectSubmission>) => {
    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updates)
      })
      
      if (response.ok) {
        fetchProjects() // Refresh the list
        setEditingProject(null)
      } else {
        const data = await response.json()
        console.error('Failed to update project:', data.error)
      }
    } catch (error) {
      console.error('Error updating project:', error)
    }
  }

  const deleteProject = async (projectId: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    
    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        fetchProjects() // Refresh the list
      } else {
        const data = await response.json()
        console.error('Failed to delete project:', data.error)
      }
    } catch (error) {
      console.error('Error deleting project:', error)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [statusFilter, searchTerm])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new': return <Clock className="h-4 w-4" />
      case 'in-review': return <Eye className="h-4 w-4" />
      case 'approved': return <CheckCircle2 className="h-4 w-4" />
      case 'in-progress': return <RefreshCw className="h-4 w-4" />
      case 'completed': return <CheckCircle2 className="h-4 w-4" />
      case 'cancelled': return <XCircle className="h-4 w-4" />
      default: return <AlertCircle className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-zinc-50/30 to-neutral-100/50 dark:from-gray-900 dark:via-gray-800 dark:to-neutral-950/50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              Project Management
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Manage and track all project submissions from clients
            </p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8"
          >
            <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{stats.total}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">Total</div>
              </CardContent>
            </Card>
            <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">{stats.new}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">New</div>
              </CardContent>
            </Card>
            <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-yellow-600">{stats.inReview}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">In Review</div>
              </CardContent>
            </Card>
            <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">Approved</div>
              </CardContent>
            </Card>
            <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-purple-600">{stats.inProgress}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">In Progress</div>
              </CardContent>
            </Card>
            <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-emerald-600">{stats.completed}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">Completed</div>
              </CardContent>
            </Card>
            <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-red-600">{stats.cancelled}</div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">Cancelled</div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Filters */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 mb-8"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-zinc-400" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="in-review">In Review</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={fetchProjects} variant="outline" className="whitespace-nowrap">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </motion.div>

          {/* Projects Table */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
              <CardHeader>
                <CardTitle>Projects</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <RefreshCw className="h-8 w-8 animate-spin text-zinc-400" />
                  </div>
                ) : projects.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-zinc-600 dark:text-zinc-400">No projects found</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Client</TableHead>
                          <TableHead>Project Type</TableHead>
                          <TableHead>Services</TableHead>
                          <TableHead>Budget</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Created</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {projects.map((project) => (
                          <TableRow key={project._id}>
                            <TableCell>
                              <div>
                                <div className="font-medium text-zinc-900 dark:text-zinc-100">
                                  {project.name}
                                </div>
                                <div className="text-sm text-zinc-600 dark:text-zinc-400">
                                  {project.email}
                                </div>
                                {project.company && (
                                  <div className="text-xs text-zinc-500">
                                    {project.company}
                                  </div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs">
                                {project.projectType}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-1">
                                {project.services.slice(0, 2).map((service, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {service.replace('-', ' ')}
                                  </Badge>
                                ))}
                                {project.services.length > 2 && (
                                  <Badge variant="secondary" className="text-xs">
                                    +{project.services.length - 2}
                                  </Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="font-medium">{project.budget}</div>
                              <div className="text-xs text-zinc-500">{project.timeline}</div>
                            </TableCell>
                            <TableCell>
                              <Badge className={`${statusColors[project.status]} text-xs`}>
                                {getStatusIcon(project.status)}
                                <span className="ml-1 capitalize">
                                  {project.status.replace('-', ' ')}
                                </span>
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge className={`${priorityColors[project.priority]} text-xs`}>
                                {project.priority.charAt(0).toUpperCase() + project.priority.slice(1)}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="text-sm">
                                {new Date(project.createdAt).toLocaleDateString()}
                              </div>
                              <div className="text-xs text-zinc-500">
                                {new Date(project.createdAt).toLocaleTimeString()}
                              </div>
                            </TableCell>
                            <TableCell>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" className="h-8 w-8 p-0">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem 
                                    onClick={() => setSelectedProject(project)}
                                  >
                                    <Eye className="mr-2 h-4 w-4" />
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    onClick={() => setEditingProject(project)}
                                  >
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem 
                                    onClick={() => deleteProject(project._id)}
                                    className="text-red-600"
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Project Details</DialogTitle>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-4">Client Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Name:</strong> {selectedProject.name}</div>
                    <div><strong>Email:</strong> {selectedProject.email}</div>
                    {selectedProject.phone && (
                      <div><strong>Phone:</strong> {selectedProject.phone}</div>
                    )}
                    {selectedProject.company && (
                      <div><strong>Company:</strong> {selectedProject.company}</div>
                    )}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-4">Project Information</h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Type:</strong> {selectedProject.projectType}</div>
                    <div><strong>Budget:</strong> {selectedProject.budget}</div>
                    <div><strong>Timeline:</strong> {selectedProject.timeline}</div>
                    <div>
                      <strong>Services:</strong>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedProject.services.map((service, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {service.replace('-', ' ')}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800 p-4 rounded-lg">
                  {selectedProject.description}
                </p>
              </div>
              
              {selectedProject.requirements && (
                <div>
                  <h3 className="font-semibold mb-2">Requirements</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800 p-4 rounded-lg">
                    {selectedProject.requirements}
                  </p>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-4">Additional Services</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      {selectedProject.hasContent ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <XCircle className="h-4 w-4 text-red-600" />}
                      Has content ready
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedProject.needsHosting ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <XCircle className="h-4 w-4 text-red-600" />}
                      Needs hosting setup
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedProject.needsMaintenance ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <XCircle className="h-4 w-4 text-red-600" />}
                      Needs maintenance
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-4">Project Status</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Status:</strong>
                      <Badge className={`ml-2 ${statusColors[selectedProject.status]} text-xs`}>
                        {selectedProject.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    <div>
                      <strong>Priority:</strong>
                      <Badge className={`ml-2 ${priorityColors[selectedProject.priority]} text-xs`}>
                        {selectedProject.priority}
                      </Badge>
                    </div>
                    <div><strong>Created:</strong> {new Date(selectedProject.createdAt).toLocaleString()}</div>
                    <div><strong>Updated:</strong> {new Date(selectedProject.updatedAt).toLocaleString()}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Project Modal */}
      <Dialog open={!!editingProject} onOpenChange={() => setEditingProject(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Project</DialogTitle>
          </DialogHeader>
          {editingProject && (
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <Select
                    value={editingProject.status}
                    onValueChange={(value: string) => 
                      setEditingProject({...editingProject, status: value as any})
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="in-review">In Review</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium">Priority</label>
                  <Select
                    value={editingProject.priority}
                    onValueChange={(value: string) => 
                      setEditingProject({...editingProject, priority: value as any})
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium">Assigned To</label>
                <Input
                  value={editingProject.assignedTo || ''}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                    setEditingProject({...editingProject, assignedTo: e.target.value})
                  }
                  placeholder="Assign to team member"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Estimated Cost ($)</label>
                <Input
                  type="number"
                  value={editingProject.estimatedCost || ''}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                    setEditingProject({...editingProject, estimatedCost: parseFloat(e.target.value) || undefined})
                  }
                  placeholder="Enter estimated cost"
                />
              </div>
              
              <div>
                <label className="text-sm font-medium">Notes</label>
                <Textarea
                  value={editingProject.notes || ''}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
                    setEditingProject({...editingProject, notes: e.target.value})
                  }
                  placeholder="Add internal notes..."
                  rows={3}
                />
              </div>
              
              <div className="flex gap-2 pt-4">
                <Button
                  onClick={() => updateProject(editingProject._id, editingProject)}
                  className="flex-1"
                >
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setEditingProject(null)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
