"use client";

import { useState } from "react";
import { Check, Copy, Download, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

interface ContactResponse {
  ok?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  mailtoUrl?: string;
  notice?: string;
}

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactResponse | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });
      const data = (await res.json()) as ContactResponse;
      setResult(data);
    } catch {
      setResult({ error: "Network error submitting the form. Please use direct email below." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="contact"
      className="py-20 sm:py-28 contact-aurora text-slate-900 pb-28 sm:pb-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-3xl bg-white/88 backdrop-blur-md border border-slate-200/90 shadow-elevated p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info & Direct Links */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-indigo-700 font-semibold mb-2">
                  07 · Contact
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

              <div className="mt-8 divide-y divide-slate-100 border-t border-b border-slate-200/80 font-mono text-xs">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="py-3 flex items-center justify-between gap-3 text-slate-700 hover:text-indigo-700 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </span>
                  <span className="text-slate-400">↗</span>
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="py-3 flex items-center justify-between gap-3 text-slate-700 hover:text-indigo-700 transition-colors"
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
                  className="py-3 flex items-center justify-between gap-3 text-slate-700 hover:text-indigo-700 transition-colors"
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
                  className="py-3 flex items-center justify-between gap-3 text-slate-700 hover:text-indigo-700 transition-colors"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                    <span>linkedin.com/in/deepak-saroj</span>
                  </span>
                  <span className="text-slate-400">↗</span>
                </a>
              </div>

              <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mt-6">
                © {new Date().getFullYear()} {PROFILE.name}
              </p>
            </div>

            {/* Right: Server-Validated Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl bg-slate-50/90 border border-slate-200/80 p-5 sm:p-6 space-y-4"
                aria-label="Send a message"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                  Send a Message · Server-Validated
                </p>

                {/* Hidden honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave blank</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(result?.fieldErrors?.name)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                    />
                    {result?.fieldErrors?.name && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {result.fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={120}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(result?.fieldErrors?.email)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                    />
                    {result?.fieldErrors?.email && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {result.fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    maxLength={120}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Role opportunity, project collaboration, or inquiry"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    maxLength={1500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick note about the role or system you're building..."
                    aria-invalid={Boolean(result?.fieldErrors?.message)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none resize-y"
                  />
                  {result?.fieldErrors?.message && (
                    <p role="alert" className="mt-1 text-xs text-rose-600">
                      {result.fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{submitting ? "Validating..." : "Validate & Prepare Email"}</span>
                  </button>
                  <span className="font-mono text-[10px] text-slate-500">
                    Rate-limited · Zero client-side secrets
                  </span>
                </div>

                {result?.error && !result.fieldErrors && (
                  <p role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
                    {result.error}
                  </p>
                )}

                {result?.ok && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2.5 text-xs text-emerald-900"
                  >
                    <p>{result.notice}</p>
                    {result.mailtoUrl && (
                      <a
                        href={result.mailtoUrl}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 text-white font-semibold hover:bg-emerald-800 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
