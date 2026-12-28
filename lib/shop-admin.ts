import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { neon } from "@neondatabase/serverless";
import { isShopPreview } from "./shop-config";

export const ADMIN_COOKIE = "uncy_admin_preview";
export const SESSION_SECONDS = 60 * 60 * 8;
function password() {
  const value = process.env.SHOP_ADMIN_PASSWORD;
  return isShopPreview() && value && value.length >= 8 ? value : null;
}
function hash(value: string) { return createHash("sha256").update(value).digest(); }
function signingKey() {
  const key = process.env.SHOP_ADMIN_SESSION_KEY;
  return isShopPreview() && key && /^[a-f0-9]{64}$/i.test(key) ? key : null;
}
function signature(payload: string, key: string, secret: string) {
  return createHmac("sha256", key).update("uncy-admin-preview:" + payload).update(hash(secret)).digest("base64url");
}
export function adminConfigured() { return Boolean(password() && signingKey()); }

// A single global five-minute bucket protects the test admin's short password even across
// cold starts and multiple instances. Fail closed if storage is unavailable.
export async function allowAdminLoginAttempt() {
  if (!adminConfigured() || !process.env.DATABASE_URL) throw new Error("Admin not configured");
  const sql = neon(process.env.DATABASE_URL);
  await sql.query(`CREATE TABLE IF NOT EXISTS shop_preview_admin_login_limit (
    id integer PRIMARY KEY CHECK (id = 1), bucket bigint NOT NULL, attempts integer NOT NULL
  )`);
  const rows = await sql.query(`INSERT INTO shop_preview_admin_login_limit (id, bucket, attempts)
    VALUES (1, floor(extract(epoch FROM now()) / 300)::bigint, 1)
    ON CONFLICT (id) DO UPDATE SET
      attempts = CASE WHEN shop_preview_admin_login_limit.bucket = EXCLUDED.bucket
        THEN least(shop_preview_admin_login_limit.attempts + 1, 11) ELSE 1 END,
      bucket = EXCLUDED.bucket
    RETURNING attempts`) as {attempts: number}[];
  return typeof rows[0]?.attempts === "number" && rows[0].attempts <= 10;
}
export function authenticate(value: unknown) {
  const secret = password();
  return !!secret && typeof value === "string" && value.length <= 256 && timingSafeEqual(hash(secret), hash(value));
}
export function makeSession() {
  const secret = password();
  const key = signingKey();
  if (!secret || !key) throw new Error("Admin disabled");
  const payload = `${Math.floor(Date.now() / 1000) + SESSION_SECONDS}.${randomBytes(24).toString("base64url")}`;
  return `${payload}.${signature(payload, key, secret)}`;
}
export async function adminAuthorized() {
  const secret = password();
  const key = signingKey();
  if (!secret || !key) return false;
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token || token.length > 200) return false;
  const [expires, nonce, mac, ...rest] = token.split(".");
  if (rest.length || !expires || !nonce || !mac || !/^[0-9]{10}$/.test(expires) || !/^[A-Za-z0-9_-]{32}$/.test(nonce)) return false;
  const time = Number(expires), now = Math.floor(Date.now() / 1000);
  if (time <= now || time > now + SESSION_SECONDS) return false;
  return timingSafeEqual(hash(mac), hash(signature(`${expires}.${nonce}`, key, secret)));
}
