import { NextRequest, NextResponse } from "next/server";
import { adminAuthorized } from "@/lib/shop-admin";
import { isShopPreview } from "@/lib/shop-config";
import { parseTestShipment } from "@/lib/shop-shipping";
import { saveTestShipment } from "@/lib/shop-orders";

export async function POST(req: NextRequest) {
  if (!isShopPreview()) return new NextResponse(null, { status: 404 });
  if (!await adminAuthorized()) return new NextResponse(null, { status: 401 });
  const origin = req.headers.get("origin");
  let caller: URL;
  try { caller = new URL(origin || ""); } catch { return new NextResponse(null, { status: 403 }); }
  if (caller.origin !== origin || caller.host !== req.headers.get("host") || !["http:", "https:"].includes(caller.protocol) ||
      (process.env.VERCEL === "1" && caller.protocol !== "https:")) return new NextResponse(null, { status: 403 });
  if (Number(req.headers.get("content-length") || 0) > 4096) return new NextResponse(null, { status: 413 });
  let fields: FormData;
  try { fields = await req.formData(); } catch { return new NextResponse(null, { status: 400 }); }
  const id = fields.get("order");
  if (typeof id !== "string" || !/^t-[a-f0-9-]{36}$/i.test(id)) return new NextResponse(null, { status: 400 });
  const next = new URL("/admin", caller.origin);
  next.searchParams.set("order", id);
  const shipment = parseTestShipment({ carrier:fields.get("carrier"), tracking:fields.get("tracking"), state:fields.get("state") });
  if (!shipment) { next.searchParams.set("shipping","invalid"); return NextResponse.redirect(next,303); }
  try {
    next.searchParams.set("shipping", await saveTestShipment(id,shipment) ? "saved" : "missing");
  } catch {
    console.error("shop_preview_shipping_save_failed");
    next.searchParams.set("shipping","failed");
  }
  return NextResponse.redirect(next,303);
}
