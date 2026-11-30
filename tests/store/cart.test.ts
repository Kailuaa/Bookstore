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
  describe("cart persistence", () => {
    it("should save cart after adding a book", () => {
      addToCart(7);

      expect(localStorage.getItem("cart")).toBe(
        JSON.stringify([{ bookId: 7, quantity: 1 }]),
      );
    });

    it("should save updated quantity after adding the same book", () => {
      addToCart(7);
      addToCart(7);

      expect(localStorage.getItem("cart")).toBe(
        JSON.stringify([{ bookId: 7, quantity: 2 }]),
      );
    });

    it("should save multiple books", () => {
      addToCart(7);
      addToCart(10);

      expect(localStorage.getItem("cart")).toBe(
        JSON.stringify([
          { bookId: 7, quantity: 1 },
          { bookId: 10, quantity: 1 },
        ]),
      );
    });

    it("should not save cart if the book does not exist", () => {
      const previousCart = localStorage.getItem("cart");

      expect(addToCart(999)).toBe(false);

      expect(localStorage.getItem("cart")).toBe(previousCart);
    });

    it("should not change saved cart if the book is out of stock", () => {
      const previousCart = localStorage.getItem("cart");

      expect(addToCart(15)).toBe(false);

      expect(localStorage.getItem("cart")).toBe(previousCart);
    });

    it("should not change saved cart if stock limit is reached", () => {
      addToCart(7);
      addToCart(7);

      const previousCart = localStorage.getItem("cart");

      expect(addToCart(7)).toBe(false);

      expect(localStorage.getItem("cart")).toBe(previousCart);
    });

    it("should save cart after removing a book", () => {
      addToCart(7);
      addToCart(10);

      removeFromCart(7);

      expect(localStorage.getItem("cart")).toBe(
        JSON.stringify([{ bookId: 10, quantity: 1 }]),
      );
    });

    it("should save an empty cart after removing the last book", () => {
      addToCart(7);

      removeFromCart(7);

      expect(localStorage.getItem("cart")).toBe("[]");
    });

    it("should not change saved cart if the removed book is absent", () => {
      addToCart(7);

      const previousCart = localStorage.getItem("cart");

      expect(removeFromCart(10)).toBe(false);

      expect(localStorage.getItem("cart")).toBe(previousCart);
    });

    it("should save an empty cart after clearing", () => {
      addToCart(7);
      addToCart(10);

      clearCart();

      expect(localStorage.getItem("cart")).toBe("[]");
    });
  });
  describe("cart initialization", () => {
    it("should restore saved cart when the module is initialized", async () => {
      const savedCart = [
        { bookId: 7, quantity: 2 },
        { bookId: 10, quantity: 1 },
      ];

      localStorage.setItem("cart", JSON.stringify(savedCart));

      vi.resetModules();

      const { getCart: getRestoredCart } = await import("../../src/store/cart");

      expect(getRestoredCart()).toEqual(savedCart);
    });

    it("should initialize an empty cart if stored data is invalid", async () => {
      localStorage.setItem("cart", "invalid JSON");

      vi.resetModules();

      const { getCart: getRestoredCart } = await import("../../src/store/cart");

      expect(getRestoredCart()).toEqual([]);
    });
  });
});
