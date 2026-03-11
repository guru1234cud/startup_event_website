import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LogoStrip } from "@/components/LogoStrip";
import { Features } from "@/components/Features";
import { IntakeSection } from "@/components/IntakeSection";
import { PlanSection } from "@/components/PlanSection";
import { BuildSection } from "@/components/BuildSection";
import { SpeedSection } from "@/components/SpeedSection";
import { Testimonials } from "@/components/Testimonials";
import { Pricing } from "@/components/Pricing";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-accent/30 selection:text-foreground">
      <div className="noise" />
      <Navbar />
      <Hero />
      <LogoStrip />
      <Features />
      <div className="space-y-20">
        <IntakeSection />
        <PlanSection />
        <BuildSection />
      </div>
      <SpeedSection />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
