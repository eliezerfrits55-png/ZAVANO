import Product from "../models/Product";

export class InvalidCartError extends Error {}

export class StockUnavailableError extends Error {
  constructor() {
    super("Un produit n'est plus disponible dans la quantité demandée.");
  }
}

export function normalizeCartItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new InvalidCartError("Le panier doit contenir au moins un produit.");
  }

  const quantities = new Map();
  for (const item of items) {
    if (
      typeof item?.id !== "string" ||
      !/^[a-f\d]{24}$/i.test(item.id) ||
      !Number.isSafeInteger(item.quantite) ||
      item.quantite <= 0
    ) {
      throw new InvalidCartError("Le panier contient un produit ou une quantité invalide.");
    }

    const id = item.id.toLowerCase();
    const quantity = (quantities.get(id) || 0) + item.quantite;
    if (!Number.isSafeInteger(quantity)) {
      throw new InvalidCartError("La quantité demandée est invalide.");
    }
    quantities.set(id, quantity);
  }

  return [...quantities].map(([id, quantite]) => ({ id, quantite }));
}

async function restoreStock(reservations) {
  const errors = [];
  for (const { id, quantite } of reservations) {
    try {
      const result = await Product.updateOne(
        { _id: id },
        { $inc: { stock: quantite } }
      );
      if (result.matchedCount !== 1) {
        errors.push(new Error(`Impossible de restaurer le stock du produit ${id}.`));
      }
    } catch (error) {
      errors.push(error);
    }
  }

  if (errors.length) {
    throw new AggregateError(errors, "La restauration du stock a échoué.");
  }
}

export async function reserveProductStock(items) {
  const reservations = [];
  const orderItems = [];

  try {
    for (const item of items) {
      const product = await Product.findOneAndUpdate(
        { _id: item.id, stock: { $gte: item.quantite } },
        { $inc: { stock: -item.quantite } },
        { new: true, runValidators: true }
      );

      if (!product) {
        throw new StockUnavailableError();
      }

      reservations.push(item);
      orderItems.push({
        produitId: product._id,
        vendeurId: product.vendeurId,
        nom: product.nom,
        prix: product.prix,
        quantite: item.quantite,
      });
    }
  } catch (error) {
    try {
      await restoreStock(reservations);
    } catch (restoreError) {
      throw new AggregateError(
        [error, restoreError],
        "La réservation a échoué et le stock n'a pas pu être entièrement restauré."
      );
    }
    throw error;
  }

  let released = false;
  return {
    orderItems,
    async release() {
      if (released) return;
      released = true;
      await restoreStock(reservations);
    },
  };
}
