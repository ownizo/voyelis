import type { APIRoute } from 'astro';
import { productDetail, safeCurrency } from '../../../lib/viator';
import { failure, json, langOf } from './_shared';

export const prerender = false;

/** One experience: GET /api/experiences/product?code=5383GOURMET&cur=GBP&lang=en */
export const GET: APIRoute = async ({ url }) => {
    const code = url.searchParams.get('code') ?? '';
    if (!/^[A-Za-z0-9_-]{2,40}$/.test(code)) return json({ error: 'bad_code' }, 400);
    try {
        const product = await productDetail(code, safeCurrency(url.searchParams.get('cur')), langOf(url.searchParams));
        return json({ product });
    } catch (e) {
        return failure(e, 'product_failed');
    }
};
