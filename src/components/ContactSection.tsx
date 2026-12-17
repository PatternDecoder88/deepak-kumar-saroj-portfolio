"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = PROFILE.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="bg-canvas pt-20 sm:pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-teal-accent font-medium">06</span>
          <span className="h-px w-8 bg-border-strong" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Contact
          </span>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-7 sm:p-10 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink tracking-tight leading-tight">
                Have an interesting problem to solve or a system worth building? Let&apos;s
                connect.
              </h2>
              <p className="mt-4 text-base text-ink-secondary leading-relaxed max-w-xl">
                Open to discussing software engineering roles, mobile and backend systems, IoT
                hardware integrations, and practical AI tooling. Reach out directly by email or
                connect on LinkedIn and GitHub.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-ink text-canvas text-sm font-medium hover:bg-teal-accent transition-colors shadow-subtle"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-canvas border border-border-strong text-ink text-sm font-medium hover:border-teal-accent hover:text-teal-accent transition-colors"
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-teal-accent" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.resumePath}
                  download="Deepak_Kumar_Saroj_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-surface-muted border border-border text-ink-secondary text-sm font-medium hover:text-ink hover:border-border-strong transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="p-4 rounded-xl bg-canvas border border-border hover:border-teal-accent transition-colors flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-teal-accent shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Email
                    </p>
                    <p className="text-sm font-medium text-ink truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-teal-accent shrink-0" />
              </a>

              <a
                href={PROFILE.phoneHref}
                className="p-4 rounded-xl bg-canvas border border-border hover:border-teal-accent transition-colors flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-teal-accent shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-ink">{PROFILE.phone}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-teal-accent shrink-0" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-canvas border border-border hover:border-teal-accent transition-colors flex items-center justify-between gap-2 group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Linkedin className="w-4 h-4 text-steel-accent shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-ink truncate">LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-teal-accent shrink-0" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-canvas border border-border hover:border-teal-accent transition-colors flex items-center justify-between gap-2 group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Github className="w-4 h-4 text-ink shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium text-ink truncate">GitHub</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-teal-accent shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript &amp;
            Tailwind CSS.
          </p>
          <a href="#hero" className="font-mono hover:text-teal-accent transition-colors">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
