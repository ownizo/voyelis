import { getStore } from '@netlify/blobs';

// Deletes MCP quote sessions and buy-link aliases (trip parameters and offers) older than 6 hours from Netlify Blobs.
// Retention stated in the privacy policy (section 6). Store written by src/lib/mcp/tools.ts and src/lib/mcp/buy.ts.
// Created purchase links (keys ln_…: HelloSafe URL, assistant name and clickRef, no trip data) are kept until they expire (max 30 days).
const TTL_MS = 6 * 60 * 60 * 1000;

export default async () => {
    const store = getStore({ name: 'voyelis-mcp-quotes', consistency: 'strong' });
    const { blobs } = await store.list();
    let deleted = 0;
    for (const { key } of blobs) {
        const s = (await store.get(key, { type: 'json' }).catch(() => null)) as { createdAt?: number; expiresAt?: number } | null;
        const expired = key.startsWith('ln_') ? !s?.expiresAt || Date.now() > s.expiresAt : !s?.createdAt || Date.now() - s.createdAt > TTL_MS;
        if (expired) {
            await store.delete(key);
            deleted++;
        }
    }
    console.log(`[prune-mcp-quotes] checked ${blobs.length}, deleted ${deleted}`);
};

export const config = { schedule: '@hourly' };
