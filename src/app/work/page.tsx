import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/WorkGrid";
// import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function WorkPage() {
  return (
    <main>
      <PageHero light="Work that" strong="pays for itself." intro="Real products for real businesses: what we built, and what changed after launch." />
      <WorkGrid />
      {/* <Testimonials /> */}
      <Contact />
    </main>
  );
}

export const metadata: Metadata = { title: "Work", description: "Selected Tecnofyre projects across e-commerce, apps, SaaS, marketing and automation, and what changed after launch." };
