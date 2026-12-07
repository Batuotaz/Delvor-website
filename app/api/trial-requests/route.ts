import { createHmac, randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isGoogleMapsLink(value: string) {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.port) return false;
  const { hostname, pathname } = url;
  if (hostname === "maps.app.goo.gl" || hostname === "g.page") return pathname.length > 1;
  if (hostname === "goo.gl") return pathname.startsWith("/maps/");
  if (!/^(?:(?:www|maps)\.)?google\.(?:com|[a-z]{2}|(?:co|com)\.[a-z]{2})$/.test(hostname)) return false;
  return hostname.startsWith("maps.") || /^\/maps(?:\/|$)/.test(pathname);
}

const requestSchema = z.object({
  email: z.string().trim().email().max(254),
  businessName: z.string().trim().min(2).max(160),
  profileUrl: z.string().trim().max(2048)
    .refine((value) => value === "" || isGoogleMapsLink(value))
    .transform((value) => value || undefined)
    .optional(),
  city: z.string().trim().min(2).max(80),
  country: z.string().trim().min(2).max(80).optional().or(z.literal("")),
  contactName: z.string().trim().min(2).max(120).optional().or(z.literal("")),
  phone: z.string().trim().max(24)
    .transform((value) => value.replace(/[\s().-]/g, ""))
    .refine((value) => value === "" || /^\+[1-9][0-9]{7,14}$/.test(value))
    .transform((value) => value || undefined)
    .optional(),
  consent: z.literal("yes"),
  companyWebsite: z.string().max(0).optional(),
});

const attempts = new Map<string, { count: number; resetAt: number }>();

function allowed(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.resetAt < now) {
    attempts.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (current.count >= 5) return false;
  current.count += 1;
  return true;
}

function signature(payload: string, timestamp: string, secret: string) {
  return createHmac("sha256", secret).update(timestamp + "." + payload).digest("hex");
}

export async function POST(request: Request) {
  const headerList = await headers();
  const ip = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allowed(ip)) return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return NextResponse.json({ message: "A JSON request is required." }, { status: 415 });
  let input: unknown;
  try { input = await request.json(); } catch { return NextResponse.json({ message: "The request body could not be read." }, { status: 400 }); }
  const parsed = requestSchema.safeParse(input);
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    const message = field === "phone"
      ? "Enter your phone number with a country code, such as +371, or leave it blank."
      : field === "profileUrl"
        ? "Enter a valid Google Maps business link or leave it blank."
        : "Please check your business details and confirm that you’ve read the privacy policy.";
    return NextResponse.json({ message }, { status: 400 });
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  const webhookSecret = process.env.N8N_WEBHOOK_SECRET;
  const parsedWebhook = webhookUrl && URL.canParse(webhookUrl) ? new URL(webhookUrl) : null;
  if (parsedWebhook?.protocol !== "https:" || !webhookSecret) {
    return NextResponse.json({ message: "Online audit requests are temporarily unavailable. You can request your audit by email." }, { status: 503 });
  }

  const requestId = randomUUID();
  const payload = JSON.stringify({ event: "trial_request.created", requestType: "maps_audit", requestId, receivedAt: new Date().toISOString(), request: parsed.data });
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signed = signature(payload, timestamp, webhookSecret);
  try {
    const response = await fetch(parsedWebhook, { method: "POST", headers: { "content-type": "application/json", "x-delvor-timestamp": timestamp, "x-delvor-signature": "sha256=" + signed, "x-delvor-request-id": requestId }, body: payload, signal: AbortSignal.timeout(8000), cache: "no-store", redirect: "error" });
    if (response.ok) return NextResponse.json({ message: "Your audit request was received for review." }, { status: 202 });
  } catch {
    // Return the same delivery error for connection failures and upstream rejection.
  }
  return NextResponse.json({ message: "We couldn’t confirm delivery of your audit request. You can try again or email us." }, { status: 502 });
}

export function GET() {
  return NextResponse.json({ status: "request-only", activation: "manual" }, { status: 200 });
}
