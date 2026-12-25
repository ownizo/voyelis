import { env } from './env';

function escape(s: string): string {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** Sends one email via Resend. `to` may be one address or a list. Returns false when Resend is not configured or the request fails. */
export async function sendEmail(to: string | string[], subject: string, html: string, replyTo?: string): Promise<boolean> {
    const apiKey = env('RESEND_API_KEY');
    const from = env('NOTIFY_FROM');
    const recipients = (Array.isArray(to) ? to : [to]).map((s) => s.trim()).filter(Boolean);
    if (!apiKey || !from || !recipients.length) return false;
    try {
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ from, to: recipients, ...(replyTo ? { reply_to: replyTo } : {}), subject, html })
        });
        if (!res.ok) {
            console.warn('[notify] Resend replied', res.status, await res.text());
            return false;
        }
        return true;
    } catch (err) {
        console.warn('[notify] Email failed:', (err as Error).message);
        return false;
    }
}

/** Sends an internal email via Resend when RESEND_API_KEY, NOTIFY_FROM and NOTIFY_TO are set. */
export async function sendInternalEmail(subject: string, rows: [string, string][], replyTo?: string): Promise<void> {
    const to = env('NOTIFY_TO');
    if (!to) return;
    const html = `<h2>${escape(subject)}</h2><table cellpadding="6">${rows
        .map(([k, v]) => `<tr><td><strong>${escape(k)}</strong></td><td>${escape(v)}</td></tr>`)
        .join('')}</table>`;
    await sendEmail(to.split(',').map((s) => s.trim()), subject, html, replyTo);
}
