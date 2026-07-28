/**
 * Runtime-configurable integration points.
 *
 * Everything here is driven by environment variables so the destinations can be
 * repointed without a code change. Values are read at build time; on Vercel or
 * any host, change the variable and redeploy.
 *
 * NEXT_PUBLIC_* values are inlined into the client bundle — they must be
 * URLs that are safe to expose. Secrets belong in the server-only block below.
 */

/* ---------------------------------------------------------------- client */

/**
 * Endpoint pinged when someone clicks a WhatsApp button, before the chat opens.
 * Receives a POST with a JSON body describing the click. Leave unset to disable.
 *
 * NEXT_PUBLIC_WHATSAPP_TRACKING_URL="https://analytics.example.com/whatsapp"
 */
export const whatsappTrackingUrl =
  process.env.NEXT_PUBLIC_WHATSAPP_TRACKING_URL?.trim() || "";

/* ---------------------------------------------------------------- server */

/**
 * Where quote / enquiry / callback / supplier submissions are delivered.
 *
 * - `FORM_WEBHOOK_URL` — receives a POST with the full JSON payload. Point this
 *   at a CRM, Zapier/Make hook, Google Apps Script, or your own API.
 * - `FORM_WEBHOOK_TOKEN` — optional; sent as `Authorization: Bearer <token>`.
 * - Email delivery (see `mail.ts`) runs independently, so you can use either or
 *   both. If neither is configured, submissions are logged server-side and the
 *   visitor still gets a success state.
 */
export const formWebhookUrl = process.env.FORM_WEBHOOK_URL?.trim() || "";
export const formWebhookToken = process.env.FORM_WEBHOOK_TOKEN?.trim() || "";

/** Server-side mirror of the WhatsApp tracker, used for server-rendered pings. */
export const whatsappTrackingUrlServer =
  process.env.WHATSAPP_TRACKING_URL?.trim() || whatsappTrackingUrl;
