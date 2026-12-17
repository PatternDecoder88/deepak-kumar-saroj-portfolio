const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 25;
const requestLog = new Map<string, number[]>();

export function checkRateLimit(clientKey: string): {
  allowed: boolean;
  remaining: number;
} {
  const now = Date.now();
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

export function sanitizeUserQuery(raw: unknown): {
  ok: true;
  query: string;
} | {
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
