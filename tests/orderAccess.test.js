import { describe, expect, it } from "vitest";
import { canAccessOrder } from "../lib/orderAccess";

const order = {
  clientId: "client-1",
  livreurId: "courier-1",
  items: [{ vendeurId: "seller-1" }],
};

describe("canAccessOrder", () => {
  it("allows the client, assigned courier, included seller, and admin", () => {
    expect(canAccessOrder({ id: "client-1", role: "client" }, order)).toBe(true);
    expect(canAccessOrder({ id: "courier-1", role: "livreur" }, order)).toBe(true);
    expect(canAccessOrder({ id: "seller-1", role: "vendeur" }, order)).toBe(true);
    expect(canAccessOrder({ id: "admin-1", role: "admin" }, order)).toBe(true);
  });

  it("denies unrelated users and sellers not included in the order", () => {
    expect(canAccessOrder({ id: "client-2", role: "client" }, order)).toBe(false);
    expect(canAccessOrder({ id: "seller-2", role: "vendeur" }, order)).toBe(false);
    expect(canAccessOrder({ id: "courier-2", role: "livreur" }, order)).toBe(false);
  });
});
