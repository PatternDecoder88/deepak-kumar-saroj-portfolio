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
      className="py-20 sm:py-28 bg-[#080809] text-slate-100 pb-28 sm:pb-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: LET'S WORK TOGETHER. */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF4D29] mb-2">
              CONTACT
            </p>
            <h2 className="font-condensed text-5xl sm:text-6xl leading-[0.94] uppercase tracking-tight text-white">
              LET&apos;S WORK
              <br />
              <span className="text-[#FF4D29]">TOGETHER.</span>
            </h2>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Open to Applied AI, Mobile Engineering, Backend Systems, and IoT software roles.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#FF4D29] text-white font-mono text-xs uppercase tracking-wider hover:bg-[#e63e1c] transition-colors"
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#101013] border border-white/15 text-slate-200 font-mono text-xs uppercase tracking-wider hover:border-[#FF4D29] transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Center: Clean Direct Contact Links */}
          <div className="lg:col-span-4 divide-y divide-white/10 border-t border-b border-white/10 font-mono text-xs">
            <a
              href={`mailto:${PROFILE.email}`}
              className="py-3.5 flex items-center justify-between gap-3 text-slate-300 hover:text-[#FF4D29] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#FF4D29]" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </span>
              <span className="text-slate-500">↗</span>
            </a>

            <a
              href={PROFILE.phoneHref}
              className="py-3.5 flex items-center justify-between gap-3 text-slate-300 hover:text-[#FF4D29] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-[#FF4D29]" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </span>
              <span className="text-slate-500">↗</span>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 flex items-center justify-between gap-3 text-slate-300 hover:text-[#FF4D29] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Github className="w-3.5 h-3.5 text-[#FF4D29]" aria-hidden="true" />
                <span>github.com/PatternDecoder88</span>
              </span>
              <span className="text-slate-500">↗</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 flex items-center justify-between gap-3 text-slate-300 hover:text-[#FF4D29] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Linkedin className="w-3.5 h-3.5 text-[#FF4D29]" aria-hidden="true" />
                <span>linkedin.com/in/deepak-saroj</span>
              </span>
              <span className="text-slate-500">↗</span>
            </a>
          </div>

          {/* Right: SHIP IT FOR REAL. Signature Closer (Video 0:36–0:38) */}
          <div className="lg:col-span-3 lg:text-right">
            <p className="font-condensed text-4xl sm:text-5xl leading-[0.94] uppercase text-white">
              SHIP IT
              <br />
              <span className="text-[#FF4D29]">FOR REAL.</span>
            </p>
            <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-6">
              © {new Date().getFullYear()} {PROFILE.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
