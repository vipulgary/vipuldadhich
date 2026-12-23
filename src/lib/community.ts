export const communityPlatforms = [
  "Forum",
  "Discord",
  "Slack",
  "Reddit",
  "Newsletter",
  "Blog",
  "Mailing list",
  "Docs",
  "GitHub",
  "Database",
  "Working group",
  "Hackathons",
  "Meetup",
  "Hub",
] as const;

export type CommunityPlatform = (typeof communityPlatforms)[number];

export type CommunityOrientation = "Technical" | "News";

export type CommunityAccess = "Open" | "Free account" | "Vetted or invite" | "Paid tier";

/** Set only when it is true; nothing renders while it is unset. */
export type CommunityStatus = "following" | "member" | "host";

export type CommunityCategoryId =
  | "ai-engineering"
  | "ai-business"
  | "blockchain-engineering"
  | "compliance-security"
  | "crossover-news"
  | "dubai-uae";

export type CommunityCategory = {
  id: CommunityCategoryId;
  label: string;
  description: string;
};

export type CommunityLink = {
  label: string;
  url: string;
};

export type CommunityEntry = {
  id: string;
  name: string;
  category: CommunityCategoryId;
  platforms: CommunityPlatform[];
  why: string;
  orientation: CommunityOrientation;
  access: CommunityAccess;
  accessNote?: string;
  /** The first link is the primary one and is used in structured data. */
  links: [CommunityLink, ...CommunityLink[]];
  status?: CommunityStatus;
};

/** Update after re-checking every link; drives the page and the sitemap lastmod. */
export const lastVerified = "2026-12-22";
export const lastVerifiedLabel = "December 2026";

export const communityProject: {
  name: string;
  tagline: string;
  summary: string;
  /** Drives the sitemap lastmod together with `lastVerified`. */
  updated: string;
  /** Mark a stage "Working today" only once it really is. */
  stages: { title: string; status: "Working today" | "Planned"; body: string }[];
} = {
  name: "Instagram Reel Organizer",
  tagline: "Reel → Idea → Project → Business",
  summary:
    "A community project by Vipul Dadhich. Most saved Reels are never opened again. The aim is to turn the good ones into ideas, the ideas into projects, and the projects that prove useful into businesses.",
  updated: "2026-12-23",
  stages: [
    {
      title: "Reel",
      status: "Working today",
      body: "Saved Reels go in and categorised guides and action items come out, with a check that flags any figure the reel never stated.",
    },
    {
      title: "Idea",
      status: "Planned",
      body: "Shape the action items into a short idea: the problem, who has it and why it is worth solving.",
    },
    {
      title: "Project",
      status: "Planned",
      body: "Scope the ideas worth building into a project with tasks, a stack and a first working version.",
    },
    {
      title: "Business",
      status: "Planned",
      body: "Put the project in front of real users and take it forward as a business if they want it.",
    },
  ],
};

export const communityCategories: CommunityCategory[] = [
  {
    id: "ai-engineering",
    label: "AI engineering",
    description:
      "Where open-weight models, inference, retrieval and agent tooling are discussed by the people building them.",
  },
  {
    id: "ai-business",
    label: "AI for business & product",
    description:
      "Automation platforms, agent standards and leadership peer groups for putting AI into real operations.",
  },
  {
    id: "blockchain-engineering",
    label: "Blockchain & crypto engineering",
    description:
      "Protocol research forums, developer Q&A, exchange API documentation and hackathon communities.",
  },
  {
    id: "compliance-security",
    label: "Crypto compliance & security",
    description:
      "Travel Rule standards bodies, public chain-intelligence research, threat intelligence and exploit post-mortems.",
  },
  {
    id: "crossover-news",
    label: "Cross-over & news",
    description: "Writing and link aggregators that cover where AI, crypto and computing meet.",
  },
  {
    id: "dubai-uae",
    label: "Dubai & UAE",
    description:
      "Local meetups and builder groups, plus the free-zone hubs that host AI and crypto companies.",
  },
];

export const communities: CommunityEntry[] = [
  {
    id: "hugging-face",
    name: "Hugging Face Forums & Discord",
    category: "ai-engineering",
    platforms: ["Forum", "Discord"],
    why: "High-signal threads on open-weight models, quantization, local inference, RAG and agent evaluation.",
    orientation: "Technical",
    access: "Free account",
    links: [
      { label: "Hugging Face Forums", url: "https://discuss.huggingface.co/" },
      { label: "Hugging Face Discord", url: "https://hf.co/join/discord" },
    ],
  },
  {
    id: "langchain-forum",
    name: "LangChain Forum",
    category: "ai-engineering",
    platforms: ["Forum"],
    why: "Production agent architecture: LangGraph state, tool guardrails and MCP integration.",
    orientation: "Technical",
    access: "Free account",
    accessNote: "Free to read; free account to post",
    links: [{ label: "LangChain Forum", url: "https://forum.langchain.com/latest" }],
  },
  {
    id: "r-localllama",
    name: "r/LocalLLaMA",
    category: "ai-engineering",
    platforms: ["Reddit"],
    why: "Open-weight model releases, licensing, VRAM trade-offs and private inference setups.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "r/LocalLLaMA on Reddit", url: "https://www.reddit.com/r/LocalLLaMA/" }],
  },
  {
    id: "r-machinelearning",
    name: "r/MachineLearning",
    category: "ai-engineering",
    platforms: ["Reddit"],
    why: "Research papers and ML systems discussion under strict moderation.",
    orientation: "Technical",
    access: "Open",
    links: [
      { label: "r/MachineLearning on Reddit", url: "https://www.reddit.com/r/MachineLearning/" },
    ],
  },
  {
    id: "eleutherai",
    name: "EleutherAI Discord",
    category: "ai-engineering",
    platforms: ["Discord"],
    why: "Open research on pretraining, evaluations and interpretability.",
    orientation: "Technical",
    access: "Free account",
    accessNote: "Free; new members pass a verification gate",
    links: [{ label: "EleutherAI Discord", url: "https://discord.com/invite/eleutherai" }],
  },
  {
    id: "claude-discord",
    name: "Claude Official Discord",
    category: "ai-engineering",
    platforms: ["Discord"],
    why: "Frontier tool use, agent SDK workflows and API changes, discussed with other Claude builders.",
    orientation: "Technical",
    access: "Free account",
    links: [{ label: "Claude Discord", url: "https://anthropic.com/discord" }],
  },
  {
    id: "openai-developer-community",
    name: "OpenAI Developer Community",
    category: "ai-engineering",
    platforms: ["Forum"],
    why: "Tool use, agent workflows and API changes. Filter to the API category for engineering threads.",
    orientation: "Technical",
    access: "Free account",
    links: [
      { label: "OpenAI Developer Community", url: "https://community.openai.com/latest" },
    ],
  },
  {
    id: "n8n-community",
    name: "n8n Community",
    category: "ai-business",
    platforms: ["Forum"],
    why: "Agent reliability, human-in-the-loop steps, webhooks and running workflows in production. Directly relevant to the n8n trading bot on this site.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "n8n Community", url: "https://community.n8n.io/" }],
  },
  {
    id: "aaif-mlops",
    name: "Agentic AI Foundation (AAIF) / MLOps Community",
    category: "ai-business",
    platforms: ["Working group", "Meetup"],
    why: "The official user community for the Linux Foundation's Agentic AI Foundation, with working groups on agentic commerce, identity and trust, governance and risk, security, and observability.",
    orientation: "Technical",
    access: "Open",
    accessNote: "Free community; conferences are ticketed",
    links: [{ label: "AAIF / MLOps Community", url: "https://mlops.community/" }],
  },
  {
    id: "latent-space",
    name: "Latent Space",
    category: "ai-business",
    platforms: ["Newsletter", "Discord"],
    why: "The AI engineer publication and podcast, with a Discord for paper clubs and builder discussion.",
    orientation: "News",
    access: "Paid tier",
    accessNote: "Free to read and join; a paid tier exists",
    links: [
      { label: "Latent Space", url: "https://www.latent.space/" },
      { label: "Community guide", url: "https://www.latent.space/p/community" },
    ],
  },
  {
    id: "crewai-community",
    name: "CrewAI Community",
    category: "ai-business",
    platforms: ["Forum"],
    why: "Multi-agent workflow orchestration: crews, flows, tools and memory.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "CrewAI Community", url: "https://community.crewai.com/latest" }],
  },
  {
    id: "make-community",
    name: "Make Community",
    category: "ai-business",
    platforms: ["Forum"],
    why: "Automation scenarios, MCP toolbox security and OAuth edge cases.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "Make Community", url: "https://community.make.com/" }],
  },
  {
    id: "cto-craft",
    name: "CTO Craft Community",
    category: "ai-business",
    platforms: ["Slack"],
    why: "A peer network for CTOs and senior engineering leaders, run on a vetted Slack.",
    orientation: "Technical",
    access: "Vetted or invite",
    accessNote: "Vetted membership (check terms)",
    links: [{ label: "CTO Craft Community", url: "https://ctocraft.com/community/" }],
  },
  {
    id: "ethereum-magicians",
    name: "Fellowship of Ethereum Magicians",
    category: "blockchain-engineering",
    platforms: ["Forum"],
    why: "The Ethereum protocol discussion forum, where EIPs, ERCs and network upgrades are debated.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "Ethereum Magicians", url: "https://ethereum-magicians.org/" }],
  },
  {
    id: "ethresearch",
    name: "Ethereum Research",
    category: "blockchain-engineering",
    platforms: ["Forum"],
    why: "Research threads on consensus, scaling, MEV and cryptography.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "ethresear.ch", url: "https://ethresear.ch/" }],
  },
  {
    id: "delving-bitcoin",
    name: "Delving Bitcoin",
    category: "blockchain-engineering",
    platforms: ["Forum"],
    why: "Bitcoin protocol development discussion in forum form.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "Delving Bitcoin", url: "https://delvingbitcoin.org/" }],
  },
  {
    id: "bitcoin-dev",
    name: "Bitcoin-Dev mailing list",
    category: "blockchain-engineering",
    platforms: ["Mailing list"],
    why: "The long-running Bitcoin development mailing list for protocol proposals and review.",
    orientation: "Technical",
    access: "Open",
    links: [
      { label: "Bitcoin-Dev on Google Groups", url: "https://groups.google.com/g/bitcoindev" },
    ],
  },
  {
    id: "solana-stack-exchange",
    name: "Solana Stack Exchange",
    category: "blockchain-engineering",
    platforms: ["Forum"],
    why: "Question-and-answer site for Solana programs, accounts, transactions and tooling.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "Solana Stack Exchange", url: "https://solana.stackexchange.com/" }],
  },
  {
    id: "hyperliquid",
    name: "Hyperliquid developer hub",
    category: "blockchain-engineering",
    platforms: ["Docs", "Discord"],
    why: "API documentation for HyperCore and HyperEVM; API questions go to the #api-traders channel on the official Discord.",
    orientation: "Technical",
    access: "Open",
    accessNote: "Docs open; Discord needs a free account",
    links: [
      { label: "Hyperliquid API docs", url: "https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api" },
      { label: "Hyperliquid Discord", url: "https://discord.gg/hyperliquid" },
    ],
  },
  {
    id: "bybit-v5",
    name: "Bybit V5 API docs",
    category: "blockchain-engineering",
    platforms: ["Docs"],
    why: "The unified V5 API for spot, derivatives and options trading.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "Bybit V5 API docs", url: "https://bybit-exchange.github.io/docs/v5/intro" }],
  },
  {
    id: "deribit",
    name: "Deribit API docs",
    category: "blockchain-engineering",
    platforms: ["Docs"],
    why: "Derivatives API over JSON-RPC (WebSocket and HTTP) plus a FIX interface.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "Deribit API docs", url: "https://docs.deribit.com/" }],
  },
  {
    id: "okx-v5",
    name: "OKX V5 API docs & GitHub",
    category: "blockchain-engineering",
    platforms: ["Docs", "GitHub"],
    why: "The V5 API reference and the official SDK and sample repositories.",
    orientation: "Technical",
    access: "Open",
    links: [
      { label: "OKX V5 API docs", url: "https://www.okx.com/docs-v5/en/" },
      { label: "OKX API on GitHub", url: "https://github.com/okxapi" },
    ],
  },
  {
    id: "binance-developers",
    name: "Binance developer docs & GitHub",
    category: "blockchain-engineering",
    platforms: ["Docs", "GitHub"],
    why: "Spot, derivatives and WebSocket API documentation, plus official connectors in several languages.",
    orientation: "Technical",
    access: "Open",
    links: [
      { label: "Binance developer docs", url: "https://developers.binance.com/docs/binance-spot-api-docs" },
      { label: "Binance on GitHub", url: "https://github.com/binance" },
    ],
  },
  {
    id: "ethglobal",
    name: "ETHGlobal",
    category: "blockchain-engineering",
    platforms: ["Hackathons"],
    why: "Ethereum hackathons, online and in person, with prize tracks from protocol teams.",
    orientation: "Technical",
    access: "Free account",
    accessNote: "Free account; in-person events select applicants",
    links: [{ label: "ETHGlobal", url: "https://ethglobal.com/" }],
  },
  {
    id: "dorahacks",
    name: "DoraHacks",
    category: "blockchain-engineering",
    platforms: ["Hackathons"],
    why: "Hackathons and bounties across crypto, AI and other frontier technology.",
    orientation: "Technical",
    access: "Free account",
    links: [{ label: "DoraHacks", url: "https://dorahacks.io/" }],
  },
  {
    id: "openvasp-trisa",
    name: "OpenVASP & TRISA",
    category: "compliance-security",
    platforms: ["Working group", "Docs"],
    why: "Since 1 October 2026 the OpenVASP Association stewards both open Travel Rule protocols: TRP and the TRISA network, directory and Envoy.",
    orientation: "Technical",
    access: "Open",
    accessNote: "Specs and docs open; association membership is paid",
    links: [
      { label: "OpenVASP Association", url: "https://www.openvasp.org/" },
      { label: "TRISA developer docs", url: "https://trisa.dev/" },
      { label: "TRISA–OpenVASP FAQ", url: "https://www.openvasp.org/trisa-openvasp-faq" },
    ],
  },
  {
    id: "intervasp",
    name: "InterVASP (IVMS 101)",
    category: "compliance-security",
    platforms: ["Docs"],
    why: "IVMS 101, the shared data model for originator and beneficiary information in Travel Rule messages.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "interVASP Messaging Standard", url: "https://www.intervasp.org/" }],
  },
  {
    id: "gdf-travel-rule",
    name: "GDF Travel Rule VASP Working Group",
    category: "compliance-security",
    platforms: ["Working group"],
    why: "VASP-led best practice on Travel Rule screening, requests for information, returns and exception handling.",
    orientation: "Technical",
    access: "Vetted or invite",
    accessNote: "For licensed or registered VASPs; voting needs GDF membership",
    links: [
      {
        label: "GDF Travel Rule VASP Working Group",
        url: "https://www.gdf.io/working-group/travel-rule-vasp-working-group/",
      },
    ],
  },
  {
    id: "chainalysis",
    name: "Chainalysis blog",
    category: "compliance-security",
    platforms: ["Blog"],
    why: "Public research on illicit finance, sanctions and on-chain investigations.",
    orientation: "News",
    access: "Open",
    links: [{ label: "Chainalysis blog", url: "https://www.chainalysis.com/blog/" }],
  },
  {
    id: "trm-labs",
    name: "TRM Labs blog",
    category: "compliance-security",
    platforms: ["Blog"],
    why: "Public blockchain-intelligence research and policy analysis.",
    orientation: "News",
    access: "Open",
    links: [{ label: "TRM Labs blog", url: "https://www.trmlabs.com/resources/blog" }],
  },
  {
    id: "elliptic",
    name: "Elliptic insights",
    category: "compliance-security",
    platforms: ["Blog"],
    why: "Public research on crypto crime, sanctions and compliance.",
    orientation: "News",
    access: "Open",
    links: [{ label: "Elliptic insights", url: "https://www.elliptic.co/insights/" }],
  },
  {
    id: "seal-radar",
    name: "SEAL Radar (Security Alliance)",
    category: "compliance-security",
    platforms: ["Blog"],
    why: "Threat intelligence from the Security Alliance: weekly incident reports, deep dives and indicators of compromise.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "SEAL Radar", url: "https://radar.securityalliance.org/" }],
  },
  {
    id: "rekt-news",
    name: "Rekt News",
    category: "compliance-security",
    platforms: ["Blog"],
    why: "Readable post-mortems of DeFi exploits and the patterns behind them.",
    orientation: "News",
    access: "Open",
    links: [{ label: "Rekt News", url: "https://rekt.news/" }],
  },
  {
    id: "defihacklabs",
    name: "DeFiHackLabs",
    category: "compliance-security",
    platforms: ["GitHub"],
    why: "Real DeFi exploits reproduced as Foundry tests, for learning attack paths hands-on.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "DeFiHackLabs on GitHub", url: "https://github.com/SunWeb3Sec/DeFiHackLabs" }],
  },
  {
    id: "slowmist-hacked",
    name: "SlowMist Hacked",
    category: "compliance-security",
    platforms: ["Database"],
    why: "A searchable database of blockchain security incidents and losses.",
    orientation: "News",
    access: "Open",
    links: [{ label: "SlowMist Hacked", url: "https://hacked.slowmist.io/" }],
  },
  {
    id: "trail-of-bits",
    name: "Trail of Bits blog",
    category: "compliance-security",
    platforms: ["Blog"],
    why: "Security research, audit lessons and open-source tooling write-ups.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "Trail of Bits blog", url: "https://blog.trailofbits.com/" }],
  },
  {
    id: "a16z-frontier",
    name: "a16z Frontier",
    category: "crossover-news",
    platforms: ["Newsletter"],
    why: "Formerly a16z crypto, renamed in October 2026: essays on crypto, AI and other frontier technology.",
    orientation: "News",
    access: "Open",
    links: [{ label: "a16z Frontier", url: "https://a16zfrontier.substack.com/" }],
  },
  {
    id: "paradigm",
    name: "Paradigm Research & Writing",
    category: "crossover-news",
    platforms: ["Blog"],
    why: "Research on mechanism design, MEV and protocol engineering.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "Paradigm writing", url: "https://www.paradigm.xyz/writing" }],
  },
  {
    id: "vitalik-blog",
    name: "Vitalik Buterin's blog",
    category: "crossover-news",
    platforms: ["Blog"],
    why: "Long-form writing on Ethereum, cryptography, governance and AI.",
    orientation: "Technical",
    access: "Open",
    links: [{ label: "vitalik.eth.limo", url: "https://vitalik.eth.limo/" }],
  },
  {
    id: "web3-ai-newsletter",
    name: "The Web3 + AI Newsletter",
    category: "crossover-news",
    platforms: ["Newsletter"],
    why: "Coverage of where blockchain and AI meet: decentralized AI infrastructure, the agent economy and funding rounds.",
    orientation: "News",
    access: "Open",
    accessNote: "Free; optional paid support",
    links: [{ label: "The Web3 + AI Newsletter", url: "https://www.web3plusai.xyz/" }],
  },
  {
    id: "tldr",
    name: "TLDR AI & TLDR Crypto",
    category: "crossover-news",
    platforms: ["Newsletter"],
    why: "Short daily digests of AI and crypto news.",
    orientation: "News",
    access: "Open",
    links: [
      { label: "TLDR AI", url: "https://tldr.tech/ai" },
      { label: "TLDR Crypto", url: "https://tldr.tech/crypto" },
    ],
  },
  {
    id: "hacker-news",
    name: "Hacker News",
    category: "crossover-news",
    platforms: ["Forum"],
    why: "Technology news and discussion, often with practitioners in the comments.",
    orientation: "News",
    access: "Open",
    links: [{ label: "Hacker News", url: "https://news.ycombinator.com/" }],
  },
  {
    id: "lobsters",
    name: "Lobsters",
    category: "crossover-news",
    platforms: ["Forum"],
    why: "A computing-focused link aggregator with careful moderation and a technical audience.",
    orientation: "News",
    access: "Vetted or invite",
    accessNote: "Open to read; accounts by invitation",
    links: [{ label: "Lobsters", url: "https://lobste.rs/" }],
  },
  {
    id: "ai-tinkerers-dubai",
    name: "AI Tinkerers Dubai",
    category: "dubai-uae",
    platforms: ["Meetup"],
    why: "Regular demo days where Dubai builders show working code and architecture decisions, with no sales pitches.",
    orientation: "Technical",
    access: "Vetted or invite",
    accessNote: "Free; every RSVP is screened",
    links: [{ label: "AI Tinkerers Dubai", url: "https://dubai.aitinkerers.org/" }],
  },
  {
    id: "lfdt-dubai",
    name: "LFDT Dubai",
    category: "dubai-uae",
    platforms: ["Meetup"],
    why: "The Linux Foundation Decentralized Trust meetup group for Dubai; most sessions are online talks on LFDT projects.",
    orientation: "Technical",
    access: "Free account",
    links: [{ label: "LFDT Dubai on Meetup", url: "https://www.meetup.com/lfdt-dubai/" }],
  },
  {
    id: "dubai-ai-hub",
    name: "Dubai AI Hub",
    category: "dubai-uae",
    platforms: ["Meetup"],
    why: "A builder-first AI community running free Builder Labs and Knowledge Labs in Dubai.",
    orientation: "Technical",
    access: "Free account",
    accessNote: "Free; register per event",
    links: [{ label: "Dubai AI Hub events", url: "https://luma.com/dubai-ai-hub" }],
  },
  {
    id: "superteam-uae",
    name: "Superteam UAE",
    category: "dubai-uae",
    platforms: ["Meetup", "Hub"],
    why: "The Solana ecosystem's UAE community: events, coworking and help for teams relocating to Dubai.",
    orientation: "Technical",
    access: "Vetted or invite",
    accessNote: "Events open to register; membership is invite-only",
    links: [{ label: "Superteam UAE", url: "https://uae.superteam.fun/" }],
  },
  {
    id: "hadron-ethdubai",
    name: "EthDubai / Hadron Founders Club",
    category: "dubai-uae",
    platforms: ["Hub", "Meetup"],
    why: "Hadron's Al Quoz founder campus hosts the Ethereum Community Hub Dubai, where EthDubai and partners run community meetups.",
    orientation: "Technical",
    access: "Vetted or invite",
    accessNote: "Hub membership by application; meetups need registration",
    links: [{ label: "Hadron Founders Club", url: "https://hadronfc.com/" }],
  },
  {
    id: "dmcc-centres",
    name: "DMCC Crypto and AI Centres",
    category: "dubai-uae",
    platforms: ["Hub"],
    why: "DMCC free-zone ecosystems for crypto and AI companies: licensing, coworking and industry events. A business hub rather than a discussion community.",
    orientation: "News",
    access: "Paid tier",
    accessNote: "Membership comes with a DMCC company licence",
    links: [
      { label: "DMCC Crypto & Blockchain", url: "https://dmcc.ae/ecosystems/crypto-and-blockchain" },
      { label: "DMCC AI Centre", url: "https://dmcc.ae/ecosystems/ai" },
    ],
  },
  {
    id: "dubai-ai-campus",
    name: "DIFC Dubai AI Campus",
    category: "dubai-uae",
    platforms: ["Hub"],
    why: "DIFC's hub for AI companies: discounted licences, coworking and AI programmes and events. A business campus rather than a discussion community.",
    orientation: "News",
    access: "Paid tier",
    accessNote: "Membership comes with a DIFC licence",
    links: [{ label: "Dubai AI Campus", url: "https://dubaiaicampus.com/" }],
  },
];

export const startHere: { id: string; reason: string }[] = [
  {
    id: "n8n-community",
    reason: "The quickest route from agent ideas to automations that run in production.",
  },
  {
    id: "aaif-mlops",
    reason: "Where open agent standards such as MCP and A2A are being shaped.",
  },
  {
    id: "ethereum-magicians",
    reason: "Read protocol changes while they are still being argued.",
  },
  {
    id: "seal-radar",
    reason: "Weekly threat intelligence that anyone shipping crypto should read.",
  },
  {
    id: "ai-tinkerers-dubai",
    reason: "Working demos from Dubai builders, in person.",
  },
];

export const safetyNotes: { title: string; body: string }[] = [
  {
    title: "Giveaways and airdrops",
    body: "Treat surprise giveaways, airdrops and doubling offers as scams until an official site confirms them.",
  },
  {
    title: "Unsolicited direct messages",
    body: "Assume anyone who messages you first offering support, jobs or investment is impersonating someone. Report the account and keep conversations in public channels.",
  },
  {
    title: "Seed phrases and keys",
    body: "Never share a seed phrase, private key or password with anyone, in any channel, for any reason.",
  },
  {
    title: "Invite links",
    body: "Join Discord and Slack servers only through links on the project's official site or docs, and check the full domain before you sign anything.",
  },
];

export const plannedSections: { title: string; body: string }[] = [
  {
    title: "Dubai events and meetups",
    body: "A list of AI and blockchain engineering events in Dubai worth attending.",
  },
  {
    title: "Curated reading",
    body: "A short, regular selection of the most useful threads and papers from the communities above.",
  },
  {
    title: "Members",
    body: "A members list, added only once there is a real community to list.",
  },
];

export function communitiesIn(category: CommunityCategoryId) {
  return communities.filter((entry) => entry.category === category);
}

export function communityById(id: string) {
  const entry = communities.find((item) => item.id === id);
  if (!entry) throw new Error(`Unknown community: ${id}`);
  return entry;
}
