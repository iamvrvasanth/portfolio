import { Resend } from "resend";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 12_000;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const requestsByIp = new Map<string, RateLimitEntry>();

function jsonResponse(
  body: { error: string; code?: string } | { message: string },
  status: number,
  headers?: HeadersInit,
) {
  return Response.json(body, { status, headers });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function clientIp(request: Request) {
  const cloudflareIp = request.headers.get("cf-connecting-ip");
  const forwardedIp = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  return cloudflareIp || forwardedIp || "unknown";
}

function checkRateLimit(ip: string, now: number) {
  for (const [key, entry] of requestsByIp) {
    if (entry.resetAt <= now) requestsByIp.delete(key);
  }

  const entry = requestsByIp.get(ip);
  if (entry && entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
  }

  if (!entry && requestsByIp.size >= 10_000) {
    const oldestIp = requestsByIp.keys().next().value;
    if (oldestIp) requestsByIp.delete(oldestIp);
  }

  requestsByIp.set(ip, {
    count: (entry?.count ?? 0) + 1,
    resetAt: entry?.resetAt ?? now + RATE_LIMIT_WINDOW_MS,
  });
  return 0;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: "The message is too large." }, 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ error: "Could not read the submitted message." }, 400);
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: "The message is too large." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "Please submit a valid message." }, 400);
  }

  if (!isRecord(body)) {
    return jsonResponse({ error: "Please submit a valid message." }, 400);
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return jsonResponse({ message: "Message sent, I'll reply soon" }, 200);
  }

  if (
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.message !== "string"
  ) {
    return jsonResponse(
      { error: "Name, email, and message are required." },
      400,
    );
  }

  const name = body.name
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const email = body.email.trim();
  const message = body.message
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim();

  if (!name || name.length > 100) {
    return jsonResponse(
      { error: "Enter a name between 1 and 100 characters." },
      400,
    );
  }
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
  ) {
    return jsonResponse({ error: "Enter a valid email address." }, 400);
  }
  if (message.length < 10 || message.length > 5000) {
    return jsonResponse(
      { error: "The message must be between 10 and 5,000 characters." },
      400,
    );
  }

  const retryAfter = checkRateLimit(clientIp(request), Date.now());
  if (retryAfter) {
    return jsonResponse(
      { error: "Too many messages. Please wait a few minutes and try again." },
      429,
      { "Retry-After": String(retryAfter) },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL || "vrvasanth1234@gmail.com";
  const sender =
    process.env.CONTACT_FROM_EMAIL ||
    "Vasanth Portfolio <onboarding@resend.dev>";
  if (!apiKey) {
    return jsonResponse(
      {
        code: "NOT_CONFIGURED",
        error:
          "Direct server email delivery isn't activated yet. Send your message right away with Gmail below, or copy my email address.",
      },
      503,
    );
  }

  const resend = new Resend(apiKey);
  try {
    const { data, error } = await resend.emails.send({
      from: sender,
      to: [recipient],
      replyTo: email,
      subject: `Portfolio inquiry from ${name}`,
      text: `${message}\n\nFrom: ${name}\nEmail: ${email}`,
    });

    if (error || !data) {
      console.error("[contact] Resend rejected the message.");
      return jsonResponse(
        {
          error:
            "The email service could not send your message. Please try again or copy my email below.",
        },
        502,
      );
    }

    return jsonResponse({ message: "Message sent, I'll reply soon" }, 200);
  } catch {
    console.error("[contact] Resend request failed.");
    return jsonResponse(
      {
        error:
          "A network error stopped your message. Please try again or copy my email below.",
      },
      502,
    );
  }
}
