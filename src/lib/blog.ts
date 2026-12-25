export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  image?: { src: string; width: number; height: number; alt: string; caption: string };
  closing?: string;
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
  /** Interactive figure shown after the introduction. */
  demo?: "virtual-office";
  sections: BlogSection[];
  sources: { label: string; url: string }[];
  related: { label: string; path: string }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "virtual-office-jira-microsoft-teams",
    title: "Building a Virtual Office Backed by Jira and Microsoft Teams",
    subtitle: "How I turned a Jira board into a living 3D office, with no backend of its own",
    metaTitle: "Building a Virtual Office with Jira & Teams",
    metaDescription:
      "How I turned a Jira board into a living 3D office with Three.js, Jira and Microsoft Teams: polling instead of push, delegated access and no backend.",
    published: "2026-12-26",
    readingMinutes: 5,
    tags: ["Jira", "Microsoft Teams", "Three.js", "Software architecture", "Engineering leadership"],
    intro: [
      "In a physical office you can look up and see who is busy, who is stuck and which meeting is running late. A remote team loses that. The information still exists, but it is spread across a Jira board, a Teams calendar and a pull request list, and somebody has to go and ask.",
      "So I turned our Jira board into a living 3D office. Every person has a desk, every desk shows a ticket, and the room changes when the work does. Jira supplies the work, and Outlook and Teams supply the meetings.",
      "Here is a small version to try. Every name, ticket and date in it is made up.",
    ],
    demo: "virtual-office",
    sections: [
      {
        heading: "The full floor: the war room",
        paragraphs: [
          "The full office puts more on one screen. This is the war room theme, inspired by tactical shooters. Milestones run along the top, a yellow banner announces the latest handover, and each person sits behind the ticket they are working on.",
        ],
        image: {
          src: "/blog/virtual-office-war-room.webp",
          width: 2160,
          height: 1233,
          alt: "Virtual office in its war room theme: five people at desks in a desert camp, each with a sample ticket. Ben's desk is red because DEMO-14 is blocked. Milestones and a handover banner run along the top; status counts and a list of tickets needing help are on the right.",
          caption:
            "The war room theme, recreated for this article. All people, tickets, dates and counts are invented.",
        },
        closing:
          "The panel on the right matters most. It counts work by stage and lists what needs a hand: tickets that are blocked, unassigned or waiting for review. Other views open the meeting room, pull requests, epics and test cases.",
      },
      {
        heading: "Start with the questions, not the 3D",
        paragraphs: [
          "The 3D floor gets the attention, but it is only useful if it answers what a delivery lead asks every morning. Each of those questions has a fixed place in the room.",
        ],
        table: {
          head: ["Question", "Where it shows", "Source"],
          rows: [
            ["Who is working on what?", "A ticket on each desk", "Jira assignee and status"],
            ["Who is blocked, and for how long?", "A red desk with a timer", "Jira status history"],
            ["What just changed?", "A ticker and a handover banner", "Recent Jira changes"],
            ["Is anyone in a meeting?", "The meeting room", "Outlook and Teams"],
            ["Will we make the date?", "Milestones and a countdown", "Jira epics and due dates"],
          ],
        },
        closing:
          "If something in the room does not answer a question, it is decoration. A little decoration is fine, and ours says Merry Christmas in December.",
      },
      {
        heading: "One page, no backend",
        paragraphs: [
          "The whole office is a single web page with no server of its own. It runs as a Claude artifact and reads Jira, Confluence, Outlook, Teams and SharePoint through MCP connectors, using the sign-ins of whoever is viewing it. What it needs to keep goes into the artifact's built-in database, with access rules on each document.",
          "There is no framework either: plain JavaScript, HTML and CSS in 20 small modules, about 1,400 dense lines.",
        ],
        table: {
          head: ["Layer", "Technology"],
          rows: [
            ["App", "Plain JavaScript, HTML and CSS"],
            ["3D", "Three.js 0.147 on WebGL, with OrbitControls and GLTFLoader"],
            ["Animation", "Motion 12 for camera moves and transitions"],
            ["Characters", "Built in code: low-poly, a 20-bone skeleton and a small pose engine"],
            ["Textures and props", "Free CC0 models and scans from Poly Haven, about 1.5 MB"],
            ["Screens inside the rooms", "Canvas 2D, drawn as textures"],
            ["Sound", "Web Audio API: calm music generated live, with no audio files"],
            ["Fonts", "Red Hat Display and Red Hat Text"],
            ["Hosting", "Claude artifact, with libraries from the jsDelivr CDN"],
            ["Build and test", "Small Python and Node scripts; Playwright with headless Chrome"],
          ],
        },
      },
      {
        heading: "Jira holds the truth, the floor is a view",
        paragraphs: [
          "Jira stays the source of truth. The floor is a read model: it can be thrown away and rebuilt from Jira at any time, so there is no second copy of the plan to keep up to date by hand.",
        ],
        bullets: [
          "Ask: the page queries Jira for changes with JQL every 1 to 5 minutes, and checks Teams every 45 seconds.",
          "Combine: the answers become one picture of people, tickets and blockers.",
          "Draw: the 3D office, the boards and the countdown are all drawn from that picture.",
        ],
        closing:
          "Each team space runs on the same code with its own settings record. Adding a team is configuration, not another build.",
      },
      {
        heading: "Polling, not push",
        paragraphs: [
          "Asking on a timer is the less glamorous choice. Webhooks would be quicker, but they need a server to receive them, and this office has none. Polling keeps it simple to run. The price is that the room can lag behind Jira by a minute or more.",
          "That is acceptable for seeing who is stuck, as long as nobody mistakes it for instant. The header shows when Jira was last synced, so you know how far to trust what you see.",
        ],
      },
      {
        heading: "Your accounts, your view",
        paragraphs: [
          "Access is delegated. The office has no powerful service account of its own: each viewer sees only what their own accounts already allow.",
          "It also asks for as little as it can. Outlook and Teams are read-only. The one thing it can write outside the page is a Jira comment, and only when you press Post. The page itself is locked.",
        ],
      },
      {
        heading: "How it was made",
        paragraphs: [
          "I directed the product and its rules. The office is tested with Playwright in headless Chrome against saved Jira data, so a change can be checked without waiting for real tickets to move.",
          "A 3D room also has to cope with ordinary laptops, so picture quality drops automatically on slower machines.",
        ],
      },
      {
        heading: "What I would tell you before you start",
        paragraphs: [
          "Get the picture right before you make it 3D. If a plain table of people, tickets and blockers does not help your team, a room will not either.",
        ],
        bullets: [
          "Fix your Jira workflow first. The office shows whatever is there, including tickets nobody has moved in weeks.",
          "Make blocked the loudest thing in the room.",
          "Show the work, not the worker. Once a floor like this feels like surveillance, people start working for the screen.",
          "Think about who can see the wall. A screen in reception should not display customer names.",
          "Offer a calm mode. Sound and motion are fun for a day and tiring after that.",
        ],
        closing:
          "The point is not a prettier dashboard. It is being able to look up, see that a colleague is stuck, and go and help.",
      },
    ],
    sources: [
      { label: "Three.js", url: "https://threejs.org/" },
      { label: "Motion", url: "https://motion.dev/" },
      { label: "Poly Haven (CC0 assets)", url: "https://polyhaven.com/license" },
      { label: "Model Context Protocol", url: "https://modelcontextprotocol.io/" },
    ],
    related: [
      { label: "Kafka event streaming for low-latency pipelines", path: "/case-studies/kafka-low-latency-throughput/" },
      { label: "Investigating a compounding Kafka and Redis failure", path: "/case-studies/kafka-redis-incident-handbook/" },
    ],
  },
];
