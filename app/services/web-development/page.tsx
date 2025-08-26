"use client"

import { motion } from "framer-motion"
import { 
  Code2, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Globe, 
  Smartphone, 
  Search, 
  Shield,
  Clock,
  Users,
  Award,
  Star,
  DollarSign,
  Calendar,
  Layers,
  Server,
  Database,
  Palette,
  Rocket,
  Heart,
  Monitor,
  TabletSmartphone,
  Phone
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"

const pricingPlans = [
  {
    name: "Starter Website",
    price: "$200 - $400",
    timeline: "5-7 days",
    features: [
      "Up to 5 pages",
      "Mobile responsive design",
      "Basic SEO optimization",
      "Contact form integration",
      "1 month free support",
      "Free domain setup"
    ],
    popular: false,
    gradient: "from-blue-500 to-blue-600"
  },
  {
    name: "Business Website",
    price: "$400 - $700",
    timeline: "1-2 weeks",
    features: [
      "Up to 10 pages",
      "Advanced responsive design",
      "CMS integration",
      "E-commerce ready",
      "Advanced SEO",
      "Analytics setup",
      "3 months free support",
      "Free hosting setup"
    ],
    popular: true,
    gradient: "from-violet-500 to-purple-600"
  },
  {
    name: "Enterprise Solution",
    price: "$700 - $1,000",
    timeline: "2-3 weeks",
    features: [
      "Unlimited pages",
      "Custom design & animations",
      "Full e-commerce platform",
      "Advanced integrations",
      "Multi-language support",
      "Performance optimization",
      "6 months free support",
      "Priority support",
      "Free maintenance"
    ],
    popular: false,
    gradient: "from-emerald-500 to-green-600"
  }
]

const services = [
  {
    title: "Custom Web Design",
    description: "Unique, brand-focused designs tailored to your business needs",
    icon: <Palette className="h-6 w-6" />
  },
  {
    title: "Responsive Development",
    description: "Perfect viewing experience across all devices and screen sizes",
    icon: <TabletSmartphone className="h-6 w-6" />
  },
  {
    title: "E-commerce Solutions",
    description: "Full-featured online stores with secure payment processing",
    icon: <DollarSign className="h-6 w-6" />
  },
  {
    title: "CMS Integration",
    description: "Easy-to-use content management for non-technical users",
    icon: <Layers className="h-6 w-6" />
  },
  {
    title: "Performance Optimization",
    description: "Lightning-fast loading speeds and smooth user experience",
    icon: <Rocket className="h-6 w-6" />
  },
  {
    title: "SEO Foundation",
    description: "Search engine optimized structure and content strategy",
    icon: <Search className="h-6 w-6" />
  }
]

const technologies = [
  { name: "React", icon: "⚛️", description: "Modern JavaScript framework" },
  { name: "Next.js", icon: "▲", description: "Full-stack React framework" },
  { name: "TypeScript", icon: "📘", description: "Type-safe development" },
  { name: "Tailwind CSS", icon: "💨", description: "Utility-first styling" },
  { name: "Node.js", icon: "🟢", description: "Server-side JavaScript" },
  { name: "MongoDB", icon: "🍃", description: "NoSQL database" },
  { name: "WordPress", icon: "🌐", description: "Popular CMS platform" },
  { name: "Shopify", icon: "🛒", description: "E-commerce platform" }
]

const processSteps = [
  {
    step: "01",
    title: "Discovery & Planning",
    description: "We understand your goals, target audience, and technical requirements",
    icon: <Users className="h-8 w-8" />
  },
  {
    step: "02",
    title: "Design & Prototyping",
    description: "Create wireframes and visual designs that align with your brand",
    icon: <Palette className="h-8 w-8" />
  },
  {
    step: "03",
    title: "Development & Testing",
    description: "Build your website with clean code and thorough quality testing",
    icon: <Code2 className="h-8 w-8" />
  },
  {
    step: "04",
    title: "Launch & Support",
    description: "Deploy your site and provide ongoing maintenance and support",
    icon: <Rocket className="h-8 w-8" />
  }
]

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    content: "Exceptional work! Our new website increased conversions by 40% within the first month.",
    rating: 5
  },
  {
    name: "Mike Chen",
    role: "Marketing Director",
    content: "Professional, responsive, and delivered exactly what we needed. Highly recommended!",
    rating: 5
  },
  {
    name: "Emily Davis",
    role: "Small Business Owner",
    content: "The team transformed our online presence. Great communication throughout the project.",
    rating: 5
  }
]

export default function WebDevelopmentPage() {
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
            <Badge className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-0 px-6 py-2 text-sm mb-6">
              <Code2 className="mr-2 h-4 w-4" />
              Professional Web Development
            </Badge>
            <h1 className="text-5xl lg:text-7xl font-bold text-zinc-900 dark:text-zinc-100 mb-8">
              Build Your Digital
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600">
                Success Story
              </span>
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-4xl mx-auto leading-relaxed mb-10">
              Transform your business with custom websites that combine stunning design, cutting-edge technology, 
              and exceptional user experiences. From $200 to $1,000 - we deliver results that matter.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <Link href="/start-project">
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold px-10 py-4 text-lg shadow-xl">
                  Start Your Project
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="tel:+6421121764">
                <Button size="lg" variant="outline" className="px-10 py-4 text-lg border-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <Phone className="mr-2 h-5 w-5" />
                  Free Consultation
                </Button>
              </Link>
            </div>

            <Alert className="max-w-2xl mx-auto border-emerald-200 dark:border-emerald-800 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
              <Zap className="h-5 w-5 text-emerald-600" />
              <AlertDescription className="text-emerald-800 dark:text-emerald-200 text-lg">
                <strong>Limited Time:</strong> Free domain, mockup design in 1 hour & 24/7 support included!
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
                Transparent Pricing
              </h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
                Choose the perfect plan for your needs. All packages include responsive design, SEO optimization, and ongoing support.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {pricingPlans.map((plan, index) => (
                <Card key={plan.name} className={`relative overflow-hidden bg-white/95 dark:bg-zinc-900/95 backdrop-blur-lg border-2 transition-all hover:shadow-2xl hover:scale-105 ${
                  plan.popular ? 'border-violet-500 shadow-xl shadow-violet-500/20' : 'border-zinc-200/60 dark:border-zinc-700/60'
                }`}>
                  {plan.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-violet-500 to-purple-600 text-white text-center py-2 text-sm font-semibold">
                      Most Popular
                    </div>
                  )}
                  <CardHeader className={plan.popular ? 'pt-12' : 'pt-6'}>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.gradient} flex items-center justify-center mx-auto mb-4`}>
                      <Globe className="h-8 w-8 text-white" />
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
                          <span className="text-zinc-700 dark:text-zinc-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="pt-6">
                      <Link href="/start-project">
                        <Button 
                          className={`w-full font-semibold ${
                            plan.popular 
                              ? 'bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white' 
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

          {/* Services Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                What's Included
              </h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-400">
                Comprehensive web development services to bring your vision to life
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={service.title} className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 hover:shadow-lg transition-all hover:scale-105">
                  <CardContent className="p-8">
                    <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 text-white">
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">{service.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Process Steps */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Our Development Process
              </h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-400">
                A proven methodology that ensures your project's success
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <Card key={step.step} className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 text-center hover:shadow-lg transition-all">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white">
                      {step.icon}
                    </div>
                    <div className="text-3xl font-bold text-violet-600 mb-2">{step.step}</div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-3">{step.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Technologies */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Cutting-Edge Technologies
              </h2>
              <p className="text-xl text-zinc-600 dark:text-zinc-400">
                We use the latest tools and frameworks to build modern, scalable websites
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
              {technologies.map((tech) => (
                <Card key={tech.name} className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 hover:shadow-lg transition-all hover:scale-110">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">{tech.icon}</div>
                    <h3 className="font-bold text-zinc-900 dark:text-zinc-100 mb-1 text-sm">{tech.name}</h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">{tech.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Testimonials */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                What Our Clients Say
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60">
                  <CardContent className="p-8">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-zinc-700 dark:text-zinc-300 mb-6 italic">
                      "{testimonial.content}"
                    </blockquote>
                    <div>
                      <div className="font-bold text-zinc-900 dark:text-zinc-100">{testimonial.name}</div>
                      <div className="text-sm text-zinc-600 dark:text-zinc-400">{testimonial.role}</div>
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
            transition={{ delay: 1.2 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 border-0 text-white overflow-hidden relative">
              <div className="absolute inset-0 bg-black/10"></div>
              <CardContent className="relative p-16">
                <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
                  <Heart className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-5xl font-bold mb-6">Ready to Transform Your Business?</h2>
                <p className="text-2xl mb-10 opacity-90 max-w-3xl mx-auto leading-relaxed">
                  Join hundreds of satisfied clients who've grown their business with our professional web development services.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <Link href="/start-project">
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-12 py-4 text-xl shadow-xl">
                      Start Your Project Now
                      <ArrowRight className="ml-3 h-6 w-6" />
                    </Button>
                  </Link>
                  <Link href="tel:+6421121764">
                    <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-12 py-4 text-xl">
                      <Phone className="mr-3 h-6 w-6" />
                      Call Us Today
                    </Button>
                  </Link>
                </div>
                <div className="mt-8 text-lg opacity-80">
                  💎 Free consultation • ⚡ 1-hour mockup • 🔒 100% satisfaction guarantee
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
