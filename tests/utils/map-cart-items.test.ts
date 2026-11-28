import { describe, it, expect } from "vitest";
import mapCartItems from "../../src/utils/map-cart-items";
import type IBook from "../../src/types/book";

const book: IBook = {
  id: 7,
  name: "1984",
  author: "George Orwell",
  description: "A dystopian novel",
  price: 14.99,
  rating: 4.8,
  stock: 12,
  image: "/images/1984.jpg",
  genre: "Dystopian",
};
const book2: IBook = {
  id: 10,
  name: "Dune",
  author: "Frank Herbert",
  description: "A dystopian novel",
  price: 14.99,
  rating: 4.8,
  stock: 12,
  image: "/images/1984.jpg",
  genre: "Dystopian",
};

const books: IBook[] = [book, book2];

describe("mapCartItems", () => {
  it("should return [] if the cart is empty", () => {
    expect(mapCartItems([], books)).toEqual([]);
  });
  it("should return [] if the book doesn't exist", () => {
    expect(mapCartItems([{ bookId: 9999, quantity: 1 }], books)).toEqual([]);
  });
  it("should return [] if the catalog is empty", () => {
    expect(mapCartItems([{ bookId: 7, quantity: 1 }], [])).toEqual([]);
  });
  it("should skip items with non-positive quantity", () => {
    expect(mapCartItems([{ bookId: 7, quantity: 0 }], books)).toEqual([]);
    expect(mapCartItems([{ bookId: 7, quantity: -1 }], books)).toEqual([]);
  });
  it("should map a single cart item", () => {
    expect(mapCartItems([{ bookId: 7, quantity: 1 }], books)).toEqual([
      { book: book, quantity: 1 },
    ]);
  });
  it("should preserve the quantity of a cart item", () => {
    expect(mapCartItems([{ bookId: 7, quantity: 3 }], books)).toEqual([
      { book: book, quantity: 3 },
    ]);
  });
  it("should map different books", () => {
    expect(
      mapCartItems(
        [
          { bookId: 7, quantity: 1 },
          { bookId: 10, quantity: 1 },
        ],
        books,
      ),
    ).toEqual([
      { book: book, quantity: 1 },
      { book: book2, quantity: 1 },
    ]);
  });
  it("should skip missing books and preserve valid items", () => {
    expect(
      mapCartItems(
        [
          { bookId: 7, quantity: 1 },
          { bookId: 999, quantity: 1 },
          { bookId: 10, quantity: 1 },
        ],
        books,
      ),
    ).toEqual([
      { book: book, quantity: 1 },
      { book: book2, quantity: 1 },
    ]);
  });
  it("should preserve the order of cart items", () => {
    expect(
      mapCartItems(
        [
          { bookId: 10, quantity: 1 },
          { bookId: 7, quantity: 1 },
        ],
        books,
      ),
    ).toEqual([
      { book: book2, quantity: 1 },
      { book: book, quantity: 1 },
    ]);
  });
  it("should not mutate the input arrays", () => {
    const cart = [
      { bookId: 7, quantity: 1 },
      { bookId: 10, quantity: 1 },
    ];

    const cartBefore = structuredClone(cart);
    const booksBefore = structuredClone(books);

    mapCartItems(cart, books);

    expect(cart).toEqual(cartBefore);
    expect(books).toEqual(booksBefore);
  });
});
