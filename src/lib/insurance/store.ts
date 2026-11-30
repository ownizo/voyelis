import { getStore } from '@netlify/blobs';

const SALES = 'voyelis-sales';

function store() {
    return getStore({ name: SALES, consistency: 'strong' });
}

export async function saveSaleEvent(id: string, event: unknown): Promise<void> {
    await store().setJSON(id, event);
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
