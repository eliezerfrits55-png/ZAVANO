import { randomBytes } from "node:crypto";

export function generateReferralCode() {
  return randomBytes(6).toString("hex").toUpperCase();
}