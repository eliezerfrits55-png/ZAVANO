import { describe, it, expect, beforeAll } from "vitest";

beforeAll(() => {
  process.env.JWT_SECRET = "test-secret-for-vitest";
});

describe("lib/auth (JWT)", () => {
  it("signe puis vérifie correctement un token", async () => {
    const { signToken, verifyToken } = await import("../lib/auth");
    const payload = { id: "abc123", nom: "Elie", email: "elie@test.cm", role: "vendeur" };

    const token = await signToken(payload);
    const decoded = await verifyToken(token);

    expect(decoded.id).toBe(payload.id);
    expect(decoded.role).toBe("vendeur");
  });

  it("rejette un token invalide", async () => {
    const { verifyToken } = await import("../lib/auth");
    const decoded = await verifyToken("token.invalide.xyz");
    expect(decoded).toBeNull();
  });

  it("limite les jetons de suivi à cinq minutes et à une commande", async () => {
    const { signSocketToken, verifyToken } = await import("../lib/auth");
    const payload = { id: "abc123", role: "client", orderId: "order123" };

    const token = await signSocketToken(payload);
    const decoded = await verifyToken(token);

    expect(decoded.orderId).toBe(payload.orderId);
    expect(decoded.role).toBe(payload.role);
    expect(decoded.exp - decoded.iat).toBe(300);
  });
});
