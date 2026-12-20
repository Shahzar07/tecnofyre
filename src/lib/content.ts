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
  headline: { light: "Ideas on fyre,", strong: "growth on autopilot." },
  lines: [
    { text: "Tech partner that", accent: false },
    { text: "builds products that scale,", accent: true },
    { text: "not just pretty pages", accent: false },
  ],
  intro:
    "Websites, apps, CRM and AI automation that turn your boldest ideas into revenue, then keep it growing while you sleep.",
  cta: "Start your project",
  industries: { value: 15, suffix: "+", label: "industries", sub: "we've shipped for: from e-commerce to healthcare and SaaS" },
};

export type Service = { title: string; body: string; icon: IconName; tag?: string };
export type IconName = "code" | "phone" | "pen" | "chart" | "cloud" | "spark";

export const services: Service[] = [
  { title: "Web Development", icon: "code", body: "Blazing-fast sites and web apps that rank, convert and never make a visitor wait. Built on Next.js, Shopify and WordPress." },
  { title: "Mobile Apps", icon: "phone", body: "iOS and Android apps people actually keep on their home screen, from first MVP to store launch and beyond." },
  { title: "UI / UX Design", icon: "pen", body: "Interfaces so clear nobody needs a manual, plus design systems your developers will thank you for." },
  { title: "Digital Marketing & SEO", icon: "chart", body: "Ads, SEO and content that fill your pipeline with people ready to buy, tracked to the last click." },
  { title: "Cloud & DevOps", icon: "cloud", body: "Rock-solid hosting, automatic deploys and round-the-clock monitoring, so you're online when it counts." },
  { title: "AI & Automation", icon: "spark", tag: "New", body: "AI agents, chatbots and CRM workflows on GoHighLevel, HubSpot and Zapier that do the busywork while your team sells." },
];

export type Case = {
  no: string;
  title: string;
  niche: string;
  hue: number;
  results: { value: string; label: string }[];
  image?: string;
  concept?: boolean;
  client?: string;
  summary?: string;
  timeframe?: string;
  problem?: string;
  plan?: string[];
};

export const cases: Case[] = [
  { no: "#1", title: "E-commerce Platform", niche: "fashion retail", hue: 330, concept: true,
    summary: "Concept: a fast online store with simple checkout and product pages built to convert.",
    problem: "Fashion stores lose buyers to slow pages and long checkouts.",
    plan: ["Fast product and category pages", "One-page checkout", "Mobile-first design", "Analytics to track conversion"],
    results: [{ value: "+30%", label: "online revenue" }, { value: "<2s", label: "load time" }] },
  { no: "#2", title: "Fitness Mobile App", niche: "health startup", hue: 345, concept: true,
    summary: "Concept: a workout app with training plans, streaks and reminders that bring users back daily.",
    problem: "Most fitness apps are deleted within a week because users lose motivation.",
    plan: ["Personalised training plans", "Streaks and progress tracking", "Smart reminders", "iOS and Android from one codebase"],
    results: [{ value: "10k", label: "downloads in year one" }, { value: "4.5+", label: "store rating" }] },
  { no: "#3", title: "SaaS Dashboard", niche: "B2B logistics", hue: 320, concept: true,
    summary: "Concept: one dashboard that replaces manual spreadsheets with live shipment reports.",
    problem: "Logistics teams waste hours moving shipment data between spreadsheets.",
    plan: ["Live shipment dashboard", "Automated daily reports", "Role-based access", "Integrations with existing tools"],
    results: [{ value: "−30%", label: "manual work" }, { value: "2×", label: "faster reporting" }] },
  { no: "#4", title: "SEO + Google Ads", niche: "real estate", hue: 338, concept: true,
    summary: "Concept: a local SEO and ads plan that brings in qualified property leads at a lower cost.",
    problem: "Real estate leads are expensive and most clicks never turn into enquiries.",
    plan: ["Local SEO and Google Business setup", "Ads built around buyer intent", "Landing pages for each campaign", "Monthly lead and cost reporting"],
    results: [{ value: "2×", label: "qualified leads" }, { value: "−20%", label: "cost per lead" }] },
  { no: "#5", title: "Brand & Website", niche: "healthcare clinic", hue: 312, concept: true,
    summary: "Concept: a clean clinic website with online booking and local search visibility.",
    problem: "Clinics lose patients because they are hard to find and hard to book.",
    plan: ["Clear brand and website", "Online appointment booking", "Local search optimisation", "Fast, accessible pages"],
    results: [{ value: "+40%", label: "online bookings" }, { value: "Top 5", label: "local rankings" }] },
];


export const process = [
  { step: "Discover", body: "We dig into your numbers, customers and competitors to find the shortest route to revenue." },
  { step: "Design", body: "You click through the real thing before a single line of code is written. No surprises later." },
  { step: "Build", body: "Tight weekly sprints, live demos and clean, tested code. You watch it come to life." },
  { step: "Launch & scale", body: "We go live, then keep tuning with real data: SEO, ads and automations that compound month after month." },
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
  blurb: "Tecnofyre builds the websites, apps and automations that ambitious brands run on, and stays to make them grow.",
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
    intro: "Your website is your hardest-working salesperson. We make it fast, findable and impossible to scroll past, and easy for your team to update.",
    deliverables: ["Custom websites & landing pages", "E-commerce (Shopify, WooCommerce, headless)", "Web apps, dashboards & portals", "CMS setup and content migration"],
    stack: ["Next.js", "React", "Laravel", "WordPress", "Shopify"],
  },
  "Mobile Apps": {
    intro: "Apps that feel native on every phone, shipped fast as an MVP and grown into a product people open every day.",
    deliverables: ["iOS & Android apps", "MVPs for startups", "API & backend integration", "App Store / Play Store launch"],
    stack: ["Flutter", "React Native", "Firebase", "Node.js"],
  },
  "UI / UX Design": {
    intro: "Good design is invisible until it's missing. We make complex products feel effortless, and hand developers a system, not a pile of screens.",
    deliverables: ["UX research & audits", "Wireframes & clickable prototypes", "Visual design & brand UI", "Design systems"],
    stack: ["Figma", "FigJam", "Protopie"],
  },
  "Digital Marketing & SEO": {
    intro: "Traffic is easy. Buyers are hard. We run ads, SEO and content against one scoreboard: qualified leads and revenue, reported every month.",
    deliverables: ["Google & Meta Ads", "Technical & local SEO", "Content & social media", "Analytics & Power BI dashboards"],
    stack: ["Google Ads", "Meta Ads", "GA4", "Power BI"],
  },
  "Cloud & DevOps": {
    intro: "The boring stuff, done brilliantly: hosting, deploys, monitoring and security that scale with you and never wake you up at 3am.",
    deliverables: ["Cloud setup & migration", "CI/CD pipelines", "Monitoring & uptime", "Maintenance & support plans"],
    stack: ["AWS", "Vercel", "Docker", "GitHub Actions"],
  },
  "AI & Automation": {
    intro: "Hire robots for the repetitive work. AI agents, chatbots and CRM automations that follow up every lead, sync every tool and give your team hours back each week.",
    deliverables: ["AI agents & chatbots", "CRM setup & automation (GHL, HubSpot)", "Workflow & RPA automation", "AI features inside your product"],
    stack: ["GoHighLevel", "HubSpot", "Zapier", "Make", "n8n", "UiPath", "Claude"],
  },
};

export const about = {
  story: [
    "Most agencies hand over a website and vanish. Tecnofyre was built to do the opposite: one senior team that designs, builds, launches and grows your product, and sticks around for the results.",
    "We work in tight sprints, show progress every week and measure everything, because launch day is the starting line, not the finish.",
  ],
  values: [
    { title: "Results first", body: "We agree on the numbers that matter before we design a single pixel." },
    { title: "Obsessive craft", body: "Fast, accessible, pixel-perfect. Details are the gap between good and unforgettable." },
    { title: "No black boxes", body: "Weekly demos, shared boards and honest estimates. You always know where things stand." },
    { title: "In it for the long game", body: "We stay after launch, improving, maintaining and growing what we built together." },
  ],
};

export const faqs = [
  { q: "How much does a project cost?", a: "It depends on scope. After a free consultation we send a fixed-price proposal or a monthly retainer estimate, broken down by phase, so you know exactly what you're paying for." },
  { q: "How long does a website or app take?", a: "A marketing website usually takes 3–6 weeks; e-commerce and web apps 6–12 weeks; mobile MVPs 8–14 weeks. You'll get a timeline with milestones before we start." },
  { q: "Do you work with startups and small businesses?", a: "Yes. We tailor the scope to your stage, from a lean MVP or launch site to ongoing growth for established brands." },
  { q: "What happens after launch?", a: "We offer maintenance and growth plans covering updates, security, hosting, performance and marketing — or a clean handover to your team." },
  { q: "Can you work with our existing team or codebase?", a: "Absolutely. We regularly extend in-house teams, take over existing products and improve what's already there." },
];

// About page: the team. Bios describe each role; photos live in /public/team (original colours, framed only).
export type Member = { name: string; role: string; photo: string; bio: string };
export const team: Member[] = [
  { name: "Muhammad Hayan", role: "CEO", photo: "/team/muhammad-hayan.webp",
    bio: "Sets the vision and keeps Tecnofyre aimed at one thing: measurable growth for every client. Hayan leads strategy, partnerships and culture, and makes sure every project ships with ambition and integrity." },
  { name: "Hamid Raza", role: "COO", photo: "/team/hamid-raza.webp",
    bio: "Turns big plans into smooth delivery. Hamid runs operations end to end, from resourcing and timelines to quality checks, so every project lands on time, on budget and without drama." },
  { name: "Muhammad Shahzar Asim", role: "Director of Tech & BD", photo: "/team/muhammad-shahzar-asim.webp",
    bio: "Where technology meets opportunity. Shahzar turns client ambitions into technical roadmaps, scopes solutions that pay for themselves and builds the partnerships that move Tecnofyre forward. Equally sharp in a pitch room and an architecture review." },
  { name: "Hasan Siddiqui", role: "CTO", photo: "/team/hasan-siddiqui.webp",
    bio: "Owns the technical vision and the standards behind it. Hasan architects secure, scalable systems, chooses the right stack for each product and keeps our code fast, clean and ready to grow." },
  { name: "Annas Zaman Qureshi", role: "CFO", photo: "/team/anas-zaman-qureshi.webp",
    bio: "Keeps Tecnofyre financially sharp. Anas leads finance, pricing and planning, so every proposal is transparent, every budget is respected and we can keep investing boldly in people and tools." },
  { name: "Sheikh Rafay", role: "Director of Engineering", photo: "/team/sheikh-rafay.webp",
    bio: "Leads the engineering teams that bring our products to life. Rafay runs sprints, code reviews and release pipelines, coaching developers to ship reliable, well-tested software week after week." },
  { name: "Muaaz Bin Shamshad", role: "Business Development Manager", photo: "/team/muaaz-bin-shamshad.webp",
    bio: "Your first hello at Tecnofyre. Muaaz listens first, uncovers what growth really means for your business and shapes the right mix of web, apps, marketing and automation to get you there." },
  { name: "Muhammad Ahad", role: "Product Designer", photo: "/team/muhammad-ahad.webp",
    bio: "Designs the experiences people remember. Ahad turns research and rough ideas into intuitive flows, polished interfaces and design systems that make products effortless to use and easy to build." },
  { name: "Tehami", role: "Senior Developer", photo: "/team/tehami.webp",
    bio: "Writes the code that makes it all work. Tehami builds fast, robust front ends and back ends, untangles the hardest technical problems and helps the team keep every codebase clean and maintainable." },
];
