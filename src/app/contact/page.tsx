import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";

export default function ContactPage() {
  return (
    <main>
      <PageHero light="Let's build" strong="something bright." intro="Share a few lines about your idea. We'll reply within one business day with next steps and a time for a free consultation." />
      <Contact />
      <Faq />
    </main>
  );
}

export const metadata: Metadata = { title: "Contact", description: "Tell Tecnofyre about your project and get a free consultation with a plan, timeline and estimate." };
