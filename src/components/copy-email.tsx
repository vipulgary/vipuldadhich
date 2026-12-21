"use client";

import { useState } from "react";
import { site } from "@/lib/content";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const field = document.createElement("textarea");
      field.value = site.email;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      document.body.removeChild(field);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <a
        href={`mailto:${site.email}`}
        className="font-mono text-sm tracking-wide text-ink underline-offset-4 hover:underline"
      >
        {site.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex h-10 items-center justify-center rounded-full border border-line bg-card px-4 text-sm font-medium text-ink transition hover:border-cyan hover:text-cyan"
      >
        {copied ? "Copied" : "Copy Email"}
      </button>
    </div>
  );
}
