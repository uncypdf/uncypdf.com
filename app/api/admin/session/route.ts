import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, SESSION_SECONDS, authenticate, makeSession, adminConfigured } from "@/lib/shop-admin";
import { isShopPreview } from "@/lib/shop-config";

export async function POST(req: NextRequest) {
  if (!isShopPreview() || !adminConfigured()) return new NextResponse(null, { status: 404 });
  // Browser-only same-origin POST prevents CSRF and login from other sites.
  const origin = req.headers.get("origin");
  let caller: URL;
  try { caller = new URL(origin || ""); } catch { return new NextResponse(null, { status: 403 }); }
  const requestHost = req.headers.get("host");
  if (caller.origin !== origin || caller.host !== requestHost || !["http:", "https:"].includes(caller.protocol) ||
      (process.env.VERCEL === "1" && caller.protocol !== "https:")) return new NextResponse(null, { status: 403 });
  const length = Number(req.headers.get("content-length") || 0);
  if (length > 4096) return new NextResponse(null, { status: 413 });
  let fields: FormData;
  try { fields = await req.formData(); } catch { return new NextResponse(null, { status: 400 }); }
  const opts = { httpOnly: true, secure: caller.protocol === "https:", sameSite: "strict" as const, path: "/" };
  if (fields.get("intent") === "logout") {
    const res = NextResponse.redirect(new URL("/admin", caller.origin), 303);
    res.cookies.set(ADMIN_COOKIE, "", { ...opts, maxAge: 0 });
    return res;
  }
  if (!authenticate(fields.get("password"))) return NextResponse.redirect(new URL("/admin?error=1", caller.origin), 303);
  const res = NextResponse.redirect(new URL("/admin", caller.origin), 303);
  res.cookies.set(ADMIN_COOKIE, makeSession(), { ...opts, maxAge: SESSION_SECONDS });
  return res;
}
