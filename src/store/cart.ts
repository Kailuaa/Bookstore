import { books } from "../data/books";
import type ICartItem from "../types/cart-item";
import { saveCart, loadCart } from "./cart-storage";

let cart: ICartItem[] = loadCart();

export function getCart(): ICartItem[] {
  return cart.map((item) => ({ ...item }));
}

export function addToCart(bookId: number): boolean {
  const book = books.find((el) => el.id === bookId);

  if (!book) return false;

  const existingItem = cart.find((el) => el.bookId === bookId);
  const quantity = existingItem?.quantity ?? 0;

  if (quantity >= book.stock) return false;

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ bookId: bookId, quantity: 1 });
  }

  saveCart(cart);
  return true;
}

export function removeFromCart(bookId: number): boolean {
  const newCart = cart.filter((el) => el.bookId !== bookId);

  if (newCart.length === cart.length) return false;

  cart = newCart;

  saveCart(cart);
  return true;
}

export function clearCart(): void {
  cart = [];
  saveCart(cart);
}
