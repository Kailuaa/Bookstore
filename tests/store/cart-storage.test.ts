import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { saveCart, loadCart } from "../../src/store/cart-storage";

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("saveCart", () => {
  it("should save cart to localStorage", () => {
    const cart = [{ bookId: 7, quantity: 2 }];

    saveCart(cart);

    expect(localStorage.getItem("cart")).toBe(JSON.stringify(cart));
  });

  it("should save an empty cart", () => {
    saveCart([]);

    expect(localStorage.getItem("cart")).toBe("[]");
  });

  it("should save multiple cart items", () => {
    const cart = [
      { bookId: 7, quantity: 2 },
      { bookId: 10, quantity: 3 },
    ];

    saveCart(cart);

    expect(localStorage.getItem("cart")).toBe(JSON.stringify(cart));
  });

  it("should overwrite previously saved cart", () => {
    saveCart([{ bookId: 7, quantity: 2 }]);
    saveCart([{ bookId: 10, quantity: 1 }]);

    expect(localStorage.getItem("cart")).toBe(
      JSON.stringify([{ bookId: 10, quantity: 1 }]),
    );
  });

  it("should not throw if localStorage is unavailable", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    vi.spyOn(console, "warn").mockImplementation(() => {});

    expect(() => saveCart([{ bookId: 7, quantity: 1 }])).not.toThrow();
  });
});

describe("loadCart", () => {
  it("should return an empty cart if no data exists", () => {
    expect(loadCart()).toEqual([]);
  });

  it("should restore a saved cart", () => {
    const cart = [{ bookId: 7, quantity: 2 }];

    localStorage.setItem("cart", JSON.stringify(cart));

    expect(loadCart()).toEqual(cart);
  });

  it("should restore multiple cart items", () => {
    const cart = [
      { bookId: 7, quantity: 2 },
      { bookId: 10, quantity: 3 },
    ];

    localStorage.setItem("cart", JSON.stringify(cart));

    expect(loadCart()).toEqual(cart);
  });

  it("should restore an empty cart", () => {
    localStorage.setItem("cart", "[]");

    expect(loadCart()).toEqual([]);
  });

  it("should return an empty cart for invalid JSON", () => {
    localStorage.setItem("cart", "invalid JSON");

    expect(loadCart()).toEqual([]);
  });

  it.each([
    ["object", "{}"],
    ["null", "null"],
    ["number", "123"],
    ["string", '"hello"'],
    ["boolean", "true"],
    ["array of numbers", "[1, 2, 3]"],
    ["null item", "[null]"],
    ["empty object", "[{}]"],
    ["missing bookId", '[{"quantity":2}]'],
    ["missing quantity", '[{"bookId":7}]'],
    ["string bookId", '[{"bookId":"7","quantity":2}]'],
    ["fractional bookId", '[{"bookId":7.5,"quantity":2}]'],
    ["zero quantity", '[{"bookId":7,"quantity":0}]'],
    ["negative quantity", '[{"bookId":7,"quantity":-2}]'],
    ["fractional quantity", '[{"bookId":7,"quantity":1.5}]'],
    ["string quantity", '[{"bookId":7,"quantity":"2"}]'],
    ["mixed valid and invalid items", '[{"bookId":7,"quantity":2},null]'],
  ])("should reject invalid cart data: %s", (_, value) => {
    localStorage.setItem("cart", value);

    expect(loadCart()).toEqual([]);
  });

  it("should return an empty cart if localStorage is unavailable", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    expect(loadCart()).toEqual([]);
  });
});
