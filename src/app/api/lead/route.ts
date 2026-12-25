import { NextResponse } from "next/server";
import { leadsEmail, site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LeadPayload = {
  name?: string;
  phone?: string;
  city?: string;
  service?: string;
  notes?: string;
  /** Path of the page the form was sent from, e.g. "/pinui-binui". */
  page?: string;
  /** The audience button the visitor chose, e.g. "אני רוצה למכור". */
  audience?: string;
};

function sanitize(v: unknown, max = 500): string {
  if (typeof v !== "string") return "";
  return v.replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, max);
}

function isValidPhone(p: string): boolean {
  const cleaned = p.replace(/[\s-]/g, "");
  return /^0\d{8,9}$/.test(cleaned) || /^\+972\d{8,9}$/.test(cleaned);
}

function maskPhone(p: string): string {
  return p.length <= 4 ? "****" : `${"*".repeat(p.length - 3)}${p.slice(-3)}`;
}

function maskName(n: string): string {
  return n ? `${n.slice(0, 1)}***` : "";
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// --- In-memory rate limit (per-IP token bucket) -----------------------------
// NOTE: In-memory. On Vercel this is per-lambda-instance, so a determined
// attacker with cold starts can still push through. Good enough as a first
// line of defense against casual abuse; real hardening would use Upstash
// or Vercel KV.
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 5; // 5 submissions / minute / IP

type Bucket = { count: number; windowStart: number };
const buckets = new Map<string, Bucket>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const b = buckets.get(ip);
  if (!b || now - b.windowStart > RATE_LIMIT_WINDOW_MS) {
    buckets.set(ip, { count: 1, windowStart: now });
    return false;
  }
  b.count += 1;
  if (b.count > RATE_LIMIT_MAX) return true;
  return false;
}

// --- HTML email body --------------------------------------------------------
function buildEmailHtml(args: {
  name: string;
  phone: string;
  phoneClean: string;
  city: string;
  service: string;
  notes: string;
  page: string;
  audience: string;
  ts: string;
  ip: string;
  userAgent: string;
}): string {
  const { name, phone, phoneClean, city, service, notes, page, audience, ts, ip, userAgent } = args;
  const rowAlt = "background:#f8f9fa;";
  const rowBase = "padding:10px 14px;border-bottom:1px solid #e5e7eb;vertical-align:top;";
  const labelStyle = `${rowBase}font-weight:700;color:#0A1628;width:130px;`;
  const valueStyle = `${rowBase}color:#1A1A1A;`;
  const tsLocal = new Date(ts).toLocaleString("he-IL", { timeZone: "Asia/Jerusalem" });

  return `<!doctype html>
<html dir="rtl" lang="he">
<head><meta charset="utf-8"><title>ליד חדש מאתר התחדשות</title></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;">
  <div dir="rtl" style="max-width:640px;margin:24px auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;">
    <div style="background:#0A1628;padding:20px 24px;">
      <div style="color:#C8A97E;font-size:12px;font-weight:700;letter-spacing:1px;">LEAD · HITHADSHUT.CO.IL</div>
      <h1 style="margin:6px 0 0;color:#ffffff;font-size:22px;line-height:1.3;">ליד חדש מהאתר: ${escapeHtml(name)}</h1>
      <div style="color:#C8A97E;font-size:13px;margin-top:6px;">${escapeHtml(audience || service || "לא צוין במה מדובר")}${city ? ` · ${escapeHtml(city)}` : ""}</div>
    </div>
    <table role="presentation" style="width:100%;border-collapse:collapse;font-size:15px;" dir="rtl">
      <tr><td style="${labelStyle}">שם מלא</td><td style="${valueStyle}">${escapeHtml(name)}</td></tr>
      <tr style="${rowAlt}"><td style="${labelStyle}">טלפון</td><td style="${valueStyle}"><a href="tel:${escapeHtml(phoneClean)}" style="color:#0A1628;font-weight:700;text-decoration:none;">${escapeHtml(phone)}</a> &nbsp;·&nbsp; <a href="https://wa.me/972${phoneClean.replace(/^0/, "").replace(/^\+972/, "")}" style="color:#25D366;font-weight:700;text-decoration:none;">WhatsApp</a></td></tr>
      <tr><td style="${labelStyle}">מי פונה</td><td style="${valueStyle}">${escapeHtml(audience || "לא צוין")}</td></tr>
      <tr style="${rowAlt}"><td style="${labelStyle}">עמוד</td><td style="${valueStyle}" dir="ltr">${escapeHtml(page || "לא ידוע")}</td></tr>
      <tr><td style="${labelStyle}">עיר</td><td style="${valueStyle}">${escapeHtml(city || "לא צוין")}</td></tr>
      <tr style="${rowAlt}"><td style="${labelStyle}">סוג שירות</td><td style="${valueStyle}">${escapeHtml(service || "לא צוין")}</td></tr>
      <tr><td style="${labelStyle}">הערות</td><td style="${valueStyle}">${notes ? escapeHtml(notes).replace(/\n/g, "<br>") : "-"}</td></tr>
    </table>
    <div style="padding:14px 24px;background:#f8f9fa;border-top:1px solid #e5e7eb;color:#64748B;font-size:12px;line-height:1.6;">
      <div>זמן שליחה: ${escapeHtml(tsLocal)} (ישראל)</div>
      <div>IP: ${escapeHtml(ip || "-")}</div>
      <div style="word-break:break-all;">User-Agent: ${escapeHtml(userAgent || "-")}</div>
    </div>
  </div>
</body>
</html>`;
}

// --- Delivery check ---------------------------------------------------------
// Resend answers 200 also for an address on its suppression list, and then
// drops the mail. The real result is the email's last_event. "suppressed" shows
// up at once and a refused address within about 1.5 seconds.
const UNDELIVERED_EVENTS = new Set(["suppressed", "bounced", "failed", "canceled"]);
const STATUS_CHECK_DELAYS_MS = [300, 700, 700, 800];

type DeliveryStatus = "delivered" | "undelivered" | "unconfirmed";

async function checkDelivery(id: string, resendKey: string): Promise<DeliveryStatus> {
  let lastProblem = "";
  for (const delay of STATUS_CHECK_DELAYS_MS) {
    await new Promise((resolve) => setTimeout(resolve, delay));
    try {
      const resp = await fetch(`https://api.resend.com/emails/${encodeURIComponent(id)}`, {
        headers: { Authorization: `Bearer ${resendKey}` },
        cache: "no-store",
        signal: AbortSignal.timeout(1000),
      });
      if (!resp.ok) {
        lastProblem = `status_${resp.status}`;
        // A key with "Sending access" only cannot read the status, which turns
        // this check off. RESEND_API_KEY needs "Full access".
        if (resp.status === 401 || resp.status === 403) {
          console.error("[LEAD] delivery check is off: RESEND_API_KEY cannot read email status", resp.status);
          break;
        }
        continue;
      }
      const { last_event: event = "" } = (await resp.json()) as { last_event?: string };
      if (UNDELIVERED_EVENTS.has(event)) {
        console.error("[LEAD] resend accepted the mail but did not deliver it", { id, event });
        return "undelivered";
      }
      if (event === "delivered") return "delivered";
      lastProblem = `last_event_${event || "missing"}`;
    } catch (err) {
      lastProblem = (err as Error).message;
    }
  }
  // Not a failure: a slow inbox stays "sent" for longer than a visitor can wait.
  console.warn("[LEAD] delivery not confirmed", { id, lastProblem });
  return "unconfirmed";
}

const WEBHOOK_TIMEOUT_MS = 3000;
/** A mail service that hangs must end in the error with the phone and WhatsApp. */
const EMAIL_TIMEOUT_MS = 8000;

// --- Main handler -----------------------------------------------------------
export async function POST(req: Request) {
  // Resolve client IP early (also used for rate limit)
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const userAgent = req.headers.get("user-agent") || "";

  if (rateLimited(ip)) {
    console.warn("[LEAD] rate limited", { ip });
    return NextResponse.json(
      { ok: false, error: "rate_limited", message: "יותר מדי בקשות. נסו שוב בעוד דקה." },
      { status: 429 },
    );
  }

  let body: LeadPayload;
  try {
    body = (await req.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const name = sanitize(body.name, 120);
  const phone = sanitize(body.phone, 40);
  const city = sanitize(body.city, 120);
  const service = sanitize(body.service, 120);
  const notes = sanitize(body.notes, 2000);
  const page = sanitize(body.page, 200);
  const audience = sanitize(body.audience, 80);

  if (!name || !phone || !isValidPhone(phone)) {
    return NextResponse.json(
      { ok: false, error: "invalid_fields", message: "שם וטלפון ישראלי תקין הם שדות חובה" },
      { status: 400 },
    );
  }

  const ts = new Date().toISOString();
  const phoneClean = phone.replace(/[\s-]/g, "");
  const record = { ts, name, phone, city, service, notes, page, audience, userAgent, ip };

  // Delivery tracking - we want to know if at least one channel succeeded
  let emailDelivered = false;
  let webhookDelivered = false;
  let usedFallbackInbox = false;
  let deliveryConfirmed = false;
  const deliveryErrors: string[] = [];

  // 1) Optional webhook forwarder (Zapier / Make / Slack etc.)
  // It runs next to the email, with a limit, so a slow webhook never holds up
  // the visitor. It gets the lead only, without the IP and the browser details.
  const webhook = process.env.LEAD_WEBHOOK_URL;
  const sendWebhook = async () => {
    if (!webhook) return;
    try {
      const resp = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ts, name, phone, city, service, notes, page, audience }),
        signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      });
      if (resp.ok) {
        webhookDelivered = true;
      } else {
        // The status only: a reply can repeat the name and the phone.
        deliveryErrors.push(`webhook_${resp.status}`);
        console.error("[LEAD] webhook failed", resp.status);
      }
    } catch (err) {
      deliveryErrors.push(`webhook_exception: ${(err as Error).message}`);
      console.error("[LEAD] webhook exception", err);
    }
  };
  const webhookDone = sendWebhook();

  // 2) Email via Resend (primary delivery channel)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    // A lead that the leads inbox cannot receive goes to the public inbox, when
    // that is a different address. When no inbox receives it, the visitor gets an
    // error with the phone and WhatsApp.
    const primaryInbox = process.env.LEAD_TO_EMAIL || leadsEmail;
    for (const recipient of new Set([primaryInbox, site.email])) {
      try {
        const send = () => fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.LEAD_FROM_EMAIL || "Hithadshut <onboarding@resend.dev>",
            to: [recipient],
            reply_to: undefined,
            subject: `ליד חדש: ${name} · ${audience || service || "לא צוין"} · ${page || "עמוד לא ידוע"}`,
            html: buildEmailHtml({ name, phone, phoneClean, city, service, notes, page, audience, ts, ip, userAgent }),
            text:
              `ליד חדש מאתר התחדשות\n\n` +
              `שם: ${name}\n` +
              `טלפון: ${phone}\n` +
              `מי פונה: ${audience || "לא צוין"}\n` +
              `עמוד: ${page || "לא ידוע"}\n` +
              `עיר: ${city || "לא צוין"}\n` +
              `שירות: ${service || "לא צוין"}\n\n` +
              `הערות:\n${notes || "-"}\n\n` +
              `זמן: ${ts}\nIP: ${ip}`,
          }),
          signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
        });
        let resp = await send();
        if (resp.status === 429) {
          await new Promise((resolve) => setTimeout(resolve, 1000));
          resp = await send();
        }
        if (resp.ok) {
          const { id } = (await resp.json().catch(() => ({}))) as { id?: string };
          const status = id ? await checkDelivery(id, resendKey) : "unconfirmed";
          if (status === "undelivered") {
            deliveryErrors.push(`resend_undelivered: ${id}`);
            continue;
          }
          emailDelivered = true;
          deliveryConfirmed = status === "delivered";
          usedFallbackInbox = recipient !== primaryInbox;
          if (usedFallbackInbox) {
            console.warn("[LEAD] leads inbox refused, delivered to the public inbox instead");
          }
          break;
        } else {
          const txt = await resp.text().catch(() => "");
          deliveryErrors.push(`resend_${resp.status}: ${txt.slice(0, 400)}`);
          console.error("[LEAD] resend failed", resp.status, txt.slice(0, 400));
        }
      } catch (err) {
        deliveryErrors.push(`resend_exception: ${(err as Error).message}`);
        console.error("[LEAD] resend exception", err);
      }
    }
  } else {
    deliveryErrors.push("resend_no_api_key");
    console.warn("[LEAD] RESEND_API_KEY not set - email not sent");
  }

  await webhookDone;

  // Decide response
  // Success = at least one delivery channel succeeded.
  // If both configured channels failed (or neither is configured), return 500
  // so the client sees the fallback UI and can offer phone/WhatsApp.
  const anyConfigured = Boolean(webhook) || Boolean(resendKey);
  const anyDelivered = webhookDelivered || emailDelivered;

  // 3) Log to stdout, visible in Vercel function logs. Once a channel has the
  // lead, the log keeps only a masked copy. When nothing was delivered the log
  // is the only copy, so it stays complete.
  console.log(
    "[LEAD]",
    JSON.stringify(
      anyDelivered
        ? { ...record, name: maskName(name), phone: maskPhone(phone), notes: notes ? "[masked]" : "", ip: "" }
        : record,
    ),
  );

  if (anyConfigured && !anyDelivered) {
    console.error("[LEAD] all delivery channels failed", { deliveryErrors });
    return NextResponse.json(
      {
        ok: false,
        error: "delivery_failed",
        message: "הפרטים לא נשלחו. נסו שוב, חייגו או שלחו הודעה.",
      },
      { status: 500 },
    );
  }

  // No channel configured at all - still return 200 (log captured the lead)
  // so the operator can recover from Vercel logs. This is the pre-configured
  // state; operator MUST set RESEND_API_KEY in production.
  if (!anyConfigured) {
    console.warn("[LEAD] no delivery channel configured - lead only in logs");
  }

  return NextResponse.json({
    ok: true,
    delivered: { email: emailDelivered, webhook: webhookDelivered, fallbackInbox: usedFallbackInbox, confirmed: deliveryConfirmed },
  });
}

export function GET() {
  return NextResponse.json({ ok: false, error: "method_not_allowed" }, { status: 405 });
}
