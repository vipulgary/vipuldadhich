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

export const blogPosts: BlogPost[] = [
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
