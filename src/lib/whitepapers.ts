export type WhitepaperSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Whitepaper = {
  slug: string;
  title: string;
  subtitle: string;
  /** Page <title> before " | Vipul Dadhich"; at most 44 characters. */
  metaTitle: string;
  /** At most 160 characters. */
  metaDescription: string;
  abstract: string;
  published: string;
  readingMinutes: number;
  tags: string[];
  featured?: boolean;
  sections: WhitepaperSection[];
  takeaways: string[];
  relatedCaseStudies: string[];
};

export const whitepapers: Whitepaper[] = [
  {
    slug: "automation-market-intelligence",
    metaTitle: "Automation Market Intelligence & AI Agents",
    metaDescription:
      "An architecture for market intelligence: normalize venue data, build screeners and signals, automate execution behind risk guardrails, and use AI agents safely.",
    title: "Automation Market Intelligence",
    subtitle:
      "From fragmented market data to decision-grade signals and safe automated execution",
    abstract:
      "Markets — crypto, equities, or commerce — reward the organizations that can see first and act safely. This paper sets out an architecture for automation market intelligence: normalizing fragmented venue data, turning it into screeners and signals, automating execution behind hard risk guardrails, and putting AI agents to work on research rather than on unchecked trading.",
    published: "2026-10-14",
    readingMinutes: 9,
    tags: ["Market intelligence", "Trading systems", "Automation", "AI agents", "OEMS"],
    featured: true,
    sections: [
      {
        heading: "Why market intelligence breaks at the data layer",
        paragraphs: [
          "Most market-intelligence programs fail long before the model or the strategy. They fail because every venue speaks a different dialect: different symbols, tick sizes, timestamps, rate limits, reconnect semantics, and error codes. Teams then hard-code each venue into each strategy, and every new venue becomes a project.",
          "Across integrations with 10+ global stock exchanges and broker platforms such as Alpaca, Binance, Coinbase, and Robinhood, the decisive move was a normalization layer: API wrappers and WebSocket handlers that convert every venue into one internal format. That single layer cut integration overhead for new trading venues by 40% and made real-time synchronization a platform property rather than a per-strategy effort.",
        ],
      },
      {
        heading: "The four layers of an intelligence platform",
        paragraphs: [
          "A durable automation market-intelligence platform separates concerns so each layer can evolve without breaking the others.",
        ],
        bullets: [
          "Ingestion — resilient REST and WebSocket connectors with backpressure, sequence checks, and reconnect logic per venue.",
          "Normalization — a canonical model for instruments, order books, trades, and derivatives data, with clock alignment and data-quality flags.",
          "Intelligence — screeners, spreads and basis monitors, order-book depth analysis, and research datasets that analysts and models can trust.",
          "Action — an order and execution management system (OEMS) that turns approved decisions into orders, including multi-leg orders, behind pre-trade risk checks.",
        ],
      },
      {
        heading: "Screeners before strategies",
        paragraphs: [
          "Screeners are the cheapest form of edge. Before any capital moves, a screener ranks opportunities across venues: price dislocations, liquidity at depth, derivatives pricing such as funding rates, and how quickly an opportunity decays. A good screener also records why an opportunity was rejected — the record that later explains slippage and missed fills.",
          "Order-book depth matters more than the top of book. An opportunity that exists only for the first few levels of the book is not an opportunity at size. Intelligence platforms should therefore store depth snapshots and compute executable size, not just headline spreads.",
        ],
      },
      {
        heading: "Automation with guardrails, not autopilot",
        paragraphs: [
          "Automated execution is where intelligence becomes risk. Execution scripts must be paired with risk tooling that is independent of the strategy that wants to trade.",
        ],
        bullets: [
          "Pre-trade limits on size, exposure, venue concentration, and price deviation.",
          "Leg-aware execution for multi-leg strategies, with explicit handling when one leg fills and another does not.",
          "Kill switches and circuit breakers that any operator can trigger, tested like any other feature.",
          "Full audit trails: every signal, decision, order, fill, and override, timestamped and queryable.",
        ],
      },
      {
        heading: "Where AI agents earn their place",
        paragraphs: [
          "Agentic AI is most valuable around the trading loop, not inside it. Agents can summarize venue announcements, flag data anomalies, draft research notes, generate screener variants for human review, and triage alerts overnight. They speed up the humans who decide; they do not replace the risk engine.",
          "The same pattern applies to commerce. Dynamic pricing engines, inventory prediction, AI product recommendations, and AI ad automation are market-intelligence systems pointed at customers and competitors instead of order books — and they need the same separation between signal, decision, and action.",
        ],
      },
      {
        heading: "Operating model: SOPs, SRE, and overnight builds",
        paragraphs: [
          "Intelligence platforms are operational products. They need written SOPs, on-call ownership, observability on data freshness and connector health, and release discipline. AI-accelerated workflows and overnight builds compress iteration time, but only when every change still passes through review, tests, and staged rollout.",
        ],
      },
    ],
    takeaways: [
      "Normalize venues once; never let strategies talk directly to exchanges.",
      "Rank opportunities by executable size at depth, not by headline spread.",
      "Keep risk tooling independent of strategy code, with tested kill switches.",
      "Use AI agents to accelerate research and triage, not to bypass controls.",
      "Apply the same architecture to commerce pricing, inventory, and ads.",
    ],
    relatedCaseStudies: [
      "arbitrage-scanner-reality-check",
      "thought-yard-exchange-crm",
      "jb-hi-fi-shopify",
    ],
  },
  {
    slug: "compliance-by-design-digital-asset-transfers",
    metaTitle: "Travel Rule Compliance by Design",
    metaDescription:
      "How to build digital-asset compliance as an engine, not a checklist: jurisdiction policy, Travel Rule and VASP handling, withdrawal risk controls and audit.",
    title: "Compliance by Design for Digital-Asset Transfers",
    subtitle: "Travel Rule, VASP obligations, jurisdiction policy, and withdrawal security as one engine",
    abstract:
      "Withdrawals are where a digital-asset platform meets regulators, fraudsters, and customers at the same moment. This paper describes how to build compliance as an engine rather than a checklist: a jurisdiction policy layer, Travel Rule and VASP handling, risk controls such as behavioural biometrics and mule-network detection, and an audit trail that explains every decision.",
    published: "2026-12-15",
    readingMinutes: 8,
    tags: ["Compliance", "Travel Rule", "VASP", "Fraud prevention", "Digital assets"],
    featured: true,
    sections: [
      {
        heading: "Compliance is a decision service",
        paragraphs: [
          "Most platforms start with compliance checks sprinkled through the withdrawal code. Each new country or rule adds another branch, and nobody can say with confidence why a given transfer was allowed. The fix is architectural: make compliance a single decision service that every outgoing transfer must pass through, and keep it separate from the code that moves money.",
          "The service takes a request and its context — customer, counterparty, amount, asset, destination, device, and history — and returns one of three answers: allow, hold for review, or block. Everything else in the platform simply obeys that answer.",
        ],
      },
      {
        heading: "Jurisdiction policy as data",
        paragraphs: [
          "Rules differ by country and change often. If every change needs a code release, compliance teams wait on engineering and the platform drifts out of date. Jurisdiction policy should therefore be versioned data: thresholds, required fields, restricted destinations, and review rules per market, each with an effective date.",
        ],
        bullets: [
          "Version every rule set, and record which version made each decision.",
          "Let compliance teams propose changes, with review and staged activation.",
          "Test policy changes against historical transfers before they go live.",
        ],
      },
      {
        heading: "Travel Rule and VASP obligations",
        paragraphs: [
          "For qualifying transfers between virtual asset service providers, originator and beneficiary information has to travel with the transfer. That means identifying whether the counterparty is a VASP, exchanging the required data securely, handling counterparties that cannot receive it, and deciding what happens when information is missing or does not match.",
        ],
      },
      {
        heading: "Security controls that stop money leaving",
        paragraphs: [
          "Compliance and fraud prevention meet at the withdrawal button. Account takeover and money-mule networks both end in a withdrawal, so that is where controls belong.",
        ],
        bullets: [
          "Behavioural biometrics to spot sessions that do not behave like the account holder.",
          "New-device, new-destination, and velocity checks with step-up verification.",
          "Mule-network detection that links accounts sharing devices, destinations, or funding patterns.",
        ],
      },
      {
        heading: "Audit trails and phased expansion",
        paragraphs: [
          "Every decision should be reconstructable months later: inputs, rule version, risk scores, reviewer actions, and outcome, written to an append-only store. That same record is what makes licensing conversations go smoothly.",
          "Expansion works best in two phases. First prove platform readiness — the policy engine, audit trail, and controls working end to end. Then pursue licensing and compliance market by market, adding policy data rather than new code.",
        ],
      },
    ],
    takeaways: [
      "Route every outgoing transfer through one compliance decision service.",
      "Keep jurisdiction rules as versioned data, not code branches.",
      "Treat Travel Rule handling, including missing data, as a first-class flow.",
      "Put fraud controls such as biometrics and mule detection at the withdrawal.",
      "Prove platform readiness before licensing new markets.",
    ],
    relatedCaseStudies: ["digital-asset-compliance-engine", "payment-gateway-integrations"],
  },
  {
    slug: "append-only-ledgers",
    metaTitle: "Why Financial Ledgers Should Be Append-Only",
    metaDescription:
      "Why a financial ledger should be append-only, how double entry and reversing entries keep it correct, and why reconciliation and audits become simpler.",
    title: "Why a Financial Ledger Should Be Append-Only",
    subtitle: "Immutability, double entry, and corrections that never rewrite history",
    abstract:
      "A ledger is the memory of a financial system. If entries can be edited or deleted, that memory can no longer be trusted. This paper explains why ledgers should be append-only, how double entry and reversing entries keep them correct, and how balances, reconciliation, and audits become simpler when history never changes.",
    published: "2026-11-24",
    readingMinutes: 6,
    tags: ["Ledgers", "Fintech", "Payments", "Auditability", "Data integrity"],
    sections: [
      {
        heading: "Edits destroy evidence",
        paragraphs: [
          "When a balance looks wrong, the first question is how it got there. If entries can be updated in place, the answer is gone: the old value was overwritten. Append-only ledgers keep every entry forever, so any balance can be explained by replaying the entries that produced it.",
        ],
      },
      {
        heading: "Double entry keeps the books honest",
        paragraphs: [
          "Every movement is recorded as at least two entries that sum to zero: money leaves one account and arrives in another. If the entries for a transaction do not balance, the transaction is rejected. This single rule catches whole classes of bugs before they become losses.",
        ],
      },
      {
        heading: "Corrections are new entries",
        paragraphs: [
          "Mistakes still happen. In an append-only ledger you never fix them by editing; you post a reversing entry that cancels the original, then post the correct one. The history shows the mistake, the correction, who made it, and when — exactly what an auditor wants to see.",
        ],
      },
      {
        heading: "Balances are projections",
        paragraphs: [
          "A balance is a summary of entries, not a number you overwrite. Systems can cache balances for speed, but the entries remain the source of truth and any cached balance can be rebuilt from them.",
        ],
        bullets: [
          "Use idempotency keys so a retried request never posts twice.",
          "Order entries per account so concurrent writes cannot reorder history.",
          "Reconcile ledgers against payment processors, banks, and chains on a schedule.",
        ],
      },
    ],
    takeaways: [
      "Never update or delete ledger entries; append corrections instead.",
      "Require every transaction's entries to balance to zero.",
      "Treat balances as rebuildable projections of the entries.",
      "Make every write idempotent and every account's history ordered.",
    ],
    relatedCaseStudies: [
      "payment-gateway-integrations",
      "digital-asset-compliance-engine",
      "cockroachdb-business-continuity",
    ],
  },
  {
    slug: "company-operating-system",
    metaTitle: "The Company Operating System Blueprint",
    metaDescription:
      "A blueprint mapping 23 internal operation families to systems of record, owners and release processes, with the hiring plans and scorecards that make it stick.",
    title: "The Company Operating System",
    subtitle: "Mapping every operation to a system of record, an owner, and a release process",
    abstract:
      "Fast-growing companies rarely fail for lack of tools. They fail because nobody knows which tool is the source of truth for which process. This paper describes a company operating-system blueprint — mapping 23 internal operation families to systems of record — and the delivery practices, hiring plans, and interview scorecards that make it stick.",
    published: "2026-09-29",
    readingMinutes: 7,
    tags: ["Operating model", "Engineering leadership", "Hiring", "Release management"],
    sections: [
      {
        heading: "One operation, one system of record",
        paragraphs: [
          "Start by listing the company's operation families — from hiring and onboarding to client delivery, finance, compliance, and support — then assign each one a single system of record and a single owner. In one blueprint this produced 23 operation families, each with a clear home. Duplicate spreadsheets and side channels then have nowhere to hide.",
        ],
      },
      {
        heading: "Delivery practices that create traceability",
        paragraphs: [
          "Once the map exists, delivery practices make it real.",
        ],
        bullets: [
          "Release management with planned, reviewed releases instead of ad-hoc deploys.",
          "One client communication channel, so decisions are never lost in private chats.",
          "Ticket-to-commit traceability, so every change links back to a request.",
          "Time tracking, so planning is based on evidence rather than memory.",
        ],
      },
      {
        heading: "Plan the team with the roadmap",
        paragraphs: [
          "A technology roadmap without a hiring plan is a wish list. A 12-month technology and hiring plan for a 55-person team sequences platform milestones alongside the roles needed to deliver them, so budget, recruiting, and delivery move together.",
        ],
      },
      {
        heading: "Hire against scorecards",
        paragraphs: [
          "Structured interview frameworks and scorecards for quant, data science, architecture, and DevOps roles make hiring decisions comparable. Each loop tests the skills the role actually needs, and every interviewer scores the same evidence.",
        ],
      },
    ],
    takeaways: [
      "Give every operation family exactly one system of record and one owner.",
      "Use release management and ticket-to-commit traceability to keep the map honest.",
      "Plan hiring and the technology roadmap as one document.",
      "Hire with role-specific scorecards, not gut feel.",
    ],
    relatedCaseStudies: ["zero-downtime-terraform-delivery", "kafka-redis-incident-handbook"],
  },
  {
    slug: "erp-connected-commerce",
    metaTitle: "ERP-Connected Commerce Integration Patterns",
    metaDescription:
      "Integration patterns from Oracle NetSuite, ANSI EDI, SAP, MuleSoft and FedEx Cross Border work that keep orders, inventory and money correct as channels grow.",
    title: "ERP-Connected Commerce",
    subtitle:
      "Architecting storefront ↔ ERP, EDI, and logistics integrations that survive scale",
    abstract:
      "Commerce growth exposes every weak seam between the storefront and the back office. Drawing on Oracle NetSuite bridges, ANSI EDI programs, SAP and MuleSoft integrations, and FedEx Cross Border delivery, this paper describes the integration patterns that keep orders, inventory, and money correct as channels multiply.",
    published: "2025-07-09",
    readingMinutes: 8,
    tags: ["ERP", "Oracle NetSuite", "SAP", "EDI", "MuleSoft", "Logistics"],
    featured: true,
    sections: [
      {
        heading: "The storefront is not the system of record",
        paragraphs: [
          "Storefronts optimize for conversion; ERPs optimize for financial truth. Integration architecture must state, for every entity — product, price, inventory, order, customer, invoice — which system owns it and in which direction it flows. Without that ownership map, two-way sync becomes two-way corruption.",
        ],
      },
      {
        heading: "Pattern 1 — Bridge the ERP into the commerce UI",
        paragraphs: [
          "The Oracle NetSuite Bridge, installed for MWE Dealers, FXR Racing, and Verlo Mattresses, mirrored NetSuite subsidiary concepts inside Magento so commerce teams could work without navigating complicated ERP screens. Orders, accounting, and warehouse data synced on events; inventory, products, and orders moved over REST secured with OAuth 2.0; and scheduled jobs reconciled whatever events missed.",
        ],
      },
      {
        heading: "Pattern 2 — Stateless document generation for EDI",
        paragraphs: [
          "Marketplace and retail partners such as Walmart and Nordstrom speak EDI. A stateless generator that emits EDI text files from commerce events — and can be extended to CSV — is easier to pilot, test, and support than a stateful integration. Supporting EDIFACT, ANSI ASC X12, and HIPAA formats over sFTP and REST let one plug-and-play module serve many trading partners.",
        ],
      },
      {
        heading: "Pattern 3 — Middleware as the contract",
        paragraphs: [
          "At NEJM, a dynamic price engine fetched real-time prices from MuleSoft, and orders moved to back-end systems through queues. At FXR Racing and JB Hi-Fi, Shopify Storefront and Admin APIs met NetSuite RESTlets through a secured middleware layer. Middleware turns point-to-point coupling into versioned contracts that both sides can test.",
        ],
        bullets: [
          "Queue every order hand-off; make consumers idempotent.",
          "Tokenize connections and centralize error handling and retries.",
          "Log business, technical, and third-party failures separately so missed transactions surface quickly.",
        ],
      },
      {
        heading: "Pattern 4 — Logistics and cross-border as first-class domains",
        paragraphs: [
          "The FedEx Cross Border module shipped to 255 countries with 14 payment methods, landed-cost calculation in the cart, live currency exchange, and international tracking — while staying close to the Magento 2 core so upgrades would not break it. Logistics deserves the same domain modelling as payments: carriers, duties, currencies, and returns all change independently.",
        ],
      },
    ],
    takeaways: [
      "Publish an ownership map for every entity before writing integration code.",
      "Prefer event-driven sync plus scheduled reconciliation over either alone.",
      "Use middleware and queues as contracts; keep consumers idempotent.",
      "Design customizations to survive platform upgrades.",
    ],
    relatedCaseStudies: [
      "oracle-netsuite-bridge",
      "ansi-edi-marketplace-integration",
      "fedex-cross-border-commerce",
    ],
  },
  {
    slug: "zero-downtime-commerce-replatforming",
    metaTitle: "Zero-Downtime Adobe Commerce Re-platforming",
    metaDescription:
      "Re-platforming lessons from HP Parts Store and NEJM: HLD/LLD discipline, data-migration controls, search re-indexing and go-live checklists for live commerce.",
    title: "Zero-Downtime Commerce Re-platforming",
    subtitle: "Migration, indexing, and cutover lessons from HP Parts Store and NEJM",
    abstract:
      "Re-platforming a live commerce business is an exercise in risk management. This paper covers how HLD/LLD discipline, data-migration controls, search re-indexing, and go-live checklists delivered 1.2M HP parts records with 100% reliability and an NEJM commerce launch without a single bug.",
    published: "2026-02-24",
    readingMinutes: 7,
    tags: ["Adobe Commerce", "Data migration", "Elasticsearch", "Release management"],
    sections: [
      {
        heading: "Architecture documents are risk controls",
        paragraphs: [
          "High-level and low-level designs are not paperwork. On HP Parts Store they were the shared contract between stakeholders, multi-store teams, and implementers — the place where data ownership, integration boundaries, and cutover sequencing were agreed before code was written.",
        ],
      },
      {
        heading: "Migrate data like money",
        paragraphs: [
          "Moving 1.2M parts records from a legacy system with 100% data reliability required treating migration as a product: repeatable runs, reconciliation counts, field-level validation, and rehearsals before the real cutover. At NEJM, 4M legacy customer records had to arrive ready for partial payments and renewals, not just present in a table.",
        ],
      },
      {
        heading: "Search is a separate migration",
        paragraphs: [
          "Complex inventory needs a dedicated indexing strategy. A custom Elasticsearch 7.0 indexing framework enabled real-time inventory updates with zero customer downtime — because indexing could be rebuilt and swapped independently of the storefront release.",
        ],
      },
      {
        heading: "Go-live is a checklist, not a moment",
        paragraphs: [
          "Launches succeed when the go-live checklist is written early, rehearsed, and executed line by line. Taking over vendor code at NEJM, extensive unit testing reduced QA load, QA was trained on the new system, and the SRE team received roadmaps for production support — and commerce launched without a single bug.",
        ],
        bullets: [
          "Track sprint velocity, burndown, lead time, and deployment frequency through the program.",
          "Enforce code review and static analysis before release branches are cut.",
          "Rehearse rollback as seriously as rollout.",
        ],
      },
    ],
    takeaways: [
      "Use HLD/LLD as the stakeholder contract for cutover.",
      "Rehearse migrations with reconciliation, not row counts alone.",
      "Decouple search indexing from storefront releases.",
      "Write and rehearse the go-live checklist early.",
    ],
    relatedCaseStudies: ["hp-parts-store", "nejm-subscription-billing"],
  },
  {
    slug: "headless-commerce-performance",
    metaTitle: "Headless Commerce: Shopify Hydrogen & Speed",
    metaDescription:
      "Choosing between themed, Online Store 2.0, PWA and headless Shopify Hydrogen storefronts, and keeping them fast: lessons from xWalker, EA and SheaMoisture.",
    title: "Headless Commerce & Performance Engineering",
    subtitle: "Shopify Hydrogen, Online Store 2.0, PWA, and the discipline of fast pages",
    abstract:
      "Speed is a revenue feature. From xWalker.com (20+ seconds to 2–4 seconds) and the EA Help Portal (10+ seconds to 2–4 seconds) to SheaMoisture (under 2 seconds, with GCP bills halved), this paper explains how to choose between themed, Online Store 2.0, PWA, and headless Hydrogen storefronts — and how to keep them fast.",
    published: "2025-03-18",
    readingMinutes: 7,
    tags: ["Shopify Hydrogen", "Headless", "PWA", "Performance", "Core Web Vitals"],
    featured: true,
    sections: [
      {
        heading: "Choose the storefront architecture by change rate",
        paragraphs: [
          "Online Store 2.0 with JSON templates and Sections Everywhere gives merchandisers control with little engineering — the right default for brands such as JB Hi-Fi migrating legacy themes. Headless Hydrogen or a React storefront on the Storefront API, paired with a CMS such as Contentful, fits brands whose content, markets, and experiments change faster than a theme can follow.",
        ],
      },
      {
        heading: "Performance is an audit, then a budget",
        paragraphs: [
          "SheaMoisture's slow Magento 2 site was a design-flaw problem, not a server problem. A full audit across front end, back end, code, and 100+ GCP instances delivered page loads under 2 seconds and cut cloud bills by 50%. Once fast, a site stays fast only with a budget enforced in review.",
        ],
        bullets: [
          "Cache at every layer — Varnish, full-page cache with warmers, APC or Memcached, and CDN.",
          "Minify and bundle assets; measure with tools such as YSlow and GTmetrix.",
          "Treat third-party scripts for experimentation and personalization as performance costs to justify.",
        ],
      },
      {
        heading: "Experiment, personalize, then keep the wins",
        paragraphs: [
          "Optimizely experiments on product and cart pages, and Insider AI recommendations for order value, turn opinions into evidence. Express checkout — Apple Pay, Shop Pay, Google Pay — removes friction at the most expensive step. Every winning experiment should become permanent code, not a permanent script tag.",
        ],
      },
    ],
    takeaways: [
      "Pick themed, OS 2.0, PWA, or headless by how fast the business changes.",
      "Audit infrastructure and code together; cost and speed usually share a cause.",
      "Enforce a performance budget in code review.",
      "Graduate experiment winners into first-party code.",
    ],
    relatedCaseStudies: [
      "sheamoisture-unilever-optimization",
      "xwalker-deals-marketplace",
      "jb-hi-fi-shopify",
    ],
  },
  {
    slug: "subscription-commerce-for-publishers",
    metaTitle: "Subscription Commerce for Publishers",
    metaDescription:
      "The architecture of publisher subscription platforms (identity, entitlements, pricing, partial payments and renewals), drawn from NEJM and medical societies.",
    title: "Subscription Commerce for Publishers",
    subtitle: "Licensing, tiered access, partial payments, and renewals at journal scale",
    abstract:
      "Publishers sell access, not boxes. This paper draws on NEJM and medical-society commerce to describe the architecture of subscription platforms — identity, entitlements, pricing, partial payments, and renewals — and the migration work required to carry millions of legacy subscribers forward.",
    published: "2025-11-04",
    readingMinutes: 6,
    tags: ["Subscriptions", "Recurring billing", "Identity", "Magento 2", "MuleSoft"],
    sections: [
      {
        heading: "Identity and entitlements come first",
        paragraphs: [
          "Every subscription decision depends on knowing who the reader is and what they are entitled to. Akamai identity SSO gave NEJM one customer identity across commerce and content, so tiered access could be enforced consistently.",
        ],
      },
      {
        heading: "Pricing must be live, orders must be durable",
        paragraphs: [
          "Institutional and individual pricing changes often. A dynamic price engine that fetches real-time prices from MuleSoft kept the storefront honest, while queue-based order migration delivered every order to back-end systems even when they were slow or unavailable.",
        ],
      },
      {
        heading: "Partial payments and renewals are the product",
        paragraphs: [
          "Acquisition is a single event; renewal is the business. Partial payments, renew payments, and the full customer journey were designed together and tested against 4M legacy customer records, so existing subscribers kept their history and their entitlements.",
        ],
      },
    ],
    takeaways: [
      "Design identity and entitlements before checkout.",
      "Keep pricing live through middleware; make orders durable through queues.",
      "Treat renewals and partial payments as core journeys, migrated with full history.",
    ],
    relatedCaseStudies: ["nejm-subscription-billing"],
  },
  {
    slug: "ai-accelerated-engineering-organizations",
    metaTitle: "AI-Accelerated Engineering Organizations",
    metaDescription:
      "How a founding CTO builds product and organization at once: written SOPs, cloud and SRE foundations, AI-accelerated workflows, presales and vendor management.",
    title: "AI-Accelerated Engineering Organizations",
    subtitle: "Building 0→1 tech teams with SOPs, governance, and overnight builds",
    abstract:
      "A founding CTO has to build the product and the organization at the same time. This paper describes how written SOPs, cloud and SRE foundations, AI-accelerated workflows, and disciplined presales and vendor management let a small team ship like a large one — without losing control.",
    published: "2026-06-16",
    readingMinutes: 6,
    tags: ["CTO", "Engineering leadership", "AI workflows", "SOPs", "Governance"],
    sections: [
      {
        heading: "Write the operating system before the code",
        paragraphs: [
          "Company SOPs and operating governance — how work is planned, reviewed, released, and supported — are what let new hires contribute in days instead of months. They also make AI-generated work reviewable, because the standard it must meet is written down.",
        ],
      },
      {
        heading: "Cloud, DevOps, and SRE from day one",
        paragraphs: [
          "Retrofitting reliability is expensive. Infrastructure as code, CI/CD, observability, and on-call ownership established at the start mean every overnight build lands in an environment that can catch its mistakes.",
        ],
      },
      {
        heading: "AI as a force multiplier, humans as owners",
        paragraphs: [
          "AI-accelerated workflows and agentic tooling compress research, scaffolding, testing, and documentation. Ownership stays human: every change still has a reviewer, every system still has an owner, and every launch still has a checklist.",
        ],
      },
      {
        heading: "Commercial discipline is engineering discipline",
        paragraphs: [
          "Presales, bidding, and RFQ proposals, vendor negotiation, and monitoring project expenditure — verifying invoices and supplier claims — keep technical ambition aligned with what the business can fund. A CTO who can do both earns the room to build.",
        ],
      },
    ],
    takeaways: [
      "Write SOPs first so humans and AI share one quality bar.",
      "Lay cloud, CI/CD, and SRE foundations before scaling the team.",
      "Let AI accelerate the work while humans own outcomes.",
      "Run presales, vendors, and budgets with the same rigor as code.",
    ],
    relatedCaseStudies: ["salesforce-financial-services-cloud", "fts-omnichannel-commerce"],
  },
];
