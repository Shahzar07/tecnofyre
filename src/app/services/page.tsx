import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceList from "@/components/ServiceList";
import Process from "@/components/Process";
import Marquee from "@/components/Marquee";
import Contact from "@/components/Contact";

export default function ServicesPage() {
  return (
    <main>
      <PageHero light="Everything you need" strong="to launch and grow." intro="Strategy, design, engineering and marketing under one roof — so your product, site and campaigns are built by one team that talks to each other." />
      <ServiceList />
      <Marquee />
      <Process />
      <Contact />
    </main>
  );
}

export const metadata: Metadata = { title: "Services", description: "Web, mobile, design, marketing, cloud and AI — everything Tecnofyre builds, and what each engagement includes." };
