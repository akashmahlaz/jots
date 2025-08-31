import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Search, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function SEOPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-zinc-50/30 to-neutral-100/50 dark:from-gray-900 dark:via-gray-800 dark:to-neutral-950/50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link href="/#services">
            <Button variant="outline" className="mb-8">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Services
            </Button>
          </Link>

          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center text-white shadow-lg">
                <Search className="h-10 w-10" />
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
              SEO Services
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              Professional SEO services at just $4/hour. Get expert strategies to boost your search rankings, drive organic traffic, and grow your business affordably.
            </p>
          </div>

          {/* Service Details */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <Card className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">What's Included</h3>
                <div className="space-y-4">
                  {[
                    "Keyword Research & Analysis",
                    "On-Page Optimization",
                    "Technical SEO Audit",
                    "Content Strategy",
                    "Local SEO",
                    "Link Building",
                    "Performance Tracking",
                    "Monthly SEO Reports"
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                      <span className="text-zinc-700 dark:text-zinc-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Tools We Use</h3>
                <div className="flex flex-wrap gap-3 mb-6">
                  {["Google Analytics", "SEMrush", "Ahrefs", "Search Console", "Screaming Frog", "Moz", "Yoast", "GTMetrix"].map((tool, idx) => (
                    <Badge key={idx} variant="outline" className="border-emerald-300 dark:border-emerald-600 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-800/50">
                      {tool}
                    </Badge>
                  ))}
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Starting Price</h4>
                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">$4/Hour</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Timeline</h4>
                    <p className="text-zinc-700 dark:text-zinc-300">3-6 months to see results</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <Card className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 border-emerald-200/50 dark:border-emerald-700/50">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Ready to Boost Your Rankings?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto">
                Get a comprehensive SEO audit and strategy to dominate search results and attract more customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={"/start-project"}>
                <Button className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-semibold shadow-lg px-8">
                  Get Free SEO Audit
                </Button>
                </Link>
                <Link href={"tel:+6421121764"}>
                <Button variant="outline" className="border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 px-8">
                  Schedule Consultation
                </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
