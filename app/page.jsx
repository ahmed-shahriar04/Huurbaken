import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { HowItWorks } from "@/components/sections/how-it-works";
import { WhyHuurbaken } from "@/components/sections/why-huurbaken";
import { Faq } from "@/components/sections/faq";
import { LeadForm } from "@/components/sections/lead-form";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <TrustBar />
        <HowItWorks />
        <WhyHuurbaken />
        <Faq />
        <LeadForm />
      </main>
      <SiteFooter />
    </>
  );
}