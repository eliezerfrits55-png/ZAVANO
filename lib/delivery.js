import crypto from "crypto";

export function createDeliveryCode() {
  return `ZV-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
}

export function hashDeliveryCode(code) {
  return crypto.createHash("sha256").update(String(code).trim().toUpperCase()).digest("hex");
}

export function deliveryCodeMatches(code, expectedHash) {
  if (!code || !expectedHash) return false;
  const actual = Buffer.from(hashDeliveryCode(code), "hex");
  const expected = Buffer.from(expectedHash, "hex");
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
}

export function getDeliverySlot(from = new Date()) {
  const deliveryDate = new Date(from);
  deliveryDate.setDate(deliveryDate.getDate() + 2);
  deliveryDate.setHours(0, 0, 0, 0);
  return { deliveryDate, deliveryTime: "09:00 - 18:00" };
}
