// Synthetic contact values for preview orders only. No actual customer data.
export const TEST_CONTACT = {
  name: "테스트 구매자",
  phone: "010-0000-0000",
  email: "test@example.com",
  postalCode: "00000",
  address: "테스트 주소",
  addressDetail: "테스트 101호",
  memo: "테스트 배송 메모",
} as const;
export type TestContact = { [K in keyof typeof TEST_CONTACT]: string };

export function parseTestContact(input: unknown): TestContact | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  // Allow only recognizably synthetic samples and numbered variations, including an empty optional detail/memo.
  const check = (key: keyof TestContact, pattern: RegExp) => {
    const value = raw[key];
    return typeof value === "string" && value.length <= 100 && pattern.test(value.trim()) ? value.trim() : null;
  };
  const name = check("name", /^테스트 구매자(?: [0-9]{1,3})?$/);
  const phone = check("phone", /^010-?0000-?0000$/);
  const email = check("email", /^test[0-9]{0,3}@example\.(?:com|net|org)$/i);
  const postalCode = check("postalCode", /^00000$/);
  const address = check("address", /^테스트 주소(?: [0-9]{1,3})?$/);
  const addressDetail = check("addressDetail", /^(?:테스트 (?:상세 주소|[0-9]{1,4}호))?$/);
  const memo = check("memo", /^(?:테스트 배송 메모(?: [0-9]{1,3})?)?$/);
  if (name === null || phone === null || email === null || postalCode === null || address === null || addressDetail === null || memo === null) return null;
  return { name, phone: "010-0000-0000", email, postalCode, address, addressDetail, memo };
}
