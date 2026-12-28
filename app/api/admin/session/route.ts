import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, SESSION_SECONDS, authenticate, makeSession, adminConfigured, allowAdminLoginAttempt } from "@/lib/shop-admin";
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
  try {
    if (!await allowAdminLoginAttempt()) return new NextResponse("로그인 시도 횟수를 초과했습니다. 5분 후 다시 시도해 주세요.", { status: 429, headers: { "Retry-After": "300" } });
  } catch {
    console.error("shop_preview_admin_rate_limit_unavailable");
    return new NextResponse("관리자 로그인 확인을 잠시 할 수 없습니다. DB 연결을 확인해 주세요.", { status: 503 });
  }
  if (!authenticate(fields.get("password"))) return NextResponse.redirect(new URL("/admin?error=1", caller.origin), 303);
  const res = NextResponse.redirect(new URL("/admin", caller.origin), 303);
  res.cookies.set(ADMIN_COOKIE, makeSession(), { ...opts, maxAge: SESSION_SECONDS });
  return res;
}
