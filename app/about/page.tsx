"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Rocket, ShieldCheck, TrendingUp, Award, Globe } from "lucide-react"
import Image from "next/image"
// reuse from earlier
import { Button } from "@/components/ui/button"
import { TeamSection } from "@/components/sections/team"

// Stats Data
const stats = [
  { label: "Projects Delivered", value: "250+" },
  { label: "Happy Clients", value: "180+" },
  { label: "Countries Served", value: "12+" },
  { label: "Years of Experience", value: "8+" },
]

// Core Values
const values = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-purple-600" />,
    title: "Integrity & Trust",
    description:
      "We believe long-term partnerships are built on honesty, transparency, and trust. Every decision we make is guided by these principles.",
  },
  {
    icon: <Rocket className="h-8 w-8 text-red-500" />,
    title: "Innovation at Core",
    description:
      "Technology moves fast, and so do we. From AI-driven automation to cloud-native apps, we help businesses stay ahead of the curve.",
  },
  {
    icon: <Users className="h-8 w-8 text-blue-500" />,
    title: "Client-Centric Approach",
    description:
      "We don’t just build software — we solve business challenges. Every feature, design, and line of code is tailored to your goals.",
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-green-600" />,
    title: "Measurable Growth",
    description:
      "Our focus is ROI. We ensure our solutions bring tangible growth, whether it’s higher conversions, reduced costs, or new revenue streams.",
  },
]

// Milestones
const milestones = [
  {
    year: "2017",
    title: "Founded",
    description: "Started as a small team of passionate developers helping startups build MVPs quickly and efficiently.",
  },
  {
    year: "2019",
    title: "First Enterprise Project",
    description: "Delivered a digital transformation solution for a Fortune 500 client, scaling operations to thousands of users.",
  },
  {
    year: "2021",
    title: "Global Expansion",
    description: "Opened offices in 3 countries and expanded to serve clients across 12+ nations.",
  },
  {
    year: "2023",
    title: "AI & Automation",
    description: "Launched AI-powered solutions for finance, healthcare, and retail — becoming a leader in applied AI.",
  },
]

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="relative py-28 bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white">
        <div className="container mx-auto px-6 text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-lg md:text-xl max-w-3xl mx-auto"
          >
            We are a team of innovators, engineers, and strategists passionate about building digital products that don’t just work — they transform businesses.
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 container mx-auto px-6 max-w-5xl">
        <div className="space-y-6 text-center mb-14">
          <Badge className="bg-gradient-to-r from-purple-500 to-red-500 text-white px-3 py-1 border-0">Our Story</Badge>
          <h2 className="text-3xl md:text-5xl font-bold">From Vision to Impact</h2>
        </div>
        <p className="text-lg text-muted-foreground leading-relaxed text-justify">
          Our journey started with a simple mission: to empower businesses with cutting-edge technology that drives measurable growth. 
          What began as a small group of passionate engineers has grown into a global company trusted by startups, SMBs, and Fortune 500 enterprises.  
          <br /><br />
          We combine **deep technical expertise** with a **business-first mindset**, ensuring every project not only meets but exceeds expectations. 
          From building lightning-fast web apps to deploying secure cloud infrastructures, we partner with clients to solve real-world challenges.  
          <br /><br />
          Today, our solutions power industries like **finance, healthcare, e-commerce, and logistics**, helping organizations save time, scale faster, and 
          deliver better customer experiences.
        </p>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-muted/40 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14 space-y-6">
            <Badge className="bg-gradient-to-r from-purple-500 to-red-500 text-white px-3 py-1 border-0">Our Values</Badge>
            <h2 className="text-3xl md:text-5xl font-bold">What Drives Us</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <Card key={i} className="p-6 shadow-lg border-border hover:shadow-xl transition-all">
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      /* --- TEAM PHOTO & OFFICE GALLERY ADDED --- */

{/* Company Story */}
<section className="py-20 container mx-auto px-6 max-w-5xl">
  <div className="space-y-6 text-center mb-14">
    <Badge className="bg-gradient-to-r from-purple-500 to-red-500 text-white px-3 py-1 border-0">Our Story</Badge>
    <h2 className="text-3xl md:text-5xl font-bold">From Vision to Impact</h2>
  </div>
  <p className="text-lg text-muted-foreground leading-relaxed text-justify">
    Our journey started with a simple mission: to empower businesses with cutting-edge technology that drives measurable growth. 
    What began as a small group of passionate engineers has grown into a global company trusted by startups, SMBs, and Fortune 500 enterprises.  
    <br /><br />
    We combine **deep technical expertise** with a **business-first mindset**, ensuring every project not only meets but exceeds expectations. 
    From building lightning-fast web apps to deploying secure cloud infrastructures, we partner with clients to solve real-world challenges.  
    <br /><br />
    Today, our solutions power industries like **finance, healthcare, e-commerce, and logistics**, helping organizations save time, scale faster, and 
    deliver better customer experiences.
  </p>

  {/* Big Team Photo */}
  <div className="mt-14">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="rounded-2xl overflow-hidden shadow-xl"
    >
      <Image
        src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0"
        alt="Our Team"
        width={1200}
        height={700}
        className="w-full h-auto object-cover"
      />
    </motion.div>
    <p className="text-center text-muted-foreground mt-4">
      The passionate team behind our success
    </p>
  </div>
</section>

{/* Office Images Gallery */}
<section className="py-20 bg-muted/40 border-y border-border">
  <div className="container mx-auto px-6">
    <div className="text-center mb-14 space-y-6">
      <Badge className="bg-gradient-to-r from-purple-500 to-red-500 text-white px-3 py-1 border-0">Inside Our Office</Badge>
      <h2 className="text-3xl md:text-5xl font-bold">Where Ideas Come to Life</h2>
      <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
        Our workspaces are designed for collaboration, innovation, and creativity.  
        Here’s a glimpse into our environment where big ideas are born.
      </p>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        "https://images.unsplash.com/photo-1557425529-b1ae9c141e7d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
        "https://images.unsplash.com/photo-1576267423429-569309b31e84?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
        "https://images.unsplash.com/photo-1568992688065-536aad8a12f6?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0",
        "https://images.unsplash.com/photo-1603202662747-00e33e7d1468?q=80&w=1180&auto=format&fit=crop&ixlib=rb-4.1.0",
        
      ].map((src, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="rounded-2xl overflow-hidden shadow-lg hover:scale-[1.03] transition-transform"
        >
          <Image
            src={src}
            alt={`Office ${i + 1}`}
            width={800}
            height={600}
            className="w-full h-64 object-cover"
          />
        </motion.div>
      ))}
    </div>
  </div>
</section>


      {/* Milestones */}
      <section className="py-20 container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-14 space-y-6">
          <Badge className="bg-gradient-to-r from-purple-500 to-red-500 text-white px-3 py-1 border-0">Milestones</Badge>
          <h2 className="text-3xl md:text-5xl font-bold">Our Journey</h2>
        </div>
        <div className="relative border-l border-border pl-8 space-y-12">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <span className="absolute -left-4 top-2 w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-red-500 text-white flex items-center justify-center font-bold">
                {m.year}
              </span>
              <h3 className="text-xl font-semibold mb-1">{m.title}</h3>
              <p className="text-muted-foreground">{m.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <TeamSection />

      {/* Stats */}
      <section className="py-20 bg-muted/40 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
              >
                <h3 className="text-4xl font-bold text-gradient bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">
                  {stat.value}
                </h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-6 space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold">Ready to Build the Future Together?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you’re a startup looking to launch fast or an enterprise scaling globally, we’re here to make it happen.  
            Let’s discuss how we can turn your vision into reality.
          </p>
          <Button size="lg" className="bg-gradient-to-r from-purple-500 to-red-500 text-white shadow-lg">
            Get in Touch
          </Button>
        </div>
      </section>
    </div>
  )
}
