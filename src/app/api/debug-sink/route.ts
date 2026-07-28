/**
 * Development-only sink for the configurable webhook and WhatsApp tracker.
 *
 * Point FORM_WEBHOOK_URL / NEXT_PUBLIC_WHATSAPP_TRACKING_URL here in
 * `.env.local` to see exactly what each integration posts. Returns 404 in
 * production so it can never be reached on the live site.
 *
 * Note: the folder can't be `_debug-sink` — Next.js treats underscore-prefixed
 * folders as private and excludes them from routing.
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }

  const body = await request.text();
  let parsed: unknown = body;
  try {
    parsed = JSON.parse(body);
  } catch {
    // Not JSON — log the raw body.
  }

  // Keep the log readable: base64 previews are megabytes long.
  const redacted = JSON.stringify(
    parsed,
    (key, value) =>
      key === "dataUrl" && typeof value === "string"
        ? `<${value.length} chars of ${value.slice(0, 30)}…>`
        : value,
    2,
  );

  console.info(`[debug-sink] ${request.headers.get("authorization") ?? "no auth"}\n${redacted}`);
  return Response.json({ received: true });
}
