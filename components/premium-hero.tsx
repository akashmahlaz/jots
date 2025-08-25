"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import { motion, useScroll, useTransform, easeInOut } from "framer-motion"
import {
  ArrowRight,
  Stars,
  Clock,
  Shield,
  Zap,
  Users,
  Award,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Code,
  BarChart3,
  Monitor,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

const portfolioWebsites = [
  {
    id: 1,
    title: "Enterprise SaaS Platform",
    category: "Enterprise Software",
    image: "/modern-enterprise-dashboard-with-analytics-charts-.png",
    results: "+340% Revenue",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    description: "Scalable enterprise solution with advanced analytics",
    metrics: { users: "50K+", uptime: "99.99%", performance: "A+" },
  },
  {
    id: 2,
    title: "Financial Trading Platform",
    category: "Fintech",
    image: "/sophisticated-financial-trading-interface-with-rea.png",
    results: "$2.5M ARR",
    tech: ["React", "Node.js", "Redis"],
    description: "Real-time trading platform with AI-powered insights",
    metrics: { transactions: "1M+", latency: "<50ms", security: "SOC2" },
  },
  {
    id: 3,
    title: "Healthcare Management System",
    category: "Healthcare",
    image: "/clean-medical-dashboard-with-patient-data-and-heal.png",
    results: "500K Patients",
    tech: ["Vue.js", "Python", "MongoDB"],
    description: "HIPAA-compliant patient management system",
    metrics: { facilities: "200+", compliance: "100%", satisfaction: "4.9/5" },
  },
  {
    id: 4,
    title: "E-commerce Marketplace",
    category: "E-commerce",
    image: "/premium-e-commerce-platform-with-product-listings-.png",
    results: "+280% Sales",
    tech: ["Shopify Plus", "React", "AWS"],
    description: "Multi-vendor marketplace with AI recommendations",
    metrics: { vendors: "10K+", orders: "2M+", conversion: "8.5%" },
  },
  {
    id: 5,
    title: "Real Estate CRM",
    category: "PropTech",
    image: "/professional-real-estate-crm-interface-with-proper.png",
    results: "+450% Leads",
    tech: ["Angular", "Express", "PostgreSQL"],
    description: "Comprehensive CRM with virtual tour integration",
    metrics: { properties: "100K+", agents: "5K+", deals: "$500M+" },
  },
]

const testimonials = [
  {
    name: "Alexandra Chen",
    role: "CTO, TechCorp Enterprise",
    company: "Fortune 500",
    image: "/professional-business-woman-headshot.png",
    text: "Delivered our digital transformation ahead of schedule. ROI exceeded 400% in the first quarter.",
    rating: 5,
  },
  {
    name: "Michael Rodriguez",
    role: "VP of Engineering, ScaleUp",
    company: "Series B Startup",
    image: "/professional-businessman-headshot.png",
    text: "Their technical expertise and execution speed are unmatched. Platform handles 10M+ requests daily.",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "Chief Digital Officer",
    company: "Global Bank",
    image: "/professional-business-woman-headshot.png",
    text: "Security-first approach with enterprise-grade scalability. Exactly what we needed.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Head of Product, InnovateLab",
    company: "Y Combinator",
    image: "/professional-businessman-headshot.png",
    text: "From MVP to IPO-ready platform in 8 months. Exceptional quality and reliability.",
    rating: 5,
  },
]

const valuePropositions = [
  {
    icon: <Shield className="h-5 w-5" />,
    title: "Enterprise Security",
    desc: "SOC2, HIPAA, GDPR compliant",
    highlight: true,
  },
  {
    icon: <Zap className="h-5 w-5" />,
    title: "99.99% Uptime SLA",
    desc: "Mission-critical reliability",
    highlight: true,
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: "Dedicated Team",
    desc: "Senior engineers & architects",
    highlight: true,
  },
]

export function PremiumHero() {
  const [email, setEmail] = useState("")
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [showDialog, setShowDialog] = useState(false)
  const [progress] = useState(94)

  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, -50])
  const y2 = useTransform(scrollY, [0, 300], [0, -100])
  const opacity = useTransform(scrollY, [0, 300], [1, 0.8])

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    if (!isPlaying) return

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % portfolioWebsites.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isPlaying])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easeInOut },
    },
  }

  return (
    <TooltipProvider>
      <section className="relative min-h-screen bg-background overflow-hidden">
        <motion.div style={{ y: y2, opacity }} className="absolute inset-0">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/30 to-card/50" />

          {/* Geometric pattern overlay */}
          <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
            <div className="w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[length:32px_32px]" />
          </div>

          {/* Floating elements */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="absolute top-20 right-20 w-32 h-32 bg-primary/5 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              y: [0, 15, 0],
              rotate: [0, -3, 0],
            }}
            transition={{
              duration: 10,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 2,
            }}
            className="absolute bottom-32 left-16 w-24 h-24 bg-accent/5 rounded-full blur-xl"
          />
        </motion.div>

        <div className="container relative mx-auto px-4 py-12 lg:py-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[85vh]"
          >
            {/* Left Side - Enhanced Content */}
            <div className="space-y-8 order-1 lg:order-1">
              <motion.div variants={itemVariants}>
                <Alert className="border-primary/20 bg-primary/5 backdrop-blur-sm">
                  <Award className="h-4 w-4 text-primary" />
                  <AlertDescription className="text-foreground font-medium">
                    <strong>Enterprise Grade:</strong> Trusted by Fortune 500 companies worldwide
                  </AlertDescription>
                </Alert>
              </motion.div>

              {/* Enhanced headline */}
              <motion.div variants={itemVariants} className="space-y-6">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <Badge className="bg-primary text-primary-foreground border-0 px-4 py-2 text-sm font-semibold shadow-lg">
                    <Stars className="w-4 h-4 mr-2" />
                    Enterprise Partner
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-accent/30 text-accent bg-accent/5 px-4 py-2 text-sm font-medium"
                  >
                    500+ Successful Projects
                  </Badge>
                </div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-foreground text-center lg:text-left">
                  Build
                  <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                    {" "}
                    Enterprise-Grade{" "}
                  </span>
                  Digital Solutions
                </h1>

                <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-2xl text-center lg:text-left font-light">
                  From scalable web applications to AI-powered platforms — we deliver mission-critical solutions that
                  drive measurable business growth.
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button
                  size="lg"
                  className="h-14 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                >
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <Dialog open={showDialog} onOpenChange={setShowDialog}>
                  <DialogTrigger asChild>
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-14 px-8 border-2 border-border hover:border-primary/30 text-foreground hover:bg-muted font-semibold text-base transition-all duration-300 hover:scale-[1.02] bg-transparent"
                    >
                      View Case Studies
                      <BarChart3 className="ml-2 h-5 w-5" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Enterprise Solutions Portfolio</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <p className="text-muted-foreground">
                        Discover how we've helped Fortune 500 companies achieve digital transformation.
                      </p>
                      <div className="space-y-3">
                        <Input placeholder="Business email" className="h-12" />
                        <Input placeholder="Company name" className="h-12" />
                        <Button className="w-full h-12 bg-primary hover:bg-primary/90">Access Case Studies</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </motion.div>

              <motion.div variants={itemVariants}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {valuePropositions.map((prop, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-4 rounded-lg bg-card/50 border border-border/50"
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        {prop.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground text-sm">{prop.title}</div>
                        <div className="text-xs text-muted-foreground">{prop.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-foreground flex items-center justify-center gap-1">
                      $2.5B+
                      <TrendingUp className="h-4 w-4 lg:h-5 lg:w-5 text-accent" />
                    </div>
                    <div className="text-sm text-muted-foreground">Revenue Generated</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-foreground flex items-center justify-center gap-1">
                      99.99%
                      <Shield className="h-4 w-4 lg:h-5 lg:w-5 text-primary" />
                    </div>
                    <div className="text-sm text-muted-foreground">Uptime SLA</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-foreground flex items-center justify-center gap-1">
                      24/7
                      <Clock className="h-4 w-4 lg:h-5 lg:w-5 text-accent" />
                    </div>
                    <div className="text-sm text-muted-foreground">Enterprise Support</div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center gap-6">
                <div className="flex -space-x-3">
                  {testimonials.slice(0, 4).map((testimonial, index) => (
                    <Tooltip key={index}>
                      <TooltipTrigger asChild>
                        <Avatar className="w-12 h-12 border-3 border-background hover:scale-110 transition-transform cursor-pointer shadow-lg">
                          <AvatarImage src={testimonial.image || "/placeholder.svg"} alt={testimonial.name} />
                          <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
                            {testimonial.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs p-4">
                        <div>
                          <p className="font-semibold text-foreground">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          <p className="text-xs text-accent font-medium">{testimonial.company}</p>
                          <p className="text-sm italic mt-2">"{testimonial.text}"</p>
                          <div className="flex mt-2">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Stars key={i} className="w-3 h-3 fill-accent text-accent" />
                            ))}
                          </div>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-semibold text-foreground">Trusted by industry leaders</div>
                  <div className="text-muted-foreground">Fortune 500 • Series A-C • Enterprise</div>
                </div>
              </motion.div>
            </div>

            {/* Right Side - Enhanced Portfolio Showcase */}
            <motion.div variants={itemVariants} className="relative order-2 lg:order-2">
              <Card className="bg-card/80 backdrop-blur-xl border-border/50 shadow-2xl">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">Enterprise Portfolio</h3>
                      <p className="text-muted-foreground">Production-ready solutions</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                      <Badge className="bg-accent/10 text-accent border-accent/20">Live Projects</Badge>
                    </div>
                  </div>

                  <div className="relative aspect-video rounded-xl overflow-hidden mb-6 bg-gradient-to-br from-muted to-card shadow-inner">
                    <Image
                      src={portfolioWebsites[currentSlide].image || "/placeholder.svg"}
                      alt={portfolioWebsites[currentSlide].title}
                      fill
                      className="object-cover transition-all duration-700"
                    />

                    {/* Enhanced overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent">
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="flex items-end justify-between">
                          <div className="space-y-2">
                            <h4 className="text-white font-bold text-xl drop-shadow-lg">
                              {portfolioWebsites[currentSlide].title}
                            </h4>
                            <p className="text-white/80 text-sm">{portfolioWebsites[currentSlide].category}</p>
                            <p className="text-white/70 text-xs max-w-md">
                              {portfolioWebsites[currentSlide].description}
                            </p>
                          </div>
                          <Badge className="bg-accent text-accent-foreground font-bold text-lg px-4 py-2 shadow-lg">
                            {portfolioWebsites[currentSlide].results}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Navigation arrows */}
                    <div className="absolute inset-y-0 left-3 flex items-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setCurrentSlide((prev) => (prev - 1 + portfolioWebsites.length) % portfolioWebsites.length)
                        }
                        className="text-white hover:bg-white/20 rounded-full p-3 shadow-lg backdrop-blur-sm"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </Button>
                    </div>
                    <div className="absolute inset-y-0 right-3 flex items-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCurrentSlide((prev) => (prev + 1) % portfolioWebsites.length)}
                        className="text-white hover:bg-white/20 rounded-full p-3 shadow-lg backdrop-blur-sm"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex flex-wrap gap-2">
                      {portfolioWebsites[currentSlide].tech.map((tech, index) => (
                        <Badge key={index} variant="outline" className="border-primary/30 text-primary bg-primary/5">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Key metrics */}
                    <div className="grid grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg">
                      {Object.entries(portfolioWebsites[currentSlide].metrics).map(([key, value], index) => (
                        <div key={index} className="text-center">
                          <div className="text-lg font-bold text-foreground">{value}</div>
                          <div className="text-xs text-muted-foreground capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    {/* Thumbnail navigation */}
                    <div className="flex gap-2 justify-center">
                      {portfolioWebsites.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentSlide(index)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            index === currentSlide ? "bg-primary w-8 shadow-md" : "bg-border w-2 hover:bg-primary/50"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Progress indicator */}
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm text-foreground">
                        <span>Project Success Rate</span>
                        <span className="font-semibold">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-3" />
                      <p className="text-xs text-muted-foreground text-center">
                        Enterprise-grade delivery with guaranteed SLA
                      </p>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4">
                      <Button
                        variant="outline"
                        className="border-primary/30 text-primary hover:bg-primary/5 bg-transparent"
                      >
                        <Monitor className="mr-2 h-4 w-4" />
                        Live Demo
                      </Button>
                      <Button
                        variant="outline"
                        className="border-accent/30 text-accent hover:bg-accent/5 bg-transparent"
                      >
                        <Code className="mr-2 h-4 w-4" />
                        Case Study
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                className="absolute -top-6 -right-6 bg-accent text-accent-foreground rounded-xl p-4 shadow-xl"
              >
                <div className="text-sm font-bold">Enterprise Ready</div>
                <div className="text-xs opacity-90">SOC2 Compliant</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground rounded-xl p-4 shadow-xl"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold">24/7 Monitoring</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </TooltipProvider>
  )
}
