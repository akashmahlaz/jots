"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const cases = [
  {
    title: "Aura Skincare",
    tags: ["Web", "SEO"],
    result: "+38% conversion",
    blurb: "Headless Shopify storefront with CRO-focused design.",
  },
  {
    title: "Flow Finance",
    tags: ["iOS", "Android"],
    result: "50k MAU",
    blurb: "Cross-platform fintech app with real-time analytics.",
  },
  {
    title: "North Bikes",
    tags: ["Performance"],
    result: "3.2x ROAS",
    blurb: "Paid media scale across Search, Social, and Shopping.",
  },
]

export function WorkSection() {
  return (
    <section id="work" className="container mx-auto px-4 py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">Selected work</h2>
          <p className="text-muted-foreground">Recent projects and outcomes.</p>
        </div>
      </div>

      <Carousel className="w-full">
        <CarouselContent>
          {cases.map((c) => (
            <CarouselItem key={c.title} className="md:basis-1/2 lg:basis-1/3">
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>{c.title}</CardTitle>
                    <Badge variant="secondary">{c.result}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex flex-wrap gap-2">
                    {c.tags.map((t) => (
                      <Badge key={t} variant="outline">{t}</Badge>
                    ))}
                  </div>
                  <p>{c.blurb}</p>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </section>
  )
}
