"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import { motion, useScroll, useTransform, easeInOut } from "framer-motion"
import { 
  ArrowRight, 
  CheckCircle2, 
  Rocket, 
  Stars, 
  Clock, 
  Shield, 
  Gift, 
  Zap, 
  Users, 
  Award, 
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Globe,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Heart,
  Palette,
  Code,
  Search,
  BarChart3,
  Monitor,
  PhoneCall,
  Phone,
  Smartphone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import Link from "next/link"
import { Textarea } from "./ui/textarea"

// Mock data for website carousel
const portfolioWebsites = [
  {
    id: 1,
    title: "Enterprise SaaS Platform",
    category: "Enterprise Software",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    results: "+340% Revenue",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    description: "Scalable enterprise solution with advanced analytics",
    metrics: { users: "50K+", uptime: "99.99%", performance: "A+" },
  },
  {
    id: 2,
    title: "Financial Trading Platform",
    category: "Fintech",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    results: "$2.5M ARR",
    tech: ["React", "Node.js", "Redis"],
    description: "Real-time trading platform with AI-powered insights",
    metrics: { transactions: "1M+", latency: "<50ms", security: "SOC2" },
  },
  {
    id: 3,
    title: "Healthcare Management System",
    category: "Healthcare",
    image: "/image.png",
    results: "500K Patients",
    tech: ["Vue.js", "Python", "MongoDB"],
    description: "HIPAA-compliant patient management system",
    metrics: { facilities: "200+", compliance: "100%", satisfaction: "4.9/5" },
  },
  {
    id: 4,
    title: "E-commerce Marketplace",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    results: "+280% Sales",
    tech: ["Shopify Plus", "React", "AWS"],
    description: "Multi-vendor marketplace with AI recommendations",
    metrics: { vendors: "10K+", orders: "2M+", conversion: "8.5%" },
  },
  {
    id: 5,
    title: "Real Estate CRM",
    category: "PropTech",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
    results: "+450% Leads",
    tech: ["Angular", "Express", "PostgreSQL"],
    description: "Comprehensive CRM with virtual tour integration",
    metrics: { properties: "100K+", agents: "5K+", deals: "$500M+" },
  }
]

// Professional testimonials
const testimonials = [
  {
    name: "Sheema Agrawal",
    role: "CTO, TechCorp Enterprise",
    company: "Fortune 500",
    image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "Delivered our digital transformation ahead of schedule. ROI exceeded 400% in the first quarter.",
    rating: 5,
  },
  {
    name: "Danny",
    role: "VP of Engineering, ScaleUp",
    company: "Series B Startup", 
    image: "https://images.unsplash.com/photo-1553484771-898ed465e931?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "Their technical expertise and execution speed are unmatched. Platform handles 10M+ requests daily.",
    rating: 5,
  },
  {
    name: "Johnson Australia",
    role: "Chief Digital Officer",
    company: "Global Bank",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "Security-first approach with enterprise-grade scalability. Exactly what we needed.",
    rating: 5,
  },
  {
    name: "David Canada",
    role: "Head of Product, InnovateLab", 
    company: "Y Combinator",
    image: "https://images.unsplash.com/photo-1639747279286-c07eecb47a0b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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

export function AdvancedHero() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [feedback, setFeedback] = useState<string|null>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [showDialog, setShowDialog] = useState(false)
  const [progress] = useState(94)
  const [currentButtonText, setCurrentButtonText] = useState(0)

  const buttonTexts = ["Create Website", "Build App"]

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

  // Rotate button text every 4 seconds for better readability
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentButtonText((prev) => (prev + 1) % buttonTexts.length)
    }, 7000)

    return () => clearInterval(interval)
  }, [])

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

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <TooltipProvider>
      <section className="relative min-h-screen bg-background overflow-hidden">
        {/* Animated Background Elements - theme-friendly glows */}
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          {/* subtle overlay to ensure gradients stay readable in light mode */}
          <div className="absolute inset-0 opacity-40">
            {/* warm glow top-left */}
            <div className="absolute top-20 left-20 w-96 h-96 rounded-full blur-3xl animate-pulse
                            bg-gradient-to-r from-orange-500/25 to-red-500/25
                            dark:from-orange-500/30 dark:to-red-500/30" />
            {/* violet/pink glow bottom-right */}
            <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full blur-3xl animate-pulse delay-1000
                            bg-gradient-to-r from-purple-500/20 to-pink-500/20
                            dark:from-purple-500/30 dark:to-pink-500/30" />
            {/* amber center glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl animate-pulse delay-2000
                            bg-gradient-to-r from-red-500/15 to-amber-500/15
                            dark:from-red-500/25 dark:to-amber-500/25" />
          </div>

          {/* Grid Pattern - auto flips contrast with dark: */}
          <div className="absolute inset-0 opacity-10">
            <div className="
              w-full h-full 
              bg-[linear-gradient(90deg,rgba(0,0,0,0.08)_1px,transparent_1px),linear-gradient(rgba(0,0,0,0.08)_1px,transparent_1px)]
              dark:bg-[linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)]
              bg-[size:24px_24px]" />
          </div>
        </div>

        <div className="container relative mx-auto px-4 py-8 sm:py-12 lg:py-16 xl:py-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[85vh] lg:min-h-[80vh]">
            
            {/* Left Side - Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
              className="space-y-6 lg:space-y-8 order-1 lg:order-1"
            >
              {/* Special Offer Alert */}
              <motion.div variants={fadeIn}>
                <Alert className="border border-border bg-muted/40 text-foreground">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <AlertDescription>
                    🔥 <strong>Limited Time:</strong> Get your website live in 1 Week + Free domain worth $15!
                  </AlertDescription>
                </Alert>
              </motion.div>

              {/* Main Headline */}
              <motion.div variants={fadeIn} className="space-y-4">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <Badge className="bg-gradient-to-r from-purple-500 to-red-500 text-primary-foreground border-0 px-2 sm:px-3 py-1 text-xs sm:text-sm shadow-lg">
                    <Stars className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                    Enterprise Partner
                  </Badge>
                  <Badge variant="outline" className="border-border text-muted-foreground bg-muted/40 text-xs sm:text-sm px-2 sm:px-3">
                    500+ Successful Projects
                  </Badge>
                </div>
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] text-foreground text-center lg:text-left">
                  Build
                  <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
                    {" "}
                    Professional Websites{" "}
                  </span>
                  {" "} And Apps
                </h1>
                
                <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-2xl text-center lg:text-left font-light">
                  From scalable web applications to AI-powered platforms — we deliver mission-critical solutions that
                  drive measurable business growth.
                </p>
              </motion.div>

              {/* Two Main CTAs */}
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <Link href={"start-project"}>
                  <Button size="lg" className="w-full rounded-3xl p-4 bg-gradient-to-r from-purple-500 to-red-600 h-12 sm:h-14 px-6 sm:px-8 hover:from-red-700 hover:to-amber-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all text-sm sm:text-base relative overflow-hidden group">
                    <div className="relative flex items-center min-w-[140px] justify-center">
                      <motion.div
                        key={currentButtonText}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ 
                          duration: 0.6, 
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        {buttonTexts[currentButtonText]}
                      </motion.div>
                    </div>
                    <Rocket className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Dialog open={showDialog} onOpenChange={setShowDialog}>
                  <DialogTrigger asChild>
                    <Button size="lg" variant="outline" className="h-12 rounded-3xl p-4 sm:h-14 px-6 sm:px-8 border-2 border-border text-foreground hover:bg-muted/50 font-semibold text-sm sm:text-base transition-all">
                      Contact Us
                      <Phone className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card border border-border text-foreground">
                    <DialogHeader>
                      <DialogTitle className="">Contact Our Team</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <p className="text-muted-foreground">Let's discuss your project and create something amazing together!</p>
                      <form
                        className="space-y-3"
                        onSubmit={async (e) => {
                          e.preventDefault();
                          setSending(true);
                          setFeedback(null);
                          try {
                            const res = await fetch("/api/contact", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ name, email, phone , message})
                            });
                            const data = await res.json();
                            if (res.ok) {
                              setFeedback("Message sent successfully!");
                              setName(""); setEmail(""); setPhone(""); setMessage("");
                            } else {
                              setFeedback(data.error || "Failed to send message.");
                            }
                          } catch (err) {
                            setFeedback("Failed to send message.");
                          } finally {
                            setSending(false);
                          }
                        }}
                      >
                        <Input
                          placeholder="Your name"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          required
                          disabled={sending}
                        />
                        <Input
                          placeholder="Business email"
                          type="email"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          required
                          disabled={sending}
                        />
                        <Input
                          placeholder="Phone number"
                          value={phone}
                          onChange={e => setPhone(e.target.value)}
                          required
                          disabled={sending}
                        />
                        <Textarea placeholder="Describe your project"
                          value={message}
                          onChange={e => setMessage(e.target.value)}
                          required
                          disabled={sending}
                        />
                        <Button
                          className="w-full bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-white"
                          type="submit"
                          disabled={sending}
                        >
                          {sending ? "Sending..." : "Send Message"}
                        </Button>
                        {feedback && (
                          <div className={`text-center text-sm mt-2 ${feedback.includes("success") ? "text-green-600" : "text-red-600"}`}>{feedback}</div>
                        )}
                      </form>
                      <Link href={"tel:+91 78140 02784"}>
                        <Button variant="ghost" className="w-full dark:bg-gray-300 dark:text-slate-900 border-gray-500 border dark:hover:bg-gray-400">
                          Or Direct Call Now
                        </Button>
                      </Link>
                    </div>
                  </DialogContent>
                </Dialog>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div variants={fadeIn}>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-sm">
                  <div className="flex items-center">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="font-mono text-foreground text-sm">Free Domain</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="font-mono text-foreground ">Free Website Design</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="font-mono text-foreground ">24/7 Support</span>
                  </div>
                </div>
              </motion.div>

              {/* Stats Row */}
              <motion.div variants={fadeIn}>
                <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 sm:pt-8 border-t border-border/70">
                  <div className="text-center">
                    <div className="text-xs sm:text-2xl lg:text-3xl font-bold text-foreground flex items-center justify-center gap-1">
                      500+
                      <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5 text-red-500" />
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Websites Launched</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs sm:text-2xl lg:text-3xl font-bold text-foreground flex items-center justify-center gap-1">
                      24hr
                      <Clock className="h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5 text-amber-500" />
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Average Support</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs sm:text-2xl lg:text-3xl font-bold text-foreground flex items-center justify-center gap-1">
                      4.9★
                      <Heart className="h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5 text-rose-500" />
                    </div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Client Rating</div>
                  </div>
                </div>
              </motion.div>

              {/* Social Proof */}
              <motion.div variants={fadeIn} className="flex  items-center gap-4">
                {/* <div className="flex -space-x-2">
                  {testimonials.map((testimonial, index) => (
                    <Tooltip key={index}>
                      <TooltipTrigger asChild>
                        <Avatar className="w-10 h-10 border-2 border-background hover:scale-110 transition-transform cursor-pointer shadow-md">
                          <AvatarImage src={testimonial.image} alt={testimonial.name} />
                          <AvatarFallback className="bg-gradient-to-r from-red-500 to-orange-500 text-primary-foreground text-xs">
                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      </TooltipTrigger>
                      <TooltipContent className="bg-card border border-border">
                        <div className="max-w-xs">
                          <p className="font-medium text-foreground">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          <p className="text-sm italic mt-1 text-foreground/90">"{testimonial.text}"</p>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div> */}
                {/* <div className="text-xs">
                  <div className="font-medium text-foreground">Join 500+ happy clients</div>
                  <div className="text-muted-foreground">⭐⭐⭐⭐⭐ (4.9/5 rating)</div>
                </div> */}
              </motion.div>
            </motion.div>

            {/* Right Side - Interactive Portfolio Carousel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative order-2 lg:order-2 hidden lg:block"
            >
              <Card className="bg-background   ">
                <CardContent className="p-6">
                  {/* Carousel Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">Recent Work</h3>
                      <p className="text-sm text-muted-foreground">Live websites we've built</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="text-muted-foreground hover:bg-muted/60"
                      >
                        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </Button>
                      <Badge className="bg-amber-900/30 text-amber-300 border border-amber-700 dark:bg-amber-900/30">
                        Auto-updating
                      </Badge>
                    </div>
                  </div>

                  {/* Main Carousel Display */}
                  <div className="relative aspect-video rounded-lg overflow-hidden mb-4 bg-muted shadow-inner">
                    <Image
                      src={portfolioWebsites[currentSlide].image}
                      alt={portfolioWebsites[currentSlide].title}
                      fill
                      className="object-cover transition-all duration-500"
                    />
                    
                    {/* Overlay with project info */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent dark:from-black/70">
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-primary-foreground font-semibold text-lg drop-shadow-md">
                              {portfolioWebsites[currentSlide].title}
                            </h4>
                            <p className="text-primary-foreground/90 text-sm">
                              {portfolioWebsites[currentSlide].category}
                            </p>
                          </div>
                          <Badge className="bg-gradient-to-r from-green-500 to-lime-500 text-primary-foreground font-bold shadow-lg">
                            {portfolioWebsites[currentSlide].results}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="absolute inset-y-0 left-2 flex items-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCurrentSlide((prev) => (prev - 1 + portfolioWebsites.length) % portfolioWebsites.length)}
                        className="text-primary-foreground hover:bg-black/30 rounded-full p-2 shadow-lg backdrop-blur-sm"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="absolute inset-y-0 right-2 flex items-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCurrentSlide((prev) => (prev + 1) % portfolioWebsites.length)}
                        className="text-primary-foreground hover:bg-black/30 rounded-full p-2 shadow-lg backdrop-blur-sm"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {portfolioWebsites[currentSlide].tech.map((tech, index) => (
                      <Badge key={index} variant="outline" className="border-border text-muted-foreground bg-muted/40">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Thumbnail Navigation */}
                  <div className="flex gap-2 mb-4 justify-center">
                    {portfolioWebsites.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          index === currentSlide 
                            ? 'bg-primary w-8 shadow-md' 
                            : 'bg-muted-foreground/30 w-2 hover:bg-muted-foreground/50'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>

                  {/* Progress Indicator */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm text-foreground/80">
                      <span>Project Completion</span>
                      <span className="font-medium">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      Average delivery time: 24-48 hours
                    </p>
                  </div>

                  <Separator className="my-4" />

                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-3">
                    <Link href={"https://github.com/akashmahlax"}>
                      <Button variant="outline" className="text-foreground border-border hover:bg-muted/60">
                        <Palette className="mr-2 h-4 w-4" />
                        View Portfolio
                      </Button>
                    </Link>
                    {/* <Link href={"https://sailorsplatform.com"}>
                      <Button className="bg-muted hover:bg-muted/70 text-foreground border border-border">
                        <Code className="mr-2 h-4 w-4" />
                        Live Demo
                      </Button>
                    </Link> */}
                  </div>
                </CardContent>
              </Card>

              {/* Floating Success Metrics 
              <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-lime-500 text-primary-foreground rounded-lg p-3 shadow-xl animate-bounce">
                <div className="text-sm font-bold">Live Now!</div>
                <div className="text-xs opacity-90">24 websites launched today</div>
              </div> */}

              {/* <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-purple-500 to-red-500 text-primary-foreground rounded-lg p-3 shadow-xl">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse" />
                {  /* <span className="text-sm font-medium">Next slot: 2 hours</span>*
                </div>
              </div>*/} 
            </motion.div>
          </div>
        </div>
      </section>
    </TooltipProvider>
  )
}
