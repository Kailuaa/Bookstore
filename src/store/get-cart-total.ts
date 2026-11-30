import { books } from "../data/books";
import { getCart } from "./cart";

export default function getCartTotal(): number {
  const cart = getCart();

  return cart.reduce((acc, el) => {
    const book = books.find((item) => item.id === el.bookId);
    return book ? acc + book.price * el.quantity : acc;
  }, 0);
}
