import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getCart,
  addToCart,
  clearCart,
  removeFromCart,
} from "../../src/store/cart";

vi.mock("../../src/data/books", () => ({
  books: [
    { id: 7, stock: 2 },
    { id: 10, stock: 5 },
    { id: 15, stock: 0 },
  ],
}));

describe("Cart store", () => {
  beforeEach(() => {
    clearCart();
  });

  describe("getCart", () => {
    it("should return an empty cart at the beginning", () => {
      expect(getCart()).toEqual([]);
    });
    it("should return a new array", () => {
      addToCart(7);

      const firstCart = getCart();
      const secondCart = getCart();

      expect(firstCart).toEqual(secondCart);
      expect(firstCart).not.toBe(secondCart);
    });
    it("should not allow modifying the original cart array", () => {
      addToCart(7);

      const cartCopy = getCart();

      cartCopy.push({ bookId: 10, quantity: 1 });

      expect(getCart()).toEqual([{ bookId: 7, quantity: 1 }]);
    });
    it("should not allow modifying the original cart items", () => {
      addToCart(7);

      const cartCopy = getCart();

      cartCopy[0]!.quantity = 100;

      expect(getCart()).toEqual([{ bookId: 7, quantity: 1 }]);
    });
  });
  describe("addToCart", () => {
    it("should add the book with id 7", () => {
      expect(addToCart(7)).toBe(true);
      expect(getCart()).toEqual([{ bookId: 7, quantity: 1 }]);
    });
    it("should change the quantity if already in the cart", () => {
      addToCart(7);
      addToCart(7);

      expect(getCart()).toEqual([{ bookId: 7, quantity: 2 }]);
    });
    it("should add multiple books", () => {
      addToCart(7);
      addToCart(10);

      expect(getCart()).toEqual([
        { bookId: 7, quantity: 1 },
        { bookId: 10, quantity: 1 },
      ]);
    });
    it("should not add a nonexistent book", () => {
      expect(addToCart(790392)).toBe(false);
      expect(getCart()).toEqual([]);
    });
    it("should not add more than we have", () => {
      expect(addToCart(7)).toBe(true);
      expect(addToCart(7)).toBe(true);
      expect(addToCart(7)).toBe(false);

      expect(getCart()).toEqual([{ bookId: 7, quantity: 2 }]);
    });
    it("should return false if the book is out of stock", () => {
      expect(addToCart(15)).toBe(false);
      expect(getCart()).toEqual([]);
    });
  });
  describe("removeFromCart", () => {
    it("should delete the existing book", () => {
      expect(addToCart(7)).toBe(true);

      expect(removeFromCart(7)).toBe(true);

      expect(getCart()).toEqual([]);
    });
    it("should delete the existing book with quantity 2", () => {
      expect(addToCart(7)).toBe(true);
      expect(addToCart(7)).toBe(true);

      expect(removeFromCart(7)).toBe(true);

      expect(getCart()).toEqual([]);
    });
    it("should delete only the selected book", () => {
      expect(addToCart(7)).toBe(true);
      expect(addToCart(10)).toBe(true);

      expect(removeFromCart(7)).toBe(true);

      expect(getCart()).toEqual([{ bookId: 10, quantity: 1 }]);
    });
    it("should return false if the book is not existent", () => {
      expect(addToCart(7)).toBe(true);

      expect(removeFromCart(10)).toBe(false);

      expect(getCart()).toEqual([{ bookId: 7, quantity: 1 }]);
    });
    it("should return false if the cart is empty", () => {
      expect(removeFromCart(7)).toBe(false);

      expect(getCart()).toEqual([]);
    });
  });
  describe("clearCart", () => {
    it("should clear the cart", () => {
      addToCart(7);
      addToCart(7);

      expect(getCart()).toEqual([{ bookId: 7, quantity: 2 }]);

      clearCart();

      expect(getCart()).toEqual([]);
    });
  });
});
