import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/WorkGrid";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function WorkPage() {
  return (
    <main>
      <PageHero light="Work that moves" strong="the numbers." intro="A selection of websites, apps and campaigns we've designed, built and grown — and what they changed for the businesses behind them." />
      <WorkGrid />
      <Testimonials />
      <Contact />
    </main>
  );
}

export const metadata: Metadata = { title: "Work", description: "Selected Tecnofyre projects across e-commerce, apps, SaaS, marketing and branding." };
