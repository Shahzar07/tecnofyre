// All site copy lives here so it can be swapped for Tecnofyre's final wording in one place.
// Case figures and client quotes below are SAMPLE content — replace with real ones before launch.

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  lines: [
    { text: "Tech partner that", accent: false },
    { text: "builds products that scale,", accent: true },
    { text: "not just pretty pages", accent: false },
  ],
  intro:
    "We design, build and grow websites, apps and software that turn visitors into customers and ideas into revenue.",
  cta: "Start your project",
  industries: { value: 15, suffix: "+", label: "industries", sub: "we've shipped for: from e-commerce to healthcare and SaaS" },
};

export type Service = { title: string; body: string; icon: IconName; tag?: string };
export type IconName = "code" | "phone" | "pen" | "chart" | "cloud" | "spark";

export const services: Service[] = [
  { title: "Web Development", icon: "code", body: "Fast, secure, SEO-ready websites and web apps on Next.js, React, Laravel and WordPress — built to convert." },
  { title: "Mobile Apps", icon: "phone", body: "Native-feel iOS and Android apps with Flutter and React Native, from MVP to App Store launch." },
  { title: "UI / UX Design", icon: "pen", body: "Research-led product design, design systems and prototypes that make complex things feel effortless." },
  { title: "Digital Marketing & SEO", icon: "chart", body: "Google & Meta Ads, technical SEO and content that bring qualified traffic and measurable leads." },
  { title: "Cloud & DevOps", icon: "cloud", body: "Scalable AWS and Vercel infrastructure, CI/CD pipelines, monitoring and 24/7 maintenance." },
  { title: "AI & Automation", icon: "spark", tag: "New", body: "Custom AI assistants, chatbots and workflow automation that cut manual work and speed up teams." },
];

export type Case = { no: string; title: string; niche: string; results: string[]; hue: number };
export const cases: Case[] = [
  { no: "#1", title: "E-commerce Platform", niche: "fashion retail", results: ["+62% online revenue", "1.2s average load time"], hue: 330 },
  { no: "#2", title: "Fitness Mobile App", niche: "health startup", results: ["50k+ downloads", "4.8★ store rating"], hue: 345 },
  { no: "#3", title: "SaaS Dashboard", niche: "B2B logistics", results: ["−40% manual work", "3× faster reporting"], hue: 320 },
  { no: "#4", title: "SEO + Google Ads", niche: "real estate", results: ["3× qualified leads", "−35% cost per lead"], hue: 338 },
  { no: "#5", title: "Brand & Website", niche: "healthcare clinic", results: ["+85% online bookings", "Top-3 local rankings"], hue: 312 },
];

export const process = [
  { step: "Discover", body: "Workshops, audits and competitor research to define goals, users and the shortest path to results." },
  { step: "Design", body: "Wireframes, visual direction and clickable prototypes you approve before a line of code." },
  { step: "Develop", body: "Agile sprints, weekly demos and clean, tested code on a modern, scalable stack." },
  { step: "Launch & grow", body: "Go-live, analytics, SEO and campaigns — then we iterate on real data, month after month." },
];

export const stack = ["Next.js", "React", "Flutter", "Node.js", "Laravel", "Shopify", "WordPress", "AWS", "Figma", "Google Ads", "Meta Ads", "OpenAI"];

export const testimonials = [
  { quote: "In four months Tecnofyre rebuilt our store and doubled our online sales. Finally, a tech team that talks business.", name: "Founder", role: "D2C fashion brand" },
  { quote: "They understood our product fast and shipped an app our users actually love. Weekly demos kept us in control.", name: "CEO", role: "Fitness startup" },
  { quote: "The new dashboard replaced three spreadsheets and hours of manual work every day. The team feels like ours.", name: "Operations Head", role: "Logistics company" },
  { quote: "Clear plan, transparent reporting and leads that convert. Every decision is backed by data.", name: "Marketing Director", role: "Real estate group" },
  { quote: "From branding to booking system, everything just works — and patients notice the difference.", name: "Managing Partner", role: "Healthcare clinic" },
];

export const footer = {
  blurb: "Tecnofyre is a full-cycle technology studio: strategy, design, development and growth under one roof.",
  cols: [
    { title: "Services", links: ["Web Development", "Mobile Apps", "UI / UX Design", "Digital Marketing", "AI & Automation"] },
    { title: "Company", links: ["About", "Work", "Process", "Careers", "Contact"] },
  ],
};

// TODO: confirm Tecnofyre's real contact address.
export const contact = { email: "hello@tecnofyre.com", site: "https://tecnofyre.com" };
