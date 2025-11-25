import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/db'
import { ProjectSubmission } from '@/lib/models/Project'
import { sendProjectNotification, sendClientConfirmation } from '@/lib/email'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const { name, email, projectType, services, budget, timeline, description } = body
    
    if (!name || !email || !projectType || !services || !budget || !timeline || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const client = await clientPromise
    const db = client.db('punjab_tech')
    
    // Create project submission object
    const projectSubmission: ProjectSubmission = {
      name: body.name,
      email: body.email,
      phone: body.phone || undefined,
      company: body.company || undefined,
      projectType: body.projectType,
      services: body.services,
      budget: body.budget,
      timeline: body.timeline,
      description: body.description,
      requirements: body.requirements || undefined,
      hasContent: body.hasContent || false,
      needsHosting: body.needsHosting || false,
      needsMaintenance: body.needsMaintenance || false,
      referralSource: body.referralSource || undefined,
      status: 'new',
      priority: 'medium',
      assignedTo: undefined,
      notes: undefined,
      estimatedCost: undefined,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    // Insert into MongoDB
    const result = await db.collection('projects').insertOne(projectSubmission)
    
    if (!result.insertedId) {
      throw new Error('Failed to save project submission')
    }

    // Send email notifications
    try {
      await Promise.all([
        sendProjectNotification({...projectSubmission, _id: result.insertedId}),
        sendClientConfirmation(projectSubmission)
      ])
      console.log('Email notifications sent successfully')
    } catch (emailError) {
      console.error('Email notification failed:', emailError)
      // Don't fail the entire request if email fails
    }

    return NextResponse.json(
      { 
        message: 'Project submitted successfully',
        id: result.insertedId,
        success: true
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Project submission error:', error)
    return NextResponse.json(
      { error: 'Failed to submit project', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    const page = parseInt(searchParams.get('page') || '1')
    const status = searchParams.get('status')
    const search = searchParams.get('search')
    
    const client = await clientPromise
    const db = client.db('punjab_tech')
    
    // Build query
    const query: any = {}
    
    if (status && status !== 'all') {
      query.status = status
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { projectType: { $regex: search, $options: 'i' } }
      ]
    }
    
    // Get projects with pagination
    const projects = await db.collection('projects')
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit)
      .toArray()
    
    // Get total count
    const total = await db.collection('projects').countDocuments(query)
    
    // Get status counts (for all projects, not filtered)
    const statusCounts = await db.collection('projects').aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]).toArray()
    
    const totalProjects = await db.collection('projects').countDocuments({})
    
    const stats = {
      total: totalProjects,
      new: statusCounts.find(s => s._id === 'new')?.count || 0,
      inReview: statusCounts.find(s => s._id === 'in-review')?.count || 0,
      approved: statusCounts.find(s => s._id === 'approved')?.count || 0,
      inProgress: statusCounts.find(s => s._id === 'in-progress')?.count || 0,
      completed: statusCounts.find(s => s._id === 'completed')?.count || 0,
      cancelled: statusCounts.find(s => s._id === 'cancelled')?.count || 0,
    }
    
    return NextResponse.json({
      projects: projects.map(project => ({
        ...project,
        _id: project._id.toString()
      })),
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        limit,
        totalItems: total
      },
      stats
    })

  } catch (error) {
    console.error('Failed to fetch projects:', error)
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}
