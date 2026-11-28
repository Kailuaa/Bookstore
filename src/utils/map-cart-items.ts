import type IBook from "../types/book";
import type ICartItem from "../types/cart-item";
import type ICartItemDetails from "../types/cart-item-details";

export default function mapCartItems(
  cart: ICartItem[],
  books: IBook[],
): ICartItemDetails[] {
  return cart.flatMap((el) => {
    const book = books.find((item) => item.id === el.bookId);
    const quantity = el.quantity;

    if (!book || quantity <= 0) return [];

    return { book, quantity };
  });
}
