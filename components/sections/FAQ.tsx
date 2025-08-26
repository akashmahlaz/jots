"use client"

import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { HelpCircle } from "lucide-react"

const faqs = [
  {
    question: "How long does it take to launch a professional website?",
    answer: `
      For standard business websites, we can deliver within **24-48 hours** thanks to our pre-optimized workflows. 
      However, for **enterprise-level solutions** (custom dashboards, APIs, integrations, AI features), timelines 
      typically range from **2–6 weeks** depending on scope and complexity. 

      We also follow an **agile approach**: you start seeing usable deliverables within the first few days, 
      and we iterate weekly based on feedback. This means you don’t wait months to see results — you 
      get continuous progress and rapid launches.
    `,
  },
  {
    question: "Do you provide ongoing support and maintenance?",
    answer: `
      Yes. Every project comes with **3 months of free maintenance** for bug fixes, performance tuning, and 
      minor updates. After that, you can opt for one of our **maintenance plans** which cover:

      - Regular security patches & monitoring  
      - Performance optimization  
      - SEO health checks  
      - Cloud scaling support  
      - 24/7 technical support for critical issues  

      This ensures your digital product stays **fast, secure, and future-proof** long after launch.
    `,
  },
  {
    question: "What technologies do you specialize in?",
    answer: `
      We specialize in **modern, enterprise-ready stacks** to ensure scalability and security:

      - **Frontend:** Next.js, React, Vue.js, Angular  
      - **Backend:** Node.js, Python (Django/FastAPI), Java Spring Boot  
      - **Databases:** PostgreSQL, MongoDB, Redis, Firebase  
      - **Cloud & DevOps:** AWS, GCP, Azure, Docker, Kubernetes  
      - **AI & Automation:** OpenAI, TensorFlow, LangChain, RPA tools  

      This allows us to tailor the stack to **your specific needs** — whether it’s blazing-fast performance, 
      real-time transactions, or AI-powered features.
    `,
  },
  {
    question: "How do you ensure security and compliance?",
    answer: `
      Security is **non-negotiable** for us. We follow **enterprise-grade security protocols** from day one:

      - End-to-end encryption (HTTPS, TLS 1.3, AES-256)  
      - Regular **penetration testing & vulnerability scanning**  
      - **Compliance-ready builds** (SOC2, HIPAA, GDPR)  
      - Role-based access control & audit trails  
      - Secure CI/CD pipelines with code reviews  

      Our team has deployed solutions for **banks, hospitals, and global enterprises**, so we design 
      with **compliance and trust at the core**.
    `,
  },
  {
    question: "What makes your team different from other agencies?",
    answer: `
      Unlike traditional agencies, we’re a team of **senior engineers, architects, and product strategists** 
      who’ve worked with Fortune 500 companies and unicorn startups. What sets us apart:

      - **Speed with quality:** We launch MVPs in weeks, not months.  
      - **Business-first approach:** We focus on ROI, not just code.  
      - **Long-term partnership:** Many clients stay with us for **5+ years**.  
      - **Transparent pricing:** No hidden costs, only clear deliverables.  

      In short: we don’t just build websites — we build **revenue-driving digital assets**.
    `,
  },
]

export function FAQSection() {
  return (
    <section className="relative py-20 bg-background border-t border-border">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-4"
        >
          <Badge className="bg-gradient-to-r from-purple-500 to-red-500 text-white px-3 py-1 border-0 shadow">
            <HelpCircle className="h-4 w-4 mr-1" /> FAQs
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">
            Frequently Asked <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about our process, technology, and support — so you can start your project with full confidence.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border border-border rounded-lg shadow-sm">
              <AccordionTrigger className="text-lg font-semibold px-4 py-3 text-left">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 text-muted-foreground whitespace-pre-line leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
