import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AboutStory from "@/components/AboutStory";
import Marquee from "@/components/Marquee";
import Process from "@/components/Process";
import Contact from "@/components/Contact";

export default function AboutPage() {
  return (
    <main>
      <PageHero light="A studio built" strong="around your growth." intro="Designers, engineers and marketers working as one senior team — from first workshop to launch, and long after." />
      <AboutStory />
      <Marquee />
      <Process />
      <Contact />
    </main>
  );
}

export const metadata: Metadata = { title: "About", description: "Tecnofyre is a full-cycle technology studio: strategy, design, development and growth under one roof." };
