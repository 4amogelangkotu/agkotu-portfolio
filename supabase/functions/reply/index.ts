// Admin reply endpoint: verifies the caller is a signed-in admin, emails a reply to the
// sender of a stored contact message via Resend, then records it in contact_replies.
import { createClient } from "npm:@supabase/supabase-js@2";
import { guardRequest, json, sendEmail } from "../_shared/http.ts";

function quote(text: string) {
  return text.split("\n").map((line) => `> ${line}`).join("\n");
}

Deno.serve(async (req) => {
  const origin = req.headers.get("Origin");
  const rejected = guardRequest(req);
  if (rejected) return rejected;

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const authHeader = req.headers.get("Authorization") ?? "";

  // Act as the caller to check who they are and whether they are an admin
  const userClient = createClient(supabaseUrl, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userError } = await userClient.auth.getUser(authHeader.replace(/^Bearer\s+/i, ""));
  if (userError || !userData.user) {
    return json({ error: "Not signed in" }, 401, origin);
  }
  const { data: isAdmin } = await userClient.rpc("is_admin");
  if (isAdmin !== true) {
    return json({ error: "Not allowed" }, 403, origin);
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400, origin);
  }

  const messageId = typeof body.messageId === "string" ? body.messageId : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const replyText = typeof body.body === "string" ? body.body.trim() : "";
  if (!messageId || subject.length < 1 || subject.length > 200 || replyText.length < 1 || replyText.length > 10000) {
    return json({ error: "A subject (up to 200 characters) and a reply (up to 10000 characters) are required." }, 400, origin);
  }

  // The recipient always comes from the stored message, never from the request
  const admin = createClient(supabaseUrl, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data: message, error: messageError } = await admin
    .from("contact_messages")
    .select("id, name, email, message, created_at")
    .eq("id", messageId)
    .maybeSingle();
  if (messageError || !message) {
    return json({ error: "Message not found" }, 404, origin);
  }

  const sentOn = new Date(message.created_at).toUTCString();
  const result = await sendEmail({
    to: [message.email],
    reply_to: Deno.env.get("CONTACT_TO_EMAIL") || undefined,
    subject,
    text: `${replyText}\n\nOn ${sentOn}, ${message.name} wrote:\n${quote(message.message)}`,
  });
  if (!result.ok) {
    console.error("Reply email failed:", result.error);
    return json({ error: `Email not sent: ${result.error}` }, 502, origin);
  }

  const { data: reply, error: insertError } = await admin
    .from("contact_replies")
    .insert({ message_id: message.id, subject, body: replyText })
    .select("id, created_at, subject, body")
    .single();
  const repliedAt = reply?.created_at ?? new Date().toISOString();
  await admin.from("contact_messages").update({ replied_at: repliedAt }).eq("id", message.id);

  if (insertError) {
    // The email went out; only the history record failed
    console.error("Reply sent but not recorded:", insertError);
    return json({ ok: true, reply: null, repliedAt }, 200, origin);
  }
  return json({ ok: true, reply, repliedAt }, 200, origin);
});
