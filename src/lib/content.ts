export const site = {
  name: "Vipul Dadhich",
  location: "Dubai, United Arab Emirates",
  headline: "Fintech & Crypto CTO · Founder-Operator · AI & Quant Systems Architect",
  email: "vipul.dadhich@gmail.com",
  linkedin: "https://www.linkedin.com/in/vipul-dadhich-97142659/",
  url: "https://vipuldadhich.com",
  title: "Vipul Dadhich | Fintech & Crypto CTO · Dubai",
  description:
    "Vipul Dadhich is a Dubai-based Fintech & Crypto CTO, founder-operator, and AI & quant systems architect. 15+ years of engineering and executive leadership across the USA, UK, Australia, Switzerland, and the UAE.",
} as const;

export const metrics = [
  {
    value: "15+ Years",
    label: "Engineering & Executive Leadership",
    detail:
      "10 years in the USA at near-CEO level; client acquisition across UK, USA, Australia, Switzerland; now in Dubai",
  },
  {
    value: "1,200+",
    label: "Projects Delivered",
    detail: "30+ enterprise programs, 15+ mobile apps",
  },
  {
    value: "2× VC-Funded",
    label: "Serial Entrepreneur",
    detail: "$1M raised per venture; USA H-1B visa",
  },
  {
    value: "6+ AI Systems",
    label: "Production AI Delivery",
    detail:
      "Including multi-strategy trading bots, dynamic pricing, and overnight AI-accelerated builds",
  },
] as const;

export const bio =
  "15+ years building technology organizations and mission-critical systems from 0→1 to enterprise scale. Spent 10 years in the USA operating at near-CEO level, networking with founders, speaking on stage, and acquiring clients across the UK (London), USA, Australia, and Switzerland. Core strengths: greenfield team building and SOPs/governance, gap analysis and anomaly resolution, vendor negotiation and cost optimization, multi-cloud DevOps/SRE, payment gateways, ledgers & booking engines, air-gapped MLM solutions, ERP integrations, AI architecture, and quantitative crypto trading infrastructure.";

export const capabilities = [
  {
    id: "leadership",
    title: "Greenfield CTO & Executive Engineering Leadership",
    body: "0→1 hiring, ~50-person scale, SOPs & operating governance, vendor negotiation, business continuity.",
  },
  {
    id: "quant",
    title: "Crypto, Quant & Trading Systems Architecture",
    body: "Market-data research, order-book depth, funding-rate arbitrage & screeners, spot-perp / perp-perp / reverse-carry blueprints, multi-leg OEMS.",
  },
  {
    id: "fintech",
    title: "Fintech, Payment Gateways, Ledgers & Enterprise ERP",
    body: "Stripe, PayPal, Razorpay, Square, ledgers & booking, air-gapped MLM, ANSI EDI, SAP S/4HANA, Oracle NetSuite, Microsoft Dynamics 365, Odoo, Adobe Commerce/Magento, Shopify.",
  },
  {
    id: "ai",
    title: "AI Engineering, Automation & Multi-Cloud DevOps/SRE",
    body: "6+ major AI projects, agentic workflows, overnight AI-accelerated builds, AI recommendation & dynamic pricing engines, AWS/Azure/GCP SRE.",
  },
] as const;

export type FilterId =
  | "all"
  | "leadership-quant"
  | "enterprise-commerce"
  | "ai-platforms";

export const filters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "leadership-quant", label: "Leadership & Quant" },
  { id: "enterprise-commerce", label: "Enterprise Commerce" },
  { id: "ai-platforms", label: "AI & Platforms" },
];

export type Category = Exclude<FilterId, "all">;

export const roles = [
  {
    id: "zentoera",
    org: "ZentoEra Technology",
    title: "Founding Member & CTO",
    period: "Apr 2026 – Present",
    place: "Dubai",
    categories: ["leadership-quant", "ai-platforms"] as Category[],
    summary:
      "Built the startup tech org from 0→1, hired the team, authored company SOPs and operating governance, architected the cloud/DevOps/SRE stack, implemented AI-accelerated workflows and overnight builds, and led crypto market-data research, funding-rate arbitrage & screener architecture, multi-strategy (spot-perp, perp-perp, reverse carry) blueprints, order-book depth analysis, and multi-leg OEMS design.",
    highlights: [
      "0→1 technology organization, hiring, SOPs, and operating governance",
      "Cloud, DevOps, and SRE architecture",
      "AI-accelerated workflows and overnight builds",
      "Crypto market-data research and order-book depth analysis",
      "Funding-rate arbitrage and screener architecture",
      "Spot-perp, perp-perp, and reverse-carry strategy blueprints",
      "Multi-leg OEMS design",
    ],
  },
  {
    id: "prompts",
    org: "Prompts Company",
    title: "Founder & AI Architect",
    period: "Jan 2026 – Present",
    place: "Independent venture",
    categories: ["ai-platforms"] as Category[],
    summary:
      "Designing intricate AI architectures, agentic workflows, and high-leverage automation systems.",
    highlights: [
      "AI architecture for high-leverage operating systems",
      "Agentic workflows and automation design",
    ],
  },
  {
    id: "independent-quant",
    org: "Independent Quant Developer & Trading Strategist",
    title: "Retail Automated Crypto Trading",
    period: "Mar 2025 – Mar 2026",
    place: "Independent practice",
    categories: ["leadership-quant"] as Category[],
    summary:
      "Designed and automated retail-level crypto trading strategies, execution scripts, and risk tooling in Python and Rust.",
    highlights: [
      "Retail-level automated crypto trading strategies",
      "Execution scripts and risk tooling",
      "Python and Rust implementation",
    ],
  },
  {
    id: "thought-yard",
    org: "Thought Yard Labs / Thought Yards",
    title: "Founding Member & Executive Operator",
    period: "Founding Member",
    place: "USA · UK · Australia · Switzerland",
    categories: ["leadership-quant"] as Category[],
    summary:
      "Scaled operations, led global delivery, and acquired clients across the UK (London), USA, Australia, and Switzerland; lived 10 years in the USA in a near-CEO level role, speaking on stage and advising founders.",
    highlights: [
      "Global delivery leadership and operating scale",
      "Client acquisition across London, USA, Australia, and Switzerland",
      "10 years in the USA at near-CEO level",
      "Stage speaking and founder advisory",
    ],
  },
] as const;

export const projects = [
  {
    id: "hp-parts",
    title: "HP Parts Store — Enterprise Commerce Re-platform",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Enterprise commerce re-platform for HP Parts Store, covering a mission-critical parts commerce program at enterprise scale.",
    detail:
      "Flagship enterprise commerce re-platform for HP Parts Store. The engagement centered on rebuilding a mission-critical commerce platform and the delivery discipline required to take an enterprise storefront program through architecture, implementation, and production operations.",
    tags: ["Enterprise commerce", "Re-platform", "Delivery leadership"],
  },
  {
    id: "ea",
    title: "Electronic Arts — Help Portal, EA Sports Origin Game Shopping & EA CRM",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Enterprise delivery across Electronic Arts Help Portal, EA Sports Origin game shopping, and EA CRM.",
    detail:
      "Selected Electronic Arts programs spanning Help Portal, EA Sports Origin game shopping, and EA CRM — customer support, digital shopping, and relationship platforms delivered for a global entertainment brand.",
    tags: ["Help Portal", "Origin shopping", "CRM"],
  },
  {
    id: "farfetch",
    title: "Farfetch Technology — 3M-Product Catalog Delivery",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Catalog delivery at Farfetch Technology for a 3-million-product commerce catalog.",
    detail:
      "Farfetch Technology catalog delivery covering a 3-million-product catalog — a large-scale commerce data and platform program for a global luxury marketplace.",
    tags: ["Catalog delivery", "3M products", "Luxury commerce"],
  },
  {
    id: "nejm",
    title: "NEJM (Massachusetts Medical Society) — Subscription & Billing Platform",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Subscription and billing platform for NEJM, the Massachusetts Medical Society journal.",
    detail:
      "Subscription and billing platform for NEJM (Massachusetts Medical Society), covering the systems that support paid access, billing operations, and subscription lifecycle for a leading medical publisher.",
    tags: ["Subscriptions", "Billing", "Publishing"],
  },
  {
    id: "edi-netsuite",
    title: "Enterprise ANSI EDI, Oracle NetSuite Bridge & Cross-Border Logistics",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Enterprise ANSI EDI, Oracle NetSuite bridge, and cross-border logistics integration.",
    detail:
      "Enterprise integration program connecting ANSI EDI, an Oracle NetSuite bridge, and cross-border logistics — joining commerce operations, ERP, and international fulfillment.",
    tags: ["ANSI EDI", "Oracle NetSuite", "Cross-border logistics"],
  },
  {
    id: "omnichannel",
    title: "Omnichannel Retail, D2C & Mobile Commerce Delivery",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Omnichannel retail, D2C, and mobile commerce delivery, including FTS Mobile Commerce UX Strategy, Infogain, and MindTree.",
    detail:
      "Omnichannel retail, D2C, and mobile commerce delivery across flagship programs, including FTS Mobile Commerce UX Strategy, Infogain, and MindTree.",
    tags: ["Omnichannel", "D2C", "Mobile commerce", "FTS"],
  },
] as const;

export const stack = [
  {
    group: "Languages",
    items: [
      "Python",
      "Rust",
      "C++",
      "Java",
      "TypeScript",
      "Kotlin (Android)",
      "Xcode (iOS)",
    ],
  },
  {
    group: "Frameworks & Systems",
    items: [
      "React",
      "Next.js",
      "NestJS",
      "GraphQL",
      "Microservices",
      "RabbitMQ",
      "Elasticsearch",
    ],
  },
  {
    group: "ERP, Commerce & Payments",
    items: [
      "SAP S/4HANA",
      "Oracle NetSuite",
      "Microsoft Dynamics 365",
      "Odoo",
      "Adobe Commerce / Magento",
      "Shopify",
      "ANSI EDI",
      "Stripe",
      "PayPal",
      "Razorpay",
      "Square",
      "Ledgers & Booking Engines",
      "Air-Gapped MLM",
    ],
  },
  {
    group: "Cloud & Leadership",
    items: [
      "Multi-cloud DevOps & SRE",
      "CI/CD",
      "Vendor Negotiation",
      "SOPs & Governance",
      "AI Systems Architecture",
    ],
  },
] as const;

export const advisory = {
  availability:
    "Available in Dubai — DIFC, ADGM, and Dubai Media City — and globally for CTO, VP of Engineering, and Head of Engineering leadership, technical due diligence, architecture advisory, and speaking panels.",
  mandates: [
    "CTO / VP of Engineering / Head of Engineering",
    "Trading Systems / OEMS architecture",
    "Technical due diligence",
    "Architecture advisory",
    "Speaking panels",
  ],
} as const;

export const nav = [
  { href: "#profile", label: "Profile" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
] as const;
