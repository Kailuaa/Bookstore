import type ICartItem from "../types/cart-item";

export function saveCart(cart: ICartItem[]): void {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch (error) {
    console.warn("Unable to save cart:", error);
  }
}

export function loadCart(): ICartItem[] {
  try {
    const cart = localStorage.getItem("cart");
    if (!cart) return [];

    const parsed: unknown = JSON.parse(cart);

    if (!Array.isArray(parsed)) return [];

    const isValid = parsed.every((el) => {
      return (
        typeof el === "object" &&
        el !== null &&
        Number.isInteger(el.bookId) &&
        Number.isInteger(el.quantity) &&
        el.quantity > 0
      );
    });

    return isValid ? parsed : [];
  } catch {
    return [];
  }
}
