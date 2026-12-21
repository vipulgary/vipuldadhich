import type { BrandId } from "@/lib/brands";
import type { Category } from "@/lib/content";

export type CaseStudy = {
  slug: string;
  title: string;
  eyebrow: string;
  period: string;
  published: string;
  categories: Category[];
  featured?: boolean;
  brands: BrandId[];
  summary: string;
  challenge: string;
  approach: string[];
  outcomes: string[];
  technologies: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "hp-parts-store",
    published: "2025-06-03",
    brands: ["hp", "adobecommerce", "salesforce"],
    title: "HP Parts Store — Adobe Commerce Re-platform",
    eyebrow: "InfoGain · Hewlett Packard",
    period: "Jan 2024 – Mar 2025",
    categories: ["enterprise-commerce"],
    featured: true,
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
    slug: "salesforce-financial-services-cloud",
    published: "2026-04-21",
    brands: ["salesforce"],
    title: "Salesforce Financial Services, Service & Data Cloud Architecture",
    eyebrow: "InfoGain · Thought Yard Labs",
    period: "Aug 2021 – Mar 2025",
    categories: ["enterprise-commerce", "ai-platforms"],
    featured: true,
    summary:
      "End-to-end Salesforce platform architecture for financial-services and contact-center operations, with 35% faster performance and 99.9% uptime on business-critical CRM.",
    challenge:
      "Large customer-service and financial organizations needed Salesforce to work as one platform with ERP, OMS, core banking, loyalty, CTI/IVR, and data systems — under financial data regulation and without destabilizing releases.",
    approach: [
      "Defined enterprise Salesforce architecture across Financial Services Cloud, Service Cloud, and Data Cloud, aligned to business strategy.",
      "Authored HLD and LLD for complex CRM initiatives, covering integrations, data models, and configuration blueprints.",
      "Designed integration frameworks with ERP, OMS, MuleSoft APIs, CTI/IVR, core banking, and loyalty systems using REST and GraphQL.",
      "Implemented Salesforce automation and AI-driven flows for onboarding, case management, and relationship lifecycle.",
      "Architected multi-region Salesforce deployments integrated with AWS for high availability and disaster recovery, with caching and sync strategies to cut API latency.",
      "Enforced encryption, tokenization, and access-control models for financial data and privacy compliance.",
      "Ran presales from RFP response and solution workshops to client demos and final architecture proposals.",
    ],
    outcomes: [
      "Improved system performance by 35% and reduced integration latency.",
      "Maintained 99.9% uptime for business-critical CRM operations.",
      "Achieved 100% bug-free deployment for Salesforce service modules through proactive validation frameworks.",
      "Migrated legacy CRM and digital platforms to Salesforce Cloud.",
    ],
    technologies: [
      "Salesforce FSC",
      "Service Cloud",
      "Data Cloud",
      "Apex",
      "Flows",
      "LWC",
      "MuleSoft",
      "REST",
      "GraphQL",
      "AWS",
      "CI/CD",
    ],
  },
  {
    slug: "nejm-subscription-billing",
    published: "2025-02-11",
    brands: ["nejm", "akamai"],
    title: "NEJM — Subscription, Billing & Medical Society Commerce",
    eyebrow: "Massachusetts Medical Society",
    period: "Aug 2019 – Aug 2021",
    categories: ["enterprise-commerce"],
    featured: true,
    summary:
      "Technical leadership for Magento 2 commerce across NEJM and medical societies: recurring billing, partial payments, a real-time MuleSoft price engine, Akamai SSO, and 4M legacy customer records.",
    challenge:
      "A major journal publisher needed a high-volume subscription platform that could take readers from license acquisition through automated recurring billing, tiered content access, and complex partial-payment workflows, while carrying legacy customer data forward from inherited vendor code.",
    approach: [
      "Led the Magento 2 software development lifecycle for medical societies and publishing houses, overseeing vendors.",
      "Built and managed the Magento Cloud commerce infrastructure without external help.",
      "Integrated Magento 2 with enterprise microservices through MuleSoft, including a dynamic price engine that fetches real-time prices.",
      "Introduced queue-based order migration from the store to back-end systems.",
      "Implemented Akamai identity SSO and subscription journeys covering acquisition, renewal, partial payments, and tiered access.",
      "Prepared and executed the go-live checklist, trained the QA team, and enabled the SRE team for production support.",
    ],
    outcomes: [
      "Launched commerce without a single bug.",
      "Delivered partial and subscription payments plus renewal journeys on 4M legacy customer records.",
      "Reduced QA load through extensive unit testing and code-review standards.",
    ],
    technologies: [
      "Magento 2",
      "Magento Cloud",
      "MuleSoft",
      "Akamai Identity",
      "Microservices",
      "Message queues",
      "Subscription billing",
    ],
  },
  {
    slug: "fedex-cross-border-commerce",
    published: "2025-09-23",
    brands: ["fedex", "dhl"],
    title: "FedEx Cross Border & DHL — Shipping to 255 Countries",
    eyebrow: "FTS · Magento 2",
    period: "Apr 2015 – Aug 2019",
    categories: ["enterprise-commerce"],
    featured: true,
    summary:
      "An upgrade-safe Magento 2 module for international commerce: 255 countries, 14 payment methods, live currency exchange, landed-cost calculation, and international tracking.",
    challenge:
      "Merchants selling globally needed cross-border shipping, duties, currency, and payments inside Magento 2 — without customizations that would break frequent core upgrades.",
    approach: [
      "Single-handedly gathered requirements and authored the BRD and technical documentation.",
      "Broke the program into user stories and executed with a team of 8, including client stakeholders and FedEx consultants.",
      "Customized Magento 2 core concepts carefully, staying close to the native framework so upgrades would not break the module.",
      "Built real-time REST integrations for currency exchange, landed-cost calculation in cart, and domestic and international package tracking.",
      "Supported automatic card charging for selected countries plus subscription and single-purchase products for international customers.",
      "Managed cloud hosting on GCP Linux virtual machines with secure SSH tunneling, following PSR-4 coding standards.",
    ],
    outcomes: [
      "Enabled shipping to 255 countries with 14 payment methods.",
      "Delivered landed-cost visibility and live currency conversion at checkout.",
      "Kept the module upgrade-safe on a frequently updated Magento 2 core.",
    ],
    technologies: [
      "Magento 2",
      "FedEx Cross Border (FICB)",
      "DHL",
      "REST",
      "GCP",
      "PHP / PSR-4",
    ],
  },
  {
    slug: "oracle-netsuite-bridge",
    published: "2026-01-13",
    brands: ["netsuite", "fxr", "verlo", "mwe"],
    title: "Oracle NetSuite Bridge — Commerce ↔ Cloud ERP SuiteApp",
    eyebrow: "FTS · Architect",
    period: "Apr 2015 – Aug 2019",
    categories: ["enterprise-commerce"],
    featured: true,
    summary:
      "A Magento SuiteApp bridge that brought Oracle NetSuite's subsidiaries, orders, accounting, and warehouse data into a simpler commerce UI — installed for MWE Dealers, FXR Racing, and Verlo Mattresses.",
    challenge:
      "NetSuite ERP screens were complex for commerce teams, and orders, inventory, and accounting had to stay in sync across storefront and ERP without manual re-keying.",
    approach: [
      "Architected a SuiteApp bridge covering every practical aspect of NetSuite ERP from the Magento back end.",
      "Mirrored NetSuite subsidiary concepts in the Magento front end to simplify complicated ERP screens.",
      "Enabled remote changes to NetSuite ERP data from Magento with automated cron schedules.",
      "Synchronized orders, accounting, and warehouse data with the ERP on events.",
      "Transferred inventory, products, and orders through REST APIs secured with OAuth 2.0.",
    ],
    outcomes: [
      "Installed across MWE Dealers, FXR Racing, and Verlo Mattresses.",
      "Replaced manual ERP data entry with event-driven, scheduled synchronization.",
    ],
    technologies: ["Oracle NetSuite", "SuiteApp", "Magento", "REST", "OAuth 2.0", "Cron"],
  },
  {
    slug: "ansi-edi-marketplace-integration",
    published: "2025-04-08",
    brands: ["radioshack", "walmart", "nordstrom"],
    title: "eCommerce ANSI EDI — RadioShack, Walmart & Nordstrom",
    eyebrow: "FTS · Magento",
    period: "Apr 2015 – Aug 2019",
    categories: ["enterprise-commerce"],
    summary:
      "A plug-and-play, self-deploying EDI module connecting commerce to marketplaces such as Walmart and Nordstrom, supporting EDIFACT, ANSI ASC X12, and HIPAA formats.",
    challenge:
      "Retail programs associated with RadioShack, Walmart, and Nordstrom needed storefront orders and catalog data exchanged as EDI documents over trading-partner inbox and outbox connections.",
    approach: [
      "Architected a stateless system that produces EDI text files, later extended to CSV export.",
      "Built communication over sFTP and REST for trading-partner inbox and outbox exchange.",
      "Owned design discussions, coding, unit testing, controlled production deployment, piloting, and post-release support.",
    ],
    outcomes: [
      "Delivered a plug-and-play module that deploys itself and supports EDIFACT, ANSI ASC X12, and HIPAA.",
      "Enhanced marketplace revenue by connecting merchants to EDI-driven channels.",
    ],
    technologies: ["Magento 1", "ANSI X12", "EDIFACT", "HIPAA EDI", "sFTP", "REST", "Nginx", "MySQL"],
  },
  {
    slug: "sheamoisture-unilever-optimization",
    published: "2026-07-28",
    brands: ["unilever", "sheamoisture", "googlecloud"],
    title: "SheaMoisture (Unilever) — Performance & 50% GCP Cost Reduction",
    eyebrow: "FTS · Magento 2",
    period: "Apr 2015 – Aug 2019",
    categories: ["enterprise-commerce"],
    featured: true,
    summary:
      "A full-stack audit of a slow Magento 2 site that brought page loads under 2 seconds and cut Google Cloud bills by 50%.",
    challenge:
      "The SheaMoisture site loaded slowly because of accumulated design flaws and inefficient code, while a large GCP footprint drove infrastructure cost.",
    approach: [
      "Reviewed the entire project and led a team of 4 through front-end, back-end, and code audits.",
      "Single-handedly inspected 100+ GCP instances and produced a formal infrastructure report.",
      "Customized installed components and prepared the site for heavy traffic.",
      "Fixed security vulnerabilities at the infrastructure and application levels.",
      "Applied minification, Gulp integration, HTML processors, and a coding-standards checklist.",
    ],
    outcomes: [
      "Achieved page loads under 2 seconds.",
      "Reduced GCP bills by 50%.",
      "Delivered audited security fixes and a reusable standards checklist.",
    ],
    technologies: ["Magento 2", "GCP", "Gulp", "Confluence", "Crucible", "Jira", "Bitbucket"],
  },
  {
    slug: "jb-hi-fi-shopify",
    published: "2025-12-02",
    brands: ["jbhifi", "shopify", "applepay"],
    title: "JB Hi-Fi — Shopify Online Store 2.0 & Conversion Stack",
    eyebrow: "Thought Yard Labs · Shopify",
    period: "Aug 2021 – Dec 2023",
    categories: ["enterprise-commerce", "ai-platforms"],
    featured: true,
    summary:
      "Online Store 2.0 storefronts for the Australian electronics and appliances retailer, with experimentation, AI personalization, express checkout, and NetSuite RESTlet integration.",
    challenge:
      "An Australian electronics brand tightly integrated with many third-party apps and APIs needed modern Shopify architecture and measurable conversion gains.",
    approach: [
      "Developed storefronts with Online Store 2.0 JSON templates and Sections Everywhere architecture.",
      "Migrated legacy themes to Online Store 2.0 with full compatibility and performance gains.",
      "Integrated Klaviyo email automation, Optimizely experimentation, and Insider personalization and segmentation.",
      "Ran Optimizely experiments on product and cart pages to validate conversion improvements.",
      "Implemented Insider AI-driven product recommendations to raise average order value.",
      "Configured Apple Pay, Shop Pay, Google Pay, and Facebook Pay express checkout.",
      "Consumed Shopify Storefront and Admin APIs alongside NetSuite RESTlets with tokenized connections and error handling.",
    ],
    outcomes: [
      "Moved the storefront onto Online Store 2.0 with modern Shopify features.",
      "Put conversion and AOV decisions on experiment and personalization data.",
    ],
    technologies: [
      "Shopify OS 2.0",
      "Liquid",
      "Storefront API",
      "Admin API",
      "NetSuite RESTlets",
      "Klaviyo",
      "Optimizely",
      "Insider",
      "Apple Pay",
    ],
  },
  {
    slug: "fxr-racing-shopify-netsuite",
    published: "2025-08-19",
    brands: ["fxr", "shopify", "netsuite"],
    title: "FXR Racing — Shopify Storefront with NetSuite ERP",
    eyebrow: "InfoGain · Shopify",
    period: "Jan 2024 – Mar 2025",
    categories: ["enterprise-commerce"],
    summary:
      "Custom Shopify themes and React components connected to Oracle NetSuite through REST, GraphQL, and a secure middleware layer.",
    challenge:
      "FXR Racing needed responsive, accessible storefront experiences with complex product and cart logic, and real-time inventory, order, and customer flow to NetSuite.",
    approach: [
      "Developed and customized Shopify themes with Liquid, React.js, and Shopify Polaris.",
      "Built custom React components for complex product logic, cart behavior, and dynamic interactions.",
      "Implemented REST and GraphQL APIs for two-way storefront ↔ NetSuite communication.",
      "Established a middleware layer with back-end and ERP teams for secure, efficient integration workflows.",
    ],
    outcomes: [
      "Delivered real-time inventory sync, order updates, and customer data flow with NetSuite.",
      "Improved engagement and conversion through responsive, accessible UI components.",
    ],
    technologies: ["Shopify", "Liquid", "React", "Polaris", "GraphQL", "REST", "Oracle NetSuite"],
  },
  {
    slug: "electronic-arts-help-portal",
    published: "2025-01-21",
    brands: ["ea", "salesforce"],
    title: "Electronic Arts — Help Portal, SSO & Game Commerce Support",
    eyebrow: "Mindtree Ltd.",
    period: "Dec 2011 – Sep 2014",
    categories: ["enterprise-commerce"],
    featured: true,
    summary:
      "Built the EA Help Portal from the ground up and connected legacy Java systems with Salesforce for support and cross-platform game purchases.",
    challenge:
      "Electronic Arts needed a unified support ecosystem for millions of global gamers, with faster page loads, reliable cloud deployment, and identity that worked across separate system databases.",
    approach: [
      "Architected the EA Help Portal with PHP Symfony and Backbone.js, with a pure CSS3 front end.",
      "Integrated legacy Java systems with Salesforce using Apex and custom workflows for support and game purchases.",
      "Created a token-based SSO joining three system databases: the EA commerce site, POGO, and the help portal.",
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
    slug: "fts-omnichannel-commerce",
    published: "2026-09-08",
    brands: ["shopify", "bigcommerce", "sap"],
    title: "FTS — Omnichannel Retail, Uni-Platform & Mobile Commerce",
    eyebrow: "FTS · Technical Manager",
    period: "Apr 2015 – Aug 2019",
    categories: ["enterprise-commerce", "ai-platforms"],
    summary:
      "Led Magento, Shopify, BigCommerce, and Laravel retail delivery, a multi-store Uni-Platform, 15+ ERP-integrated extensions, MuleSoft middleware, and mobile commerce.",
    challenge:
      "Merchants running stores on multiple platforms needed one operating layer, payment and ERP connectors, and mobile experiences tied to loyalty and customer behavior.",
    approach: [
      "Directed end-to-end development across Magento, Shopify, BigCommerce, and Laravel.",
      "Led project management, development, and QA as one delivery department, including offshore teams.",
      "Built an eCommerce Uni-Platform connecting all stores and resolving issues for multi-platform merchants.",
      "Customized 15+ extensions with third-party ERP integration, plus custom payment gateways and API connectors.",
      "Drove requirements, wireframing with Axure and Balsamiq, BI reporting, customer profiling, budgeting, and scheduling.",
      "Delivered Ionic and native mobile commerce apps with loyalty programs informed by mobile consumer behavior.",
    ],
    outcomes: [
      "Established a unified operating model for multi-store commerce, analytics, UAT, and production support.",
      "Shipped ERP-integrated extensions and mobile commerce across the client portfolio.",
    ],
    technologies: [
      "Magento",
      "Shopify",
      "BigCommerce",
      "Laravel",
      "ReactJS",
      "MuleSoft",
      "QuickBooks",
      "SAP",
      "Ionic",
    ],
  },
  {
    slug: "thought-yard-exchange-crm",
    published: "2026-11-17",
    brands: ["binance", "coinbase", "robinhood"],
    title: "Thought Yard Labs — Exchange Connectivity & Trading Integrations",
    eyebrow: "Architect & Manager",
    period: "Aug 2021 – Dec 2023",
    categories: ["leadership-quant", "enterprise-commerce"],
    summary:
      "High-concurrency integration layers for 10+ global stock exchanges and broker platforms, with standardized data formats and real-time synchronization.",
    challenge:
      "Trading programs needed real-time synchronization and order execution across fragmented exchange and broker formats.",
    approach: [
      "Architected high-concurrency integration layers for 10+ global stock exchanges.",
      "Built API wrappers and WebSocket handlers to standardize exchange data formats.",
      "Facilitated Scrum and PI planning, managed technical dependencies, and tracked velocity.",
    ],
    outcomes: [
      "Reduced integration overhead for new trading venues by 40%.",
      "Supported real-time data synchronization and order execution with sub-millisecond latency targets.",
    ],
    technologies: [
      "WebSocket",
      "GraphQL",
      "NodeJS",
      "ReactJS",
      "Alpaca",
      "Binance",
      "Coinbase",
      "Robinhood",
    ],
  },
  {
    slug: "xwalker-deals-marketplace",
    published: "2025-05-13",
    brands: [],
    title: "xWalker.com — Deals Marketplace from 20s to 2–4s",
    eyebrow: "Magento 1",
    period: "Dec 2011 – Sep 2014",
    categories: ["enterprise-commerce"],
    summary:
      "An offers and cards marketplace with Solr radial search, merchant crawling, campaigns, automated payouts, and a performance rebuild.",
    challenge:
      "The marketplace had to ingest merchant products from many sources, validate merchants, run campaigns, distribute payouts after commission — and it took more than 20 seconds to load.",
    approach: [
      "Built radial search on the Lucene Solr engine.",
      "Crawled merchant products from sources such as 80legs and Commission Junction.",
      "Validated bank details before publishing merchants across multiple store websites.",
      "Automated merchant payouts after commission through CSV or internal sources, integrating Bill.com for mass disbursement and Authorize.net for payments.",
      "Applied APC, Memcached, gzip HTML caching, and cron-driven full-page cache warming, measured with YSlow and GTmetrix.",
      "Created a custom audit-log module across business, technical, and third-party layers to catch missed online transactions.",
    ],
    outcomes: [
      "Brought page loads from 20+ seconds to 2–4 seconds.",
      "Automated merchant payouts and transaction auditing.",
    ],
    technologies: ["Magento 1", "Solr", "APC", "Memcached", "Authorize.net", "Bill.com", "AWS EC2"],
  },
  {
    slug: "reliance-bigadda-commerce-logistics",
    published: "2026-03-17",
    brands: ["reliance", "paypal"],
    title: "Reliance BigAdda — Multi-Vendor Commerce & Logistics",
    eyebrow: "Reliance Big Entertainment",
    period: "Jun 2010 – Nov 2011",
    categories: ["enterprise-commerce"],
    summary:
      "Multi-store commerce, order management, multi-vendor logistics, and reporting for shop.bigadda.com, Reliance Home Video, and games.bigadda.com.",
    challenge:
      "A media group's commerce and social properties needed an order lifecycle spanning many vendors, logistics partners, and payment gateways, with finance-grade reporting.",
    approach: [
      "Reinvented the logistics tool with automatic airway-bill assignment, barcodes, and vendor packing slips.",
      "Integrated logistics partners such as Blue Dart, Aramex, and AFL to track shipment transit and RTOs.",
      "Built a vendor panel with automatic packing-slip PDF generation.",
      "Created finance, sales, purchase, pickup, and tax reports from scratch for audit and operations.",
      "Wrote SOAP, WSDL, and XML-RPC services plus cron schedulers on Magento's EAV model.",
      "Integrated PayPal, CCAvenue, ICICI, and ATOM payment gateways.",
    ],
    outcomes: [
      "Ran a multi-vendor order lifecycle with automated logistics paperwork.",
      "Gave finance and operations day-to-day audit reporting.",
    ],
    technologies: ["Magento", "WordPress", "PHP", "MySQL", "SOAP", "XML-RPC", "PayPal", "CCAvenue"],
  },
  {
    slug: "farfetch-catalog-delivery",
    published: "2025-10-07",
    brands: ["farfetch"],
    title: "Farfetch Technology — 3M-Product Catalog Delivery",
    eyebrow: "Enterprise catalog program",
    period: "Flagship commerce delivery",
    categories: ["enterprise-commerce"],
    summary:
      "Catalog delivery at Farfetch Technology for a 3-million-product luxury commerce catalog.",
    challenge:
      "A global luxury marketplace needed catalog delivery at a scale of 3 million products, with the engineering discipline required for large commerce data programs.",
    approach: [
      "Delivered catalog platform work for a 3-million-product assortment.",
      "Treated catalog data, indexing, and release control as one enterprise commerce program.",
    ],
    outcomes: ["Completed catalog delivery for a 3M-product luxury commerce assortment."],
    technologies: ["Catalog delivery", "Enterprise commerce", "Luxury marketplace"],
  },
];
