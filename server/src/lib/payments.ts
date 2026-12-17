
import {pool} from '../config/db'

export const DELIVERY_FEE = 30;
const EXTRA_PRICES: Record<string, number> = { 'Extra Cheese': 10, Bacon: 15 };   // same as the app

// items: [{ foodId, qty, extras?: string[] }]  → total in rands
export async function priceCart(items: any[]): Promise<number> {
  if (!Array.isArray(items) || items.length === 0) throw new Error('Your cart is empty');

  const ids = items.map((i) => Number(i.foodId));
  const { rows } = await pool.query('SELECT id, price FROM food WHERE id = ANY($1::int[])', [ids]);
  const priceOf = new Map(rows.map((r) => [Number(r.id), Number(r.price)]));

  let subtotal = 0;
  for (const i of items) {
    const base = priceOf.get(Number(i.foodId));
    const qty = Number(i.qty);
    if (base === undefined || !Number.isInteger(qty) || qty < 1 || qty > 50) throw new Error('Invalid cart item');
    const extras = (i.extras ?? []).reduce((n: number, e: string) => n + (EXTRA_PRICES[e] ?? 0), 0);
    subtotal += (base + extras) * qty;
  }
  return Math.round((subtotal + DELIVERY_FEE) * 100) / 100;
}