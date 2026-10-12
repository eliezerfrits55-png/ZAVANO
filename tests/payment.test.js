import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("lib/payment", () => {
  it("keeps payment simulation disabled in production without merchant credentials", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("CINETPAY_API_KEY", "");
    vi.stubEnv("CINETPAY_SITE_ID", "");

    const { PAIEMENT_SIMULE, initierPaiement, verifierPaiement } = await import("../lib/payment");

    expect(PAIEMENT_SIMULE).toBe(false);
    await expect(initierPaiement({})).rejects.toThrow(/CINETPAY_API_KEY/);
    await expect(verifierPaiement("ZV-test")).rejects.toThrow(/CINETPAY_API_KEY/);
  });

  it("keeps simulation available outside production without merchant credentials", async () => {
    vi.stubEnv("NODE_ENV", "test");
    vi.stubEnv("CINETPAY_API_KEY", "");
    vi.stubEnv("CINETPAY_SITE_ID", "");

    const { PAIEMENT_SIMULE, initierPaiement } = await import("../lib/payment");

    expect(PAIEMENT_SIMULE).toBe(true);
    await expect(initierPaiement({ commandeId: "test" })).resolves.toMatchObject({
      simule: true,
      lienPaiement: null,
    });
  });
});
