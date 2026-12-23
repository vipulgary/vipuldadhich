import type { BrandId } from "@/lib/brands";
import type { Size } from "@/lib/size";

export type ProjectCategory =
  | "commerce"
  | "shopify-headless"
  | "erp-edi"
  | "crm-salesforce"
  | "trading-ai"
  | "mobile-devices"
  | "healthcare-media"
  | "compliance-cloud"
  | "leadership-org";

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "commerce", label: "Adobe Commerce, Magento & Laravel" },
  { id: "shopify-headless", label: "Shopify & Headless" },
  { id: "erp-edi", label: "ERP, EDI & Logistics" },
  { id: "crm-salesforce", label: "Salesforce & CRM" },
  { id: "trading-ai", label: "Trading, AI & Automation" },
  { id: "compliance-cloud", label: "Compliance, Cloud & DevOps" },
  { id: "leadership-org", label: "Leadership & Org Building" },
  { id: "mobile-devices", label: "Mobile & Devices" },
  { id: "healthcare-media", label: "Healthcare, Media & Gaming" },
];

export type Project = {
  name: string;
  size: Size;
  client: string;
  org: string;
  period?: string;
  role?: string;
  categories: ProjectCategory[];
  summary: string;
  stack: string[];
  url?: string;
  caseStudy?: string;
  /** A page on this site about the project. */
  page?: string;
  brands?: BrandId[];
};

/** Update when projects are added or edited; drives the sitemap lastmod for /projects/. */
export const projectsUpdated = "2026-12-23";

export const projects: Project[] = [
  {
    name: "Crypto market intelligence & multi-leg OEMS",
    size: "large",
    client: "ZentoEra Technology",
    org: "ZentoEra Technology",
    period: "2026 – Present",
    role: "Founding Member & CTO",
    categories: ["trading-ai"],
    summary:
      "Crypto market-data research, funding-rate arbitrage and screener architecture, spot-perp / perp-perp / reverse-carry blueprints, order-book depth analysis, and multi-leg OEMS design.",
    stack: ["Market data", "Screeners", "OEMS", "Cloud / SRE", "AI workflows"],
    caseStudy: "arbitrage-scanner-reality-check",
  },
  {
    name: "12-month technology & hiring plan",
    size: "large",
    client: "ZentoEra Technology",
    org: "ZentoEra Technology",
    period: "2026",
    role: "Founding Member & CTO",
    categories: ["leadership-org"],
    summary:
      "A 12-month technology roadmap and hiring plan for a 55-person team, sequencing platform milestones with the roles needed to deliver them.",
    stack: ["Roadmap", "Hiring plan", "Org design", "Budget"],
  },
  {
    name: "Company operating system blueprint",
    size: "large",
    client: "ZentoEra Technology",
    org: "ZentoEra Technology",
    period: "2026",
    role: "Founding Member & CTO",
    categories: ["leadership-org"],
    summary:
      "Mapped 23 internal operation families to their systems of record, so every process has one owner, one tool, and one source of truth.",
    stack: ["Operating model", "Systems of record", "SOPs", "Governance"],
  },
  {
    name: "Interview frameworks & scorecards",
    size: "small",
    client: "ZentoEra Technology",
    org: "ZentoEra Technology",
    period: "2026",
    categories: ["leadership-org"],
    summary:
      "Structured interview loops and scorecards for quant, data science, architecture, and DevOps roles, so hiring decisions compare candidates on the same evidence.",
    stack: ["Hiring", "Scorecards", "Quant", "Data science", "DevOps"],
  },
  {
    name: "Delivery governance & release management",
    size: "medium",
    client: "ZentoEra Technology",
    org: "ZentoEra Technology",
    period: "2026",
    categories: ["leadership-org", "compliance-cloud"],
    summary:
      "Introduced release management, a single client communication channel, ticket-to-commit traceability, and time tracking across delivery teams.",
    stack: ["Release management", "Traceability", "Time tracking", "Client communication"],
  },
  {
    name: "Withdrawal & transfer compliance engine",
    size: "large",
    client: "Regulated digital-asset platform",
    org: "Compliance engineering",
    period: "2026",
    categories: ["compliance-cloud", "trading-ai"],
    summary:
      "Travel Rule, VASP obligations, a jurisdiction policy engine, audit trails, and withdrawal security controls including behavioural biometrics and mule-network detection.",
    stack: ["Travel Rule", "VASP", "Policy engine", "Audit trails", "Fraud controls"],
    caseStudy: "digital-asset-compliance-engine",
  },
  {
    name: "Multi-country expansion plan",
    size: "medium",
    client: "Regulated digital-asset platform",
    org: "Compliance engineering",
    period: "2026",
    categories: ["compliance-cloud", "leadership-org"],
    summary:
      "A two-phase expansion plan: platform readiness first, then licensing and compliance in each new country.",
    stack: ["Expansion strategy", "Licensing readiness", "Compliance"],
  },
  {
    name: "Terraform zero-downtime infrastructure",
    size: "medium",
    client: "Regulated digital-asset platform",
    org: "Cloud & DevOps",
    period: "2026",
    categories: ["compliance-cloud"],
    summary:
      "Terraform package with zero-downtime autoscaling, designed to cost about 78% less than the full-size configuration, plus a dev / QA / UAT / production split.",
    stack: ["Terraform", "Autoscaling", "Dev / QA / UAT / Prod"],
    url: "https://github.com/vipulgary/terraform-zero-downtime-autoscaling",
    caseStudy: "zero-downtime-terraform-delivery",
  },
  {
    name: "Playwright journey automation",
    size: "medium",
    client: "Regulated digital-asset platform",
    org: "Quality engineering",
    period: "2026",
    categories: ["compliance-cloud"],
    summary:
      "End-to-end Playwright tests for signup, KYC, investment, and wallet journeys, with a pipeline plan to cut deployments from ~40 minutes to under 5 (in progress).",
    stack: ["Playwright", "E2E testing", "CI/CD"],
    caseStudy: "zero-downtime-terraform-delivery",
  },
  {
    name: "Kafka & Redis production debug handbook",
    size: "small",
    brands: ["kafka", "redis"],
    client: "Production reliability",
    org: "Reliability engineering",
    period: "2026",
    categories: ["compliance-cloud"],
    summary:
      "Led the investigation of a compounding Kafka/Redis production failure and wrote the debug handbook that followed.",
    stack: ["Kafka", "Redis", "Incident response", "Runbooks"],
    caseStudy: "kafka-redis-incident-handbook",
  },
  {
    name: "Agentic workflows & AI automation systems",
    size: "large",
    client: "Prompts Company",
    org: "Prompts Company",
    period: "2026 – Present",
    role: "Founder & AI Architect",
    categories: ["trading-ai"],
    summary:
      "Intricate AI architectures, agentic workflows, and high-leverage automation — including AI-generated Shopify Liquid components that let non-coders extend a store.",
    stack: ["LLM agents", "Automation", "Shopify Liquid"],
  },
  {
    name: "Retail automated crypto trading",
    size: "small",
    client: "Independent practice",
    org: "Independent Quant Developer",
    period: "2025 – 2026",
    categories: ["trading-ai"],
    brands: ["tradingview", "n8n", "deltaexchange", "python", "rust"],
    summary:
      "Retail-level automated crypto trading: an own Pine Script strategy on TradingView, all major indicators implemented, and an n8n bot that receives signals and trades autonomously over WebSocket, REST, and FIX exchange connections, with execution scripts and risk tooling in Python and Rust.",
    stack: ["Python", "Rust", "Pine Script", "TradingView", "n8n", "WebSocket / REST / FIX", "Delta Exchange"],
  },
  {
    name: "HP Parts Store",
    size: "large",
    brands: ["hp", "adobecommerce", "salesforce"],
    client: "Hewlett Packard",
    org: "InfoGain",
    period: "2024 – 2025",
    role: "Senior Solution Architect · Spain & Bangalore",
    categories: ["commerce", "crm-salesforce"],
    summary:
      "Adobe Commerce and Salesforce re-platform with Elasticsearch 7.0 indexing, Object Pooling for faster business-logic execution, and 1.2M parts records migrated at 100% reliability.",
    stack: ["Adobe Commerce", "Salesforce", "Elasticsearch", "MuleSoft", "Object Pooling", "AWS"],
    caseStudy: "hp-parts-store",
  },
  {
    name: "Salesforce FSC, Service & Data Cloud",
    size: "large",
    brands: ["salesforce"],
    client: "Financial services & contact centers",
    org: "InfoGain · Thought Yard Labs",
    period: "2021 – 2025",
    role: "Lead Architect",
    categories: ["crm-salesforce"],
    summary:
      "Enterprise Salesforce architecture with ERP, OMS, CTI/IVR, core banking, and loyalty integrations — 35% performance gain and 99.9% uptime.",
    stack: ["Salesforce FSC", "Service Cloud", "Data Cloud", "Apex", "LWC", "MuleSoft"],
    caseStudy: "salesforce-financial-services-cloud",
  },
  {
    name: "FXR Racing",
    size: "medium",
    brands: ["fxr", "shopify", "netsuite"],
    client: "FXR Racing",
    org: "InfoGain · FTS",
    categories: ["shopify-headless", "erp-edi"],
    summary:
      "Shopify themes in Liquid, React, and Polaris with REST and GraphQL integration to NetSuite; also an Oracle NetSuite Bridge installation.",
    stack: ["Shopify", "React", "Polaris", "GraphQL", "NetSuite"],
    url: "https://fxrracing.com/",
    caseStudy: "fxr-racing-shopify-netsuite",
  },
  {
    name: "JB Hi-Fi",
    size: "large",
    brands: ["jbhifi", "shopify"],
    client: "JB Hi-Fi (Australia)",
    org: "Thought Yard Labs",
    categories: ["shopify-headless"],
    summary:
      "Online Store 2.0 storefronts with Klaviyo, Optimizely, Insider AI recommendations, express checkout, and NetSuite RESTlets.",
    stack: ["Shopify OS 2.0", "Optimizely", "Insider", "Klaviyo", "NetSuite"],
    url: "https://www.jbhifi.com.au/",
    caseStudy: "jb-hi-fi-shopify",
  },
  {
    name: "KLIMCHI",
    size: "medium",
    brands: ["shopify"],
    client: "KLIMCHI",
    org: "Thought Yard Labs",
    categories: ["shopify-headless"],
    summary:
      "Shopify storefront for a niche brand built on emotional connection with its audience.",
    stack: ["Shopify", "Liquid"],
    url: "https://klimchi.com/",
  },
  {
    name: "Prymal",
    size: "medium",
    brands: ["shopify"],
    client: "Prymal",
    org: "Thought Yard Labs",
    categories: ["shopify-headless"],
    summary:
      "Shopify storefront for a niche brand that grew by connecting emotionally with its audience.",
    stack: ["Shopify", "Liquid"],
    url: "https://prymal.com/",
  },
  {
    name: "Grassroots Coop",
    size: "medium",
    brands: ["shopify"],
    client: "Grassroots Cooperative",
    org: "FTS",
    categories: ["shopify-headless"],
    summary:
      "Headless Shopify with Hydrogen: extended demo themes such as Owen, AKVA, and Naturelle for recovery flows, multilingual UI, and CMS-synced content.",
    stack: ["Shopify Hydrogen", "React", "GraphQL"],
    url: "https://grassrootscoop.com/",
  },
  {
    name: "Verlo Mattresses",
    size: "medium",
    brands: ["verlo", "shopify", "netsuite"],
    client: "Verlo",
    org: "FTS",
    categories: ["shopify-headless", "erp-edi"],
    summary:
      "React headless storefront patterns with fast product grids, filters, cart drawers, and SEO hooks — plus an Oracle NetSuite Bridge installation.",
    stack: ["Shopify Storefront API", "React", "GraphQL", "NetSuite"],
    url: "https://verlo.com/",
  },
  {
    name: "Headless lifestyle & multi-market storefronts",
    size: "large",
    brands: ["shopify", "contentful"],
    client: "Sustainable lifestyle brand",
    org: "FTS",
    categories: ["shopify-headless"],
    summary:
      "React headless storefront integrating the Shopify Storefront API with Contentful CMS, and SEO-optimized product and landing pages for a multi-market rollout.",
    stack: ["Shopify Storefront API", "Contentful", "React", "Node hosting"],
  },
  {
    name: "Oracle NetSuite Bridge",
    size: "medium",
    brands: ["netsuite", "mwe", "fxr", "verlo"],
    client: "MWE Dealers · FXR Racing · Verlo",
    org: "FTS",
    role: "Architect",
    categories: ["erp-edi", "commerce"],
    summary:
      "Magento SuiteApp bridging orders, accounting, warehouse, and subsidiaries with NetSuite over REST and OAuth 2.0.",
    stack: ["NetSuite", "SuiteApp", "Magento", "OAuth 2.0"],
    caseStudy: "oracle-netsuite-bridge",
  },
  {
    name: "eCommerce ANSI EDI",
    size: "medium",
    brands: ["radioshack", "walmart", "nordstrom"],
    client: "RadioShack · Walmart · Nordstrom",
    org: "FTS",
    categories: ["erp-edi"],
    summary:
      "Self-deploying EDI module supporting EDIFACT, ANSI ASC X12, and HIPAA over sFTP and REST.",
    stack: ["ANSI X12", "EDIFACT", "sFTP", "Magento 1"],
    caseStudy: "ansi-edi-marketplace-integration",
  },
  {
    name: "FedEx Cross Border (FICB) / DHL",
    size: "large",
    brands: ["fedex", "dhl"],
    client: "FedEx Cross Border",
    org: "FTS",
    categories: ["erp-edi", "commerce"],
    summary:
      "Magento 2 module for 255 countries and 14 payment methods with landed cost, currency exchange, and tracking.",
    stack: ["Magento 2", "FedEx", "DHL", "GCP"],
    caseStudy: "fedex-cross-border-commerce",
  },
  {
    name: "Conn's Furniture",
    size: "medium",
    brands: ["conns"],
    client: "Conn's (Austin, Texas)",
    org: "FTS",
    role: "Project Manager / Programmer / API integrations",
    categories: ["erp-edi", "commerce"],
    summary:
      "POS integration across 32 retail stores with inventory synced between every store, the online shop, and logistics.",
    stack: ["POS integration", "Inventory sync", "Logistics APIs"],
  },
  {
    name: "SheaMoisture optimization",
    size: "medium",
    brands: ["unilever", "sheamoisture", "googlecloud"],
    client: "Unilever",
    org: "FTS",
    categories: ["commerce"],
    summary:
      "Audit of 100+ GCP instances and the Magento 2 codebase: page loads under 2 seconds and GCP bills cut by 50%.",
    stack: ["Magento 2", "GCP", "Gulp"],
    caseStudy: "sheamoisture-unilever-optimization",
  },
  {
    name: "Furniture Land South — ADA compliance",
    size: "medium",
    brands: ["furniturelandsouth", "salesforce"],
    client: "Furniture Land South (North Carolina)",
    org: "FTS",
    role: "Project Manager / Business Analyst",
    categories: ["commerce"],
    summary:
      "Magento and Salesforce furniture store customized to Americans with Disabilities Act standards, measured against W3C and tested with Selenium.",
    stack: ["Magento", "Salesforce", "ADA / W3C", "Selenium"],
  },
  {
    name: "Un1tus Sport",
    size: "medium",
    client: "Un1tus Sport",
    org: "FTS",
    categories: ["commerce"],
    summary:
      "Magento 2 store with ShipStation, Knockout.js theme fixes, faster first byte on mobile and desktop, and scheduled extension and version upgrades.",
    stack: ["Magento 2", "ShipStation", "AWS EC2 / RDS / ElastiCache"],
  },
  {
    name: "Ritz Camera",
    size: "medium",
    brands: ["ritz", "ebay", "newegg"],
    client: "Ritz Camera",
    org: "FTS",
    categories: ["commerce", "erp-edi"],
    summary:
      "26+ sales channels integrated, including Amazon and eBay: Magento 1 marketplace enablement through SellerCloud for Amazon, eBay, Overstock, and Newegg, with M2E Pro kit-component templates.",
    stack: ["Magento 1", "SellerCloud", "M2E Pro", "26+ sales channels", "REST"],
    url: "https://www.ritzcamera.com/",
  },
  {
    name: "eCommerce Uni-Platform",
    size: "large",
    brands: ["shopify", "bigcommerce"],
    client: "Multi-platform merchants",
    org: "FTS",
    categories: ["commerce"],
    summary:
      "One platform connecting merchants' Magento, Shopify, BigCommerce, and Laravel stores, with BI reporting and customer profiling.",
    stack: ["Magento", "Shopify", "BigCommerce", "Laravel", "MuleSoft"],
    caseStudy: "fts-omnichannel-commerce",
  },
  {
    name: "Bakup iOS app",
    size: "medium",
    client: "LA-based SMB",
    org: "FTS",
    categories: ["mobile-devices"],
    summary:
      "Community app connecting drivers by licence plate to help avoid parking tickets, with chat and image sharing — taken from idea to product with an iOS team.",
    stack: ["Native iOS", "LAMP REST API", "MySQL", "AWS S3 / CloudFront"],
  },
  {
    name: "Router / edge home-network monitoring",
    size: "medium",
    client: "Start-up venture",
    org: "FTS",
    categories: ["mobile-devices"],
    summary:
      "Product requirements for router-based network monitoring, filtering, and identity protection; OpenWrt firmware upgrade procedures and packet capture to a cloud analysis system.",
    stack: ["OpenWrt", "Firmware", "Cloud analytics"],
  },
  {
    name: "Magento mobile commerce apps",
    size: "medium",
    client: "Start-up venture",
    org: "FTS",
    categories: ["mobile-devices", "commerce"],
    summary:
      "Android and iOS commerce apps on Magento SimiCart and native stacks, plus Ionic apps with loyalty programs.",
    stack: ["SimiCart", "Ionic", "Android", "iOS"],
  },
  {
    name: "Exchange connectivity layer",
    size: "large",
    brands: ["binance", "coinbase", "robinhood"],
    client: "Trading platforms",
    org: "Thought Yard Labs",
    categories: ["trading-ai"],
    summary:
      "High-concurrency integrations for 10+ global stock exchanges; WebSocket handlers cut new-venue overhead by 40%.",
    stack: ["WebSocket", "GraphQL", "Alpaca", "Binance", "Coinbase", "Robinhood"],
    caseStudy: "thought-yard-exchange-crm",
  },
  {
    name: "NEJM subscription commerce",
    size: "large",
    brands: ["nejm", "akamai"],
    client: "Massachusetts Medical Society",
    org: "Massachusetts Medical Society",
    period: "2019 – 2021",
    role: "Technical Lead",
    categories: ["commerce", "healthcare-media"],
    summary:
      "Magento 2 subscriptions with a MuleSoft real-time price engine, queue-based orders, partial payments, and renewals on 4M records.",
    stack: ["Magento 2", "MuleSoft", "Akamai", "Magento Cloud"],
    caseStudy: "nejm-subscription-billing",
  },
  {
    name: "Electronic Arts Help Portal",
    size: "large",
    brands: ["ea", "salesforce"],
    client: "Electronic Arts",
    org: "Mindtree",
    period: "2011 – 2014",
    role: "Technical Lead",
    categories: ["crm-salesforce", "healthcare-media"],
    summary:
      "Symfony and Backbone.js portal with Salesforce Apex, SSO across the EA store, POGO, and support, and 10s → 2–4s page loads.",
    stack: ["Symfony", "Backbone.js", "Salesforce", "AWS Beanstalk", "Varnish"],
    caseStudy: "electronic-arts-help-portal",
  },
  {
    name: "xWalker.com",
    size: "medium",
    client: "xWalker",
    org: "Magento 1",
    categories: ["commerce"],
    summary:
      "Deals marketplace with Solr radial search, merchant crawling, Bill.com payouts, and a 20s → 2–4s performance rebuild.",
    stack: ["Magento 1", "Solr", "Memcached", "Bill.com"],
    caseStudy: "xwalker-deals-marketplace",
  },
  {
    name: "BigAdda & Reliance Home Video",
    size: "large",
    brands: ["reliance", "paypal"],
    client: "Reliance Big Entertainment",
    org: "Reliance Big Entertainment",
    period: "2010 – 2011",
    categories: ["commerce", "erp-edi", "healthcare-media"],
    summary:
      "Multi-store commerce, OMS, multi-vendor logistics with Blue Dart and Aramex, finance reporting, and Indian payment gateways.",
    stack: ["Magento", "WordPress", "SOAP", "CCAvenue", "PayPal"],
    caseStudy: "reliance-bigadda-commerce-logistics",
  },
  {
    name: "ClaimAt",
    size: "medium",
    client: "ClaimAt",
    org: "Far Serve Technology",
    period: "2010",
    role: "Software Developer",
    categories: ["healthcare-media", "erp-edi"],
    summary:
      "Healthcare management with EMR, practice management, prescriptions, and EDI 837 insurance and Medicaid claims interchange.",
    stack: ["Zend", "PHP", "MySQL", "EDI 837"],
  },
  {
    name: "Tinkle Online & Amar Chitra Katha",
    size: "medium",
    brands: ["amarchitrakatha", "paypal"],
    client: "Tinkle · Amar Chitra Katha",
    org: "Nityam / Satyam Infosystem",
    period: "2008 – 2009",
    role: "Web Developer",
    categories: ["healthcare-media", "commerce"],
    summary:
      "Online bookstores with live chat, a custom keyword search engine, a digital library workspace, Flash Media Server RTMP streaming, and PayPal / AlertPay.",
    stack: ["PHP", "MySQL", "Java", "Flash Media Server"],
  },
  {
    name: "Farfetch catalog",
    size: "large",
    brands: ["farfetch"],
    client: "Farfetch Technology",
    org: "Enterprise catalog program",
    categories: ["commerce"],
    summary: "Catalog delivery for a 3-million-product luxury commerce assortment.",
    stack: ["Catalog delivery", "Enterprise commerce"],
    caseStudy: "farfetch-catalog-delivery",
  },
  {
    name: "Trade Routes",
    size: "large",
    client: "eCommerce & dropshipping platform",
    org: "Commerce platform",
    categories: ["erp-edi", "shopify-headless"],
    summary:
      "eCommerce and dropshipping platform with supplier management: supplier onboarding, catalog sync from supplier feeds, order routing to the right supplier, and margin control.",
    stack: ["eCommerce", "Dropshipping", "Supplier management", "Order routing"],
  },
  {
    name: "Pick Pack Ship",
    size: "medium",
    client: "Order fulfillment",
    org: "Fulfillment & logistics",
    categories: ["erp-edi"],
    summary:
      "Warehouse fulfillment workflow covering pick lists, pack verification, and shipping labels, connected to storefront orders and carrier tracking.",
    stack: ["Fulfillment", "Pick / pack / ship", "Shipping labels", "Commerce APIs"],
  },
  {
    name: "Dolly Girl Fashion",
    size: "medium",
    brands: ["shopify"],
    client: "Dolly Girl Fashion · Australia",
    org: "Shopify",
    categories: ["shopify-headless"],
    summary:
      "End-to-end Shopify store delivery and support for an Australian women's casual-clothing brand that adds new styles daily.",
    stack: ["Shopify", "Liquid", "Fashion retail"],
    url: "https://dollygirlfashion.com/",
  },
  {
    name: "Varaahi Sutra",
    size: "medium",
    brands: ["shopify"],
    client: "Varaahi Sutra · Jaipur",
    org: "Shopify",
    categories: ["shopify-headless"],
    summary:
      "Shopify storefront for a Jaipur label selling hand-block-printed pure-cotton clothing for women: co-ords, dresses, shirts, and kurta sets.",
    stack: ["Shopify", "Liquid", "Apparel catalog"],
    url: "https://varaahisutra.com/",
  },
  {
    name: "My Sales Tax App",
    size: "small",
    client: "Sales-tax compliance",
    org: "Commerce app",
    categories: ["erp-edi"],
    summary:
      "Sales-tax app for online merchants: jurisdiction-based tax calculation on orders and reporting to support filing.",
    stack: ["Sales tax", "Commerce APIs", "Reporting"],
  },
  {
    name: "ShortWave",
    size: "medium",
    client: "Closed communities",
    org: "Independent venture",
    categories: ["mobile-devices"],
    summary:
      "Private, serverless peer-to-peer mobile app for chat and calls. Seed-phrase ed25519 identities, QUIC transport with hole punching, signed hash-chained message logs with tamper detection, and CRDT merge for offline convergence.",
    stack: ["Rust", "React Native", "Kotlin (Android)", "QUIC / iroh", "CRDT", "ed25519"],
  },
  {
    name: "Judicial Watch",
    size: "medium",
    brands: ["judicialwatch"],
    client: "Legal watchdog · Washington, D.C., USA",
    org: "Client project",
    categories: ["healthcare-media"],
    summary:
      "Web platform project for Judicial Watch, the Washington, D.C. legal watchdog and public-interest law organisation.",
    stack: ["Web platform", "Legal & media"],
    url: "https://www.judicialwatch.org/",
  },
  {
    name: "Taste Mintz",
    size: "small",
    client: "New York, USA",
    org: "Client project",
    categories: ["commerce"],
    summary: "Digital storefront project for Taste Mintz, a New York brand.",
    stack: ["eCommerce", "New York"],
    url: "https://tastemintz.com/",
  },
  {
    name: "Instagram Reel Organizer",
    size: "small",
    brands: ["instagram"],
    client: "Creators & marketers",
    org: "Community project",
    categories: ["trading-ai"],
    summary:
      "Saved Instagram Reels in, categorised guides and actionable items out. Reads all four channels a reel carries — narration, burned-in text, caption, and silence — applies per-kind extraction playbooks, and runs a grounding check that flags any figure the reel never stated. Next, as a community project: Reel to idea, project, and business.",
    stack: ["Python", "Anthropic Claude", "Whisper speech-to-text", "Tesseract OCR", "Grounding checks"],
    page: "/community/#community-project",
  },
  {
    name: "LinkedIn Automations",
    size: "small",
    client: "Growth & outreach",
    org: "Automation tool",
    categories: ["trading-ai", "crm-salesforce"],
    summary:
      "Workflow automations for LinkedIn content and outreach: scheduling, lead capture, and follow-ups connected to the CRM.",
    stack: ["LinkedIn", "Workflow automation", "CRM"],
  },
  {
    name: "Farm-stay & private event booking platform",
    size: "medium",
    client: "Hospitality client",
    org: "Client project",
    categories: ["commerce"],
    summary:
      "Laravel booking platform for farm stays and private events, with availability and reservations in one place.",
    stack: ["Laravel", "PHP", "Bookings"],
  },
  {
    name: "Stablecoin subscription billing",
    size: "medium",
    client: "Fintech client",
    org: "Client project",
    categories: ["trading-ai", "compliance-cloud"],
    summary:
      "Subscription billing settled in stablecoins, with prepaid credits and usage-based charges on top of plan fees.",
    stack: ["Stablecoins", "Subscription billing", "Prepaid credits", "Usage billing"],
    caseStudy: "payment-gateway-integrations",
  },
  {
    name: "AI operating system pitch",
    size: "small",
    client: "Real estate developer",
    org: "Client pitch",
    categories: ["trading-ai"],
    summary:
      "Pitched an AI operating system to a real estate developer: AI-assisted workflows running across the business.",
    stack: ["AI architecture", "Agentic workflows", "Real estate"],
  },
  {
    name: "eCommerce payment integration & debugging",
    size: "small",
    client: "eCommerce client",
    org: "Client project",
    categories: ["commerce", "erp-edi"],
    summary: "Integrated a payment gateway into an eCommerce store and debugged failing checkout payments.",
    stack: ["Payment gateway", "Checkout", "Debugging"],
    caseStudy: "payment-gateway-integrations",
  },
];

export const additionalEngagements = [
  "Stadium Goods",
  "MWE Dealers",
  "AEC",
  "Tolexo",
  "eShave",
  "Beeraw",
  "Macaronscafe",
  "GiGy",
  "NutraBulk",
  "Kosherwine Delivery",
  "Craftsvilla",
  "hp.com",
] as const;
