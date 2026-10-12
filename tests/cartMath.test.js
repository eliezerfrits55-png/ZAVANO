import { describe, it, expect } from "vitest";
import { calculerCount, calculerTotal } from "../lib/cartMath";

describe("cartMath", () => {
  const items = [
    { id: "1", prix: 25000, quantite: 2 },
    { id: "2", prix: 10000, quantite: 1 },
  ];

  it("calcule le nombre total d'articles", () => {
    expect(calculerCount(items)).toBe(3);
  });

  it("calcule le total en FCFA", () => {
    expect(calculerTotal(items)).toBe(60000);
  });

  it("retourne 0 pour un panier vide", () => {
    expect(calculerCount([])).toBe(0);
    expect(calculerTotal([])).toBe(0);
  });
});
