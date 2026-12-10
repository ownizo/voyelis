import { getStore } from '@netlify/blobs';

const SALES = 'voyelis-sales';

function store() {
    return getStore({ name: SALES, consistency: 'strong' });
}

/** Stores a sale event; returns false when this event id was already stored (webhook re-delivery). */
export async function saveSaleEvent(id: string, event: unknown): Promise<boolean> {
    const result = await store().setJSON(id, event, { onlyIfNew: true });
    return result.modified;
}

/** HelloSafe test-mode events: the flag arrives as `liveMode` or `livemode` depending on the event. */
export function isTestSale(e: any): boolean {
    return e?.liveMode === false || e?.livemode === false;
}

/** All stored HelloSafe sale events (used by the monthly report). */
export async function listSales<T>(): Promise<T[]> {
    const st = store();
    const { blobs } = await st.list();
    const out: T[] = [];
    for (const b of blobs) {
        const value = (await st.get(b.key, { type: 'json' })) as T | null;
        if (value) out.push(value);
    }
    return out;
}
