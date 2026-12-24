import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";

export default function ContactPage() {
  return (
    <main>
      <PageHero light="Let's build" strong="your next big thing." intro="A few lines about your idea is all it takes. A real person replies, not a bot." />
      <Contact />
      <Faq />
    </main>
  );
}

export const metadata: Metadata = { title: "Contact", description: "Tell Tecnofyre about your idea and get a clear plan, timeline and honest estimate. The first call is free." };
