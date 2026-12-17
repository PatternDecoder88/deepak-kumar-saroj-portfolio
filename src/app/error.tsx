"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Portfolio runtime error:", error);
  }, [error]);

  return (
    <main className="min-h-screen bg-canvas flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-surface border border-border rounded-2xl p-8 shadow-card text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-teal-accent mb-3">
          Unexpected Error
        </p>
        <h1 className="font-display text-2xl font-bold text-ink mb-3">
          Something went wrong.
        </h1>
        <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
          An unexpected error occurred while rendering this view. You can retry loading the page below.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center rounded-lg bg-ink text-canvas px-5 py-2.5 text-sm font-medium hover:bg-teal-accent transition-colors"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
