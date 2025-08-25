"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { 
  Code2, 
  Smartphone, 
  Search, 
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Star,
  Users,
  Clock,
  Award
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const services = [
  {
    id: "web-development",
    title: "Web Development",
    icon: <Code2 className="h-8 w-8" />,
    description: "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
    features: [
      "Responsive Design",
      "E-commerce Solutions", 
      "CMS Development",
      "Web Applications"
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript"],
    price: "Starting from $2,999",
    deliveryTime: "2-4 weeks",
    rating: "4.9",
    projects: "250+",
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20",
    href: "/services/web-development"
  },
  {
    id: "app-development", 
    title: "App Development",
    icon: <Smartphone className="h-8 w-8" />,
    description: "Native and cross-platform mobile applications for iOS and Android with seamless user experiences.",
    features: [
      "iOS & Android Apps",
      "Cross-Platform Solutions",
      "App Store Optimization", 
      "Backend Integration"
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin"],
    price: "Starting from $4,999",
    deliveryTime: "3-6 weeks", 
    rating: "4.8",
    projects: "180+",
    gradient: "from-violet-500 to-purple-500",
    bgGradient: "from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20",
    href: "/services/app-development"
  },
  {
    id: "seo",
    title: "SEO Services", 
    icon: <Search className="h-8 w-8" />,
    description: "Comprehensive SEO strategies to improve your search rankings and drive organic traffic to your website.",
    features: [
      "Keyword Research",
      "On-Page Optimization",
      "Technical SEO",
      "Content Strategy"
    ],
    technologies: ["Google Analytics", "SEMrush", "Ahrefs", "Search Console"],
    price: "Starting from $1,499/month",
    deliveryTime: "3-6 months",
    rating: "4.9", 
    projects: "320+",
    gradient: "from-emerald-500 to-green-500",
    bgGradient: "from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20",
    href: "/services/seo"
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: <TrendingUp className="h-8 w-8" />,
    description: "Full-service digital marketing solutions including social media, PPC, email marketing, and brand strategy.",
    features: [
      "Social Media Marketing", 
      "PPC Advertising",
      "Email Marketing",
      "Brand Strategy"
    ],
    technologies: ["Google Ads", "Facebook Ads", "Mailchimp", "HubSpot"],
    price: "Starting from $2,499/month",
    deliveryTime: "1-3 months",
    rating: "4.8",
    projects: "400+", 
    gradient: "from-rose-500 to-pink-500",
    bgGradient: "from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20",
    href: "/services/digital-marketing"
  }
]

export function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
    },
  }

  return (
    <section className="relative py-16 lg:py-24 bg-gradient-to-br from-gray-50 via-zinc-50/50 to-neutral-100/30 dark:from-gray-900 dark:via-gray-800/50 dark:to-neutral-950/30">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        <div className="w-full h-full bg-[linear-gradient(90deg,rgba(113,113,122,0.2)_1px,transparent_1px),linear-gradient(rgba(113,113,122,0.2)_1px,transparent_1px)] dark:bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>
      
      <div className="container relative mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <Badge className="bg-gradient-to-r from-violet-600 to-purple-600 text-white border-0 px-4 py-1 text-sm mb-4">
              Our Services
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
              Comprehensive Digital Solutions
              <span className="block text-2xl sm:text-3xl lg:text-4xl text-zinc-600 dark:text-zinc-400 font-light mt-2">
                for Your Business Growth
              </span>
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              From web development to digital marketing, we provide end-to-end solutions 
              to help your business thrive in the digital landscape.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={`relative h-full overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br ${service.bgGradient}`}>
                  {/* Gradient Border */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 hover:opacity-100 transition-opacity duration-300`}>
                    <div className="absolute inset-[2px] rounded-lg bg-white dark:bg-zinc-900"></div>
                  </div>
                  
                  <CardContent className="relative p-8 h-full flex flex-col">
                    {/* Service Icon & Title */}
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center text-white shadow-lg`}>
                        {service.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mb-3 uppercase tracking-wide">
                        Key Features
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                            <span className="text-sm text-zinc-700 dark:text-zinc-300">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 mb-3 uppercase tracking-wide">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, idx) => (
                          <Badge 
                            key={idx} 
                            variant="outline" 
                            className="border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 bg-white/50 dark:bg-zinc-800/50"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Stats & Info */}
                    <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-t border-zinc-200 dark:border-zinc-700">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                          <Star className="h-4 w-4 text-yellow-500" />
                          {service.rating}
                        </div>
                        <div className="text-xs text-zinc-600 dark:text-zinc-400">Rating</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                          <Users className="h-4 w-4 text-blue-500" />
                          {service.projects}
                        </div>
                        <div className="text-xs text-zinc-600 dark:text-zinc-400">Projects</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                          <Clock className="h-4 w-4 text-green-500" />
                          {service.deliveryTime}
                        </div>
                        <div className="text-xs text-zinc-600 dark:text-zinc-400">Timeline</div>
                      </div>
                    </div>

                    {/* Pricing & CTA */}
                    <div className="mt-auto">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                            {service.price}
                          </div>
                        </div>
                        <Badge className={`bg-gradient-to-r ${service.gradient} text-white border-0`}>
                          Popular
                        </Badge>
                      </div>
                      
                      <Link href={service.href}>
                        <Button 
                          className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white font-semibold shadow-lg transition-all group`}
                        >
                          Learn More & Get Started
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <div className="bg-white/60 dark:bg-zinc-800/60 backdrop-blur-lg rounded-2xl p-8 border border-zinc-200/50 dark:border-zinc-700/50">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Need a Custom Solution?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto">
                Every business is unique. Let's discuss your specific requirements and create a 
                tailored solution that perfectly fits your needs and budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold shadow-lg px-8"
                >
                  Schedule Free Consultation
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-8"
                >
                  View All Services
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
