"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowRight, CheckCircle2, Rocket, Stars } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Separator } from "@/components/ui/separator"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export function Hero() {
  const [email, setEmail] = useState("")
  const highlights = [
    "Websites that convert",
    "iOS & Android apps",
    "SEO that ranks",
    "Performance marketing",
  ]
  const slides = [
    { src: "/window.svg", alt: "SaaS website", title: "SaaS Platform", stat: "+42% signups" },
    { src: "/globe.svg", alt: "Global eCommerce", title: "eCommerce", stat: "+38% CR" },
    { src: "/next.svg", alt: "Fintech app", title: "Fintech", stat: "50k MAU" },
    { src: "/vercel.svg", alt: "Media site", title: "Media", stat: "+120% traffic" },
  ]

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(60%_40%_at_20%_20%,#000_20%,transparent_70%)]">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
      </div>
      <div className="container mx-auto px-4 py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <Stars className="size-3.5 text-primary" />
              Full‑stack growth partner
            </div>
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Design. Build. Grow.
              <span className="block text-foreground/90">Websites, apps, and acquisition that perform.</span>
            </h1>
            <p className="text-pretty text-muted-foreground sm:text-lg">
              Senior team delivering conversion‑focused experiences end‑to‑end. Strategy, UX/UI, engineering, and growth under one roof.
            </p>

            <div className="flex w-full flex-col gap-3 sm:flex-row">
              <div className="flex-1">
                <Input
                  type="email"
                  placeholder="Work email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12"
                />
              </div>
              <Button size="lg" className="h-12 px-6">
                Get proposal
                <ArrowRight className="size-4" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              {highlights.map((h) => (
                <span key={h} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" /> {h}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Avatar className="size-8">
                <AvatarFallback>ND</AvatarFallback>
              </Avatar>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <span className="text-sm text-muted-foreground underline underline-offset-4">
                      See how we work in 60 seconds
                    </span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Short reel of our process and results</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          <div className="relative">
            <Card className="mx-auto w-full max-w-xl border-muted/60 bg-card/80 shadow-sm backdrop-blur">
              <CardContent className="p-2 sm:p-4">
                <div className="flex items-center justify-between px-4 py-2">
                  <div className="flex items-center gap-2">
                    <Rocket className="size-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">Recent work</p>
                      <p className="text-xs text-muted-foreground">Design + build + growth</p>
                    </div>
                  </div>
                  <Badge variant="secondary">Case studies</Badge>
                </div>
                <Separator className="my-2" />
                <div className="relative px-2 pb-2">
                  <Carousel className="w-full">
                    <CarouselContent>
                      {slides.map((s, idx) => (
                        <CarouselItem key={idx}>
                          <div className="overflow-hidden rounded-lg border bg-background">
                            <div className="relative aspect-[16/10] w-full">
                              <Image src={s.src} alt={s.alt} fill className="object-contain p-6" />
                            </div>
                            <div className="flex items-center justify-between px-4 py-3">
                              <div>
                                <p className="text-sm font-medium">{s.title}</p>
                                <p className="text-xs text-muted-foreground">Brand • UX/UI • Next.js • SEO</p>
                              </div>
                              <Badge>{s.stat}</Badge>
                            </div>
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="-left-3 sm:-left-6" />
                    <CarouselNext className="-right-3 sm:-right-6" />
                  </Carousel>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
