import "server-only";

/**
 * Minimal, dependency-free mail transport.
 *
 * Set RESEND_API_KEY (and optionally MAIL_FROM) to deliver for real. Without
 * it — local dev, preview builds — submissions are logged to the server
 * console so forms remain testable end to end.
 */
export async function sendMail({
  to,
  subject,
  text,
  replyTo,
  attachment,
}: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
  /** Optional inline attachment supplied as a data: URL (mat builder preview). */
  attachment?: { filename: string; dataUrl: string };
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.MAIL_FROM ?? "FloorCode Website <onboarding@resend.dev>";

  if (!apiKey) {
    console.info(
      `[mail:dev] to=${to} replyTo=${replyTo ?? "-"} subject=${subject}` +
        (attachment ? ` attachment=${attachment.filename}` : "") +
        `\n${text}`,
    );
    return { delivered: false as const };
  }

  const attachments = attachment
    ? [
        {
          filename: attachment.filename,
          content: attachment.dataUrl.replace(/^data:[^;]+;base64,/, ""),
        },
      ]
    : undefined;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
      ...(attachments ? { attachments } : {}),
    }),
  });

  if (!res.ok) {
    throw new Error(`Mail transport failed: ${res.status} ${await res.text()}`);
  }
  return { delivered: true as const };
}
