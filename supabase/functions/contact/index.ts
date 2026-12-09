// Contact form endpoint: validates input, filters bots, rate-limits per sender,
// stores the message, then emails it to the site owner via Resend (when configured).
import { createClient } from "npm:@supabase/supabase-js@2";
import { guardRequest, json, sendEmail } from "../_shared/http.ts";

const MAX_MESSAGES_PER_HOUR = 3;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function hashIp(ip: string): Promise<string> {
  const salt = Deno.env.get("IP_HASH_SALT") ?? "";
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function validate(input: Record<string, unknown>) {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  const errors: Record<string, string> = {};
  if (name.length < 1 || name.length > 100) errors.name = "Please enter your name (up to 100 characters).";
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10 || message.length > 5000) errors.message = "Your message should be 10 to 5000 characters.";

  return { name, email, message, errors };
}

async function sendNotification(name: string, email: string, message: string) {
  const to = Deno.env.get("CONTACT_TO_EMAIL");
  if (!Deno.env.get("RESEND_API_KEY") || !to) return; // Email is optional: the message is already saved.

  const result = await sendEmail({
    to: [to],
    reply_to: email,
    subject: `Portfolio message from ${name}`,
    text: `${message}\n\n— ${name} <${email}>`,
  });
  if (!result.ok) console.error("Notification email failed:", result.error);
}

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");

  const rejected = guardRequest(req);
  if (rejected) return rejected;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400, origin);
  }

  // Honeypot: real visitors never see or fill the "company" field. Pretend it worked.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return json({ ok: true }, 200, origin);
  }

  const { name, email, message, errors } = validate(body);
  if (Object.keys(errors).length > 0) {
    return json({ error: "Validation failed", fields: errors }, 400, origin);
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const ipHash = await hashIp(ip);

  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count, error: countError } = await supabase
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", oneHourAgo);

  if (countError) {
    console.error("Rate limit lookup failed", countError);
    return json({ error: "Something went wrong" }, 500, origin);
  }
  if ((count ?? 0) >= MAX_MESSAGES_PER_HOUR) {
    return json({ error: "Too many messages. Please try again later." }, 429, origin);
  }

  const { error: insertError } = await supabase.from("contact_messages").insert({
    name,
    email,
    message,
    ip_hash: ipHash,
    user_agent: req.headers.get("user-agent")?.slice(0, 300) ?? null,
  });

  if (insertError) {
    console.error("Insert failed", insertError);
    return json({ error: "Something went wrong" }, 500, origin);
  }

  await sendNotification(name, email, message);
  return json({ ok: true }, 200, origin);
});
