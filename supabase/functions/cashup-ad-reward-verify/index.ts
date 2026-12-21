import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-cashup-signature, x-cashup-timestamp",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "no-store",
};

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: cors });
}

function hex(bytes: ArrayBuffer) {
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function sign(secret: string, message: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return hex(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)));
}

// Provider callbacks authenticate with HMAC rather than end-user JWTs.
// Keep verify_jwt=false only with a configured secret and the timestamp replay gate below.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const secret = Deno.env.get("CASHUP_AD_PROVIDER_SECRET");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!secret || !supabaseUrl || !serviceKey) {
    return json({ error: "Reward verification is not configured" }, 503);
  }

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (new TextEncoder().encode(raw).byteLength > 16_384) {
      return json({ error: "Reward event payload is too large" }, 413);
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json({ error: "Invalid reward event" }, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid JSON payload" }, 400);
  }

  const provider = String(body.provider ?? "");
  const providerEventId = String(body.provider_event_id ?? "");
  const userId = String(body.user_id ?? "");
  const placement = String(body.placement ?? "");
  const points = Number(body.reward_points);
  const signature = String(req.headers.get("x-cashup-signature") ?? "").toLowerCase();
  const timestamp = String(req.headers.get("x-cashup-timestamp") ?? "");

  if (
    !/^[a-zA-Z0-9._-]{2,60}$/.test(provider) ||
    !/^[a-zA-Z0-9._:-]{4,180}$/.test(providerEventId) ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId) ||
    !/^[a-zA-Z0-9._-]{2,80}$/.test(placement) ||
    !Number.isInteger(points) || points < 1 || points > 100 ||
    !/^\d{10}$/.test(timestamp) ||
    Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 300 ||
    !/^[0-9a-f]{64}$/.test(signature)
  ) {
    return json({ error: "Invalid reward event" }, 400);
  }

  try {
    const canonical = [timestamp, provider, providerEventId, userId, placement, String(points)].join("|");
    const expected = await sign(secret, canonical);
    if (!safeEqual(signature, expected)) {
      return json({ error: "Invalid provider signature" }, 401);
    }

    const supabase = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
    const { data, error } = await supabase.from("cashup_ad_reward_events").insert({
      user_id: userId,
      provider,
      provider_event_id: providerEventId,
      placement,
      reward_points: points,
      status: "verified",
      verified_at: new Date().toISOString(),
    }).select("id").single();

    if (error) {
      if (error.code === "23505") return json({ ok: true, duplicate: true });
      // Keep database/provider failures distinct from malformed client payloads.
      return json({ error: "Could not persist reward event" }, 500);
    }
    return json({ ok: true, verified: true, event_id: data.id });
  } catch {
    return json({ error: "Reward verification failed" }, 500);
  }
});
