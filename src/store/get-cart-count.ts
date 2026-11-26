import { getCart } from "./cart";

export function getCartCount(): number {
  const cart = getCart();

  return cart.reduce((acc, el) => acc + el.quantity, 0);
}
