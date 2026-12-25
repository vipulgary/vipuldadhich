import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { site } from "@/lib/content";

const link =
  "inline-flex h-11 items-center justify-center rounded-full border border-line-strong px-5 text-sm font-medium text-ink hover:border-cyan hover:text-cyan";

export function ContactPanel() {
  return (
    <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
      <ContactForm />
      <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm text-muted">Prefer your own email app?</p>
          <div className="mt-2">
            <CopyEmail />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
