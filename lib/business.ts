import "server-only";

// Server-only configuration. Enter approved public seller details in the host's
// environment settings, never in this public source repository.
export const business = {
  brand: "UNCY.PDF",
  name: process.env.SHOP_BUSINESS_NAME?.trim() || "UNCY.PDF",
  representative: process.env.SHOP_BUSINESS_REPRESENTATIVE?.trim() || "공개 전 확인",
  registration: process.env.SHOP_BUSINESS_REGISTRATION?.trim() || "공개 전 확인",
  address: process.env.SHOP_BUSINESS_ADDRESS?.trim() || "공개 전 확인",
  email: process.env.SHOP_BUSINESS_EMAIL?.trim() || "info@uncypdf.com",
  telephone: process.env.SHOP_BUSINESS_TELEPHONE?.trim() || "",
  mailOrderRegistration: process.env.SHOP_MAIL_ORDER_REGISTRATION?.trim() || "",
};
