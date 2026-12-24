import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ServiceList from "@/components/ServiceList";
import Process from "@/components/Process";
import Marquee from "@/components/Marquee";
import Contact from "@/components/Contact";

export default function ServicesPage() {
  return (
    <main>
      <PageHero light="Every lever" strong="of growth." intro="Websites, apps, marketing, CRM and AI automation, built by one senior team that is obsessed with your numbers." />
      <ServiceList />
      <Marquee />
      <Process />
      <Contact />
    </main>
  );
}

export const metadata: Metadata = { title: "Services", description: "Websites, mobile apps, UI/UX, marketing, cloud, CRM and AI automation: every lever of growth from one senior team." };
