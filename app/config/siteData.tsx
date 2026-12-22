/**
 * SITE CONTENT CONFIG
 * Edit every piece of copy, link, contact detail and social URL for the template
 * from this single file. No JSX changes required.
 */

import type { JSX } from "react";

/* ========================================================================== */
/*  BRAND                                                                     */
/* ========================================================================== */

export const brand = {
  /** Company / product name (used in title, footer, navbar logo alt) */
  name: "Skyleys",
  /** Short tagline used in footer paragraph and meta description */
  tagline:
    "A full-service digital marketing agency engineering data-driven growth for ambitious brands worldwide.",
  /** Logo (wordmark only) path in /public */
  logoTextSrc: "/skyleys-text-ky.svg", // trial: K+Y joined. Original: "/skyleys-text.svg" (width 2317)
  logoTextWidth: 2182,
  logoTextHeight: 426,
};

/* ========================================================================== */
/*  CONTACT                                                                   */
/* ========================================================================== */

export const contact = {
  email: "info@skyleys.com",
  phone: "+94 71 572 0948",
  /** Street address. Left empty for now: the "Visit Us" row is hidden while this is "". Fill in to show it again. */
  address: "",
  /**
   * WhatsApp number in international format WITHOUT the "+" symbol.
   * Used to build https://wa.me/<number>?text=... deep links.
   * Replace with your business WhatsApp number.
   */
  whatsappNumber: "94715720948",
};

/* ========================================================================== */
/*  SOCIAL                                                                    */
/* ========================================================================== */

export const social = {
  facebook: "#",
  instagram: "#",
  linkedin: "#",
  twitter: "#",
  dribbble: "#",
};

/* ========================================================================== */
/*  SEO METADATA                                                              */
/* ========================================================================== */

/** Public site URL. Set NEXT_PUBLIC_SITE_URL in production (e.g. https://yourdomain.com). */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const seo = {
  title: "Skyleys — Digital Marketing, Web & AI Solutions",
  description:
    "Skyleys is a digital agency for SEO, performance marketing, brand identity, web and app development, and practical AI solutions that help your business grow.",
  keywords: [
    "digital marketing agency",
    "SEO",
    "performance marketing",
    "brand identity",
    "web development",
    "app development",
    "AI solutions",
  ],
};

/* ========================================================================== */
/*  NAVBAR                                                                    */
/* ========================================================================== */

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
  /** Extra classes for the DESKTOP bar item only (the mobile menu always lists every item).
   *  Use to hide an item on narrower desktops where the bar would run into the logo. */
  desktopClassName?: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "AI Solutions", href: "/#ai-solutions", desktopClassName: "hidden min-[1100px]:block" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Contact", href: "/#contact" },
];

/* ========================================================================== */
/*  HERO                                                                      */
/* ========================================================================== */

export const hero = {
  headlineLine1: "Elevate Your",
  /** Highlighted middle line rendered with brand gradient */
  headlineHighlight: "Brand",
  headlineLine3: "Presence",
  subtitle:
    "We craft data-driven digital marketing strategies that amplify your brand, engage audiences, and drive measurable growth for your business.",
  primaryCta: { label: "Start Your Campaign", href: "/#contact" },
  secondaryCta: { label: "View Our Work", href: "/#portfolio" },
  image:
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=75",
  imageAlt: "Marketing team collaborating on strategy",
  /** Steps shown in the 3D workflow on the hero's right side (left → right). */
  workflow: [
    {
      title: "Idea",
      description: "Discovery & strategy",
      icon: "idea",
      duration: "~1 week",
      points: ["Goals, audience & competitor research", "Channel and campaign strategy", "Clear KPIs from day one"],
      href: "/#about",
      linkLabel: "How we think",
    },
    {
      title: "AI Agents",
      description: "AI agents built for you",
      icon: "agent",
      duration: "1–3 weeks",
      points: ["Custom AI agents for content & outreach", "Automations wired into your tools", "Trained on your brand voice"],
      href: "/#ai-solutions",
      linkLabel: "See AI solutions",
    },
    {
      title: "Manual Review",
      description: "Human quality check",
      icon: "review",
      duration: "Ongoing",
      points: ["Every output checked by our team", "Brand, tone & accuracy review", "Approve before anything goes live"],
      href: "/#services",
      linkLabel: "Our process",
    },
    {
      title: "Marketing",
      description: "Launch & growth",
      icon: "marketing",
      duration: "Continuous",
      points: ["Multi-channel campaign launch", "Live performance tracking", "Optimise for measurable growth"],
      href: "/#portfolio",
      linkLabel: "See results",
    },
  ] as const,
  stats: [
    { value: 8, suffix: "", label: "Core Services" },
    { value: 14, suffix: "", label: "AI Solutions" },
    { value: 1, suffix: "", label: "Team, Strategy to Launch" },
  ],
};

/* ========================================================================== */
/*  ABOUT                                                                     */
/* ========================================================================== */

export const about = {
  eyebrow: "About Us",
  headlineLine1: "We don’t just build campaigns.",
  headlineLine2Prefix: "We build",
  headlineHighlight: "brands.",
  paragraphs: [
    "Based at the intersection of creativity and data, Skyleys is a full-service digital marketing agency dedicated to empowering businesses. We understand that in today's saturated digital landscape, generalized strategies fall flat.",
    "That’s why we craft bespoke, laser-focused solutions tailored precisely to your brand’s DNA and your audience’s behavior. From technical SEO frameworks to immersive content campaigns, we engineer growth systems that scale.",
  ],
  values: [
    { title: "Data-Driven Approach", desc: "No guesswork. Just analytics and actionable insights." },
    { title: "Creative Impact", desc: "Design-led work that captures attention." },
    { title: "Transparent ROI", desc: "Clear reporting on every metric that matters." },
    { title: "Dedicated Experts", desc: "A seasoned team fully committed to your success." },
    { title: "Agile Execution", desc: "Rapid iterations to stay ahead of market trends." },
    { title: "Global Reach", desc: "Strategies designed to scale across localized markets." },
  ],
};

/* ========================================================================== */
/*  SERVICES                                                                  */
/* ========================================================================== */

export type Service = {
  title: string;
  desc: string;
  icon: JSX.Element;
  num: string;
  details: string[];
  /** Optional secondary button in the popup (e.g. jump to a related section). */
  link?: { label: string; href: string };
};

export const servicesEyebrow = "Our Capabilities";
export const servicesHeadlineLine1 = "End-to-End Solutions for ";
export const servicesHeadlineHighlight = "Digital Dominance";

export const services: Service[] = [
  {
    title: "Search Engine Optimization",
    desc: "Data-backed SEO strategies to dominate search results and drive high-intent organic traffic to your brand.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 10v4m0 0l-2-2m2 2l2-2" />
      </svg>
    ),
    num: "01",
    details: [
      "Comprehensive Technical SEO Audits",
      "High-intent Keyword Strategy & Mapping",
      "Authoritative Link Building Campaigns",
      "Local SEO & Google Business Optimization",
    ],
  },
  {
    title: "Performance Marketing",
    desc: "Hyper-targeted paid media campaigns across Google, Meta, and LinkedIn designed for maximum ROI and low CPA.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    num: "02",
    details: [
      "Google Search & Shopping Ads Management",
      "Social Media Advertising (Meta, TikTok, LinkedIn)",
      "Advanced Retargeting & Lookalike Audiences",
      "A/B Ad Creative & Copy Testing",
    ],
  },
  {
    title: "Brand Strategy & Identity",
    desc: "Comprehensive brand positioning, visual identity design, and messaging frameworks that resonate with your audience.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    num: "03",
    details: [
      "Brand Archetype & Voice Development",
      "Logo Design & Visual Asset Creation",
      "Comprehensive Brand Guidelines",
      "Market Positioning Strategy",
    ],
  },
  {
    title: "Web Development",
    desc: "High-performance, beautifully designed, and conversion-optimized websites built on modern tech stacks.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    num: "04",
    details: [
      "Custom Frontend Engineering (React/Next.js)",
      "E-Commerce Solutions (Shopify/WooCommerce)",
      "CMS Architecture & Migration (WordPress/Webflow)",
      "Technical Performance & Speed Optimization",
    ],
  },
  {
    title: "App Development",
    desc: "Mobile and web apps designed around your users, from first prototype through launch and ongoing support.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 18.5h2" />
      </svg>
    ),
    num: "05",
    details: [
      "iOS & Android App Development",
      "Web Apps & Progressive Web Apps",
      "UI/UX Design & Prototyping",
      "API Integrations, Launch & Support",
    ],
  },
  {
    title: "Content Marketing",
    desc: "Engaging, authoritative content that builds trust, nurtures leads, and establishes your brand as an industry leader.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
    num: "06",
    details: [
      "Editorial Calendar & Content Strategy",
      "Long-form SEO Articles & Blog Posts",
      "Whitepapers, E-Books & Case Studies",
      "Email Newsletters & Nurture Sequences",
    ],
  },
  {
    title: "Conversion Optimization",
    desc: "A/B testing and UX refinements to minimize friction and maximize the percentage of visitors who convert.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
      </svg>
    ),
    num: "07",
    details: [
      "Heatmap & User Session Analysis",
      "Multivariate Landing Page Testing",
      "Checkout Funnel Streamlining",
      "Conversion Copywriting Refinements",
    ],
  },
  {
    title: "AI Solutions",
    desc: "Practical AI services, from getting found in AI search to chatbots, automation and content, built around your goals.",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 4l1.6 4.4L16 10l-4.4 1.6L10 16l-1.6-4.4L4 10l4.4-1.6zM18 14l.8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8z" />
      </svg>
    ),
    num: "08",
    details: [
      "AI Search Optimization (GEO/AEO)",
      "Custom AI Chatbots & Voice Agents",
      "Workflow & Sales Automation",
      "AI Content, Ad Creative & Video",
    ],
    link: { label: "Explore AI Solutions", href: "#ai-solutions" },
  },
];

/* ========================================================================== */
/*  AI SOLUTIONS                                                              */
/* ========================================================================== */

export type AIServiceCategory = {
  /** Stable id — AIService.category must match one of these. */
  id: string;
  /** Tab label. */
  label: string;
  /** One-line summary shown above the cards for the active tab. */
  blurb: string;
};

export type AIService = {
  title: string;
  desc: string;
  icon: JSX.Element;
  /** Must match an `aiCategories` id. */
  category: string;
  /** Three short capability bullets. */
  details: string[];
};

export const aiEyebrow = "AI Solutions";
export const aiHeadlineLine1 = "Practical AI That Puts ";
export const aiHeadlineHighlight = "Your Business Ahead";
export const aiSubtitle =
  "From getting found in AI search to automating the busywork, we build AI services around your goals and keep a human in the loop.";
export const aiCta = {
  text: "Not sure where AI fits in your business? Let's work it out together.",
  label: "Get in Touch",
  href: "/#contact",
};

export const aiCategories: AIServiceCategory[] = [
  { id: "search", label: "Be Found in AI Search", blurb: "Customers now ask AI assistants before they search. Make sure your brand is the answer." },
  { id: "build", label: "Build AI Into Your Site", blurb: "Give your website and phone line assistants that work around the clock." },
  { id: "automate", label: "Automate Your Workflow", blurb: "Connect your tools so leads, follow-ups and reports run without manual effort." },
  { id: "create", label: "Create at Scale", blurb: "Produce on-brand content, ads and video faster, with people still in charge of quality." },
  { id: "decide", label: "Decide with Data", blurb: "Turn your data into forecasts, personalization and a clear plan for adopting AI." },
];

const aiIconProps = { className: "h-7 w-7", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const aiServices: AIService[] = [
  {
    title: "AI Search Optimization",
    desc: "Get your brand cited when customers ask ChatGPT, Gemini, Perplexity and Google AI Overviews.",
    category: "search",
    icon: (
      <svg {...aiIconProps}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M15.8 15.8L20.5 20.5" />
        <path d="M11 8l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" />
      </svg>
    ),
    details: [
      "Entity & structured-data optimization",
      "Answer-ready content built to be cited",
      "Prompt mapping & competitor gap analysis",
    ],
  },
  {
    title: "AI Brand Visibility Monitoring",
    desc: "See what AI tools say about your brand, how often you appear against competitors, and fix what they get wrong.",
    category: "search",
    icon: (
      <svg {...aiIconProps}>
        <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    details: [
      "Share-of-voice tracking across AI platforms",
      "Sentiment & accuracy monitoring",
      "Monthly visibility reports with fixes",
    ],
  },
  {
    title: "Custom AI Chatbots",
    desc: "A 24/7 assistant trained on your own content that answers questions and captures qualified leads.",
    category: "build",
    icon: (
      <svg {...aiIconProps}>
        <path d="M5 4.5h14a1 1 0 011 1v9a1 1 0 01-1 1h-8l-4 4v-4H5a1 1 0 01-1-1v-9a1 1 0 011-1z" />
        <path d="M8.5 10h.01M12 10h.01M15.5 10h.01" strokeWidth={2.5} />
      </svg>
    ),
    details: [
      "Trained on your site, FAQs & documents",
      "Lead capture with live-agent handoff",
      "Web, WhatsApp & Messenger deployment",
    ],
  },
  {
    title: "AI Voice Agents",
    desc: "Voice assistants that answer calls, qualify callers and book appointments around the clock.",
    category: "build",
    icon: (
      <svg {...aiIconProps}>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0014 0M12 18v3" />
      </svg>
    ),
    details: [
      "Natural-sounding inbound call handling",
      "Appointment booking & calendar sync",
      "Call summaries sent to your CRM",
    ],
  },
  {
    title: "AI-Powered Web Features",
    desc: "Smart search, recommendations and instant quote tools that make your website work harder.",
    category: "build",
    icon: (
      <svg {...aiIconProps}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
        <path d="M12 11.5l.8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8z" />
      </svg>
    ),
    details: [
      "AI site search that understands intent",
      "Product & content recommendations",
      "Instant quote & smart-form tools",
    ],
  },
  {
    title: "AI Workflow Automation",
    desc: "Remove repetitive tasks by connecting your tools with automations that run on their own.",
    category: "automate",
    icon: (
      <svg {...aiIconProps}>
        <circle cx="5" cy="6" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="19" cy="12" r="2" />
        <path d="M7 6c4 0 5 6 10 6M7 18c4 0 5-6 10-6" />
      </svg>
    ),
    details: [
      "Lead routing & CRM follow-ups",
      "Email & WhatsApp nurture sequences",
      "Automated weekly reporting",
    ],
  },
  {
    title: "AI Lead Qualification",
    desc: "Respond to every lead instantly, score it, and book meetings with the ones worth your time.",
    category: "automate",
    icon: (
      <svg {...aiIconProps}>
        <path d="M3 5h18l-7 8v6l-4-2v-4z" />
      </svg>
    ),
    details: [
      "Instant lead response & scoring",
      "Automated meeting scheduling",
      "Sales-ready lead summaries",
    ],
  },
  {
    title: "Custom AI Agents",
    desc: "Task-focused agents that work across your tools to handle research, admin and customer requests.",
    category: "automate",
    icon: (
      <svg {...aiIconProps}>
        <rect x="5" y="8" width="14" height="11" rx="2" />
        <path d="M12 8V5M3 12v3M21 12v3M9.5 13h.01M14.5 13h.01M9.5 16.5h5" />
        <circle cx="12" cy="4" r="1" />
      </svg>
    ),
    details: [
      "Connected to your CRM, inbox & documents",
      "Human approval for important actions",
      "Monitoring, logging & guardrails",
    ],
  },
  {
    title: "AI Content at Scale",
    desc: "On-brand blog, social and email content produced faster and always edited by a human.",
    category: "create",
    icon: (
      <svg {...aiIconProps}>
        <path d="M6 3h8l4 4v14H6z" />
        <path d="M14 3v4h4M9 12h6M9 15h6M9 18h3" />
      </svg>
    ),
    details: [
      "Brand-voice guidelines & prompt libraries",
      "Human editing & fact-checking",
      "Multilingual content versions",
    ],
  },
  {
    title: "AI Ad Creative & Testing",
    desc: "Generate and test many ad and image variants to find the creative that actually converts.",
    category: "create",
    icon: (
      <svg {...aiIconProps}>
        <rect x="3" y="8" width="12" height="12" rx="1.5" />
        <path d="M9 8V5.5A1.5 1.5 0 0110.5 4h8A1.5 1.5 0 0120 5.5v8a1.5 1.5 0 01-1.5 1.5H15" />
      </svg>
    ),
    details: [
      "Rapid creative variant production",
      "Structured A/B & multivariate testing",
      "Creative performance insights",
    ],
  },
  {
    title: "AI Video & Avatar Content",
    desc: "Short videos, explainers and multilingual dubbing without the cost and lead time of traditional production.",
    category: "create",
    icon: (
      <svg {...aiIconProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M10.5 9.5l4 2.5-4 2.5z" />
      </svg>
    ),
    details: [
      "Explainer & social short-form video",
      "AI presenters & voiceovers",
      "Multilingual dubbing & subtitles",
    ],
  },
  {
    title: "Predictive Analytics & AI Reporting",
    desc: "Forecast budget, customer lifetime value and churn, and ask your dashboards questions in plain language.",
    category: "decide",
    icon: (
      <svg {...aiIconProps}>
        <path d="M4 4v16h16" />
        <path d="M7 15l4-4 3 3 5-6M15 8h4v4" />
      </svg>
    ),
    details: [
      "Forecasting & budget modeling",
      "Customer lifetime value & churn prediction",
      "Natural-language dashboards",
    ],
  },
  {
    title: "AI Personalization",
    desc: "Show each visitor segment the content, offers and emails most relevant to them.",
    category: "decide",
    icon: (
      <svg {...aiIconProps}>
        <circle cx="10" cy="8" r="3.5" />
        <path d="M3.5 20a6.5 6.5 0 0113 0" />
        <path d="M18.5 3.5l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" />
      </svg>
    ),
    details: [
      "Audience segmentation",
      "Dynamic website & email content",
      "Personalization testing & measurement",
    ],
  },
  {
    title: "AI Readiness Audit & Training",
    desc: "Find where AI fits in your business, with a clear roadmap, team training and responsible-use guidelines.",
    category: "decide",
    icon: (
      <svg {...aiIconProps}>
        <rect x="6" y="4" width="12" height="17" rx="2" />
        <path d="M9.5 4V3h5v1M9 13l2 2 4-4" />
      </svg>
    ),
    details: [
      "AI opportunity audit & roadmap",
      "Team workshops & training",
      "Privacy & governance guidance",
    ],
  },
];

/* ========================================================================== */
/*  PORTFOLIO                                                                 */
/* ========================================================================== */

/**
 * Each project powers BOTH a portfolio grid card AND a full case-study page
 * at /case-studies/<slug>. The first half of fields (title..statsLabel) drive
 * the card; the second half (client..gallery) drive the case study page.
 */
export type Project = {
  /** URL slug — used in /case-studies/<slug>. Lowercase, kebab-case, no spaces. */
  slug: string;
  /** Title shown on the card and as the H1 on the case study page. */
  title: string;
  /** Filter category. Must match one in `portfolioFilters`. */
  category: string;
  /** Hero / card image (also used as the case-study page hero). */
  image: string;
  /** Headline metric shown on the card (also the lead metric of the case study). */
  stats: string;
  /** Subtitle for the headline metric. */
  statsLabel: string;

  /* ===== Case study page fields ===== */

  /** Short tagline shown under the hero on the case-study page. */
  tagline: string;
  /** Client name. */
  client: string;
  /** Client industry (e.g. "Financial Services"). */
  industry: string;
  /** Project duration (e.g. "12 weeks"). */
  timeline: string;
  /** Year the project shipped. */
  year: string;
  /** Services delivered on this engagement. */
  services: string[];

  /** "The Challenge" body copy. Plain paragraph (can include \n\n for breaks). */
  challenge: string;
  /** "Our Approach" body copy. Plain paragraph (can include \n\n for breaks). */
  approach: string;

  /** Result metrics displayed in a 3-up grid on the case study page. */
  results: { value: string; label: string; description?: string }[];

  /** 2-3 additional images shown in the gallery section. */
  gallery: string[];
};

export const portfolioEyebrow = "Sample Work";
export const portfolioHeadlinePrefix = "Concept Projects that ";
export const portfolioHeadlineHighlight = "Show Our Process";
export const portfolioFilters = ["All", "Marketing", "Branding", "Development", "SEO"];

export const projects: Project[] = [
  {
    slug: "fintech-app-launch",
    title: "FinTech App Launch",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=75",
    stats: "Concept",
    statsLabel: "Launch Campaign",
    tagline: "A concept launch plan for a mobile banking app: segmented paid media, conversion-focused landing pages and clear attribution from day one.",
    client: "Concept project",
    industry: "Financial Services",
    timeline: "12 weeks (typical)",
    year: "2026",
    services: ["Performance Marketing", "Brand Strategy", "Landing Page Optimization"],
    challenge:
      "A pre-launch fintech app needs to enter a crowded market against incumbents with far larger ad budgets, with little brand recognition and a short window before its next funding milestone.",
    approach:
      "We would start with three high-intent audience personas, run tightly segmented Meta and Google campaigns, and build landing pages around one clear promise. Every channel is tracked end to end in a simple attribution dashboard, and creatives are refreshed weekly to fight ad fatigue.",
    results: [
      { value: "3", label: "Audience Personas", description: "defined in discovery" },
      { value: "4", label: "Landing Page Variants", description: "tested against each other" },
      { value: "1", label: "Attribution Dashboard", description: "from first click to first deposit" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=1200&q=75",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&q=75",
      "https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=1200&q=75",
    ],
  },
  {
    slug: "ecobrand-identity",
    title: "EcoBrand Identity",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=75",
    stats: "Concept",
    statsLabel: "Brand Identity",
    tagline: "A concept rebrand for a sustainable goods company: one consistent identity across a growing product range.",
    client: "Concept project",
    industry: "Sustainable Consumer Goods",
    timeline: "16 weeks (typical)",
    year: "2026",
    services: ["Brand Strategy", "Visual Identity", "Packaging Design", "Brand Guidelines"],
    challenge:
      "A long-established sustainable goods company has grown into dozens of products under a fragmented visual identity. Retailers struggle to merchandise the brand and customers cannot tell the products apart from competitors.",
    approach:
      "We would run a discovery phase of stakeholder interviews, retail audits and customer workshops, then build a brand archetype, refreshed wordmark, modular packaging system and a full guideline document. Each decision is tested against one question: does this make the planet feel cared for?",
    results: [
      { value: "1", label: "Refreshed Wordmark", description: "with usage rules" },
      { value: "1", label: "Packaging System", description: "modular across the range" },
      { value: "1", label: "Brand Guidelines", description: "ready for retailers and partners" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=75",
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=75",
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1200&q=75",
    ],
  },
  {
    slug: "global-ecom-scaling",
    title: "Global E-Com Scaling",
    category: "SEO",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=75",
    stats: "Concept",
    statsLabel: "Technical SEO",
    tagline: "A concept SEO programme for a multi-market online store: fix the technical foundations, then grow with content.",
    client: "Concept project",
    industry: "E-Commerce",
    timeline: "8 months (typical)",
    year: "2026",
    services: ["Technical SEO", "Content Strategy", "Internal Linking Architecture"],
    challenge:
      "A large e-commerce catalogue sold in many markets is out-ranked for most commercial keywords because of crawl issues, duplicate content, hreflang errors and no editorial strategy for long-tail searches.",
    approach:
      "We would begin with a full technical audit covering canonicals, hreflang and page speed on category pages. In parallel we build an editorial calendar mapped to buyer intent and an internal-linking system driven by the product catalogue.",
    results: [
      { value: "1", label: "Technical Audit", description: "prioritised by impact" },
      { value: "100", label: "Article Calendar", description: "mapped to buyer intent" },
      { value: "1", label: "Internal Linking System", description: "tied to the product catalogue" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=1200&q=75",
      "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=1200&q=75",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=75",
    ],
  },
  {
    slug: "saas-platform-redesign",
    title: "SaaS Platform Redesign",
    category: "Development",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=75",
    stats: "Concept",
    statsLabel: "Website Rebuild",
    tagline: "A concept rebuild of a SaaS marketing site and sign-up flow, focused on speed, clarity and measurement.",
    client: "Concept project",
    industry: "B2B SaaS",
    timeline: "10 weeks (typical)",
    year: "2026",
    services: ["Web Development", "UX Research", "Conversion Optimization"],
    challenge:
      "An ageing marketing site built on a generic template loads slowly and loses many visitors during sign-up. Sales and marketing cannot agree why, because the experience is not instrumented.",
    approach:
      "We would rebuild the site on Next.js with a custom design system, optimise load speed, and redesign sign-up around a single-screen value proposition. Key components are instrumented so future ideas can be tested in days, not months.",
    results: [
      { value: "1", label: "Custom Design System", description: "reusable across pages" },
      { value: "1", label: "Redesigned Sign-Up Flow", description: "single-screen value proposition" },
      { value: "100%", label: "Instrumented Key Steps", description: "ready for A/B testing" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?w=1200&q=75",
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=75",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1200&q=75",
    ],
  },
  {
    slug: "luxury-fashion-campaign",
    title: "Luxury Fashion Campaign",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&q=75",
    stats: "Concept",
    statsLabel: "Campaign",
    tagline: "A concept spring-collection campaign for a fashion label, combining creative direction, paid social and influencer partnerships.",
    client: "Concept project",
    industry: "Luxury Apparel",
    timeline: "6 weeks (typical)",
    year: "2026",
    services: ["Creative Direction", "Paid Social", "Influencer Strategy"],
    challenge:
      "A fashion label is launching a seasonal capsule in a cautious market. Its previous launch did not return enough on ad spend to justify the budget, so the next one needs a sharper concept and tighter testing.",
    approach:
      "We would lead with one clear creative concept and a media plan that pairs curated influencer partnerships with a retargeting layer on Meta. Every creative variant is tested head to head before it is scaled.",
    results: [
      { value: "1", label: "Creative Concept", description: "with campaign assets" },
      { value: "3", label: "Channel Layers", description: "influencer, paid social, retargeting" },
      { value: "1", label: "Test Bracket", description: "for every creative variant" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=75",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&q=75",
      "https://images.unsplash.com/photo-1485518882345-15568b007407?w=1200&q=75",
    ],
  },
  {
    slug: "healthtech-portal",
    title: "HealthTech Portal",
    category: "Development",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=75",
    stats: "Concept",
    statsLabel: "Web App",
    tagline: "A concept patient portal designed for older users: accessible, fast on mobile networks and simple to use every day.",
    client: "Concept project",
    industry: "Digital Health",
    timeline: "14 weeks (typical)",
    year: "2026",
    services: ["Web Development", "UX Research", "Accessibility Audit"],
    challenge:
      "A patient portal built on a white-label product is dense, hard for older users to navigate and slow on mobile networks, so few patients use it, including those who would benefit most.",
    approach:
      "We would rebuild it as a Next.js progressive web app with a senior-friendly interface, WCAG 2.2 AA as the target, and offline support for reminders and appointment cards. Personalisation would use a few opt-in goals rather than complex algorithms.",
    results: [
      { value: "AA", label: "WCAG 2.2 Target", description: "accessibility built in from the start" },
      { value: "1", label: "Offline-Ready App", description: "reminders and appointment cards" },
      { value: "1", label: "Senior-Friendly UI", description: "tested with older users" },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=75",
      "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=1200&q=75",
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&q=75",
    ],
  },
];

/* ========================================================================== */
/*  TESTIMONIALS                                                              */
/* ========================================================================== */

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  /** Optional photo URL. Leave it out to show the placeholder avatar. */
  image?: string;
};

export const testimonialsEyebrow = "Client Success";
export const testimonialsHeadlinePrefix = "Don't Just Take Our ";
export const testimonialsHeadlineHighlight = "Word For It";

/** Add real, permission-approved client quotes here; the Testimonials section appears automatically once there is at least one. */
export const testimonials: Testimonial[] = [];

/* ========================================================================== */
/*  CONTACT SECTION                                                           */
/* ========================================================================== */

export const contactSection = {
  eyebrow: "Get in Touch",
  headlineLine1: "Ready to Accelerate",
  headlineLine2: "Your Growth?",
  description:
    "Let's discuss how our data-driven strategies can transform your digital presence and drive measurable results for your business.",
};

/* ========================================================================== */
/*  FOOTER                                                                    */
/* ========================================================================== */

export const footerLinks = {
  services: [
    { label: "SEO Strategy", href: "/#services" },
    { label: "Performance Marketing", href: "/#services" },
    { label: "Brand Identity", href: "/#services" },
    { label: "Web Development", href: "/#services" },
    { label: "App Development", href: "/#services" },
    { label: "Content Marketing", href: "/#services" },
    { label: "Conversion Optimization", href: "/#services" },
    { label: "AI Solutions", href: "/#ai-solutions" },
  ],
  company: [
    { label: "About Us", href: "/#about" },
    { label: "Our Work", href: "/#portfolio" },
    { label: "Contact", href: "/#contact" },
  ],
  resources: [
    { label: "Case Studies", href: "/#portfolio" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export const footerBottomLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/privacy#cookies" },
];

