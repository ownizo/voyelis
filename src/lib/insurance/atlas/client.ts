import { createHmac } from 'node:crypto';

/**
 * HelloSafe Atlas sales-webhook signature check (scheme v1: HMAC-SHA256 of "<timestamp>.<raw body>").
 * Quotes and purchases happen inside the embedded HelloSafe widget; this is the only server-side Atlas code left.
 */
export function verifyAtlasWebhook(rawBody: string, timestamp: string | null, signatureHeader: string | null, secret: string): boolean {
    if (!timestamp || !signatureHeader) return false;
    if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
    const expected = createHmac('sha256', secret).update(`${timestamp}.${rawBody}`).digest('hex');
    return signatureHeader
        .split(',')
        .map((s) => s.trim().replace(/^v1=/, ''))
        .some((sig) => sig.length === expected.length && timingSafeEqualHex(sig, expected));
}

function timingSafeEqualHex(a: string, b: string): boolean {
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
}
