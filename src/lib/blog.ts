/** Every picture and video is 1920x1080. */
export type BlogMedia = {
  src: string;
  alt: string;
  caption: string;
  /** Present on videos only. */
  video?: { poster: string; seconds: number };
  /** Two halves sit side by side on wide screens. */
  half?: boolean;
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  media?: BlogMedia[];
  closing?: string;
  faq?: { question: string; answer: string }[];
};

export type BlogPost = {
  slug: string;
  title: string;
  subtitle: string;
  /** Page <title> before " | Vipul Dadhich"; at most 44 characters. */
  metaTitle: string;
  /** At most 160 characters. */
  metaDescription: string;
  published: string;
  readingMinutes: number;
  tags: string[];
  intro: string[];
  /** Shown on the blog index card. */
  cover: BlogMedia;
  /** 1536x864 copy of the cover for cards, small enough to load quickly. */
  cardImage: string;
  /** Shown immediately after the introduction on the post page. */
  leadMedia?: BlogMedia;
  /** 1200x630 image for link previews. */
  shareImage: { src: string; alt: string };
  sections: BlogSection[];
  sources: { label: string; url: string }[];
  related: { label: string; path: string }[];
};

const office = "/blog/virtual-office";
const fde = "/blog/fde-coordination";

export const blogPosts: BlogPost[] = [
  {
    slug: "coordinating-forward-deployed-engineers",
    title: "How I Coordinate Forward Deployed Engineers Across Many Projects",
    subtitle: "One owner per project, a clock on blocked work, and fast decisions",
    metaTitle: "How to Coordinate Forward Deployed Engineers",
    metaDescription:
      "How to coordinate Forward Deployed Engineers (FDEs) on many projects: what they do, one owner per project, unblocking, fast decisions and SOPs.",
    published: "2026-12-28",
    readingMinutes: 3,
    tags: ["Forward Deployed Engineers", "FDE", "Engineering leadership", "AI agents", "LangGraph", "Delivery"],
    cover: {
      src: `${fde}/forward-deployed-engineer-coordination.webp`,
      alt: "A loop of four steps for coordinating Forward Deployed Engineers: one owner, unblock, decide, write the SOP",
      caption: "The coordination loop I use.",
    },
    cardImage: `${fde}/card.webp`,
    shareImage: { src: `${fde}/share.jpg`, alt: "Coordinating Forward Deployed Engineers: own, unblock, decide, write it down" },
    intro: [
      "A Forward Deployed Engineer (FDE) works close to the customer. They fit a product into the way a business really works, and they stay until it runs.",
      "One FDE on one project is simple to manage. Several FDEs on several projects is a coordination job: every customer is urgent, every blocker is local, and the same problem can be solved twice without anyone noticing.",
      "The role is growing fast. Revelio Labs reports that new FDE job postings grew more than 60-fold since the start of 2025, so more teams are about to meet this problem. This is how I approach it.",
    ],
    sections: [
      {
        heading: "What does a Forward Deployed Engineer do?",
        paragraphs: ["The title sounds new. The work is practical."],
        bullets: [
          "Learns how the customer works before writing code.",
          "Builds the integration, agent or workflow.",
          "Proves it with real data and real users.",
          "Brings what the product is missing back to the core team.",
        ],
      },
      {
        heading: "Why coordinating several FDEs goes wrong",
        paragraphs: ["The problems are rarely about code."],
        bullets: [
          "Every request is treated as urgent.",
          "Blocked work waits quietly because nobody outside the project sees it.",
          "Two engineers build the same fix.",
          "Knowledge stays in one person's head.",
        ],
      },
      {
        heading: "How to coordinate FDEs: one owner, one outcome",
        paragraphs: [
          "Each project has one named FDE and one sentence that says what done means for the customer. If we cannot write that sentence, we are not ready to build.",
          "Across projects, I keep one view with four things for each: the owner, the outcome, the next date and what is blocked.",
        ],
      },
      {
        heading: "Put a clock on blocked work",
        paragraphs: [
          "Most delays are not slow work. They are work waiting for somebody. My rule is short:",
        ],
        bullets: [
          "Up to one hour of waiting is fine.",
          "After one hour it is critical.",
          "After two hours it goes to the person who can sort it out.",
        ],
        closing: "The question is always who needs help, never who is slow.",
      },
      {
        heading: "Decide fast, and write it down",
        paragraphs: [
          "When two customers need the same engineer, waiting is also a decision, and usually the worst one. Decide with the facts you have and write three lines:",
        ],
        bullets: ["What we decided.", "What we are giving up.", "What would make us change our mind."],
      },
      {
        heading: "Keep a person on the risky steps",
        paragraphs: [
          "Much FDE work now involves AI agents. When a step moves money, changes customer records or sends a message, the workflow should stop and ask a person. LangGraph, for example, can pause a run and resume it after someone approves.",
        ],
      },
      {
        heading: "Turn repeated fixes into SOPs",
        paragraphs: ["The second time something happens, write a standard operating procedure:"],
        bullets: [
          "The problem and how to spot it.",
          "The steps that worked.",
          "Who to call.",
          "Whether the fix belongs in the product.",
        ],
      },
      {
        heading: "A simple rhythm",
        paragraphs: ["Four questions keep many projects moving."],
        table: {
          head: ["When", "Question", "Result"],
          rows: [
            ["Daily", "What is blocked?", "A named helper"],
            ["Weekly", "Which date is at risk?", "Move people or cut scope"],
            ["Weekly", "What did we solve twice?", "An SOP or a product request"],
            ["Monthly", "What do customers need that we lack?", "Input to the roadmap"],
          ],
        },
        closing:
          "If you start tomorrow, start with one shared list of projects, owners, dates and blockers. Add the clock. Do that before buying any tool.",
      },
      {
        heading: "Common questions about Forward Deployed Engineers",
        paragraphs: [],
        faq: [
          {
            question: "What is a Forward Deployed Engineer?",
            answer:
              "An engineer who works with a customer's team to fit a product into the way that business works, and who is responsible for getting it running.",
          },
          {
            question: "How is an FDE different from a software engineer?",
            answer:
              "The engineering skills overlap. The difference is the customer: Revelio Labs found that FDE job postings mention customer-facing work and AI expertise more often than postings for similar engineering roles.",
          },
          {
            question: "What skills does an FDE need?",
            answer:
              "Solid software engineering, the ability to connect AI models to real systems, and the habit of agreeing with the customer what done means before building.",
          },
          {
            question: "How do you manage several FDEs at once?",
            answer:
              "Give each project one owner, keep one view of outcomes, dates and blockers, set a time limit on waiting and turn repeated fixes into SOPs.",
          },
        ],
      },
    ],
    sources: [
      { label: "Revelio Labs: forward deployed engineer job postings", url: "https://www.reveliolabs.com/news/tech/forward-deployed-engineer-jobs-salary" },
      { label: "LangGraph interrupts", url: "https://docs.langchain.com/oss/python/langgraph/interrupts" },
    ],
    related: [
      { label: "Building a virtual office backed by Jira and Microsoft Teams", path: "/blog/virtual-office-jira-microsoft-teams/" },
      { label: "The Company Operating System", path: "/whitepapers/company-operating-system/" },
    ],
  },
  {
    slug: "virtual-office-jira-microsoft-teams",
    title: "Building a Virtual Office Backed by Jira and Microsoft Teams",
    subtitle: "We turned our project board into a living 3D office",
    metaTitle: "Building a Virtual Office with Jira & Teams",
    metaDescription:
      "We turned our project board into a living 3D office. See every person, ticket and blocker from Jira, Outlook and Teams, with full HD videos and screens.",
    published: "2026-12-26",
    readingMinutes: 7,
    tags: ["Jira", "Microsoft Teams", "Three.js", "Software architecture", "Engineering leadership"],
    cover: {
      src: `${office}/office-floor.webp`,
      alt: "The 3D office: four people at desks with their current tickets on panels in front of them, a leader's desk behind, milestones along the top and counts of blocked, in progress and in review work on the right.",
      caption:
        "The office floor, shown with a made-up grocery app. All companies, people and tickets in this article are invented.",
    },
    cardImage: `${office}/card.webp`,
    leadMedia: {
      src: `${office}/office.mp4`,
      alt: "Office theme video: a ticket is finished, a person becomes blocked and gets help, then the leader's wall and the milestones",
      caption:
        "The office theme in motion, shown with a made-up grocery app. All companies, people and tickets in these videos are invented.",
      video: { poster: `${office}/office-cover.jpg`, seconds: 24 },
    },
    shareImage: { src: `${office}/share.jpg`, alt: "A 3D virtual office showing each person's current ticket" },
    intro: [
      "Every team I have worked with has the same problem. The work is written down, but nobody can see it. It sits in tickets, calendars and chat messages. So we ask each other \"what's the status?\" all day long.",
      "I wanted a screen on the wall that answers that question by itself. So we built one: a small 3D office where every person on the project has a desk, and the desk shows what they are working on right now.",
    ],
    sections: [
      {
        heading: "What you see on the screen",
        paragraphs: [
          "Nobody fills in an extra report. The team keeps Jira up to date, and the office does the rest.",
        ],
        bullets: [
          "A desk for each person on the project. Their current ticket is on a panel in front of them.",
          "Work that moves. When a ticket is finished in Jira, the office shows it. When work is handed over, one person walks to the other.",
          "Blockers you can't miss. If someone is stuck, a red card appears above their desk. It says what they need, who can help and how long they have waited.",
          "A clear limit on waiting. Up to one hour is fine. After that it is critical. After two hours it goes to the person who can sort it out.",
          "One room for the leader. Eight live screens show blockers, late work, milestones, the team, reviews, tests, meetings and the latest changes.",
        ],
      },
      {
        heading: "The floor: who is working on what",
        paragraphs: [
          "Why it matters to me: I can understand the project before I speak to anyone. A developer, a tester and a director can look at the same screen and agree on where things stand.",
          "It also makes meetings shorter. Nobody needs to read out a status that everybody can already see, so the time can go to the problems.",
        ],
        media: [
          {
            src: `${office}/office-floor.webp`,
            alt: "The 3D office: four people at desks with their current tickets on panels in front of them, a leader's desk behind, milestones along the top and counts of blocked, in progress and in review work on the right.",
            caption: "The office floor, shown with a made-up grocery app.",
          },
          {
            src: `${office}/war-room-floor.webp`,
            alt: "War room floor: a desert camp with four desks, a mission map, a countdown and each person's current ticket",
            caption: "The same floor in the war room theme, for a made-up online store.",
          },
        ],
      },
      {
        heading: "Blocked: the clock I watch most",
        paragraphs: [
          "Why it matters to me: most delays are not slow work. They are work that is waiting for somebody, and sometimes that somebody is me.",
          "When the waiting is on the wall with a clock next to it, it is hard to ignore. The card names the person who can help, so the next step is clear.",
        ],
        media: [
          {
            src: `${office}/office-blocked.webp`,
            alt: "Office floor with a blocked person: the desk panel is red and reads Blocked, and a red card above it names who can help and how long the ticket has waited",
            caption: "A blocked desk turns red, and the card above it says who is needed.",
          },
        ],
      },
      {
        heading: "The leader's wall: everything in one room",
        paragraphs: [
          "Why it matters to me: this is the view I would open first in the morning. Eight screens answer the questions a CTO usually has to chase: what is blocked, what is late, what is waiting for review, whether the checks passed and what changed.",
          "The list on the right is the important one. It shows what is waiting on me.",
        ],
        media: [
          {
            src: `${office}/war-room-leader-wall.webp`,
            alt: "Leader's wall with eight screens: blocked, late and due today, milestones, team, in review, checks, meetings and latest changes, with a list of tickets waiting on the leader",
            caption: "The leader's wall, with eight live screens.",
          },
        ],
      },
      {
        heading: "Milestones: will we make the date?",
        paragraphs: [
          "Why it matters to me: a deadline should not be a surprise. Each milestone shows its date, its tickets and how much is done, and a live countdown shows how much is left.",
          "If one milestone is falling behind, I can see it while there is still time to move people or cut scope.",
        ],
        media: [
          {
            src: `${office}/office-milestones.webp`,
            alt: "Milestones view: a card for each milestone with its date, progress bar and tickets",
            caption: "Every milestone, with its date and progress.",
          },
        ],
      },
      {
        heading: "Who needs help, never who is slow",
        paragraphs: [
          "There is one rule I care about. This screen asks \"who needs help?\", never \"who is slow?\". If people feel watched, they stop being honest with the board, and then the screen is worthless.",
        ],
      },
      {
        heading: "War room: the last mile as a mission",
        paragraphs: [
          "Deadlines are stressful, so we added themes. The data stays the same. Only the mood changes. War room turns the project into a mission, with a score, a map and a clock.",
        ],
        media: [
          {
            src: `${office}/war-room.mp4`,
            alt: "War room theme video: an online store team prepares its biggest sale, clears a blocker and checks its milestones",
            caption: "The war room theme, shown with a made-up online store getting ready for its biggest sale.",
            video: { poster: `${office}/war-room-cover.jpg`, seconds: 24 },
          },
          {
            src: `${office}/war-room-blocked.webp`,
            alt: "War room floor with a blocked person, a red card above the desk and the countdown at the top",
            caption: "A blocker in the war room.",
            half: true,
          },
          {
            src: `${office}/war-room-milestones.webp`,
            alt: "War room milestones: six cards from stock ready to go live, each with its tickets",
            caption: "The sale, milestone by milestone.",
            half: true,
          },
        ],
      },
      {
        heading: "Year-end push: finish together",
        paragraphs: [
          "Year-end push has a finish line, city lights and fireworks for the last days of December. There is also calm music, created live in the browser, because a tense week does not need more noise.",
        ],
        media: [
          {
            src: `${office}/year-end.mp4`,
            alt: "Year-end push theme video: a hotel team works towards opening on 31 December under city lights",
            caption: "The year-end theme, shown with a made-up hotel opening on 31 December.",
            video: { poster: `${office}/year-end-cover.jpg`, seconds: 24 },
          },
          {
            src: `${office}/year-end-floor.webp`,
            alt: "Year-end floor at night with balloons, a finish line, a countdown and each person's ticket",
            caption: "The finish line is part of the room.",
          },
          {
            src: `${office}/year-end-leader-wall.webp`,
            alt: "Year-end leader's wall with eight screens, including inspections passed",
            caption: "The leader's wall for the hotel opening.",
            half: true,
          },
          {
            src: `${office}/year-end-milestones.webp`,
            alt: "Year-end milestones: guest rooms, safety checks, restaurant, hiring and training, bookings and opening night",
            caption: "Six milestones to opening night.",
            half: true,
          },
        ],
      },
      {
        heading: "How it is built",
        paragraphs: [
          "It is one web page with no backend of its own. It asks Jira for changes every 1 to 5 minutes and checks Teams every 45 seconds, so the room can be a minute or more behind. The header shows when Jira was last synced.",
        ],
        table: {
          head: ["Part", "Technology"],
          rows: [
            ["3D office", "Three.js, running on WebGL"],
            ["Movement", "The Motion animation library"],
            ["Characters", "Made entirely in code, with a simple skeleton and a set of poses"],
            ["Sound", "The browser's Web Audio API, with no audio files"],
            ["Data", "Jira, Outlook and Teams, read through each viewer's own sign-in"],
            ["Code", "Plain JavaScript, HTML and CSS, with no framework"],
            ["Models and textures", "Free CC0 assets from Poly Haven"],
          ],
        },
        bullets: [
          "Jira stays the source of truth. The office is only a view of it, what architects call a projection. If the page disappeared tomorrow, no information would be lost.",
          "People see only what they are allowed to see. Each viewer uses their own access. There is no shared master account behind the screen.",
          "Settings, not copies. A new project gets its own settings and uses the same code, so one fix helps every team.",
        ],
        closing: "I set the direction, the rules and the design.",
      },
      {
        heading: "It is not only for software teams",
        paragraphs: ["A \"ticket\" can be anything that has an owner and a date."],
        table: {
          head: ["Business", "A ticket is", "Blocked means"],
          rows: [
            ["Construction", "A task on site", "Waiting for a permit or material"],
            ["Hotels and events", "A room or a setup job", "Not ready for guests"],
            ["Online shops", "A campaign or stock task", "Out of stock"],
            ["Customer support", "A customer case", "Waiting too long for a reply"],
            ["Factories", "A production order", "The machine has stopped"],
            ["Recruitment", "A candidate", "Waiting for feedback"],
          ],
        },
      },
      {
        heading: "What I learned",
        paragraphs: [
          "The 3D office gets people to look. The timer next to a blocked ticket gets them to act.",
          "If you want to try the idea without any 3D, start there. Put your blocked work on a wall, write down who can unblock it, and add a clock. Then compare how long work waits before and after. That one number will tell you if it is working.",
        ],
      },
    ],
    sources: [
      { label: "Three.js", url: "https://threejs.org/" },
      { label: "Motion", url: "https://motion.dev/" },
      { label: "Poly Haven (CC0 assets)", url: "https://polyhaven.com/license" },
    ],
    related: [
      { label: "How I coordinate Forward Deployed Engineers", path: "/blog/coordinating-forward-deployed-engineers/" },
      { label: "Kafka event streaming for low-latency pipelines", path: "/case-studies/kafka-low-latency-throughput/" },
      { label: "Investigating a compounding Kafka and Redis failure", path: "/case-studies/kafka-redis-incident-handbook/" },
    ],
  },
];

/** Every distinct picture and video in a post, for structured data and the sitemap. */
export function blogMedia(post: BlogPost): BlogMedia[] {
  const all = [
    ...(post.leadMedia ? [post.leadMedia] : []),
    post.cover,
    ...post.sections.flatMap((section) => section.media ?? []),
  ];
  return all.filter((item, index) => all.findIndex((other) => other.src === item.src) === index);
}
