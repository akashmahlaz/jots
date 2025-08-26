"use client"

import { motion, easeInOut } from "framer-motion"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Rocket, Smartphone, Globe, ShoppingCart, Cpu } from "lucide-react"
import Link from "next/link"

// Mock Featured Products
const featuredProducts = [
  {
    id: 1,
    title: "Enterprise Website",
    desc: "High-converting websites tailored for scalability and growth.",
    icon: <Globe className="h-6 w-6 text-purple-500" />,
    image: "https://images.unsplash.com/photo-1502880195258-0d383c88e0d7?w=600&h=400&fit=crop",
    tag: "Web Development",
    results: "+280% Sales",
    cta: "Launch Website",
    link: "/start-project",
  },
  {
    id: 2,
    title: "Mobile App Suite",
    desc: "Native & cross-platform apps built for performance and user delight.",
    icon: <Smartphone className="h-6 w-6 text-blue-500" />,
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop",
    tag: "App Development",
    results: "1M+ Installs",
    cta: "Build App",
    link: "/start-project",
  },
  {
    id: 3,
    title: "AI Solutions",
    desc: "Custom AI tools and automation to save time and scale intelligently.",
    icon: <Cpu className="h-6 w-6 text-red-500" />,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    tag: "AI & Automation",
    results: "10x Efficiency",
    cta: "Get AI Powered",
    link: "/start-project",
  },
  {
    id: 4,
    title: "E-commerce Platforms",
    desc: "Seamless online stores with payment, logistics & AI recommendations.",
    icon: <ShoppingCart className="h-6 w-6 text-green-500" />,
    image: "https://images.unsplash.com/photo-1556742400-b5c908b2e5e9?w=600&h=400&fit=crop",
    tag: "E-commerce",
    results: "$2.5M+ ARR",
    cta: "Start Selling",
    link: "/start-project",
  },
]

export function FeaturedProducts() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.7, ease: easeInOut },
    },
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
            🚀 Our Expertise
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Featured <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">Products</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our most in-demand digital solutions trusted by enterprises and startups worldwide.
          </p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={container}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {featuredProducts.map((product) => (
            <motion.div key={product.id} variants={item}>
              <Card className="group overflow-hidden border-border hover:shadow-2xl hover:-translate-y-1 transition-all duration-500">
                {/* Image */}
                <div className="relative h-40 w-full overflow-hidden">
                  <Image 
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <Badge className="bg-primary/90 text-primary-foreground">{product.tag}</Badge>
                  </div>
                </div>

                {/* Content */}
                <CardHeader className="flex flex-row items-center gap-3">
                  <div className="p-2 rounded-lg bg-muted">{product.icon}</div>
                  <CardTitle className="text-lg font-semibold">{product.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{product.desc}</p>
                  <div className="flex items-center gap-2 text-sm font-medium text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    {product.results}
                  </div>
                  <Link href={product.link}>
                    <Button size="sm" className="w-full mt-2 bg-gradient-to-r from-red-600 to-amber-500 text-white hover:from-red-700 hover:to-amber-600">
                      {product.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
