"use client"

import { motion, easeInOut } from "framer-motion"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Rocket, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

// Featured Projects Data
const featuredProjects = [
  {
    id: 1,
    title: "Enterprise SaaS Platform",
    category: "Enterprise Software",
    image: "/saas.png",
    results: "+340% Revenue",
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    description: "Scalable enterprise solution with advanced analytics",
    link: "https://github.com/akashmahlax",
  },
  {
    id: 2,
    title: "Financial Trading Platform",
    category: "Fintech",
    image: "https://images.unsplash.com/photo-1634386708556-f1a553527aa0?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    results: "$2.5M ARR",
    tech: ["React", "Node.js", "Redis"],
    description: "Real-time trading platform with AI-powered insights",
    link: "https://github.com/akashmahlax ",
  },
  {
    id: 3,
    title: "Healthcare Management System",
    category: "Healthcare",
    image: "/image.png",
    results: "500K Patients",
    tech: ["Vue.js", "Python", "MongoDB"],
    description: "HIPAA-compliant patient management system",
    link: "https://github.com/akashmahlax",
  },
  {
    id: 4,
    title: "E-commerce Marketplace",
    category: "E-commerce",
    image: "https://images.unsplash.com/photo-1642142785744-261a5f663d12?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    results: "+280% Sales",
    tech: ["Shopify Plus", "React", "AWS"],
    description: "Multi-vendor marketplace with AI recommendations",
    link: "https://github.com/akashmahlax",
  },
]

export function FeaturedProjects() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  }

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeInOut } },
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredProjects.length)
    // Scroll to next card
    const container = document.querySelector('.projects-scroll-container')
    if (container) {
      container.scrollBy({ left: 280, behavior: 'smooth' })
    }
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length)
    // Scroll to previous card
    const container = document.querySelector('.projects-scroll-container')
    if (container) {
      container.scrollBy({ left: -280, behavior: 'smooth' })
    }
  }

  return (
    <section className="relative py-20 bg-background border-t border-border">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={item}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <Badge className="bg-gradient-to-r from-purple-500 to-red-500 text-white px-3 py-1 border-0 shadow">
            🚀 Our Work
          </Badge>
                     <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-foreground">
             Featured <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">Projects</span>
           </h2>
           <p className="text-sm sm:text-lg text-muted-foreground">
             See some of the enterprise-grade solutions we've delivered across industries.
           </p>
        </motion.div>

        {/* Desktop Projects Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
          className="hidden lg:grid lg:grid-cols-4 gap-8"
        >
          {featuredProjects.map((project) => (
            <motion.div key={project.id} variants={item}>
              <Card className="group overflow-hidden border-border hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                
                {/* Image */}
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <Badge className="bg-primary/90 text-primary-foreground">{project.category}</Badge>
                  </div>
                </div>

                {/* Content */}
                <CardHeader className="flex flex-row items-center gap-3">
                  <CardTitle className="text-lg font-semibold">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <Badge key={idx} variant="outline" className="border-border text-muted-foreground bg-muted/40">{tech}</Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    {project.results}
                  </div>
                  <Link href={project.link}>
                    <Button size="sm" className="w-full mt-2 bg-gradient-to-r from-red-600 to-amber-500 text-white hover:from-red-700 hover:to-amber-600">
                      View Project
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

                 {/* Mobile Horizontal Scroll */}
         <div className="lg:hidden relative">
           {/* Navigation Arrows */}
           <Button
             variant="outline"
             size="icon"
             onClick={prevSlide}
             className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border-border shadow-lg hover:bg-background"
           >
             <ChevronLeft className="h-4 w-4" />
           </Button>
           <Button
             variant="outline"
             size="icon"
             onClick={nextSlide}
             className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm border-border shadow-lg hover:bg-background"
           >
             <ChevronRight className="h-4 w-4" />
           </Button>

                       {/* Horizontal Scrollable Container */}
            <div className="projects-scroll-container flex gap-3 overflow-x-auto scrollbar-hide pb-4 px-4">
             {featuredProjects.map((project, index) => (
               <motion.div 
                 key={project.id} 
                 variants={item}
                 className="flex-shrink-0 w-64"
                 initial={{ opacity: 0, x: 50 }}
                 animate={{ 
                   opacity: 1, 
                   x: 0,
                   scale: 1
                 }}
                 transition={{ duration: 0.3 }}
               >
                 <Card className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300">
                   
                   {/* Image */}
                   <div className="relative h-24 w-full overflow-hidden">
                     <Image
                       src={project.image}
                       alt={project.title}
                       fill
                       className="object-cover group-hover:scale-105 transition-transform duration-500"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                     <div className="absolute bottom-1 left-1">
                       <Badge className="bg-primary/90 text-primary-foreground text-xs px-1 py-0.5">{project.category}</Badge>
                     </div>
                   </div>

                   {/* Content */}
                   <CardHeader className="p-3 pb-1">
                     <CardTitle className="text-sm font-semibold line-clamp-2">{project.title}</CardTitle>
                   </CardHeader>
                   <CardContent className="p-3 pt-0 space-y-2">
                     <p className="text-xs text-muted-foreground line-clamp-2">{project.description}</p>
                     <div className="flex flex-wrap gap-1">
                       {project.tech.slice(0, 1).map((tech, idx) => (
                         <Badge key={idx} variant="outline" className="border-border text-muted-foreground bg-muted/40 text-xs px-1 py-0.5">{tech}</Badge>
                       ))}
                       {project.tech.length > 1 && (
                         <Badge variant="outline" className="border-border text-muted-foreground bg-muted/40 text-xs px-1 py-0.5">
                           +{project.tech.length - 1}
                         </Badge>
                       )}
                     </div>
                     <div className="flex items-center gap-1 text-xs font-medium text-green-600">
                       <TrendingUp className="h-3 w-3" />
                       {project.results}
                     </div>
                     <Link href={project.link}>
                       <Button size="sm" className="w-full bg-gradient-to-r from-red-600 to-amber-500 text-white hover:from-red-700 hover:to-amber-600 text-xs h-8">
                         View Project
                       </Button>
                     </Link>
                   </CardContent>
                 </Card>
               </motion.div>
             ))}
           </div>

          {/* Mobile Pagination Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {featuredProjects.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-primary w-6 shadow-md' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
