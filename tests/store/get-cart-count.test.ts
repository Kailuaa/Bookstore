import { describe, it, expect, vi, beforeEach } from "vitest";
import { getCart } from "../../src/store/cart";
import { getCartCount } from "../../src/store/get-cart-count";

vi.mock("../../src/store/cart", () => ({
  getCart: vi.fn(),
}));

describe("getCartCount", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });
  it("should return 0 if the cart is empty", () => {
    vi.mocked(getCart).mockReturnValue([]);

    expect(getCartCount()).toBe(0);
  });
  it("should return 1 if one book in the cart", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 1 }]);

    expect(getCartCount()).toBe(1);
  });
  it("should return the quantity of the book in the cart", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 3 }]);

    expect(getCartCount()).toBe(3);
  });
  it("should count the quantity of all books in the cart", () => {
    vi.mocked(getCart).mockReturnValue([
      { bookId: 7, quantity: 1 },
      { bookId: 10, quantity: 1 },
    ]);

    expect(getCartCount()).toBe(2);
  });
  it("should count different quantity of all books in the cart", () => {
    vi.mocked(getCart).mockReturnValue([
      { bookId: 7, quantity: 2 },
      { bookId: 10, quantity: 3 },
    ]);

    expect(getCartCount()).toBe(5);
  });
});
