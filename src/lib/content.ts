export const site = {
  name: "Vipul Dadhich",
  location: "Dubai, United Arab Emirates",
  headline:
    "Senior Solution Architect · Fintech & Crypto CTO · ERP, Commerce & AI Systems",
  email: "vipul.dadhich@gmail.com",
  linkedin: "https://www.linkedin.com/in/vipul-dadhich-97142659/",
  url: "https://vipulgary.github.io/vipuldadhich/",
  title:
    "Vipul Dadhich | Solution Architect, CTO, Adobe Commerce, SAP, Oracle NetSuite · Dubai",
  description:
    "Vipul Dadhich is a Dubai-based Senior Solution Architect and Fintech & Crypto CTO with 15+ years leading enterprise commerce, ERP, payments, and AI systems. Adobe Commerce, Salesforce, SAP, Oracle NetSuite, Microsoft Dynamics 365, and multi-cloud delivery across HP, Electronic Arts, NEJM, and global retail programs.",
} as const;

export const metrics = [
  {
    value: "15+ Years",
    label: "Architecture & Engineering Leadership",
    detail:
      "Distributed teams, enterprise commerce platforms, and executive delivery from 0→1 to global scale",
  },
  {
    value: "$50M+",
    label: "Commerce Transformation Programs",
    detail:
      "Multi-year programs supporting digital ecosystems generating over $100M in annual revenue",
  },
  {
    value: "1.2M",
    label: "HP Parts Records Migrated",
    detail: "Legacy parts data moved with 100% reliability during the HP Parts Store program",
  },
  {
    value: "4M",
    label: "NEJM Customer Records",
    detail:
      "Legacy subscriber data carried into partial-payment, renewal, and recurring-billing journeys",
  },
  {
    value: "50%",
    label: "GCP Infrastructure Cost Reduction",
    detail: "Achieved at FTS through code and resource optimization",
  },
  {
    value: "10+",
    label: "Global Exchange Integrations",
    detail:
      "High-concurrency market-data and order layers with sub-millisecond synchronization targets",
  },
] as const;

export const bio =
  "Technical manager and hands-on architect with 15+ years leading distributed engineering teams and building enterprise commerce, ERP, payments, and AI systems. Directed $50M+ multi-year commerce transformation programs supporting digital ecosystems that generate over $100M in annual revenue. Specialized in Adobe Commerce (Magento), Salesforce, SAP, Oracle NetSuite, cloud-native AWS and GCP architecture, and API-first microservices. Current executive work in Dubai covers greenfield CTO leadership, fintech and crypto trading systems, and AI architecture. Core strengths include engineering governance, zero-downtime enterprise deployments, vendor and stakeholder alignment, payment gateways, subscription billing, EDI and cross-border logistics, and production stability.";

export const capabilities = [
  {
    id: "leadership",
    title: "Solution Architecture & Engineering Leadership",
    body: "HLD/LLD architecture, distributed teams, Agile and PI planning, stakeholder alignment, SOPs, vendor negotiation, and zero-downtime enterprise delivery.",
  },
  {
    id: "commerce",
    title: "Adobe Commerce, Omnichannel & Mobile Commerce",
    body: "Magento / Adobe Commerce, Shopify, BigCommerce, WooCommerce, B2B/B2C, PWA, Elasticsearch catalog search, and Ionic / native mobile commerce.",
  },
  {
    id: "erp",
    title: "ERP, EDI, Payments & Subscription Billing",
    body: "SAP S/4HANA, SAP Business One, Oracle NetSuite, Microsoft Dynamics 365, Odoo, Acumatica, Sage, ANSI EDI, Stripe, PayPal, Razorpay, Square, and recurring billing.",
  },
  {
    id: "ai-cloud",
    title: "AI, Trading Systems & Multi-Cloud DevOps/SRE",
    body: "AI recommendation, dynamic pricing, inventory prediction, agentic workflows, exchange and broker integrations, AWS/GCP, Docker, Kubernetes, and SRE.",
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
    id: "infogain-hp",
    org: "InfoGain — Hewlett Packard Project",
    title: "Senior Architect",
    period: "Jan 2024 – Mar 2025",
    place: "HP Parts Store",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Led design and maintenance of the HP Parts Store on Adobe Commerce and Salesforce. Authored HLD and LLD, directed the enterprise re-platform, built an Elasticsearch 7.0 indexing framework, and delivered part-exchange, promotions, payments, and MuleSoft integrations.",
    highlights: [
      "High-scale HP Parts Store architecture and re-platforming",
      "Custom Elasticsearch 7.0 inventory indexing with zero customer downtime",
      "1.2M parts records migrated from legacy systems with 100% data reliability",
      "Adobe Commerce modules for part-exchange, promotions, and payments",
    ],
  },
  {
    id: "thought-yard",
    org: "Thought Yard Labs / Thought Yards",
    title: "Architect & Manager",
    period: "Apr 2022 – Dec 2023",
    place: "USA · UK · Australia · Switzerland",
    categories: ["leadership-quant", "enterprise-commerce"] as Category[],
    summary:
      "Managed end-to-end presales and solution design for enterprise Salesforce CRM programs, architected high-concurrency integrations for 10+ global stock exchanges, and continued founding-member operating leadership: global delivery, client acquisition across London, the USA, Australia, and Switzerland, and founder advisory.",
    highlights: [
      "10+ global stock exchange integrations with real-time synchronization",
      "API wrappers and WebSocket handlers that cut new-venue integration overhead by 40%",
      "Legacy CRM migrations to Salesforce Cloud",
      "Agile delivery, Scrum, and PI planning",
    ],
  },
  {
    id: "mms",
    org: "Massachusetts Medical Society",
    title: "Technical Lead",
    period: "Jul 2019 – Aug 2021",
    place: "NEJM and medical societies",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Led Magento 2 development for a major journal publisher and medical societies, including the NEJM subscription platform, MuleSoft microservices integration, Akamai SSO, recurring billing, and partial-payment workflows.",
    highlights: [
      "High-volume subscription platform from license acquisition to recurring billing",
      "Partial and subscription payments with 4M legacy customer records",
      "Journal publication launch with zero critical production issues",
    ],
  },
  {
    id: "fts",
    org: "FTS",
    title: "Technical Manager",
    period: "Apr 2015 – Jul 2019",
    place: "Omnichannel retail delivery",
    categories: ["enterprise-commerce", "ai-platforms"] as Category[],
    summary:
      "Headed development of online retail stores on Magento, Shopify, BigCommerce, and Laravel. Directed project management, development, and QA; architected a Uni-Platform for multi-store operations; and led FTS mobile commerce UX strategy across Ionic and native apps.",
    highlights: [
      "Cross-functional leadership across PM, development, and QA",
      "Uni-Platform for multi-store management, BI reporting, and data mining",
      "MuleSoft integrations across storefronts, payments, and third-party connectors",
      "GCP infrastructure bills reduced by 50% through code and resource optimization",
    ],
  },
  {
    id: "mindtree",
    org: "Mindtree Ltd.",
    title: "Technical Lead",
    period: "Dec 2011 – Sep 2014",
    place: "Electronic Arts programs",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Architected and developed the EA Help Portal from the ground up with PHP Symfony and Backbone.js, integrated legacy Java systems with Salesforce Apex, and ran AWS Elastic Beanstalk deployments with Jenkins and Capistrano.",
    highlights: [
      "EA Help Portal for millions of global gamers",
      "Page load times improved from 10+ seconds to 2–4 seconds",
      "Global SSO across three distinct system databases",
      "Varnish Cache with Symfony for API latency and bandwidth reduction",
    ],
  },
] as const;

export const caseStudies = [
  {
    slug: "hp-parts-store",
    title: "HP Parts Store — Adobe Commerce Re-platform",
    eyebrow: "InfoGain · Hewlett Packard",
    period: "Jan 2024 – Mar 2025",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Lead architecture for a high-scale HP Parts Store on Adobe Commerce and Salesforce, covering re-platforming, Elasticsearch inventory search, and 1.2M-record data migration.",
    challenge:
      "HP Parts Store needed an enterprise reconstruction that could harmonize legacy and third-party platforms, keep multi-store operations aligned, and serve complex parts inventory without customer downtime.",
    approach: [
      "Directed the architectural vision and authored HLD and LLD documents for code-level implementation.",
      "Led re-platforming across legacy and third-party systems with a focus on scalability, data integrity, and migration control.",
      "Acted as primary technical liaison for stakeholders, resource allocation, and multi-store delivery roadmaps.",
      "Engineered a custom Elasticsearch 7.0 indexing framework for complex inventory data and real-time site updates.",
      "Delivered Adobe Commerce modules for part-exchange programs, promotional engines, secure payment gateways, and MuleSoft APIs.",
    ],
    outcomes: [
      "Migrated 1.2M parts data sets from the legacy system with 100% data reliability.",
      "Enabled real-time inventory updates with zero customer downtime and lower data latency.",
      "Established delivery metrics covering sprint velocity, burndown, lead time, and deployment frequency.",
    ],
    technologies: [
      "Adobe Commerce",
      "Salesforce",
      "Magento 2",
      "Next.js",
      "Node.js",
      "AWS",
      "MuleSoft",
      "RabbitMQ",
      "Elasticsearch 7.0",
      "Service Mesh",
      "B2B/B2C",
    ],
  },
  {
    slug: "nejm-subscription-billing",
    title: "NEJM — Subscription, Billing & Medical Society Commerce",
    eyebrow: "Massachusetts Medical Society",
    period: "Jul 2019 – Aug 2021",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Technical leadership for Magento 2 commerce across NEJM and medical societies, including recurring billing, partial payments, Akamai SSO, and 4M legacy customer records.",
    challenge:
      "A major journal publisher needed a high-volume subscription platform that could take readers from license acquisition through automated recurring billing, tiered content access, and complex partial-payment workflows, while carrying legacy customer data forward.",
    approach: [
      "Led the Magento 2 software development lifecycle for medical societies and publishing houses.",
      "Enforced code review and unit-testing standards that reduced QA load and improved maintainability.",
      "Integrated Magento 2 with enterprise microservices through MuleSoft.",
      "Implemented Akamai SSO and subscription journeys covering acquisition, renewal, and tiered access.",
    ],
    outcomes: [
      "Launched the journal publication platform with zero critical production issues.",
      "Delivered partial and subscription payments plus renewal journeys on 4M legacy customer records.",
    ],
    technologies: [
      "Magento 2",
      "MuleSoft",
      "Akamai SSO",
      "Microservices",
      "Subscription billing",
    ],
  },
  {
    slug: "electronic-arts-help-portal",
    title: "Electronic Arts — Help Portal, SSO & Game Commerce Support",
    eyebrow: "Mindtree Ltd.",
    period: "Dec 2011 – Sep 2014",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Built the EA Help Portal from the ground up and connected legacy Java systems with Salesforce for support and cross-platform game purchases.",
    challenge:
      "Electronic Arts needed a unified support ecosystem for millions of global gamers, with faster page loads, reliable cloud deployment, and identity that worked across separate system databases.",
    approach: [
      "Architected the EA Help Portal with PHP Symfony and Backbone.js.",
      "Integrated legacy Java systems with Salesforce using Apex and custom workflows for support and game purchases.",
      "Managed deployment with Jenkins, Capistrano, and AWS Elastic Beanstalk, including load balancers and instance scaling.",
      "Implemented Varnish Cache with Symfony to store API results and reduce latency and bandwidth cost.",
    ],
    outcomes: [
      "Improved page load times from 10+ seconds to 2–4 seconds.",
      "Implemented global SSO across three distinct system databases.",
    ],
    technologies: [
      "PHP Symfony",
      "Backbone.js",
      "Salesforce Apex",
      "AWS Elastic Beanstalk",
      "Jenkins",
      "Capistrano",
      "Solr",
      "Memcached",
      "Varnish",
    ],
  },
  {
    slug: "edi-netsuite-cross-border",
    title: "ANSI EDI, Oracle NetSuite Bridge & Cross-Border Logistics",
    eyebrow: "Enterprise commerce integration",
    period: "Selected enterprise programs",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Connected retail commerce to Oracle NetSuite, ANSI EDI trading partners, and cross-border carriers including FedEx Cross Border and DHL.",
    challenge:
      "Enterprise retailers needed order, inventory, and fulfillment data to move cleanly between storefronts, ERP, EDI partners, and international carriers.",
    approach: [
      "Delivered an Oracle NetSuite bridge for commerce and back-office synchronization.",
      "Implemented eCommerce ANSI EDI programs associated with RadioShack, Walmart, and Nordstrom.",
      "Integrated FedEx Cross Border (FICB) and DHL for international fulfillment.",
    ],
    outcomes: [
      "Joined storefront operations, ERP, EDI trading partners, and cross-border logistics in one delivery record.",
      "Supported enterprise retail programs that depend on reliable order and shipment data exchange.",
    ],
    technologies: [
      "Oracle NetSuite",
      "ANSI EDI",
      "FedEx Cross Border",
      "DHL",
      "Commerce integration",
    ],
  },
  {
    slug: "fts-omnichannel-commerce",
    title: "FTS — Omnichannel Retail, Uni-Platform & Mobile Commerce",
    eyebrow: "FTS · Technical Manager",
    period: "Apr 2015 – Jul 2019",
    categories: ["enterprise-commerce", "ai-platforms"] as Category[],
    summary:
      "Led Magento, Shopify, BigCommerce, and Laravel retail delivery, a multi-store Uni-Platform, MuleSoft middleware, and FTS mobile commerce UX strategy.",
    challenge:
      "Retail brands needed scalable storefronts, centralized multi-store operations, payment and third-party connectors, and mobile experiences tied to loyalty and customer behavior.",
    approach: [
      "Directed end-to-end development across Magento, Shopify, BigCommerce, and Laravel.",
      "Led project management, development, and QA as one delivery department.",
      "Architected a Uni-Platform for multi-store management, BI reporting, and data mining.",
      "Delivered MuleSoft integrations between storefronts, payment gateways, and third-party connectors.",
      "Led Ionic and native mobile applications with loyalty programs and React front ends.",
    ],
    outcomes: [
      "Reduced GCP infrastructure bills by 50% through code and resource optimization.",
      "Established a unified operating model for multi-store commerce, analytics, UAT, and production support.",
    ],
    technologies: [
      "Magento",
      "Shopify",
      "BigCommerce",
      "Laravel",
      "ReactJS",
      "Node.js",
      "MuleSoft",
      "QuickBooks",
      "SAP",
      "Ionic",
    ],
  },
  {
    slug: "thought-yard-exchange-crm",
    title: "Thought Yard Labs — Exchange Connectivity & Salesforce CRM",
    eyebrow: "Architect & Manager",
    period: "Apr 2022 – Dec 2023",
    categories: ["leadership-quant", "enterprise-commerce"] as Category[],
    summary:
      "Presales and solution design for Salesforce CRM programs, plus high-concurrency integration layers for 10+ global stock exchanges and broker platforms.",
    challenge:
      "Trading and CRM programs needed real-time synchronization across fragmented exchange formats, plus a path off legacy CRM onto Salesforce Cloud.",
    approach: [
      "Architected high-concurrency integration layers for 10+ global stock exchanges.",
      "Built API wrappers and WebSocket handlers to standardize exchange data formats.",
      "Facilitated Scrum and PI planning, managed technical dependencies, and tracked velocity.",
      "Migrated legacy CRM platforms to Salesforce Cloud and modernized customer experience.",
    ],
    outcomes: [
      "Reduced integration overhead for new trading venues by 40%.",
      "Supported real-time data synchronization and order execution with sub-millisecond latency targets.",
    ],
    technologies: [
      "Salesforce",
      "MuleSoft",
      "GraphQL",
      "WebSocket",
      "ReactJS",
      "NodeJS",
      "Shopify",
      "BigCommerce",
      "NetSuite",
      "Magento",
      "Alpaca",
      "Binance",
      "Coinbase",
      "Robinhood",
    ],
  },
  {
    slug: "farfetch-catalog-delivery",
    title: "Farfetch Technology — 3M-Product Catalog Delivery",
    eyebrow: "Enterprise catalog program",
    period: "Flagship commerce delivery",
    categories: ["enterprise-commerce"] as Category[],
    summary:
      "Catalog delivery at Farfetch Technology for a 3-million-product luxury commerce catalog.",
    challenge:
      "A global luxury marketplace needed catalog delivery at a scale of 3 million products, with the engineering discipline required for large commerce data programs.",
    approach: [
      "Delivered catalog platform work for a 3-million-product assortment.",
      "Treated catalog data, indexing, and release control as one enterprise commerce program.",
    ],
    outcomes: [
      "Completed catalog delivery for a 3M-product luxury commerce assortment.",
    ],
    technologies: ["Catalog delivery", "Enterprise commerce", "Luxury marketplace"],
  },
] as const;

export const selectedProjects = [
  "HP Parts Store",
  "FXR Racing",
  "NEJM",
  "Judicial Watch",
  "Electronic Arts Portal",
  "Oracle NetSuite Bridge",
  "eCommerce ANSI EDI (RadioShack / Walmart / Nordstrom)",
  "FedEx Cross Border (FICB) / DHL integration",
  "SheaMoisture Optimization",
  "ClaimAt",
  "xWalker.com",
  "iOS Backup App",
  "Stadium Goods",
  "My Sales Tax App",
  "Furniture Land South",
  "Un1tus sport",
  "Ritz Camera",
  "AEC",
  "Tolexo",
  "Dollygirlfashion",
  "eShave",
  "Beeraw",
  "Macaronscafe",
  "GiGy",
  "NutraBulk",
  "Kosherwine delivery",
  "Craftsvilla",
  "Farfetch Technology — 3M-product catalog",
] as const;

export const stack = [
  {
    group: "Languages & Front End",
    items: [
      "PHP",
      "Node.js",
      "Python",
      "Java",
      "TypeScript",
      "ReactJS",
      "Next.js",
      "Vue.js",
      "Backbone.js",
      "Tailwind CSS",
      "Kotlin (Android)",
      "Xcode (iOS)",
      "Rust",
      "C++",
    ],
  },
  {
    group: "Commerce Platforms",
    items: [
      "Adobe Commerce / Magento",
      "Shopify",
      "BigCommerce",
      "WooCommerce",
      "Salesforce Commerce",
      "PWA",
      "B2B / B2C",
    ],
  },
  {
    group: "ERP, Finance & EDI",
    items: [
      "SAP S/4HANA",
      "SAP Business One",
      "Oracle NetSuite",
      "Microsoft Dynamics 365",
      "Odoo",
      "Acumatica",
      "Sage",
      "Zoho ERP",
      "Epicor",
      "Tally",
      "QuickBooks",
      "Zoho Books",
      "ANSI EDI",
    ],
  },
  {
    group: "Payments, Logistics & CRM",
    items: [
      "Stripe",
      "PayPal",
      "Razorpay",
      "Square",
      "Shiprocket",
      "Delhivery",
      "FedEx",
      "DHL",
      "Salesforce",
      "HubSpot",
      "Klaviyo",
      "Mailchimp",
      "Amazon",
      "Flipkart",
      "eBay",
    ],
  },
  {
    group: "Data, Integration & Cloud",
    items: [
      "MySQL",
      "PostgreSQL",
      "REST",
      "GraphQL",
      "MuleSoft",
      "RabbitMQ",
      "Elasticsearch",
      "Solr",
      "AWS",
      "GCP",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "New Relic",
    ],
  },
  {
    group: "AI, Analytics & Leadership",
    items: [
      "AI product recommendation engines",
      "Dynamic pricing engines",
      "Inventory prediction systems",
      "AI ad automation",
      "Chatbots",
      "Google Analytics",
      "Microsoft Clarity",
      "Hotjar",
      "SOPs & Governance",
      "Vendor Negotiation",
    ],
  },
] as const;

export const education = {
  degree: "B.E. (Information Technology)",
  school: "Rajasthan University",
  period: "2003 – 2007",
  detail:
    "Graduated with 66%. Focus on software engineering, data structures, and enterprise application architecture.",
} as const;

export const languages = [
  { name: "English", level: "Professional working proficiency" },
  { name: "Hindi", level: "Native proficiency" },
] as const;

export const advisory = {
  availability:
    "Available in Dubai — DIFC, ADGM, and Dubai Media City — and globally for CTO, VP of Engineering, solution architecture, ERP and commerce transformation, technical due diligence, and speaking panels.",
  mandates: [
    "CTO / VP of Engineering / Head of Engineering",
    "Solution architecture for commerce and ERP",
    "Adobe Commerce, Salesforce, SAP, Oracle NetSuite",
    "Trading systems / OEMS architecture",
    "Technical due diligence",
    "Speaking panels",
  ],
} as const;

export const nav = [
  { href: "/#profile", label: "Profile" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#experience", label: "Experience" },
  { href: "/case-studies/", label: "Case Studies" },
  { href: "/#stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
] as const;
