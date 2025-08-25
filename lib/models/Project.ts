import { ObjectId } from "mongodb"

export interface ProjectSubmission {
  _id?: ObjectId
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
  createdAt: Date
  updatedAt: Date
}

export interface ProjectStats {
  total: number
  new: number
  inReview: number
  approved: number
  inProgress: number
  completed: number
  cancelled: number
}
