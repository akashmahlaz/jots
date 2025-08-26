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
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-100/40 to-cyan-100/40 dark:from-blue-900/20 dark:to-cyan-900/20",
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
    gradient: "from-violet-500 to-purple-500",
    bgGradient: "from-violet-100/40 to-purple-100/40 dark:from-violet-900/20 dark:to-purple-900/20",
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
    gradient: "from-emerald-500 to-green-500",
    bgGradient: "from-emerald-100/40 to-green-100/40 dark:from-emerald-900/20 dark:to-green-900/20",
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
    gradient: "from-rose-500 to-pink-500",
    bgGradient: "from-rose-100/40 to-pink-100/40 dark:from-rose-900/20 dark:to-pink-900/20",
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
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section className="relative py-20 lg:py-28 bg-background">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 opacity-20 dark:opacity-10">
        <div className="w-full h-full bg-[linear-gradient(90deg,rgba(120,120,120,0.15)_1px,transparent_1px),linear-gradient(rgba(120,120,120,0.15)_1px,transparent_1px)] dark:bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      <div className="container relative mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="max-w-7xl mx-auto"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <Badge className="bg-gradient-to-r from-violet-600 to-purple-600 text-white border-0 px-4 py-1 text-sm mb-4">
              Our Services
            </Badge>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Comprehensive Digital Solutions
              <span className="block text-2xl sm:text-3xl lg:text-4xl text-muted-foreground font-light mt-3">
                for Your Business Growth
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From web development to digital marketing, we provide end-to-end solutions 
              to help your business thrive in the digital landscape.
            </p>
          </motion.div>

          {/* Service Cards */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {services.map((service) => (
              <motion.div key={service.id} variants={itemVariants} whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                <Card
                  className={`relative h-full overflow-hidden border border-border shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl bg-gradient-to-br ${service.bgGradient}`}
                >
                  <CardContent className="relative p-8 h-full flex flex-col">
                    {/* Icon & Title */}
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className={`flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center text-white shadow-md`}
                      >
                        {service.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-foreground mb-2">{service.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                        Key Features
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="border-border text-foreground bg-background/50"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-t border-border">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-lg font-bold text-foreground">
                          <Star className="h-4 w-4 text-yellow-500" />
                          {service.rating}
                        </div>
                        <div className="text-xs text-muted-foreground">Rating</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-lg font-bold text-foreground">
                          <Users className="h-4 w-4 text-blue-500" />
                          {service.projects}
                        </div>
                        <div className="text-xs text-muted-foreground">Projects</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 text-lg font-bold text-foreground">
                          <Clock className="h-4 w-4 text-green-500" />
                          {service.deliveryTime}
                        </div>
                        <div className="text-xs text-muted-foreground">Timeline</div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-auto">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-2xl font-bold text-foreground">{service.price}</div>
                        <Badge className={`bg-gradient-to-r ${service.gradient} text-white border-0`}>
                          Popular
                        </Badge>
                      </div>
                      <Link href={service.href}>
                        <Button
                          className={`w-full bg-gradient-to-r ${service.gradient} hover:opacity-90 text-white font-semibold shadow-md transition-all group`}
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
          <motion.div variants={itemVariants} className="text-center mt-20">
            <div className="bg-card/60 backdrop-blur-lg rounded-2xl p-10 border border-border shadow-lg">
              <h3 className="text-2xl font-bold text-foreground mb-4">Need a Custom Solution?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Every business is unique. Let's discuss your specific requirements and create a tailored solution that
                perfectly fits your needs and budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-violet-600 to-purple-600 hover:opacity-90 text-white font-semibold shadow-md px-8"
                >
                  Schedule Free Consultation
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border text-foreground hover:bg-accent px-8"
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
