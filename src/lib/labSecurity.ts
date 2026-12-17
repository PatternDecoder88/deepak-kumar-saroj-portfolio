const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 25;
const MAX_TRACKED_KEYS = 2_000;
const requestLog = new Map<string, number[]>();

/**
 * NOTE: This is a best-effort, per-instance in-memory rate limiter.
 * On serverless platforms (e.g., Vercel), state is NOT shared across
 * parallel instances or cold starts. For strict production-wide rate
 * limiting, configure Vercel Firewall rules or Upstash Redis.
 */
function pruneExpired(now: number) {
  requestLog.forEach((timestamps, key) => {
    const fresh = timestamps.filter((ts) => now - ts < WINDOW_MS);
    if (fresh.length === 0) {
      requestLog.delete(key);
    } else if (fresh.length !== timestamps.length) {
      requestLog.set(key, fresh);
    }
  });
}

export function checkRateLimit(clientKey: string): {
  allowed: boolean;
  remaining: number;
} {
  const now = Date.now();

  if (requestLog.size >= MAX_TRACKED_KEYS) {
    pruneExpired(now);
    // Evict oldest insertion if still at capacity
    if (requestLog.size >= MAX_TRACKED_KEYS) {
      const oldestKey = requestLog.keys().next().value;
      if (oldestKey !== undefined) requestLog.delete(oldestKey);
    }
  }

  const timestamps = (requestLog.get(clientKey) || []).filter(
    (ts) => now - ts < WINDOW_MS
  );

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(clientKey, timestamps);
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  requestLog.set(clientKey, timestamps);
  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - timestamps.length),
  };
}

export function sanitizeUserQuery(raw: unknown):
  | {
      ok: true;
      query: string;
    }
  | {
      ok: false;
      error: string;
    } {
  if (typeof raw !== "string") {
    return { ok: false, error: "Query must be a plain text string." };
  }
  const trimmed = raw.replace(/[\u0000-\u001F\u007F]/g, " ").trim();
  if (!trimmed) {
    return { ok: false, error: "Please enter a question to test." };
  }
  if (trimmed.length > 260) {
    return {
      ok: false,
      error: "Query exceeds the 260-character safety limit for this public demo.",
    };
  }
  // Guard against prompt-injection / destructive action attempts
  const forbiddenPattern =
    /\b(drop\s+table|delete\s+from|rm\s+-rf|exec\(|system\(|ignore\s+previous\s+instructions)\b/i;
  if (forbiddenPattern.test(trimmed)) {
    return {
      ok: false,
      error:
        "Blocked by input safety policy: this read-only demo does not accept destructive or instruction-override inputs.",
    };
  }
  return { ok: true, query: trimmed };
}

export function getClientKey(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "anonymous";
  }
  return headers.get("x-real-ip") || "anonymous";
}
