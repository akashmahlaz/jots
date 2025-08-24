import { Hero } from "@/components/Hero";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { WorkSection } from "@/components/sections/Work";
import { ContactSection } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />

      <section id="services" className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">What we do</h2>
            <p className="text-muted-foreground">From idea to scale, handled end‑to‑end.</p>
          </div>
          <Badge variant="secondary">Web • Apps • SEO • Performance</Badge>
        </div>
        <Separator className="my-6" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Websites", desc: "High‑performing marketing & eCommerce sites" },
            { title: "Mobile Apps", desc: "iOS/Android using modern stacks" },
            { title: "SEO", desc: "Technical + content to rank and convert" },
            { title: "Digital Marketing", desc: "Paid, social, email—measured growth" },
          ].map((s) => (
            <Card key={s.title}>
              <CardHeader>
                <CardTitle>{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{s.desc}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="process" className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold sm:text-3xl">How we work</h2>
        <Separator className="my-6" />
        <Tabs defaultValue="plan" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="plan">Plan</TabsTrigger>
            <TabsTrigger value="design">Design</TabsTrigger>
            <TabsTrigger value="build">Build</TabsTrigger>
            <TabsTrigger value="grow">Grow</TabsTrigger>
          </TabsList>
          <TabsContent value="plan">Discovery, goals, KPIs, roadmap.</TabsContent>
          <TabsContent value="design">Brand systems and UX that convert.</TabsContent>
          <TabsContent value="build">Modern stacks, performance as default.</TabsContent>
          <TabsContent value="grow">SEO and paid media to scale efficiently.</TabsContent>
        </Tabs>
      </section>

      <section id="pricing" className="container mx-auto px-4 py-16">
        <h2 className="text-2xl font-semibold sm:text-3xl">FAQs</h2>
        <Separator className="my-6" />
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>How fast can we start?</AccordionTrigger>
            <AccordionContent>Typically within 1–2 weeks after scoping.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Do you work on retainer?</AccordionTrigger>
            <AccordionContent>Yes, flexible monthly plans are available.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

  <WorkSection />
  <ContactSection />
  <Footer />
    </main>
  );
}
