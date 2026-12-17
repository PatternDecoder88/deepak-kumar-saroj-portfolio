import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-canvas flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-surface border border-border rounded-2xl p-8 shadow-card text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-teal-accent mb-3">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-2xl font-bold text-ink mb-3">
          This route doesn&apos;t exist.
        </h1>
        <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
          Return to Deepak Kumar Saroj&apos;s portfolio to explore featured projects, technical expertise, and experience.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-lg bg-ink text-canvas px-5 py-2.5 text-sm font-medium hover:bg-teal-accent transition-colors"
        >
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
