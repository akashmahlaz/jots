import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, TrendingUp, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function DigitalMarketingPage() {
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
              <div className="w-20 h-20 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-lg">
                <TrendingUp className="h-10 w-10" />
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
              Digital Marketing Services
            </h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              Professional digital marketing services at just $4/hour. Get expert campaigns for social media, PPC, email, and brand strategy—affordable and effective.
            </p>
          </div>

          {/* Service Details */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <Card className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 shadow-xl">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">What's Included</h3>
                <div className="space-y-4">
                  {[
                    "Social Media Marketing",
                    "PPC Advertising",
                    "Email Marketing",
                    "Content Marketing",
                    "Brand Strategy",
                    "Influencer Marketing",
                    "Conversion Optimization",
                    "Marketing Analytics"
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
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">Platforms We Use</h3>
                <div className="flex flex-wrap gap-3 mb-6">
                  {["Google Ads", "Facebook Ads", "Instagram", "LinkedIn", "Mailchimp", "HubSpot", "Hootsuite", "Buffer"].map((platform, idx) => (
                    <Badge key={idx} variant="outline" className="border-rose-300 dark:border-rose-600 text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-800/50">
                      {platform}
                    </Badge>
                  ))}
                </div>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Starting Price</h4>
                    <p className="text-2xl font-bold text-rose-600 dark:text-rose-400">$4/Hour</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Timeline</h4>
                    <p className="text-zinc-700 dark:text-zinc-300">1-3 months to see results</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <Card className="bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20 border-rose-200/50 dark:border-rose-700/50">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                Ready to Grow Your Business?
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400 mb-6 max-w-2xl mx-auto">
                Create powerful marketing campaigns that drive engagement, generate leads, and increase revenue.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <Link href={"/start-project"}>
                <Button className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold shadow-lg px-8">
                  Get Marketing Strategy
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
