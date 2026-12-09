// Shared HTTP helpers for the edge functions: CORS for the allowed origins and JSON responses.

// Comma-separated list, e.g. "https://agkotu.dev,http://localhost:5173"
export const allowedOrigins = (Deno.env.get("ALLOWED_ORIGINS") ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export function corsHeaders(origin: string | null): Record<string, string> {
  const allowOrigin = origin && allowedOrigins.includes(origin) ? origin : allowedOrigins[0] ?? "";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

export function json(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json" },
  });
}

/** Handles the CORS preflight and rejects other methods and unknown origins. Returns null when the request may proceed. */
export function guardRequest(req: Request): Response | null {
  const origin = req.headers.get("Origin");
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(origin) });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405, origin);
  }
  if (origin && allowedOrigins.length > 0 && !allowedOrigins.includes(origin)) {
    return json({ error: "Origin not allowed" }, 403, origin);
  }
  return null;
}

/** Sends an email through Resend. RESEND_API_URL can point at a mock server for local testing. */
export async function sendEmail(payload: Record<string, unknown>): Promise<{ ok: boolean; error?: string }> {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY is not set" };

  const apiUrl = Deno.env.get("RESEND_API_URL") ?? "https://api.resend.com";
  const response = await fetch(`${apiUrl}/emails`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: Deno.env.get("CONTACT_FROM_EMAIL") || "Portfolio <onboarding@resend.dev>",
      ...payload,
    }),
  });

  if (response.ok) return { ok: true };
  const detail = await response.json().catch(() => ({}));
  return { ok: false, error: detail.message ?? `Resend returned ${response.status}` };
}
