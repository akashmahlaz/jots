"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  CheckCircle2, 
  Code2, 
  Smartphone, 
  Search, 
  TrendingUp,
  ArrowRight,
  Calendar,
  DollarSign,
  Clock,
  Star,
  Users,
  Award,
  Phone,
  Mail,
  MessageCircle,
  Upload,
  FileText,
  Target,
  Zap,
  
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Link from "next/link"

const services = [
  {
    id: "web-development",
    title: "Web Development",
    icon: <Code2 className="h-6 w-6" />,
    priceRange: "$200 - $1,000",
    timeline: "1-3 weeks",
    features: ["Responsive Design", "CMS Integration", "E-commerce", "SEO Ready"],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: "app-development", 
    title: "App Development",
    icon: <Smartphone className="h-6 w-6" />,
    priceRange: "$800 - $1,500",
    timeline: "2-4 weeks",
    features: ["iOS & Android", "Cross-Platform", "Backend API", "App Store Ready"],
    gradient: "from-violet-500 to-purple-500"
  },
  {
    id: "seo",
    title: "SEO Services",
    icon: <Search className="h-6 w-6" />,
    priceRange: "$150 - $500/month",
    timeline: "2-6 months",
    features: ["Keyword Research", "On-Page SEO", "Link Building", "Analytics"],
    gradient: "from-emerald-500 to-green-500"
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    icon: <TrendingUp className="h-6 w-6" />,
    priceRange: "$200 - $800/month", 
    timeline: "1-3 months",
    features: ["Social Media", "PPC Ads", "Email Marketing", "Content Strategy"],
    gradient: "from-rose-500 to-pink-500"
  }
]

const projectTypes = [
  "Brand New Project",
  "Website Redesign", 
  "Mobile App",
  "E-commerce Store",
  "Portfolio/Blog",
  "Business Website",
  "Custom Solution"
]

const budgetRanges = [
  "Under $500",
  "$500 - $1,000", 
  "$1,000 - $2,500",
  "$2,500 - $5,000",
  "$5,000 - $10,000",
  "$10,000+"
]

const timelines = [
  "ASAP (Rush Job)",
  "Within 2 weeks",
  "Within 1 month", 
  "Within 2 months",
  "Within 3 months",
  "No specific deadline"
]

export default function StartProjectPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    services: [] as string[],
    budget: "",
    timeline: "",
    description: "",
    requirements: "",
    hasContent: false,
    needsHosting: false,
    needsMaintenance: false,
    referralSource: ""
  })

  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleServiceToggle = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(serviceId) 
        ? prev.services.filter(s => s !== serviceId)
        : [...prev.services, serviceId]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })
      
      const result = await response.json()
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit project')
      }
      
      console.log('Project submitted successfully:', result)
      setStep(4) // Success step
      
    } catch (error) {
      console.error('Project submission failed:', error)
      alert('Failed to submit project. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-zinc-50/30 to-neutral-100/50 dark:from-gray-900 dark:via-gray-800 dark:to-neutral-950/50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        <div className="w-full h-full bg-[linear-gradient(90deg,rgba(113,113,122,0.2)_1px,transparent_1px),linear-gradient(rgba(113,113,122,0.2)_1px,transparent_1px)] dark:bg-[linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      </div>

      <div className="container relative mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <Badge className="bg-gradient-to-r from-violet-600 to-purple-600 text-white border-0 px-4 py-1 text-sm mb-4">
              Let's Build Something Amazing
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-100 mb-6">
              Start Your Project
              <span className="block text-2xl sm:text-3xl lg:text-4xl text-zinc-600 dark:text-zinc-400 font-light mt-2">
                Transform Your Vision Into Reality
              </span>
            </h1>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              Tell us about your project and we'll provide you with a custom quote, timeline, and roadmap to success.
            </p>
          </motion.div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center gap-4">
              {[1, 2, 3, 4].map((number) => (
                <div key={number} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step >= number 
                      ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white' 
                      : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-400'
                  }`}>
                    {step > number ? <CheckCircle2 className="h-5 w-5" /> : number}
                  </div>
                  {number < 4 && (
                    <div className={`w-16 h-0.5 mx-2 transition-all ${
                      step > number ? 'bg-gradient-to-r from-violet-600 to-purple-600' : 'bg-zinc-200 dark:bg-zinc-700'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Service Selection */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-zinc-900 dark:text-zinc-100">
                    What services do you need?
                  </CardTitle>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Select all the services that apply to your project. You can choose multiple options.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        onClick={() => handleServiceToggle(service.id)}
                        className={`p-6 rounded-lg border-2 cursor-pointer transition-all hover:shadow-lg ${
                          formData.services.includes(service.id)
                            ? `border-violet-500 bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 shadow-md`
                            : 'border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${service.gradient} flex items-center justify-center text-white flex-shrink-0`}>
                            {service.icon}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                              {service.title}
                            </h3>
                            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">
                              {service.priceRange} • {service.timeline}
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {service.features.map((feature, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {feature}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            formData.services.includes(service.id)
                              ? 'border-violet-500 bg-violet-500'
                              : 'border-zinc-300 dark:border-zinc-600'
                          }`}>
                            {formData.services.includes(service.id) && (
                              <CheckCircle2 className="h-3 w-3 text-white" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-6">
                    <Button 
                      onClick={() => setStep(2)}
                      disabled={formData.services.length === 0}
                      className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold px-8"
                    >
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 2: Project Details */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-zinc-900 dark:text-zinc-100">
                    Tell us about your project
                  </CardTitle>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Provide some basic details to help us understand your needs better.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="projectType">Project Type *</Label>
                      <Select value={formData.projectType} onValueChange={(value) => setFormData(prev => ({ ...prev, projectType: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select project type" />
                        </SelectTrigger>
                        <SelectContent>
                          {projectTypes.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="budget">Budget Range *</Label>
                      <Select value={formData.budget} onValueChange={(value) => setFormData(prev => ({ ...prev, budget: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          {budgetRanges.map((range) => (
                            <SelectItem key={range} value={range}>{range}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="timeline">Project Timeline *</Label>
                    <Select value={formData.timeline} onValueChange={(value) => setFormData(prev => ({ ...prev, timeline: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="When do you need this completed?" />
                      </SelectTrigger>
                      <SelectContent>
                        {timelines.map((timeline) => (
                          <SelectItem key={timeline} value={timeline}>{timeline}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="description">Project Description *</Label>
                    <Textarea 
                      id="description"
                      placeholder="Describe your project, goals, target audience, and any specific requirements..."
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      className="min-h-[120px]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="requirements">Technical Requirements</Label>
                    <Textarea 
                      id="requirements"
                      placeholder="Any specific technical requirements, integrations, or features you need..."
                      value={formData.requirements}
                      onChange={(e) => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                      className="min-h-[80px]"
                    />
                  </div>

                  <div className="space-y-4">
                    <Label>Additional Services</Label>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="hasContent"
                          checked={formData.hasContent}
                          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, hasContent: !!checked }))}
                        />
                        <Label htmlFor="hasContent" className="text-sm">I have content ready (text, images, etc.)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="needsHosting"
                          checked={formData.needsHosting}
                          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, needsHosting: !!checked }))}
                        />
                        <Label htmlFor="needsHosting" className="text-sm">I need hosting and domain setup</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="needsMaintenance"
                          checked={formData.needsMaintenance}
                          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, needsMaintenance: !!checked }))}
                        />
                        <Label htmlFor="needsMaintenance" className="text-sm">I need ongoing maintenance and support</Label>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-6">
                    <Button variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button 
                      onClick={() => setStep(3)}
                      disabled={!formData.projectType || !formData.budget || !formData.timeline || !formData.description}
                      className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold px-8"
                    >
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 3: Contact Information */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-zinc-900 dark:text-zinc-100">
                    Contact Information
                  </CardTitle>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    We'll use this information to get in touch with you about your project.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input 
                          id="name"
                          type="text"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input 
                          id="email"
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input 
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={formData.phone}
                          onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="company">Company/Organization</Label>
                        <Input 
                          id="company"
                          type="text"
                          placeholder="Your company name"
                          value={formData.company}
                          onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="referralSource">How did you hear about us?</Label>
                      <Select value={formData.referralSource} onValueChange={(value) => setFormData(prev => ({ ...prev, referralSource: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select source" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="google">Google Search</SelectItem>
                          <SelectItem value="social">Social Media</SelectItem>
                          <SelectItem value="referral">Friend/Colleague Referral</SelectItem>
                          <SelectItem value="portfolio">Saw our work</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Alert className="border-violet-200 dark:border-violet-800 bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20">
                      <Zap className="h-4 w-4 text-violet-600" />
                      <AlertDescription className="text-violet-800 dark:text-violet-200">
                        <strong>Next Steps:</strong> We'll review your project details and get back to you within 24 hours with a custom quote and project timeline.
                      </AlertDescription>
                    </Alert>

                    <div className="flex justify-between pt-6">
                      <Button variant="outline" onClick={() => setStep(2)}>
                        Back
                      </Button>
                      <Button 
                        type="submit"
                        disabled={isSubmitting || !formData.name || !formData.email}
                        className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold px-8"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Project
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-lg border-zinc-200/60 dark:border-zinc-700/60 shadow-2xl text-center">
                <CardContent className="p-12">
                  <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-10 w-10 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                    Project Submitted Successfully!
                  </h2>
                  <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
                    Thank you for choosing us! We've received your project details and will get back to you within 24 hours with a custom quote and project timeline.
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="p-6 rounded-lg bg-zinc-50 dark:bg-zinc-800">
                      <Clock className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Quick Response</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">We'll contact you within 24 hours</p>
                    </div>
                    <div className="p-6 rounded-lg bg-zinc-50 dark:bg-zinc-800">
                      <FileText className="h-8 w-8 text-emerald-600 mx-auto mb-3" />
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Custom Quote</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">Tailored pricing for your needs</p>
                    </div>
                    <div className="p-6 rounded-lg bg-zinc-50 dark:bg-zinc-800">
                      <Target className="h-8 w-8 text-violet-600 mx-auto mb-3" />
                      <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Project Roadmap</h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">Clear timeline and milestones</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    
                    <Link href={"/"}>
                    <Button 
                     
                      className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold px-8"
                    >
                      Back to Homepage
                    </Button>
                    </Link>
                    <Link href={"tel:+64 21121764"}>
                      <Button 
                      variant="outline" 
                     
                      className="px-8"
                    >
                      Contact Us Directly
                    </Button>
                     </Link>
                   
                  </div>
                 
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
