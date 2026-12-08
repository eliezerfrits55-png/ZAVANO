import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("../models/Product", () => ({
  default: {
    findOneAndUpdate: vi.fn(),
    updateOne: vi.fn(),
  },
}));

import Product from "../models/Product";
import {
  InvalidCartError,
  normalizeCartItems,
  reserveProductStock,
  StockUnavailableError,
} from "../lib/orderInventory";

afterEach(() => {
  vi.clearAllMocks();
});

describe("order inventory", () => {
  it("validates quantities and combines duplicate product lines", () => {
    expect(
      normalizeCartItems([
        { id: "0123456789abcdef01234567", quantite: 2 },
        { id: "0123456789ABCDEF01234567", quantite: 3 },
      ])
    ).toEqual([{ id: "0123456789abcdef01234567", quantite: 5 }]);

    expect(() => normalizeCartItems([])).toThrow(InvalidCartError);
    expect(() =>
      normalizeCartItems([{ id: "0123456789abcdef01234567", quantite: 0 }])
    ).toThrow(InvalidCartError);
    expect(() =>
      normalizeCartItems([{ id: "invalid", quantite: 1 }])
    ).toThrow(InvalidCartError);
  });

  it("atomically reserves the requested stock and can release it", async () => {
    const id = "0123456789abcdef01234567";
    Product.findOneAndUpdate.mockResolvedValue({
      _id: id,
      vendeurId: "vendeur-1",
      nom: "Chaussures",
      prix: 12000,
    });
    Product.updateOne.mockResolvedValue({ matchedCount: 1 });

    const reservation = await reserveProductStock([{ id, quantite: 2 }]);

    expect(Product.findOneAndUpdate).toHaveBeenCalledWith(
      { _id: id, stock: { $gte: 2 } },
      { $inc: { stock: -2 } },
      { new: true, runValidators: true }
    );
    expect(reservation.orderItems).toEqual([
      {
        produitId: id,
        vendeurId: "vendeur-1",
        nom: "Chaussures",
        prix: 12000,
        quantite: 2,
      },
    ]);

    await reservation.release();
    expect(Product.updateOne).toHaveBeenCalledWith(
      { _id: id },
      { $inc: { stock: 2 } }
    );
  });

  it("restores earlier reservations when a later item is unavailable", async () => {
    const firstId = "0123456789abcdef01234567";
    const secondId = "1123456789abcdef01234567";
    Product.findOneAndUpdate
      .mockResolvedValueOnce({
        _id: firstId,
        vendeurId: "vendeur-1",
        nom: "Produit 1",
        prix: 1000,
      })
      .mockResolvedValueOnce(null);
    Product.updateOne.mockResolvedValue({ matchedCount: 1 });

    await expect(
      reserveProductStock([
        { id: firstId, quantite: 1 },
        { id: secondId, quantite: 1 },
      ])
    ).rejects.toThrow(StockUnavailableError);

    expect(Product.updateOne).toHaveBeenCalledWith(
      { _id: firstId },
      { $inc: { stock: 1 } }
    );
  });
});
