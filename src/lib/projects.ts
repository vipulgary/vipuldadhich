import type { BrandId } from "@/lib/brands";

export type ProjectCategory =
  | "commerce"
  | "shopify-headless"
  | "erp-edi"
  | "crm-salesforce"
  | "trading-ai"
  | "mobile-devices"
  | "healthcare-media";

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "All projects" },
  { id: "commerce", label: "Adobe Commerce / Magento" },
  { id: "shopify-headless", label: "Shopify & Headless" },
  { id: "erp-edi", label: "ERP, EDI & Logistics" },
  { id: "crm-salesforce", label: "Salesforce & CRM" },
  { id: "trading-ai", label: "Trading, AI & Automation" },
  { id: "mobile-devices", label: "Mobile & Devices" },
  { id: "healthcare-media", label: "Healthcare, Media & Gaming" },
];

export type Project = {
  name: string;
  client: string;
  org: string;
  period?: string;
  role?: string;
  categories: ProjectCategory[];
  summary: string;
  stack: string[];
  url?: string;
  caseStudy?: string;
  brands?: BrandId[];
};

export const projects: Project[] = [
  {
    name: "Crypto market intelligence & multi-leg OEMS",
    client: "ZentoEra Technology",
    org: "ZentoEra Technology",
    period: "2026 – Present",
    role: "Founding Member & CTO",
    categories: ["trading-ai"],
    summary:
      "Crypto market-data research, funding-rate arbitrage and screener architecture, spot-perp / perp-perp / reverse-carry blueprints, order-book depth analysis, and multi-leg OEMS design.",
    stack: ["Market data", "Screeners", "OEMS", "Cloud / SRE", "AI workflows"],
  },
  {
    name: "Agentic workflows & AI automation systems",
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
    client: "Independent practice",
    org: "Independent Quant Developer",
    period: "2025 – 2026",
    categories: ["trading-ai"],
    summary:
      "Retail-level automated crypto trading strategies, execution scripts, and risk tooling.",
    stack: ["Python", "Rust", "Exchange APIs"],
  },
  {
    name: "HP Parts Store",
    brands: ["hp", "adobecommerce", "salesforce"],
    client: "Hewlett Packard",
    org: "InfoGain",
    period: "2024 – 2025",
    role: "Senior Architect",
    categories: ["commerce", "crm-salesforce"],
    summary:
      "Adobe Commerce and Salesforce re-platform with Elasticsearch 7.0 indexing and 1.2M parts records migrated at 100% reliability.",
    stack: ["Adobe Commerce", "Salesforce", "Elasticsearch", "MuleSoft", "AWS"],
    caseStudy: "hp-parts-store",
  },
  {
    name: "Salesforce FSC, Service & Data Cloud",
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
    client: "Un1tus Sport",
    org: "FTS",
    categories: ["commerce"],
    summary:
      "Magento 2 store with ShipStation, Knockout.js theme fixes, faster first byte on mobile and desktop, and scheduled extension and version upgrades.",
    stack: ["Magento 2", "ShipStation", "AWS EC2 / RDS / ElastiCache"],
  },
  {
    name: "Ritz Camera",
    brands: ["ritz", "ebay", "newegg"],
    client: "Ritz Camera",
    org: "FTS",
    categories: ["commerce", "erp-edi"],
    summary:
      "Magento 1 marketplace enablement through SellerCloud for Amazon, eBay, Overstock, and Newegg, with M2E Pro kit-component templates.",
    stack: ["Magento 1", "SellerCloud", "M2E Pro", "REST"],
    url: "https://www.ritzcamera.com/",
  },
  {
    name: "eCommerce Uni-Platform",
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
    client: "LA-based SMB",
    org: "FTS",
    categories: ["mobile-devices"],
    summary:
      "Community app connecting drivers by licence plate to help avoid parking tickets, with chat and image sharing — taken from idea to product with an iOS team.",
    stack: ["Native iOS", "LAMP REST API", "MySQL", "AWS S3 / CloudFront"],
  },
  {
    name: "Router / edge home-network monitoring",
    client: "Start-up venture",
    org: "FTS",
    categories: ["mobile-devices"],
    summary:
      "Product requirements for router-based network monitoring, filtering, and identity protection; OpenWrt firmware upgrade procedures and packet capture to a cloud analysis system.",
    stack: ["OpenWrt", "Firmware", "Cloud analytics"],
  },
  {
    name: "Magento mobile commerce apps",
    client: "Start-up venture",
    org: "FTS",
    categories: ["mobile-devices", "commerce"],
    summary:
      "Android and iOS commerce apps on Magento SimiCart and native stacks, plus Ionic apps with loyalty programs.",
    stack: ["SimiCart", "Ionic", "Android", "iOS"],
  },
  {
    name: "Exchange connectivity layer",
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
    client: "eCommerce & dropshipping platform",
    org: "Commerce platform",
    categories: ["erp-edi", "shopify-headless"],
    summary:
      "eCommerce and dropshipping platform with supplier management: supplier onboarding, catalog sync from supplier feeds, order routing to the right supplier, and margin control.",
    stack: ["eCommerce", "Dropshipping", "Supplier management", "Order routing"],
  },
  {
    name: "Pick Pack Ship",
    client: "Order fulfillment",
    org: "Fulfillment & logistics",
    categories: ["erp-edi"],
    summary:
      "Warehouse fulfillment workflow covering pick lists, pack verification, and shipping labels, connected to storefront orders and carrier tracking.",
    stack: ["Fulfillment", "Pick / pack / ship", "Shipping labels", "Commerce APIs"],
  },
  {
    name: "Dolly Girl Fashion",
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
    client: "Sales-tax compliance",
    org: "Commerce app",
    categories: ["erp-edi"],
    summary:
      "Sales-tax app for online merchants: jurisdiction-based tax calculation on orders and reporting to support filing.",
    stack: ["Sales tax", "Commerce APIs", "Reporting"],
  },
  {
    name: "Instagram Reel Organizer",
    brands: ["instagram"],
    client: "Creators & marketers",
    org: "Automation tool",
    categories: ["trading-ai"],
    summary:
      "Organizes saved Instagram Reels into tagged, searchable collections so creators and marketers can find and reuse reference content.",
    stack: ["Instagram", "Automation", "Search"],
  },
  {
    name: "LinkedIn Automations",
    client: "Growth & outreach",
    org: "Automation tool",
    categories: ["trading-ai", "crm-salesforce"],
    summary:
      "Workflow automations for LinkedIn content and outreach: scheduling, lead capture, and follow-ups connected to the CRM.",
    stack: ["LinkedIn", "Workflow automation", "CRM"],
  },
];

export const additionalEngagements = [
  "Judicial Watch",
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
