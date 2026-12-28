import { site } from "@/lib/content";

/** FormSubmit forwards submissions by email. The owner confirms the address once, by email. */
export const formAction = `https://formsubmit.co/${site.email}`;
export const formAjaxAction = `https://formsubmit.co/ajax/${site.email}`;

export const contactTopics = [
  { id: "role", label: "Leadership role or mandate" },
  { id: "project", label: "Project or consulting" },
  { id: "agent", label: "An AI agent like Ema" },
  { id: "speaking", label: "Speaking or panel" },
  { id: "community", label: "Community suggestion or project" },
  { id: "other", label: "Something else" },
] as const;

export type ContactTopicId = (typeof contactTopics)[number]["id"];

export function contactPath(topic?: ContactTopicId) {
  return topic ? `/contact/?topic=${topic}` : "/contact/";
}
