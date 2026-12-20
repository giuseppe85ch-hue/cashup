import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, x-cashup-signature",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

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

// This webhook intentionally uses provider HMAC authentication instead of user JWTs.
// Keep verify_jwt=false only while the signature secret and replay protection are configured.
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: cors });
  }

  const secret = Deno.env.get("CASHUP_AD_PROVIDER_SECRET");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!secret || !supabaseUrl || !serviceKey) {
    return new Response(JSON.stringify({ error: "Reward verification is not configured" }), { status: 503, headers: cors });
  }

  try {
    const body = await req.json();
    const provider = String(body.provider || "").slice(0, 60);
    const providerEventId = String(body.provider_event_id || "").slice(0, 180);
    const userId = String(body.user_id || "");
    const placement = String(body.placement || "").slice(0, 80);
    const points = Number(body.reward_points);
    const signature = String(req.headers.get("x-cashup-signature") || "").toLowerCase();
    const timestamp = String(req.headers.get("x-cashup-timestamp") || "");

    if (
      !/^[a-zA-Z0-9._-]{2,60}$/.test(provider) ||
      !/^[a-zA-Z0-9._:-]{4,180}$/.test(providerEventId) ||
      !/^[0-9a-f-]{36}$/i.test(userId) ||
      !/^[a-zA-Z0-9._-]{2,80}$/.test(placement) ||
      !Number.isInteger(points) || points < 1 || points > 100 ||
      !/^\\d{10}$/.test(timestamp) ||
      Math.abs(Math.floor(Date.now() / 1000) - Number(timestamp)) > 300 ||
      !/^[0-9a-f]{64}$/.test(signature)
    ) {
      return new Response(JSON.stringify({ error: "Invalid reward event" }), { status: 400, headers: cors });
    }

    const canonical = [timestamp, provider, providerEventId, userId, placement, String(points)].join("|");
    const expected = await sign(secret, canonical);
    if (!safeEqual(signature, expected)) {
      return new Response(JSON.stringify({ error: "Invalid provider signature" }), { status: 401, headers: cors });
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
      if (error.code === "23505") {
        return new Response(JSON.stringify({ ok: true, duplicate: true }), { status: 200, headers: cors });
      }
      throw error;
    }
    return new Response(JSON.stringify({ ok: true, verified: true, event_id: data.id }), { status: 200, headers: cors });
  } catch (_error) {
    return new Response(JSON.stringify({ error: "Could not verify reward event" }), { status: 400, headers: cors });
  }
});
