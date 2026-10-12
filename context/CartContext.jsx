"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { calculerCount, calculerTotal } from "../lib/cartMath";

const CartContext = createContext(null);
const STORAGE_KEY = "zavano_panier";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  // Chargement initial depuis localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // localStorage indisponible ou corrompu : on repart d'un panier vide
    } finally {
      setHydrated(true);
    }
  }, []);

  // Sauvegarde à chaque changement (après hydratation, pour ne pas écraser
  // le panier stocké avec un tableau vide au premier rendu)
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // quota dépassé ou navigation privée : on ignore silencieusement
    }
  }, [items, hydrated]);

  function addToCart(product, quantite = 1) {
    setItems((prev) => {
      const existing = prev.find((it) => it.id === product.id);
      if (existing) {
        return prev.map((it) =>
          it.id === product.id ? { ...it, quantite: it.quantite + quantite } : it
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          nom: product.nom || product.name,
          prix: product.prix || product.price,
          image: product.image,
          quantite,
        },
      ];
    });
  }

  function removeFromCart(id) {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  function updateQuantity(id, quantite) {
    if (quantite < 1) return removeFromCart(id);
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, quantite } : it)));
  }

  function clearCart() {
    setItems([]);
  }

  const count = calculerCount(items);
  const total = calculerTotal(items);

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, count, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart doit être utilisé à l'intérieur de <CartProvider>");
  return ctx;
}
