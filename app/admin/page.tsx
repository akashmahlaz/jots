"use client"

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  FolderKanban, 
  Users, 
  BarChart3, 
  Settings, 
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react'
import Link from 'next/link'

const adminModules = [
  {
    title: 'Project Management',
    description: 'View, edit, and manage all client project submissions',
    icon: FolderKanban,
    href: '/admin/projects',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-900/20'
  },
  {
    title: 'Team Management',
    description: 'Manage team members and assignments',
    icon: Users,
    href: '/admin/team',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-900/20',
    disabled: true
  },
  {
    title: 'Analytics',
    description: 'View project analytics and performance metrics',
    icon: BarChart3,
    href: '/admin/analytics',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-100 dark:bg-green-900/20',
    disabled: true
  },
  {
    title: 'Settings',
    description: 'Configure system settings and preferences',
    icon: Settings,
    href: '/admin/settings',
    color: 'text-orange-600 dark:text-orange-400',
    bgColor: 'bg-orange-100 dark:bg-orange-900/20',
    disabled: true
  }
]

const quickStats = [
  {
    title: 'Active Projects',
    value: '12',
    icon: Clock,
    color: 'text-blue-600',
    change: '+2 this week'
  },
  {
    title: 'Completed Projects',
    value: '48',
    icon: CheckCircle2,
    color: 'text-green-600',
    change: '+5 this month'
  },
  {
    title: 'Pending Review',
    value: '6',
    icon: AlertTriangle,
    color: 'text-orange-600',
    change: '2 urgent'
  }
]

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-zinc-50/30 to-neutral-100/50 dark:from-gray-900 dark:via-gray-800 dark:to-neutral-950/50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-zinc-600 dark:text-zinc-400">
              Welcome to the Jots Agency administrative portal
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            {quickStats.map((stat, index) => (
              <Card key={index} className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-1">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                        {stat.value}
                      </p>
                      <p className="text-sm text-zinc-500 dark:text-zinc-500 mt-1">
                        {stat.change}
                      </p>
                    </div>
                    <div className={`p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 ${stat.color}`}>
                      <stat.icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>

          {/* Admin Modules */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-6">
              Administrative Tools
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {adminModules.map((module, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Card className={`bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 transition-all duration-300 ${
                    module.disabled 
                      ? 'opacity-60 cursor-not-allowed' 
                      : 'hover:shadow-lg hover:scale-[1.02] cursor-pointer'
                  }`}>
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${module.bgColor}`}>
                          <module.icon className={`h-6 w-6 ${module.color}`} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg text-zinc-900 dark:text-zinc-100">
                            {module.title}
                            {module.disabled && (
                              <span className="text-xs text-zinc-500 ml-2 font-normal">
                                (Coming Soon)
                              </span>
                            )}
                          </CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
                        {module.description}
                      </p>
                      {module.disabled ? (
                        <Button variant="secondary" disabled className="w-full">
                          Coming Soon
                        </Button>
                      ) : (
                        <Button asChild className="w-full">
                          <Link href={module.href} className="flex items-center justify-center gap-2">
                            Access {module.title}
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild className="flex-1">
                    <Link href="/admin/projects">
                      View All Projects
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="flex-1">
                    <Link href="/admin/projects?status=new">
                      Review New Submissions
                    </Link>
                  </Button>
                  <Button variant="outline" asChild className="flex-1">
                    <Link href="/admin/projects?status=in-progress">
                      Active Projects
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
