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
  Clock
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Data is kept clean, without styling-specific properties like gradients
const services = [
  {
    id: "web-development",
    title: "Web Development",
    icon: <Code2 className="h-8 w-8" />,
    description:
      "Custom websites and web applications built with modern technologies for optimal performance and user experience.",
    features: ["Responsive Design", "E-commerce Solutions", "CMS Development", "Web Applications"],
    technologies: ["React", "Next.js", "Node.js", "TypeScript"],
    price: "Starting from $100",
    deliveryTime: "2-4 weeks",
    rating: "4.9",
    projects: "250+",
    href: "/services/web-development",
  },
  {
    id: "app-development",
    title: "App Development",
    icon: <Smartphone className="h-8 w-8" />,
    description:
      "Native and cross-platform mobile applications for iOS and Android with seamless user experiences.",
    features: ["iOS & Android Apps", "Cross-Platform Solutions", "App Store Optimization", "Backend Integration"],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin"],
    price: "Starting from $650",
    deliveryTime: "3-6 weeks",
    rating: "4.8",
    projects: "180+",
    href: "/services/app-development",
  },
  {
    id: "seo",
    title: "SEO Services",
    icon: <Search className="h-8 w-8" />,
    description:
      "Comprehensive SEO strategies to improve your search rankings and drive organic traffic to your website.",
    features: ["Keyword Research", "On-Page Optimization", "Technical SEO", "Content Strategy"],
    technologies: ["Google Analytics", "SEMrush", "Ahrefs", "Search Console"],
    price: "Starting from $150/month",
    deliveryTime: "3-6 months",
    rating: "4.9",
    projects: "320+",
    href: "/services/seo",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: <TrendingUp className="h-8 w-8" />,
    description:
      "Full-service digital marketing solutions including social media, PPC, email marketing, and brand strategy.",
    features: ["Social Media Marketing", "PPC Advertising", "Email Marketing", "Brand Strategy"],
    technologies: ["Google Ads", "Facebook Ads", "Mailchimp", "HubSpot"],
    price: "Starting from $15/month",
    deliveryTime: "1-3 months",
    rating: "4.8",
    projects: "400+",
    href: "/services/digital-marketing",
  },
]

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  }

  return (
    <section className="relative py-16 lg:py-24 bg-background overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10">
        <div className="w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      </div>

      <div className="container relative mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-12 lg:mb-16">
            <Badge variant="default" className="px-4 bg-gradient-to-r from-purple-500 to-red-600 py-1 text-sm mb-4">
              Our Services
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight">
              Driving Your Digital Success
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
              We deliver expert solutions across the digital spectrum to help your business achieve its goals and stand out from the competition.
            </p>
          </motion.div>

          {/* Services Grid (Desktop) */}
          <motion.div variants={itemVariants} className="hidden lg:grid lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <motion.div key={service.id} variants={itemVariants} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
                <Card className="h-full bg-card/60 dark:bg-card/40 backdrop-blur-sm border-border/50 hover:border-primary transition-colors duration-300 shadow-lg">
                  <CardContent className="p-6 h-full flex flex-col">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0 bg-gradient-to-r from-purple-500 to-red-600 w-14 h-14 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-md">
                        {service.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl  font-bold text-foreground">{service.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                      </div>
                    </div>
                    
                    <div className="my-4 pt-4 border-t border-border/50">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Key Features</h4>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="my-4 pt-4 border-t border-border/50">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Core Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs ">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto pt-6 flex items-center justify-between">
                      <span className="text-lg font-bold text-foreground">{service.price}</span>
                      <Link href={service.href} passHref>
                        <Button className="group">
                          View Details
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Services Horizontal Scroll (Mobile) */}
          <motion.div variants={itemVariants} className="lg:hidden">
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4">
              {services.map((service) => (
                <div key={service.id} className="flex-shrink-0 w-[85%] sm:w-[70%] snap-start">
                  <Card className="h-full bg-card/60 dark:bg-card/40 backdrop-blur-sm border-border/50 shadow-lg">
                    <CardContent className="p-5 h-full flex flex-col">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="flex-shrink-0 bg-gradient-to-r from-purple-500 to-red-600 w-12 h-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center shadow-md">
                          {service.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground">{service.title}</h3>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{service.description}</p>
                      
                      <div className="grid grid-cols-3 gap-2 my-4 py-4 border-y border-border/50 text-center">
                        <div>
                          <p className="font-bold text-foreground text-sm flex items-center justify-center gap-1"><Star className="h-4 w-4 text-yellow-400"/> {service.rating}</p>
                          <p className="text-xs text-muted-foreground">Rating</p>
                        </div>
                        <div>
                          <p className="font-bold text-foreground text-sm flex items-center justify-center gap-1"><Users className="h-4 w-4 text-blue-400"/> {service.projects}</p>
                          <p className="text-xs text-muted-foreground">Projects</p>
                        </div>
                        <div>
                          <p className="font-bold text-foreground text-sm flex items-center justify-center gap-1"><Clock className="h-4 w-4 text-green-400"/> {service.deliveryTime}</p>
                          <p className="text-xs text-muted-foreground">Timeline</p>
                        </div>
                      </div>

                      <div className="mt-auto flex flex-col items-start gap-3">
                         <span className="text-base font-bold text-foreground">{service.price}</span>
                         <Link href={service.href} passHref className="w-full">
                           <Button className="w-full group">
                              View Details
                             <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                           </Button>
                         </Link>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  )
}
