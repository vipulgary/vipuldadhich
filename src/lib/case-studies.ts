import type { BrandId } from "@/lib/brands";
import type { Category } from "@/lib/content";
import type { Size } from "@/lib/size";

export type CaseStudy = {
  slug: string;
  size: Size;
  title: string;
  /** Page <title> before " | Vipul Dadhich"; at most 44 characters. */
  metaTitle: string;
  /** At most 160 characters. */
  metaDescription: string;
  eyebrow: string;
  period: string;
  published: string;
  categories: Category[];
  featured?: boolean;
  brands: BrandId[];
  summary: string;
  challenge: string;
  constraints?: string[];
  decision?: string;
  approach: string[];
  outcomes: string[];
  technologies: string[];
  flow?: string[];
  codeUrl?: string;
  codeLabel?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "digital-asset-compliance-engine",
    metaTitle: "Travel Rule & VASP Compliance Engine",
    metaDescription:
      "Travel Rule compliance engineering for a digital-asset platform: VASP obligations, a jurisdiction policy engine, withdrawal security and a full audit trail.",
    size: "large",
    published: "2026-11-05",
    brands: [],
    title: "Withdrawal & Transfer Compliance Engine for a Regulated Digital-Asset Platform",
    eyebrow: "Compliance & regulatory engineering",
    period: "2026",
    categories: ["leadership-quant", "ai-platforms"],
    featured: true,
    summary:
      "A compliance engine for outgoing withdrawals and transfers that covers the Travel Rule, VASP obligations, jurisdiction-specific policy, and a complete audit trail — plus the security controls and expansion plan around it.",
    challenge:
      "A digital-asset platform preparing to operate across several countries needed every withdrawal and transfer to satisfy different rules depending on who was sending, who was receiving, and where. Compliance could not live in scattered if-statements, and fraud patterns such as account takeover and money-mule networks had to be stopped before funds left the platform.",
    constraints: [
      "Rules differ by jurisdiction and change over time, so policy had to change without code releases.",
      "Travel Rule data had to travel with qualifying transfers to and from other VASPs.",
      "Every decision had to be explainable to an auditor months later.",
      "Controls could not make legitimate withdrawals slow or painful.",
      "Licensing in new countries depended on the platform being ready first.",
    ],
    decision:
      "Separate the decision from the movement of money: a policy engine evaluates each withdrawal against jurisdiction rules, Travel Rule requirements, and risk signals, and returns allow, hold for review, or block — with every input and outcome written to an append-only audit trail.",
    approach: [
      "Designed the withdrawal and transfer compliance engine covering Travel Rule data exchange, VASP obligations, and counterparty checks.",
      "Built the jurisdiction policy engine as versioned, data-driven rules so compliance teams could change policy per country without a deployment.",
      "Specified withdrawal security controls, including behavioural biometrics, new-device and velocity checks, and mule-network detection across linked accounts.",
      "Recorded every decision, rule version, and reviewer action in an immutable audit trail.",
      "Planned multi-country expansion in two phases: platform readiness first, then licensing and compliance in each new market.",
    ],
    outcomes: [
      "A single, explainable decision point for every withdrawal and transfer.",
      "Jurisdiction policy that compliance can change without engineering releases.",
      "A phased expansion plan that made licensing work depend on proven platform readiness.",
    ],
    flow: [
      "Withdrawal request",
      "Identity & device signals",
      "Jurisdiction policy engine",
      "Travel Rule / VASP checks",
      "Risk: biometrics & mule detection",
      "Allow · Hold · Block",
      "Append-only audit trail",
    ],
    technologies: [
      "Travel Rule",
      "VASP obligations",
      "Policy engine",
      "Behavioural biometrics",
      "Mule-network detection",
      "Audit trails",
      "KYC",
    ],
  },
  {
    slug: "kafka-redis-incident-handbook",
    metaTitle: "Kafka & Redis Production Incident Handbook",
    metaDescription:
      "Leading the investigation of a compounding Kafka and Redis production failure, then turning the lessons into a debug handbook the whole team could use.",
    size: "medium",
    published: "2026-07-09",
    brands: ["kafka", "redis"],
    title: "Investigating a Compounding Kafka & Redis Production Failure",
    eyebrow: "Reliability engineering",
    period: "2026",
    categories: ["leadership-quant", "ai-platforms"],
    featured: true,
    summary:
      "Leading the investigation of a production failure where Kafka and Redis problems fed each other, then turning the lessons into a production debug handbook the whole team could use.",
    challenge:
      "A production incident did not have one cause. Problems in the event pipeline and the cache amplified each other, so fixing the most visible symptom did not restore service and each restart risked making things worse.",
    constraints: [
      "Production had to recover without losing or double-processing events.",
      "Symptoms in one system were caused by the other, which hid the real starting point.",
      "The team needed a repeatable method, not knowledge locked in one person's head.",
    ],
    decision:
      "Stop treating symptoms one by one. Rebuild the full timeline across both systems, separate the first fault from the effects that compounded it, recover in a safe order, and write down the method as a handbook.",
    approach: [
      "Reconstructed the incident timeline from logs, metrics, consumer lag, and cache behaviour across Kafka and Redis.",
      "Separated the triggering fault from the feedback loops that amplified it.",
      "Defined a safe recovery order so consumers, caches, and producers came back without replay storms or stale reads.",
      "Wrote the production debug handbook: symptoms, first checks, decision trees, safe recovery steps, and what to capture for the post-mortem.",
    ],
    outcomes: [
      "Led the incident to root cause across both systems.",
      "Published a production debug handbook that turned one incident into a repeatable runbook.",
    ],
    flow: [
      "Alert",
      "Timeline across Kafka & Redis",
      "First fault vs. amplifiers",
      "Safe recovery order",
      "Post-mortem",
      "Debug handbook",
    ],
    technologies: ["Apache Kafka", "Redis", "Observability", "Incident response", "Runbooks"],
  },
  {
    slug: "arbitrage-scanner-reality-check",
    metaTitle: "Crypto Arbitrage Scanner Reality Check",
    metaDescription:
      "Why a crypto arbitrage scanner that looks profitable on headline spreads must be checked against fees, funding schedules, order-book depth and execution risk.",
    size: "medium",
    published: "2026-05-28",
    brands: [],
    title: "The Arbitrage Scanner's Market Reality Check",
    eyebrow: "Quant research · Crypto trading platform",
    period: "2026",
    categories: ["leadership-quant"],
    summary:
      "Why an opportunity scanner that looks profitable on headline spreads has to be checked against fees, funding schedules, order-book depth, and execution risk before anyone trades it.",
    challenge:
      "A funding-rate and spread scanner surfaced many attractive-looking opportunities across venues. The question was how many of them were real once you tried to trade them at size.",
    constraints: [
      "Headline spreads ignore trading fees, funding intervals, and borrowing costs.",
      "Top-of-book prices say nothing about the size you can actually execute.",
      "Multi-leg trades carry risk when one leg fills and another does not.",
      "Opportunities decay quickly, so latency changes the answer.",
    ],
    decision:
      "Rank opportunities by what can actually be executed: net of fees and funding, at real order-book depth, and with leg risk priced in — and record why each rejected opportunity was rejected.",
    approach: [
      "Recomputed every opportunity net of trading fees, funding payments, and carry costs.",
      "Measured executable size from order-book depth snapshots instead of top-of-book prices.",
      "Modelled leg risk for spot-perp, perp-perp, and reverse-carry structures.",
      "Logged rejection reasons so later slippage and missed fills could be explained.",
    ],
    outcomes: [
      "Reframed the scanner around executable opportunities instead of headline spreads.",
      "Gave strategy and risk teams a shared, auditable view of why an opportunity was taken or skipped.",
    ],
    flow: [
      "Venue market data",
      "Spread & funding scan",
      "Net of fees & funding",
      "Depth-aware size",
      "Leg-risk check",
      "Ranked, explainable shortlist",
    ],
    technologies: ["Market data", "Order-book depth", "Funding rates", "Screeners", "OEMS"],
  },
  {
    slug: "zero-downtime-terraform-delivery",
    metaTitle: "Zero-Downtime Terraform Infrastructure",
    metaDescription:
      "Terraform infrastructure with zero-downtime autoscaling designed to cost about 78% less than full size, a dev/QA/UAT/prod split and Playwright test coverage.",
    size: "large",
    published: "2026-10-02",
    brands: [],
    title: "Zero-Downtime Infrastructure, Environments & Test Automation",
    eyebrow: "Cloud, DevOps & reliability",
    period: "2026",
    categories: ["ai-platforms", "leadership-quant"],
    featured: true,
    summary:
      "A Terraform infrastructure package with zero-downtime autoscaling designed to cost about 78% less than the full-size setup, a clean dev/QA/UAT/production split, and Playwright coverage of the journeys that matter most.",
    challenge:
      "Infrastructure was sized for peak at all times, environments blurred into each other, deployments took around 40 minutes, and the critical customer journeys — signup, KYC, investment, and wallet — were tested by hand.",
    constraints: [
      "No downtime during scaling or releases.",
      "Cost had to fall without weakening production.",
      "Each environment had to be reproducible from code.",
      "Regulated journeys such as KYC needed reliable regression coverage.",
    ],
    decision:
      "Put all infrastructure in Terraform, scale on demand instead of running at full size, give every stage its own environment, and automate the money-and-identity journeys first.",
    approach: [
      "Wrote a Terraform infrastructure package with zero-downtime autoscaling, designed to cost about 78% less than the full-size configuration.",
      "Restructured environments into dev, QA, UAT, and production, each reproducible from code.",
      "Planned the deployment pipeline to cut release time from about 40 minutes to under 5 (in progress).",
      "Introduced Playwright end-to-end tests covering signup, KYC, investment, and wallet journeys.",
    ],
    outcomes: [
      "Infrastructure as code with autoscaling designed for roughly 78% lower cost than full size.",
      "Four clean environments with a clear path from dev to production.",
      "Automated regression coverage on the platform's most critical journeys.",
      "Deployment time reduction from ~40 minutes toward under 5 minutes underway.",
    ],
    flow: [
      "Terraform modules",
      "Dev",
      "QA",
      "UAT",
      "Production (autoscaling)",
      "Playwright journey tests",
    ],
    technologies: ["Terraform", "Autoscaling", "CI/CD", "Playwright", "Dev / QA / UAT / Prod"],
    codeUrl: "https://github.com/vipulgary/terraform-zero-downtime-autoscaling",
    codeLabel: "Generic Terraform module (sanitised, MIT) on GitHub",
  },
  {
    slug: "hp-parts-store",
    metaTitle: "HP Parts Store: Adobe Commerce Re-platform",
    metaDescription:
      "Adobe Commerce architect case study: lead architecture for HP Parts Store on Adobe Commerce and Salesforce, Elasticsearch search and a 1.2M-record migration.",
    size: "large",
    published: "2025-05-21",
    brands: ["hp", "adobecommerce", "salesforce"],
    title: "HP Parts Store — Adobe Commerce Re-platform",
    eyebrow: "InfoGain · Hewlett Packard · Spain & Bangalore",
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
      "Applied the Object Pooling design pattern to reuse expensive objects and synthesize business logic for faster execution on hot paths.",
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
      "Object Pooling",
      "B2B/B2C",
    ],
  },
  {
    slug: "salesforce-financial-services-cloud",
    metaTitle: "Salesforce Financial Services Cloud",
    metaDescription:
      "Salesforce Financial Services, Service and Data Cloud architecture for financial-services and contact-center teams: 35% faster performance, 99.9% uptime.",
    size: "large",
    published: "2025-10-20",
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
    metaTitle: "NEJM Subscription Billing on Magento 2",
    metaDescription:
      "Magento 2 commerce for NEJM and medical societies: recurring billing, partial payments, a real-time MuleSoft price engine, Akamai SSO and 4M legacy records.",
    size: "large",
    published: "2021-11-16",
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
    metaTitle: "FedEx Cross Border Magento 2 Module",
    metaDescription:
      "An upgrade-safe Magento 2 module for FedEx Cross Border and DHL: 255 countries, 14 payment methods, live currency exchange, landed cost and tracking.",
    size: "large",
    published: "2019-10-17",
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
    metaTitle: "Oracle NetSuite Bridge SuiteApp for Magento",
    metaDescription:
      "A Magento SuiteApp bridge bringing Oracle NetSuite subsidiaries, orders, accounting and warehouse data into commerce, used by MWE Dealers, FXR Racing and Verlo.",
    size: "medium",
    published: "2020-09-22",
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
    metaTitle: "ANSI EDI for Walmart, Nordstrom & RadioShack",
    metaDescription:
      "A plug-and-play, self-deploying EDI module connecting commerce to marketplaces such as Walmart and Nordstrom, with ANSI ASC X12, EDIFACT and HIPAA formats.",
    size: "medium",
    published: "2020-03-04",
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
    metaTitle: "SheaMoisture (Unilever) Magento Performance",
    metaDescription:
      "A full-stack audit of the SheaMoisture (Unilever) Magento 2 site that brought page loads under 2 seconds and cut Google Cloud costs by 50%.",
    size: "medium",
    published: "2019-12-09",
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
    metaTitle: "JB Hi-Fi on Shopify Online Store 2.0",
    metaDescription:
      "Shopify Online Store 2.0 storefronts for JB Hi-Fi, the Australian electronics retailer, with experimentation, AI personalization and NetSuite integration.",
    size: "large",
    published: "2024-02-23",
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
    metaTitle: "FXR Racing: Shopify with Oracle NetSuite ERP",
    metaDescription:
      "Custom Shopify themes and React components for FXR Racing, connected to Oracle NetSuite ERP through REST, GraphQL and a secure middleware layer.",
    size: "medium",
    published: "2026-04-10",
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
    metaTitle: "Electronic Arts Help Portal & Salesforce",
    metaDescription:
      "Building the Electronic Arts Help Portal from the ground up and connecting legacy Java systems with Salesforce for support and cross-platform game purchases.",
    size: "large",
    published: "2020-06-19",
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
    metaTitle: "FTS Omnichannel Retail & Mobile Commerce",
    metaDescription:
      "Magento, Shopify, BigCommerce and Laravel retail delivery at FTS: a multi-store Uni-Platform, 15+ ERP-integrated extensions, MuleSoft and mobile commerce.",
    size: "large",
    published: "2021-08-27",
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
    metaTitle: "Exchange Connectivity for Trading Platforms",
    metaDescription:
      "High-concurrency integration layers for 10+ global stock exchanges and broker platforms such as Alpaca, Binance, Coinbase and Robinhood, synced in real time.",
    size: "large",
    published: "2024-06-11",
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
    metaTitle: "xWalker.com Deals Marketplace Rebuild",
    metaDescription:
      "An offers and cards marketplace on Magento 1 with Solr radial search, merchant crawling, campaigns, automated payouts and pages rebuilt from 20s to 2–4s.",
    size: "medium",
    published: "2021-01-14",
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
    metaTitle: "Reliance BigAdda Multi-Vendor Commerce",
    metaDescription:
      "Multi-store commerce, order management, multi-vendor logistics and reporting for shop.bigadda.com, Reliance Home Video and games.bigadda.com.",
    size: "large",
    published: "2021-05-10",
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
    metaTitle: "Farfetch: 3M-Product Catalog Delivery",
    metaDescription:
      "Catalog delivery at Farfetch Technology for a 3-million-product luxury assortment, treating catalog data, indexing and release control as one program.",
    size: "large",
    published: "2022-04-06",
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
  {
    slug: "payment-gateway-integrations",
    metaTitle: "Payment Gateway Integration Architecture",
    metaDescription:
      "Fifteen years of payment integrations: Stripe, PayPal, Authorize.net, Apple Pay, Google Pay, Square, Razorpay and more, plus recurring billing and payouts.",
    size: "large",
    published: "2026-12-08",
    brands: ["stripe", "paypal", "applepay", "square", "razorpay", "authorizenet"],
    title: "Payment Gateway Integrations — Cards, Wallets, Subscriptions & Payouts",
    eyebrow: "Payments architecture · US, India & global",
    period: "Jun 2010 – Present",
    categories: ["enterprise-commerce", "leadership-quant"],
    featured: true,
    summary:
      "Fifteen years of payment integrations: Stripe, PayPal, Authorize.net, Apple Pay, Shop Pay, Google Pay, Square, Razorpay, CCAvenue, ICICI, and ATOM, plus recurring billing, partial payments, cross-border methods, and automated merchant payouts.",
    challenge:
      "Every commerce and fintech platform eventually lives or dies at checkout. Each market brings its own gateways, wallets, currencies, and settlement rules, and each business adds subscriptions, partial payments, or marketplace payouts on top — all without widening PCI scope or losing a single transaction.",
    approach: [
      "Integrated PayPal, CCAvenue, ICICI, and ATOM for Reliance BigAdda's multi-vendor commerce in India.",
      "Integrated Authorize.net for xWalker.com payments and Bill.com for mass merchant payouts after commission, on demand or by cron.",
      "Delivered 14 payment methods across 255 countries in the FedEx Cross Border Magento 2 module, with live currency exchange and automatic card charging for selected countries.",
      "Built NEJM recurring billing, partial payments, and renewal journeys on 4M legacy customer records.",
      "Built custom Magento 2 payment modules and gateway connectors across the FTS client portfolio, and secure payment gateways for HP Parts Store on Adobe Commerce.",
      "Integrated Stripe, Square, Razorpay, Apple Pay, Shop Pay, and Google Pay across fintech and commerce builds.",
      "Designed stablecoin-based subscription billing with prepaid credits and usage charges, and debugged failing checkout payments for eCommerce clients.",
      "Kept PCI scope small with hosted fields and tokenization, made every charge idempotent, verified webhook signatures, and retried webhooks safely.",
      "Audited every online transaction across business, technical, and third-party layers so a missed payment surfaced as an exception, not a customer complaint.",
    ],
    outcomes: [
      "Shipped 14 payment methods for shipping to 255 countries in one upgrade-safe module.",
      "Carried 4M legacy subscribers into partial-payment, renewal, and recurring-billing journeys.",
      "Automated marketplace payouts and transaction auditing at xWalker.com.",
      "Delivered gateway coverage across the US, India, and global cross-border commerce.",
    ],
    technologies: [
      "Stripe",
      "PayPal",
      "Authorize.net",
      "Apple Pay",
      "Shop Pay",
      "Google Pay",
      "Square",
      "Razorpay",
      "CCAvenue",
      "ICICI",
      "ATOM",
      "Bill.com",
      "Magento 2",
      "Adobe Commerce",
    ],
  },
  {
    slug: "website-performance-engineering",
    metaTitle: "Website Performance: 20s Pages to Under 2s",
    metaDescription:
      "A repeatable web performance playbook from xWalker.com, the EA Help Portal, SheaMoisture (Unilever) and Magento: audit, cache every layer, fix the hot paths.",
    size: "medium",
    published: "2025-08-14",
    brands: ["ea", "unilever", "googlecloud", "varnish", "memcached"],
    title: "Website Performance Engineering — From 20-Second Pages to Sub-2-Second Loads",
    eyebrow: "Performance engineering · Commerce & portals",
    period: "Dec 2011 – Mar 2025",
    categories: ["enterprise-commerce"],
    summary:
      "A repeatable optimization playbook across xWalker.com, the EA Help Portal, SheaMoisture (Unilever), and Magento storefronts: audit the code and infrastructure, cache at every layer, and fix the hot paths.",
    challenge:
      "Slow pages were costing traffic, conversion, and cloud spend. The causes were rarely one bug: inefficient custom code, uncached API calls, heavy front-end assets, and over-provisioned infrastructure had built up over years of delivery.",
    approach: [
      "Measured first with YSlow, GTmetrix, and time-to-first-byte tracking on mobile and desktop, then fixed the largest contributors.",
      "Ran full front-end, back-end, and code audits with a four-person team at SheaMoisture, and inspected 100+ Google Cloud instances single-handedly.",
      "Cached API results in Varnish with Symfony for the EA Help Portal to cut latency and bandwidth cost.",
      "Layered APC, Memcached, gzip HTML caching, and cron-driven full-page cache warmers at xWalker.com.",
      "Minified and bundled front-end assets with Gulp and HTML processors, and enforced a coding-standards checklist.",
      "Tuned Magento storefronts on AWS EC2, RDS, and ElastiCache for faster first-byte times.",
    ],
    outcomes: [
      "xWalker.com page loads went from 20+ seconds to 2–4 seconds.",
      "EA Help Portal page loads went from 10+ seconds to 2–4 seconds.",
      "SheaMoisture (Unilever) pages loaded in under 2 seconds, and Google Cloud bills fell by 50%.",
    ],
    technologies: [
      "Varnish",
      "Memcached",
      "APC",
      "Full-page cache",
      "Gulp",
      "GTmetrix",
      "YSlow",
      "Google Cloud",
      "AWS ElastiCache",
      "Magento",
      "PHP Symfony",
    ],
  },
  {
    slug: "mysql-hot-path-optimization",
    metaTitle: "MySQL Hot-Path Tuning for Magento Commerce",
    metaDescription:
      "Finding and fixing the few MySQL queries that carry most of the load (catalog, cart, checkout and order writes) on Magento EAV and custom LAMP platforms.",
    size: "medium",
    published: "2026-01-27",
    brands: ["mysql", "adobecommerce", "redis"],
    title: "MySQL Hot-Path Optimization for High-Traffic Commerce",
    eyebrow: "Data engineering · Magento & LAMP platforms",
    period: "Jun 2010 – Mar 2025",
    categories: ["enterprise-commerce"],
    summary:
      "Finding and fixing the few queries that carry most of the load: catalog, cart, checkout, and order writes on Magento's EAV model and custom LAMP platforms.",
    challenge:
      "On busy commerce databases, a handful of queries on the hot path decide latency for everyone. Magento's Entity-Attribute-Value model, unindexed reporting queries, and synchronous order writes made peak traffic expensive and fragile.",
    approach: [
      "Profiled with the slow-query log and EXPLAIN plans to rank queries by total time, not just per-call time.",
      "Added composite and covering indexes for catalog, cart, and order lookups, and removed N+1 patterns from collection loading.",
      "Flattened EAV reads with flat tables and scheduled indexers, as on Reliance BigAdda's multi-store catalog.",
      "Moved heavy logic into MySQL stored procedures and functions where it removed round trips.",
      "Used queue-based order ingestion, as at NEJM, so checkout never waited on downstream systems.",
      "Moved sessions, counters, and hot lookups to Redis or Memcached so the primary database served only what had to be transactional.",
      "Ran MySQL on AWS RDS, sending reporting reads off the primary and keeping schema changes rehearsed and reversible.",
    ],
    outcomes: [
      "Delivered flat-table indexing and scheduled reindexing for multi-store EAV catalogs.",
      "Ran queue-based order migration for NEJM's subscription commerce.",
      "Built finance, sales, purchase, and tax reporting that ran without slowing the storefront.",
    ],
    technologies: [
      "MySQL",
      "AWS RDS",
      "Stored procedures",
      "EXPLAIN / slow-query log",
      "Flat tables & indexers",
      "Redis",
      "Memcached",
      "Magento EAV",
    ],
  },
  {
    slug: "redis-memcached-caching-tiers",
    metaTitle: "Redis, Memcached & Varnish Caching Tiers",
    metaDescription:
      "Designing cache tiers so most reads never reach the database or a third-party API: edge and HTTP caching, application caches and explicit invalidation.",
    size: "medium",
    published: "2026-06-24",
    brands: ["redis", "memcached", "varnish", "salesforce"],
    title: "Redis, Memcached & Varnish — Layered Caching for Low-Latency Reads",
    eyebrow: "Caching architecture · Commerce, CRM & APIs",
    period: "Dec 2011 – Present",
    categories: ["enterprise-commerce", "ai-platforms"],
    summary:
      "Designing cache tiers so that most reads never reach the database or a third-party API: edge and HTTP caching, application caches, and data caches with explicit invalidation.",
    challenge:
      "Latency and cost both grow with every uncached read. Commerce storefronts, help portals, and CRM integrations were repeatedly calling databases and APIs for data that changed far less often than it was read.",
    approach: [
      "Cached HTTP and API responses in Varnish, including Symfony API results for the EA Help Portal.",
      "Ran Memcached and APC as application caches, with cron-driven full-page cache warmers at xWalker.com.",
      "Used Redis for sessions, full-page cache, and hot keys in Magento 2 and service back ends, including AWS ElastiCache deployments.",
      "Designed data-caching and sync strategies between Salesforce, middleware, and third-party systems to cut API latency.",
      "Set explicit TTLs and tag-based invalidation so a price or stock change cleared exactly what it affected.",
      "Used Redis for rate-limit counters and short-lived market and pricing state in trading and real-time services.",
    ],
    outcomes: [
      "Cut API latency and bandwidth cost at the EA Help Portal with Varnish.",
      "Reduced Salesforce integration latency, supporting 99.9% uptime for business-critical CRM.",
      "Brought xWalker.com page loads from 20+ seconds to 2–4 seconds with layered caching.",
    ],
    technologies: [
      "Redis",
      "AWS ElastiCache",
      "Memcached",
      "APC",
      "Varnish",
      "Full-page cache",
      "Salesforce",
      "MuleSoft",
    ],
  },
  {
    slug: "kafka-low-latency-throughput",
    metaTitle: "Kafka Streaming for Low-Latency Trading Data",
    metaDescription:
      "Apache Kafka as the backbone for market data, signals and order events: one ordered, replayable stream consumed by screeners and execution services.",
    size: "large",
    published: "2022-09-15",
    brands: ["kafka", "redis"],
    title: "Kafka Event Streaming for Low-Latency, High-Throughput Pipelines",
    eyebrow: "Streaming architecture · Trading & commerce",
    period: "Trading & commerce platforms",
    categories: ["leadership-quant", "ai-platforms"],
    summary:
      "Apache Kafka as the backbone for market data, signals, and order events: one ordered, replayable stream that screeners, execution services, and downstream systems consume at their own pace.",
    challenge:
      "Real-time systems fail in two ways: they fall behind under bursts, or they lose ordering and state when a component restarts. Market-data fan-out, signal generation, and order events needed high throughput and low latency without tight coupling between services.",
    approach: [
      "Normalized venue data from REST and WebSocket connectors into one internal event format before publishing.",
      "Partitioned topics by instrument and venue so per-symbol ordering held while throughput scaled with partitions.",
      "Tuned producer batching, linger, and compression per topic to trade a little latency for a lot of throughput where it paid off, and kept the hot path lean where it did not.",
      "Used idempotent producers and consumer groups with committed offsets so restarts resumed cleanly without duplicates.",
      "Monitored consumer lag as a first-class SLO, with backpressure and sequence checks at ingestion.",
      "Replayed topics for backtesting, incident recovery, and rebuilding derived state in Redis.",
      "Published commerce order events the same way, so ERP, CRM, and analytics consumers no longer sat on the checkout path.",
    ],
    outcomes: [
      "Gave screeners, signals, and execution services one ordered, replayable source of truth.",
      "Decoupled producers from consumers so a slow downstream system no longer slowed the hot path.",
      "Made recovery and backtesting a replay rather than a rebuild.",
    ],
    technologies: [
      "Apache Kafka",
      "Consumer groups",
      "WebSocket",
      "REST",
      "Redis",
      "NodeJS",
      "Python",
      "Kubernetes",
    ],
  },
  {
    slug: "cockroachdb-business-continuity",
    metaTitle: "CockroachDB Multi-Region Business Continuity",
    metaDescription:
      "Using CockroachDB distributed SQL to keep fintech transactional systems writable through node, zone and region failures, as core business-continuity design.",
    size: "large",
    published: "2026-09-17",
    brands: ["cockroachdb", "kafka"],
    title: "CockroachDB for Multi-Region Business Continuity",
    eyebrow: "Distributed SQL · Fintech platforms",
    period: "Fintech & trading platforms",
    categories: ["leadership-quant", "ai-platforms"],
    summary:
      "Using CockroachDB's distributed SQL to keep transactional systems writable through node, zone, and region failures, as a core part of a business-continuity design.",
    challenge:
      "A single-primary relational database is a single point of failure. Fintech and trading platforms needed strongly consistent SQL that survived infrastructure failures and served users close to where they are, without rewriting the application.",
    approach: [
      "Chose survival goals up front (zone or region) and sized replication and placement to match.",
      "Used regional tables and row-level locality to keep reads and writes close to users.",
      "Designed for serializable isolation, with client-side retry handling for transaction contention.",
      "Kept the PostgreSQL-compatible schema familiar to engineers, and used online schema changes for zero-downtime releases.",
      "Streamed changefeeds into Kafka so downstream services and analytics stayed in sync without polling.",
      "Migrated from MySQL and PostgreSQL with dual writes, reconciliation counts, and rehearsed cutovers, the same discipline used for the HP Parts Store migration.",
    ],
    outcomes: [
      "Removed the single-primary database as a single point of failure.",
      "Made zero-downtime schema changes routine in releases.",
      "Fed downstream systems through changefeeds instead of batch exports.",
    ],
    technologies: [
      "CockroachDB",
      "Distributed SQL",
      "PostgreSQL wire protocol",
      "Changefeeds",
      "Apache Kafka",
      "Kubernetes",
      "Multi-region",
    ],
  },
];
