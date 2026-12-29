// Alongside push sender (Supabase Edge Function "push", JWT verification OFF).
// Requests are safe without a secret: message alerts are only sent for real,
// brand-new messages looked up in the database, reminders are de-duplicated,
// and test pushes go only to the signed-in caller.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.49.4";

function serverKey() {
  try {
    const v = Object.values(JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"));
    if (v.length && typeof v[0] === "string") return v[0] as string;
  } catch { /* not set */ }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
}
const sb = createClient(Deno.env.get("SUPABASE_URL")!, serverKey(), { auth: { persistSession: false } });
const APP_URL = "https://tj-rainer011.github.io/AlongSide/";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const MILESTONES = [1, 3, 7, 14, 21, 30, 40, 60, 90, 120, 180, 270, 365, 500, 730, 1000];
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...CORS, "Content-Type": "application/json" } });

let keys: { publicKey: string; privateKey: string } | null = null;
async function readKeys() {
  const { data } = await sb.from("app_secrets").select("name,value").in("name", ["vapid_public", "vapid_private"]);
  const m: Record<string, string> = {};
  for (const r of data || []) m[r.name] = r.value;
  return m.vapid_public && m.vapid_private ? { publicKey: m.vapid_public, privateKey: m.vapid_private } : null;
}
async function getKeys() {
  if (keys) return keys;
  let k = await readKeys();
  if (!k) {
    const g = webpush.generateVAPIDKeys();
    await sb.from("app_secrets").upsert(
      [{ name: "vapid_public", value: g.publicKey }, { name: "vapid_private", value: g.privateKey }],
      { onConflict: "name", ignoreDuplicates: true },
    );
    k = await readKeys();
  }
  if (!k) throw new Error("could not create keys");
  webpush.setVapidDetails(APP_URL, k.publicKey, k.privateKey);
  keys = k;
  return k;
}

type Note = { title: string; body: string; tag?: string; url?: string };
async function sendTo(userId: string, note: Note) {
  await getKeys();
  const { data: subs } = await sb.from("push_subs").select("*").eq("user_id", userId);
  let sent = 0;
  for (const s of subs || []) {
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify({ url: APP_URL, ...note }),
        { TTL: 6 * 3600, urgency: "high" },
      );
      sent++;
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from("push_subs").delete().eq("endpoint", s.endpoint);
      else console.error("push failed", code, String(e));
    }
  }
  return sent;
}
async function once(key: string) {
  const { error } = await sb.from("notif_log").insert({ key });
  return !error;
}

async function onMessage(id: unknown) {
  const { data: m } = await sb.from("messages").select("*").eq("id", id).maybeSingle();
  if (!m) return;
  if (Date.now() - new Date(m.created_at).getTime() > 5 * 60 * 1000) return;
  if (!(await once("msg:" + id))) return;
  const { data: people } = await sb.from("profiles").select("id,name").eq("pair_id", m.pair_id);
  const sender = (people || []).find((p) => p.id === m.sender);
  const name = sender?.name || "Your mate";
  let body = `New message from ${name}`;
  if (m.kind === "pray") body = `${name} is asking you to pray for him right now 🙏`;
  else if (String(m.body || "").startsWith("🙏 I'm praying")) body = `${name} is praying for you 🙏`;
  for (const p of people || []) {
    if (p.id !== m.sender) await sendTo(p.id, { title: "Alongside", body, tag: m.kind === "pray" ? "pray" : "msg" });
  }
}

function localNow(tz: string) {
  const f = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23",
  });
  const o: Record<string, string> = {};
  for (const p of f.formatToParts(new Date())) o[p.type] = p.value;
  return {
    date: `${o.year}-${o.month}-${o.day}`,
    mins: (Number(o.hour) % 24) * 60 + Number(o.minute),
    wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday),
  };
}

async function milestone(r: any, L: ReturnType<typeof localNow>) {
  if (L.mins < 8 * 60 || L.mins > 21 * 60) return; // never in the night
  const { data: c } = await sb.from("counters").select("clean_since").eq("user_id", r.user_id).maybeSingle();
  if (!c?.clean_since) return;
  const days = Math.floor((Date.now() - new Date(c.clean_since).getTime()) / 86400000);
  if (!MILESTONES.includes(days)) return;
  if (!(await once(`ms:${r.user_id}:${c.clean_since}:${days}`))) return;
  await sendTo(r.user_id, { title: "Alongside", body: `${days} ${days === 1 ? "day" : "days"}! Keep going 💪`, tag: "ms" });
}

async function onTick() {
  const { data: rs } = await sb.from("reminders").select("*").eq("enabled", true);
  for (const r of rs || []) {
    let L;
    try { L = localNow(r.tz || "Europe/London"); } catch { L = localNow("Europe/London"); }
    if (r.kind === "milestones") { await milestone(r, L); continue; }
    if (!r.at_time || !/^\d{1,2}:\d{2}$/.test(r.at_time)) continue;
    if (!String(r.days || "0123456").includes(String(L.wd))) continue;
    const [h, mi] = r.at_time.split(":").map(Number);
    const due = h * 60 + mi;
    if (L.mins < due || L.mins > due + 15) continue;
    if (r.last_sent_on === L.date) continue;
    const { data: claimed } = await sb.from("reminders").update({ last_sent_on: L.date })
      .eq("id", r.id).or(`last_sent_on.is.null,last_sent_on.neq.${L.date}`).select("id");
    if (!claimed || !claimed.length) continue; // another tick already sent it
    const body = r.kind === "checkin" ? "Time to check in. Today's verse is waiting." : (r.label || "Reminder");
    await sendTo(r.user_id, { title: "Alongside", body, tag: "rem-" + r.id });
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  let b: any = {};
  try { b = await req.json(); } catch { /* empty */ }
  try {
    if (b.type === "key") return json({ publicKey: (await getKeys()).publicKey });
    if (b.type === "message" && b.id != null) { await onMessage(b.id); return json({ ok: true }); }
    if (b.type === "tick") { await onTick(); return json({ ok: true }); }
    if (b.type === "test") {
      const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
      const { data } = await sb.auth.getUser(token);
      if (!data?.user) return json({ error: "not signed in" }, 401);
      const n = await sendTo(data.user.id, { title: "Alongside", body: "Notifications are working 🙌", tag: "test" });
      return json({ ok: true, sent: n });
    }
    return json({ error: "unknown request" }, 400);
  } catch (e) {
    console.error(e);
    return json({ error: String(e) }, 500);
  }
});
