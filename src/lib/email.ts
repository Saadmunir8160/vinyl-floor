interface EmailNotificationPayload {
  subject: string;
  html: string;
}

export interface EmailSendResult {
  sent: boolean;
  reason?: string;
}

/**
 * Sends an admin notification email via Resend API when configured.
 * If credentials are missing, returns { sent: false } without throwing,
 * so database submissions still succeed.
 */
export async function sendAdminNotificationEmail(
  payload: EmailNotificationPayload
): Promise<EmailSendResult> {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY;
  const from = process.env.NOTIFICATION_FROM_EMAIL;
  const to = process.env.NOTIFICATION_ADMIN_EMAIL;

  if (!apiKey || !from || !to) {
    return { sent: false, reason: "Email provider credentials not configured." };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: payload.subject,
        html: payload.html,
      }),
    });

    if (!response.ok) {
      return {
        sent: false,
        reason: `Email provider returned status ${response.status}`,
      };
    }

    return { sent: true };
  } catch {
    return { sent: false, reason: "Email provider request failed." };
  }
}
