// All site copy lives here so it can be swapped for Tecnofyre's final wording in one place.
// Case figures and client quotes below are SAMPLE content — replace with real ones before launch.

// `href` is a page; `hash` (optional) is the matching section on the homepage.
export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  headline: { light: "Ideas on fyre,", strong: "products that scale." },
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
    { title: "Services", links: [
      { label: "Web Development", href: "/services#web-development" },
      { label: "Mobile Apps", href: "/services#mobile-apps" },
      { label: "UI / UX Design", href: "/services#ui-ux-design" },
      { label: "Digital Marketing", href: "/services#digital-marketing-seo" },
      { label: "AI & Automation", href: "/services#ai-automation" },
    ] },
    { title: "Company", links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Process", href: "/#process" },
      { label: "Contact", href: "/contact" },
    ] },
  ],
};

// TODO: confirm Tecnofyre's real contact address.
export const contact = { email: "hello@tecnofyre.com", site: "https://tecnofyre.com" };

export const slug = (t: string) => t.toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Services page: what each engagement includes.
export const serviceDetails: Record<string, { intro: string; deliverables: string[]; stack: string[] }> = {
  "Web Development": {
    intro: "Marketing sites, e-commerce stores and web applications engineered for speed, search and conversion — and easy for your team to update.",
    deliverables: ["Custom websites & landing pages", "E-commerce (Shopify, WooCommerce, headless)", "Web apps, dashboards & portals", "CMS setup and content migration"],
    stack: ["Next.js", "React", "Laravel", "WordPress", "Shopify"],
  },
  "Mobile Apps": {
    intro: "Cross-platform apps that feel native, from first prototype to store launch and the updates that follow.",
    deliverables: ["iOS & Android apps", "MVPs for startups", "API & backend integration", "App Store / Play Store launch"],
    stack: ["Flutter", "React Native", "Firebase", "Node.js"],
  },
  "UI / UX Design": {
    intro: "Research-led product and interface design that makes complex products feel simple — and gives developers a system, not a pile of screens.",
    deliverables: ["UX research & audits", "Wireframes & clickable prototypes", "Visual design & brand UI", "Design systems"],
    stack: ["Figma", "FigJam", "Protopie"],
  },
  "Digital Marketing & SEO": {
    intro: "Paid, organic and content marketing tied to real numbers: qualified traffic, leads and revenue, reported transparently every month.",
    deliverables: ["Google & Meta Ads", "Technical & local SEO", "Content & social media", "Analytics & conversion tracking"],
    stack: ["Google Ads", "Meta Ads", "GA4", "Search Console"],
  },
  "Cloud & DevOps": {
    intro: "Infrastructure that scales with you and stays up: hosting, pipelines, monitoring and security handled end to end.",
    deliverables: ["Cloud setup & migration", "CI/CD pipelines", "Monitoring & uptime", "Maintenance & support plans"],
    stack: ["AWS", "Vercel", "Docker", "GitHub Actions"],
  },
  "AI & Automation": {
    intro: "Practical AI that saves hours every week — assistants, chatbots and automations connected to the tools your team already uses.",
    deliverables: ["AI chatbots & assistants", "Workflow automation", "Document & data processing", "AI features inside your product"],
    stack: ["OpenAI", "Claude", "n8n", "Zapier"],
  },
};

export const about = {
  story: [
    "Tecnofyre is a technology studio for businesses that want more from digital than a pretty website. We bring strategy, design, engineering and marketing together in one team, so ideas move from whiteboard to launch without getting lost between agencies.",
    "We work in small, senior teams, ship in weekly increments and measure everything — because the goal isn't a deliverable, it's growth you can see.",
  ],
  values: [
    { title: "Outcomes over output", body: "We agree on the numbers that matter first, then design and build toward them." },
    { title: "Craft in the details", body: "Fast load times, clean code, accessible interfaces and pixel-level polish are the default." },
    { title: "Radical transparency", body: "Weekly demos, shared boards and honest estimates. No black boxes, no surprises." },
    { title: "Partners, not vendors", body: "We stay after launch — iterating, maintaining and growing the product with you." },
  ],
};

export const faqs = [
  { q: "How much does a project cost?", a: "It depends on scope. After a free consultation we send a fixed-price proposal or a monthly retainer estimate, broken down by phase, so you know exactly what you're paying for." },
  { q: "How long does a website or app take?", a: "A marketing website usually takes 3–6 weeks; e-commerce and web apps 6–12 weeks; mobile MVPs 8–14 weeks. You'll get a timeline with milestones before we start." },
  { q: "Do you work with startups and small businesses?", a: "Yes. We tailor the scope to your stage, from a lean MVP or launch site to ongoing growth for established brands." },
  { q: "What happens after launch?", a: "We offer maintenance and growth plans covering updates, security, hosting, performance and marketing — or a clean handover to your team." },
  { q: "Can you work with our existing team or codebase?", a: "Absolutely. We regularly extend in-house teams, take over existing products and improve what's already there." },
];
