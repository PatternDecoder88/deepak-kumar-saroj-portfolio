"use client";

import { useState } from "react";
import { Check, Copy, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback omitted intentionally
    }
  };

  return (
    <footer
      id="contact"
      className="py-20 sm:py-28 contact-aurora text-slate-900 pb-28 sm:pb-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl bg-white/85 backdrop-blur-md border border-slate-200/90 shadow-elevated p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Let's Work Together */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-indigo-700 font-semibold mb-2">
                05 · Contact
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.06]">
                Let&apos;s work{" "}
                <span className="bg-gradient-to-r from-indigo-700 to-teal-600 bg-clip-text text-transparent">
                  together.
                </span>
              </h2>
              <p className="mt-4 text-sm text-slate-600 leading-relaxed max-w-sm">
                Open to Applied AI, Mobile Engineering, Backend Systems, and IoT software roles.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-700 text-white text-xs font-semibold hover:bg-indigo-800 transition-colors shadow-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.resumePath}
                  download="Deepak_Kumar_Saroj_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-teal-700 transition-colors shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            {/* Center: Direct Contact Links */}
            <div className="lg:col-span-4 divide-y divide-slate-100 border-t border-b border-slate-200/80 font-mono text-xs">
              <a
                href={`mailto:${PROFILE.email}`}
                className="py-3.5 flex items-center justify-between gap-3 text-slate-700 hover:text-indigo-700 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </span>
                <span className="text-slate-400">↗</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="py-3.5 flex items-center justify-between gap-3 text-slate-700 hover:text-indigo-700 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </span>
                <span className="text-slate-400">↗</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 flex items-center justify-between gap-3 text-slate-700 hover:text-indigo-700 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="w-3.5 h-3.5 text-slate-900" aria-hidden="true" />
                  <span>github.com/PatternDecoder88</span>
                </span>
                <span className="text-slate-400">↗</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 flex items-center justify-between gap-3 text-slate-700 hover:text-indigo-700 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                  <span>linkedin.com/in/deepak-saroj</span>
                </span>
                <span className="text-slate-400">↗</span>
              </a>
            </div>

            {/* Right: Signature Closer */}
            <div className="lg:col-span-3 lg:text-right">
              <p className="font-display text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-slate-950">
                Ship it
                <br />
                <span className="bg-gradient-to-r from-indigo-700 to-teal-600 bg-clip-text text-transparent">
                  for real.
                </span>
              </p>
              <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-6">
                © {new Date().getFullYear()} {PROFILE.name}
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
