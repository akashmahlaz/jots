"use client"

import { motion } from "framer-motion"
import { 
  Smartphone, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Monitor, 
  Tablet, 
  Download, 
  Cloud,
  Shield,
  Users,
  Star,
  DollarSign,
  Calendar,
  Layers,
  Database,
  Cpu,
  Rocket,
  Heart,
  Phone,
  Code,
  Globe
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

const pricingPlans = [
  {
    name: "Starter App",
    price: "$800 - $1,000",
    timeline: "2-3 weeks",
    features: [
      "iOS & Android compatible",
      "Up to 8 screens",
      "Basic functionality",
      "SQLite local database",
      "Push notifications",
      "App store submission",
      "2 months free support",
      "Source code included"
    ],
    popular: false,
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    name: "Business App",
    price: "$1,000 - $1,300",
    timeline: "3-4 weeks",
    features: [
      "Cross-platform development",
      "Up to 15 screens",
      "Advanced UI/UX design",
      "Cloud database integration",
      "Real-time updates",
      "User authentication",
      "Analytics integration",
      "API integrations",
      "4 months free support",
      "Priority app store review"
    ],
    popular: true,
    gradient: "from-violet-500 to-purple-600"
  },
  {
    name: "Enterprise Solution",
    price: "$1,300 - $1,500",
    timeline: "4-6 weeks",
    features: [
      "Native iOS & Android",
      "Unlimited screens",
      "Custom animations",
      "Advanced backend",
      "Multi-user support",
      "Admin panel included",
      "Third-party integrations",
      "Offline functionality",
      "Performance optimization",
      "6 months free support",
      "Dedicated project manager",
      "Post-launch maintenance"
    ],
    popular: false,
    gradient: "from-emerald-500 to-green-600"
  }
]

const appTypes = [
  {
    title: "Business Apps",
    description: "Streamline operations and boost productivity with custom business solutions",
    icon: <Cpu className="h-6 w-6" />,
    examples: ["CRM Systems", "Inventory Management", "Employee Portals", "Task Management"]
  },
  {
    title: "E-commerce Apps",
    description: "Sell your products with feature-rich mobile shopping experiences",
    icon: <DollarSign className="h-6 w-6" />,
    examples: ["Online Stores", "Marketplace Apps", "Payment Integration", "Order Tracking"]
  },
  {
    title: "Social Apps",
    description: "Connect communities with engaging social media and communication platforms",
    icon: <Users className="h-6 w-6" />,
    examples: ["Social Networks", "Chat Apps", "Forums", "Dating Apps"]
  },
  {
    title: "Utility Apps",
    description: "Solve everyday problems with practical and user-friendly applications",
    icon: <Shield className="h-6 w-6" />,
    examples: ["Calculators", "Weather Apps", "File Managers", "Productivity Tools"]
  },
  {
    title: "Entertainment Apps",
    description: "Engage users with games, media streaming, and interactive content",
    icon: <Monitor className="h-6 w-6" />,
    examples: ["Mobile Games", "Video Streaming", "Music Apps", "Educational Games"]
  },
  {
    title: "Health & Fitness",
    description: "Promote wellness with health tracking and fitness motivation apps",
    icon: <Heart className="h-6 w-6" />,
    examples: ["Fitness Trackers", "Diet Apps", "Medical Records", "Workout Planners"]
  }
]

const technologies = [
  { name: "React Native", icon: "⚛️", description: "Cross-platform framework" },
  { name: "Flutter", icon: "🎯", description: "Google's UI toolkit" },
  { name: "Swift", icon: "🍎", description: "Native iOS development" },
  { name: "Kotlin", icon: "🤖", description: "Native Android development" },
  { name: "Firebase", icon: "🔥", description: "Backend as a service" },
  { name: "MongoDB", icon: "🍃", description: "NoSQL database" },
  { name: "AWS", icon: "☁️", description: "Cloud infrastructure" },
  { name: "Node.js", icon: "🟢", description: "Server-side runtime" }
]

const processSteps = [
  {
    step: "01",
    title: "App Strategy & Planning",
    description: "Define your app's purpose, target audience, and key features for maximum impact",
    icon: <Layers className="h-8 w-8" />
  },
  {
    step: "02",
    title: "UI/UX Design",
    description: "Create intuitive and beautiful interfaces that users love to interact with",
    icon: <Monitor className="h-8 w-8" />
  },
  {
    step: "03",
    title: "Development & Testing",
    description: "Build your app with clean code and rigorous testing across all devices",
    icon: <Code className="h-8 w-8" />
  },
  {
    step: "04",
    title: "Launch & Support",
    description: "Deploy to app stores and provide ongoing maintenance and updates",
    icon: <Rocket className="h-8 w-8" />
  }
]

const features = [
  {
    title: "Cross-Platform Development",
    description: "One codebase for both iOS and Android, reducing cost and development time",
    icon: <Globe className="h-6 w-6" />
  },
  {
    title: "Native Performance",
    description: "Optimized performance that feels natural on each platform",
    icon: <Zap className="h-6 w-6" />
  },
  {
    title: "Cloud Integration",
    description: "Seamless cloud storage and real-time data synchronization",
    icon: <Cloud className="h-6 w-6" />
  },
  {
    title: "Push Notifications",
    description: "Keep users engaged with timely and relevant notifications",
    icon: <Shield className="h-6 w-6" />
  },
  {
    title: "Offline Functionality",
    description: "Apps that work even without an internet connection",
    icon: <Download className="h-6 w-6" />
  },
  {
    title: "App Store Optimization",
    description: "Complete app store submission and optimization for better visibility",
    icon: <Star className="h-6 w-6" />
  }
]

const testimonials = [
  {
    name: "Jennifer Wilson",
    role: "Startup Founder",
    content: "Our app got 10K+ downloads in the first month. The team delivered exactly what we envisioned.",
    rating: 5,
    appType: "Fitness Tracking App"
  },
  {
    name: "David Rodriguez",
    role: "Restaurant Owner",
    content: "The food delivery app increased our online orders by 200%. Fantastic work!",
    rating: 5,
    appType: "Food Delivery App"
  },
  {
    name: "Lisa Chen",
    role: "E-commerce Manager",
    content: "Professional development and excellent communication. Our shopping app is performing amazingly.",
    rating: 5,
    appType: "E-commerce App"
  }
]

export default function AppDevelopmentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-zinc-50/30 to-neutral-100/50 dark:from-gray-900 dark:via-gray-800 dark:to-neutral-950/50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        <div className="w-full h-full bg-[linear-gradient(90deg,rgba(113,113,122,0.2)_1px,transparent_1px),linear-gradient(rgba(113,113,122,0.2)_1px,transparent_1px)] dark:bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      <div className="container relative mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          
          {/* Hero Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <Badge className="bg-gradient-to-r from-cyan-600 to-purple-600 text-white border-0 px-6 py-2 text-sm mb-6">
              <Smartphone className="mr-2 h-4 w-4" />
              Professional App Development
            </Badge>
            <h1 className="text-5xl lg:text-7xl font-bold text-zinc-900 dark:text-zinc-100 mb-8">
              Turn Your Ideas Into
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-purple-600 to-violet-600">
                Powerful Mobile Apps
              </span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-4xl mx-auto leading-relaxed mb-10">
              Create stunning iOS and Android applications that engage users and drive business growth. 
              From $800 to $1,500 - professional app development that delivers results.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <Link href="/start-project">
                <Button size="lg" className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700 text-white font-semibold px-10 py-4 text-lg shadow-xl">
                  Start Your App Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="tel:+6421121764">
                <Button size="lg" variant="outline" className="px-10 py-4 text-lg border-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <Phone className="mr-2 h-5 w-5" />
                  Free App Consultation
                </Button>
              </Link>
            </div>

            <Alert className="max-w-2xl mx-auto border-emerald-200 dark:border-emerald-800 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
              <Zap className="h-5 w-5 text-emerald-600" />
              <AlertDescription className="text-emerald-800 dark:text-emerald-200 text-lg">
                <strong>Special Offer:</strong> Free app mockup, app store submission & 24/7 support included!
              </AlertDescription>
            </Alert>
          </motion.div>

          {/* Pricing Plans */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                App Development Packages
              </h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
                Choose the perfect package for your app idea. All plans include iOS & Android development, app store submission, and ongoing support.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <Card key={plan.name} className={`relative overflow-hidden bg-white/95 dark:bg-zinc-900/95 backdrop-blur-lg border-2 transition-all hover:shadow-2xl hover:scale-105 ${
                  plan.popular ? 'border-purple-500 shadow-xl shadow-purple-500/20' : 'border-zinc-200/60 dark:border-zinc-700/60'
                }`}>
                  {plan.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-purple-500 to-violet-600 text-white text-center py-2 text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  <CardHeader className={plan.popular ? 'pt-12' : 'pt-6'}>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center mx-auto mb-4`}>
                      <Smartphone className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl text-center text-zinc-900 dark:text-zinc-100">
                      {plan.name}
                    </CardTitle>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                        {plan.price}
                      </div>
                      <div className="flex items-center justify-center gap-2 text-zinc-600 dark:text-zinc-400">
                        <Calendar className="h-4 w-4" />
                        <span>{plan.timeline}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                          <span className="text-zinc-700 dark:text-zinc-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-6">
                      <Link href="/start-project">
                        <Button 
                          className={`w-full font-semibold ${
                            plan.popular 
                              ? 'bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white' 
                              : 'bg-gradient-to-r from-zinc-900 to-zinc-700 hover:from-zinc-800 hover:to-zinc-600 text-white dark:from-zinc-100 dark:to-zinc-200 dark:text-zinc-900 dark:hover:from-zinc-200 dark:hover:to-zinc-300'
                          }`}
                        >
                          Get Started
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-cyan-600 via-purple-600 to-violet-600 border-0 text-white overflow-hidden relative">
              <div className="absolute inset-0 bg-black/10"></div>
              <CardContent className="relative p-16">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
                  <Smartphone className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-5xl font-bold mb-6">Ready to Launch Your App?</h2>
                <p className="text-2xl mb-10 opacity-90 max-w-3xl mx-auto leading-relaxed">
                  Turn your app idea into reality with our expert development team. Join thousands of successful app entrepreneurs.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link href="/start-project">
                    <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-12 py-4 text-xl shadow-xl">
                      Start Your App Now
                      <ArrowRight className="ml-3 h-6 w-6" />
                    </Button>
                  </Link>
                  <Link href="tel:+6421121764">
                    <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-purple-600 px-12 py-4 text-xl">
                      <Phone className="mr-3 h-6 w-6" />
                      Schedule Call
                    </Button>
                  </Link>
                </div>
                <div className="mt-8 text-lg opacity-80">
                  📱 Free app consultation • 🎨 Custom mockup • 🚀 App store submission included
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
