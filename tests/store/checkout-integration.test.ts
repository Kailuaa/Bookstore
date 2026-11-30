import { describe, it, expect, vi, beforeEach } from "vitest";
import checkout from "../../src/store/checkout";
import { books } from "../../src/data/books";
import { addToCart, getCart, clearCart } from "../../src/store/cart";

vi.mock("../../src/data/books", () => ({
  books: [
    { id: 7, stock: 5 },
    { id: 10, stock: 3 },
  ],
}));

describe("checkout integration", () => {
  beforeEach(() => {
    localStorage.clear();
    clearCart();

    books[0].stock = 5;
    books[1].stock = 3;
  });

  it("should clear cart and localStorage after successful checkout", () => {
    addToCart(7);
    addToCart(7);
    addToCart(10);

    expect(checkout()).toBe(true);

    expect(getCart()).toEqual([]);
    expect(localStorage.getItem("cart")).toBe("[]");

    expect(books[0].stock).toBe(3);
    expect(books[1].stock).toBe(2);
  });

  it("should preserve cart and localStorage if checkout fails", () => {
    addToCart(7);
    addToCart(10);

    books[1].stock = 0;

    const previousCart = getCart();
    const previousStorage = localStorage.getItem("cart");

    expect(checkout()).toBe(false);

    expect(getCart()).toEqual(previousCart);
    expect(localStorage.getItem("cart")).toBe(previousStorage);

    expect(books[0].stock).toBe(5);
    expect(books[1].stock).toBe(0);
  });

  it("should prevent repeated checkout of the same cart", () => {
    addToCart(7);

    expect(checkout()).toBe(true);
    expect(checkout()).toBe(false);

    expect(books[0].stock).toBe(4);
  });

  it("should respect updated stock when adding books after checkout", () => {
    addToCart(10);
    addToCart(10);
    addToCart(10);

    expect(checkout()).toBe(true);
    expect(books[1].stock).toBe(0);

    expect(addToCart(10)).toBe(false);
    expect(getCart()).toEqual([]);
  });
});
