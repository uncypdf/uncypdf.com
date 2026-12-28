import "server-only";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { isShopPreview } from "./shop-config";

export const ADMIN_COOKIE = "uncy_admin_preview";
export const SESSION_SECONDS = 60 * 60 * 8;
function password() {
  const value = process.env.SHOP_ADMIN_PASSWORD;
  return isShopPreview() && value && value.length >= 24 ? value : null;
}
function hash(value: string) { return createHash("sha256").update(value).digest(); }
function signature(payload: string, secret: string) { return createHmac("sha256", secret).update("uncy-admin-preview:" + payload).digest("base64url"); }
export function adminConfigured() { return Boolean(password()); }
export function authenticate(value: unknown) {
  const secret = password();
  return !!secret && typeof value === "string" && value.length <= 256 && timingSafeEqual(hash(secret), hash(value));
}
export function makeSession() {
  const secret = password();
  if (!secret) throw new Error("Admin disabled");
  const payload = `${Math.floor(Date.now() / 1000) + SESSION_SECONDS}.${randomBytes(24).toString("base64url")}`;
  return `${payload}.${signature(payload, secret)}`;
}
export async function adminAuthorized() {
  const secret = password();
  if (!secret) return false;
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!token || token.length > 200) return false;
  const [expires, nonce, mac, ...rest] = token.split(".");
  if (rest.length || !expires || !nonce || !mac || !/^[0-9]{10}$/.test(expires) || !/^[A-Za-z0-9_-]{32}$/.test(nonce)) return false;
  const time = Number(expires), now = Math.floor(Date.now() / 1000);
  if (time <= now || time > now + SESSION_SECONDS) return false;
  return timingSafeEqual(hash(mac), hash(signature(`${expires}.${nonce}`, secret)));
}
