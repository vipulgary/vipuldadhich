import { advisory, leadership, proofPoints } from "@/lib/content";

/** Short, self-contained answers that search engines and AI assistants can quote. */
export const questions: {
  question: string;
  answer: string;
  points?: string[];
  links?: { label: string; path: string }[];
}[] = [
  {
    question: "Who is Vipul Dadhich?",
    answer:
      "Vipul Dadhich is a serial entrepreneur and technology executive based in Dubai, United Arab Emirates. He has C-suite experience as CEO, CTO and CIO, 15+ years of engineering leadership and 10 years of work in the USA. He has built two startups that each raised $1M in venture funding.",
  },
  {
    question: "What does Vipul Dadhich do now?",
    answer:
      "He is Founding Member and CTO of ZentoEra Technology in Dubai, since April 2026, where he built the technology organization from zero. He is also Founder and AI Architect of Prompts Company, since January 2026, which designs AI architectures, agentic workflows and automation systems.",
    links: [{ label: "Full experience", path: "/#experience" }],
  },
  {
    question: "How does Vipul Dadhich lead teams?",
    answer:
      "He coordinates Forward Deployed Engineers (FDEs), makes decisions quickly, unblocks the team and handles many projects together.",
    points: leadership.map((item) => `${item.title}: ${item.body}`),
    links: [{ label: "How he coordinates Forward Deployed Engineers", path: "/blog/coordinating-forward-deployed-engineers/" }],
  },
  {
    question: "Does he work with LangChain and LangGraph?",
    answer:
      "Yes. He uses LangChain to connect language models with prompts, tools and retrieval, and LangGraph to run stateful, multi-step agent workflows with branching, retries, checkpoints and human approval.",
    links: [{ label: "All capabilities", path: "/#capabilities" }],
  },
  {
    question: "Which programming languages and hardware does he work with?",
    answer:
      "He works with Python and Rust, including automated trading strategies, execution scripts and risk tooling, and with Arduino Uno and Raspberry Pi boards. His wider stack includes TypeScript, Node.js, PHP, Java and C++.",
    links: [{ label: "Full technical stack", path: "/#stack" }],
  },
  {
    question: "What is his experience in crypto and trading systems?",
    answer:
      "He works on market-data research, funding-rate arbitrage and screener architecture, order-book depth analysis and multi-leg order and execution management systems (OEMS). He has also built his own automated crypto trading strategies in Python and Rust, with exchange connections over WebSocket, REST and FIX. His skills include high-fidelity, low-latency architectures and production-grade financial applications.",
    links: [
      { label: "Arbitrage scanner reality check", path: "/case-studies/arbitrage-scanner-reality-check/" },
      { label: "Automation market intelligence whitepaper", path: "/whitepapers/automation-market-intelligence/" },
    ],
  },
  {
    question: "What has he built with AI?",
    answer:
      "He has shipped 6+ AI systems, including recommendation, dynamic pricing, inventory prediction, ad automation, chatbots and agentic workflows. One recent example turns saved Instagram Reels into guides and action items, with a check that flags invented figures. Another is Ema, a talking AI agent he built in one four-hour evening, starting from a simple cartoon version.",
    links: [
      { label: "How he built Ema in 4 hours", path: "/blog/building-ema-ai-agent-in-four-hours/" },
      { label: "Projects", path: "/projects/" },
      { label: "Instagram Reel Organizer", path: "/community/#community-project" },
    ],
  },
  {
    question: "Which companies' projects has he worked on?",
    answer:
      "Through employers and agencies he has worked on programs for HP, Electronic Arts, the New England Journal of Medicine (NEJM), SheaMoisture (Unilever), FedEx Cross Border and JB Hi-Fi. The work covers Adobe Commerce (Magento), Shopify, Salesforce, Oracle NetSuite, payments and EDI.",
    links: [{ label: "All case studies", path: "/case-studies/" }],
  },
  {
    question: "What results has he delivered?",
    answer: "These are the main figures from his published case studies and career history.",
    points: proofPoints.map((point) => `${point.value} ${point.label}. ${point.detail}.`),
  },
  {
    question: "What has Vipul Dadhich written?",
    answer:
      "He publishes whitepapers, case studies and a blog on trading systems, compliance engineering, commerce, AI and engineering leadership. Recent posts explain how he built an AI agent in four hours, how he coordinates Forward Deployed Engineers across many projects, and how he turned a Jira board into a live 3D office. He also writes about product launch marketing and AI search.",
    links: [
      { label: "Blog", path: "/blog/" },
      { label: "Whitepapers", path: "/whitepapers/" },
    ],
  },
  {
    question: "What roles and work is he available for?",
    answer: advisory.availability,
    links: [{ label: "Send Vipul a message", path: "/contact/" }],
  },
];
