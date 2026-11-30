import { books } from "../data/books";
import { getCart, clearCart } from "./cart";

export default function checkout(): boolean {
  const cart = getCart();

  if (cart.length === 0) return false;

  const isValid = cart.every((item) => {
    const book = books.find((el) => el.id === item.bookId);

    return (
      book !== undefined &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      book.stock >= item.quantity
    );
  });

  if (!isValid) return false;

  const uniqueIds = new Set(cart.map((item) => item.bookId));

  if (uniqueIds.size !== cart.length) return false;

  cart.forEach((item) => {
    const book = books.find((el) => el.id === item.bookId);

    if (book) {
      book.stock -= item.quantity;
    }
  });

  clearCart();

  return true;
}
