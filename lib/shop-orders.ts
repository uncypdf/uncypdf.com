import "server-only";
import { neon } from "@neondatabase/serverless";
import { createHash, randomUUID } from "node:crypto";
import { isShopPreview } from "./shop-config";
import { previewProducts } from "./shop-catalog";
import { MAX_QUANTITY } from "./cart-model";

export type OrderLine = { slug: string; title: string; quantity: number; unitPrice: number; total: number };
export type TestOrder = {
  payment_id: string; created_at: string; items: OrderLine[]; total_amount: number;
  payment_status: string; fulfillment_status: string;
};

const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
export function ordersEnabled() {
  return isShopPreview() && Boolean(process.env.DATABASE_URL?.trim());
}
function database() {
  if (!ordersEnabled()) throw new Error("Preview database is not configured");
  return neon(process.env.DATABASE_URL!);
}

// Dedicated test table. Never copy user-entered personal information into preview storage.
// Schema is initialized in preview only, not at build time or in production.
let schemaReady: Promise<unknown> | undefined;
async function db() {
  const sql = database();
  schemaReady ??= sql.query(`CREATE TABLE IF NOT EXISTS shop_test_orders (
    payment_id text PRIMARY KEY,
    request_id uuid NOT NULL UNIQUE,
    request_hash text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    items jsonb NOT NULL CHECK (jsonb_typeof(items) = 'array'),
    total_amount integer NOT NULL CHECK (total_amount > 0),
    currency text NOT NULL DEFAULT 'KRW' CHECK (currency = 'KRW'),
    payment_status text NOT NULL DEFAULT 'payment_pending' CHECK (payment_status IN ('payment_pending','payment_verified','payment_failed','payment_cancelled')),
    fulfillment_status text NOT NULL DEFAULT 'not_started' CHECK (fulfillment_status IN ('not_started','preparing','shipped','delivered'))
  )`).catch((error: unknown) => { schemaReady = undefined; throw error; });
  await schemaReady;
  return sql;
}

export function quoteTestOrder(body: unknown): { requestId: string; items: OrderLine[]; total: number } | null {
  if (!body || typeof body !== "object") return null;
  const { requestId, items: raw } = body as { requestId?: unknown; items?: unknown };
  if (typeof requestId !== "string" || !UUID.test(requestId) || !Array.isArray(raw) || raw.length < 1 || raw.length > previewProducts.length) return null;
  const seen = new Set<string>();
  const items: OrderLine[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry.slug !== "string" || !Number.isInteger(entry.quantity) || entry.quantity < 1 || entry.quantity > MAX_QUANTITY || seen.has(entry.slug)) return null;
    const p = previewProducts.find(x => x.slug === entry.slug);
    if (!p) return null;
    seen.add(p.slug);
    items.push({ slug: p.slug, title: p.title, quantity: entry.quantity, unitPrice: p.price, total: p.price * entry.quantity });
  }
  items.sort((a,b) => a.slug.localeCompare(b.slug));
  return { requestId, items, total: items.reduce((sum,i) => sum + i.total, 0) };
}

export async function saveTestOrder(quoted: NonNullable<ReturnType<typeof quoteTestOrder>>) {
  const sql = await db();
  const itemJSON = JSON.stringify(quoted.items);
  const hash = createHash("sha256").update(itemJSON).digest("hex");
  // Retries with the same request id get the original immutable order. Changed carts cannot reuse an id.
  const rows = await sql.query(`INSERT INTO shop_test_orders (payment_id, request_id, request_hash, items, total_amount)
    VALUES ($1,$2,$3,$4::jsonb,$5)
    ON CONFLICT (request_id) DO UPDATE SET request_id = EXCLUDED.request_id
      WHERE shop_test_orders.request_hash = EXCLUDED.request_hash
    RETURNING payment_id, total_amount`, [`t-${randomUUID()}`, quoted.requestId, hash, itemJSON, quoted.total]) as {payment_id:string;total_amount:number}[];
  return rows[0] ?? null;
}

export async function listTestOrders(): Promise<TestOrder[]> {
  const sql = await db();
  return await sql.query(`SELECT payment_id, created_at::text, items, total_amount, payment_status, fulfillment_status
    FROM shop_test_orders ORDER BY created_at DESC LIMIT 100`) as TestOrder[];
}

export async function getTestOrder(id: string): Promise<TestOrder | null> {
  if (!id.startsWith("t-") || !UUID.test(id.slice(2))) return null;
  const sql = await db();
  const rows = await sql.query(`SELECT payment_id, created_at::text, items, total_amount, payment_status, fulfillment_status
    FROM shop_test_orders WHERE payment_id = $1`, [id]) as TestOrder[];
  return rows[0] ?? null;
}
