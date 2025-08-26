import { AdvancedHero } from "@/components/AdvancedHero";

import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { WorkSection } from "@/components/sections/Work";
import { ContactSection } from "@/components/sections/Contact";

import { PremiumHero } from "@/components/premium-hero";
import Services from "@/components/sections/Services";
import { FeaturedProducts } from "@/components/sections/projects";
import { TeamSection } from "@/components/sections/team";
import { FAQSection } from "@/components/sections/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <AdvancedHero />
      <Services/>
      <FeaturedProducts />
      <TeamSection/>
      <FAQSection/>
      <Footer/>
    </main>
  );
}
