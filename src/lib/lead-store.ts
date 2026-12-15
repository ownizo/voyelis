import { getStore } from '@netlify/blobs';

/** One record per email address (key = lower-case email). Deleted on unsubscribe and after LEAD_RETENTION_DAYS. */
export interface Lead {
    email: string;
    locale: string;
    path: string;
    residence: string;
    purpose: string;
    destinations: string;
    ages: string;
    back: string;
    token: string;
    createdAt: string;
    updatedAt: string;
    /** Set when the 24-hour reminder has been sent: no further email is ever sent to this record. */
    reminderSentAt?: string;
    /** Set when a purchase was seen in the visitor's browser: the reminder is skipped. */
    boughtAt?: string;
}

export const leadStore = () => getStore({ name: 'voyelis-leads', consistency: 'strong' });

export const newToken = () => {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
};
