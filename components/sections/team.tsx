"use client"

import { motion, easeOut } from "framer-motion"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Linkedin, Twitter, Github, Instagram } from "lucide-react"
import Link from "next/link"

// Mock Team Data
const teamMembers = [
  {
    id: 1,
    name: "Alexandra Chen",
    role: "Chief Technology Officer",
    image: "https://images.unsplash.com/photo-1752170080627-0324ede1ddf2?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    expertise: ["AI/ML", "Cloud Architecture", "Cybersecurity"],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      github: "https://github.com",
      Instagram: "https://instagram.com",
    },
  },
  {
    id: 2,
    name: "David Kim",
    role: "Head of Product",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    expertise: ["Product Strategy", "UX/UI", "Growth"],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  },
  {
    id: 3,
    name: "Sarah Johnson",
    role: "Chief Digital Officer",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
    expertise: ["Enterprise Solutions", "Innovation", "Data Strategy"],
    socials: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  },
  {
    id: 4,
    name: "Michael Rodriguez",
    role: "VP of Engineering",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    expertise: ["Scalable Systems", "DevOps", "APIs"],
    socials: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      github: "https://github.com",
    },
  },
]

export function TeamSection() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
  }

  return (
    <TooltipProvider>
      <section className="relative py-20 bg-muted/30 border-t border-border">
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
              👩‍💻 Meet the Team
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              Our <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">Experts</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              A team of senior engineers, product leaders, and designers committed to delivering world-class digital solutions.
            </p>
          </motion.div>

          {/* Team Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={container}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10"
          >
            {teamMembers.map((member) => (
              <motion.div key={member.id} variants={item}>
                <Card className="overflow-hidden group hover:shadow-2xl transition-all duration-500 border-border">
                  {/* Profile Image */}
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70" />
                  </div>

                  {/* Content */}
                  <CardHeader className="space-y-1">
                    <CardTitle className="text-xl font-semibold">{member.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Expertise tags */}
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill, i) => (
                        <Badge
                          key={i}
                          variant="outline"
                          className="text-xs border-border bg-muted/50"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {/* Social Links */}
                    <div className="flex gap-3">
                      {member.socials.linkedin && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Link href={member.socials.linkedin} target="_blank">
                              <Linkedin className="h-5 w-5 text-blue-600 hover:text-blue-700 transition-colors" />
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent>LinkedIn</TooltipContent>
                        </Tooltip>
                      )}
                      {member.socials.twitter && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Link href={member.socials.twitter} target="_blank">
                              <Twitter className="h-5 w-5 text-sky-500 hover:text-sky-600 transition-colors" />
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent>Twitter</TooltipContent>
                        </Tooltip>
                      )}
                      {member.socials.github && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Link href={member.socials.github} target="_blank">
                              <Github className="h-5 w-5 text-foreground hover:text-foreground/80 transition-colors" />
                            </Link>
                          </TooltipTrigger>
                          <TooltipContent>GitHub</TooltipContent>
                        </Tooltip>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </TooltipProvider>
  )
}
