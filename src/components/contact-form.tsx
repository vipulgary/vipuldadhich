"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { contactTopics, formAction, formAjaxAction, type ContactTopicId } from "@/lib/contact";
import { site } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

type Status = "idle" | "sending" | "sent" | "held" | "failed";

const field =
  "mt-2 w-full rounded-xl border border-line-strong bg-bg px-4 py-3 text-base text-ink placeholder:text-muted focus:border-cyan focus:outline-2 focus:outline-offset-1 focus:outline-cyan";

type Props = {
  subject?: string;
  defaultTopic?: ContactTopicId;
  /** The page the form sits on, so FormSubmit can send the reader back to it. */
  path?: string;
};

export function ContactForm({
  subject = "New message from your portfolio website",
  defaultTopic = contactTopics[0].id,
  path = "/contact/",
}: Props) {
  const defaultLabel = contactTopics.find((item) => item.id === defaultTopic)?.label;
  const topicRef = useRef<HTMLSelectElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get("topic");
    const match = contactTopics.find((item) => item.id === topic);
    if (match && topicRef.current) topicRef.current.value = match.label;
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "held" || status === "failed") {
      statusRef.current?.scrollIntoView({ block: "center" });
    }
  }, [status]);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    let response: Response;
    try {
      response = await fetch(formAjaxAction, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
    } catch {
      // The service can demand a browser check that fetch cannot show; a normal form post can.
      form.submit();
      return;
    }

    const result: { success?: string | boolean; message?: string } = await response
      .json()
      .catch(() => ({}));
    if (String(result.success) === "true") {
      form.reset();
      setStatus("sent");
    } else if (/activat/i.test(result.message ?? "")) {
      form.reset();
      setStatus("held");
    } else {
      setStatus("failed");
    }
  }

  return (
    <form action={formAction} method="POST" onSubmit={send}>
      <input type="hidden" name="_subject" value={subject} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_url" value={absoluteUrl(path)} />
      <input type="hidden" name="_next" value={absoluteUrl("/contact/sent/")} />
      <div className="hidden" aria-hidden="true">
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-ink">
          Your name
          <input className={field} type="text" name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className="block text-sm font-medium text-ink">
          Your email
          <input className={field} type="email" name="email" autoComplete="email" maxLength={200} required />
        </label>
        <label className="block text-sm font-medium text-ink sm:col-span-2">
          What is it about?
          <select ref={topicRef} className={field} name="topic" defaultValue={defaultLabel}>
            {contactTopics.map((topic) => (
              <option key={topic.id}>{topic.label}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-ink sm:col-span-2">
          Message
          <textarea className={`${field} min-h-36 resize-y`} name="message" maxLength={5000} required />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-7 text-sm font-medium text-bg transition hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="max-w-md text-xs leading-5 text-muted">
          Your message goes to Vipul by email, delivered by FormSubmit. It is not published.
        </p>
      </div>

      <p ref={statusRef} aria-live="polite" className="mt-4 text-base font-medium leading-7 text-ink">
        {status === "sent" ? "Thank you. Your message has been sent to Vipul." : null}
        {status === "held"
          ? "Thank you. Your message was received and will be delivered once Vipul confirms this form."
          : null}
        {status === "failed"
          ? `Your message could not be sent. Please write to ${site.email} instead.`
          : null}
      </p>
    </form>
  );
}
