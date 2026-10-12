export function canAccessOrder(user, order) {
  const userId = String(user.id);

  return (
    user.role === "admin" ||
    String(order.clientId) === userId ||
    String(order.livreurId || "") === userId ||
    (user.role === "vendeur" &&
      order.items.some((item) => String(item.vendeurId) === userId))
  );
}
