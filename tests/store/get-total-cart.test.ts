import { describe, it, expect, vi, beforeEach } from "vitest";
import { getCart } from "../../src/store/cart";
import { getCartTotal } from "../../src/store/get-cart-total";

vi.mock("../../src/data/books", () => ({
  books: [
    { id: 7, price: 10 },
    { id: 10, price: 20 },
    { id: 15, price: 40 },
    { id: 20, price: 19.99 },
  ],
}));

vi.mock("../../src/store/cart", () => ({
  getCart: vi.fn(),
}));

describe("getCartTotal", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });
  it("should return 0 if the cart is empty", () => {
    vi.mocked(getCart).mockReturnValue([]);

    expect(getCartTotal()).toBe(0);
  });
  it("should calculate the total of 1 book", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 1 }]);

    expect(getCartTotal()).toBe(10);
  });
  it("should calculate the total for multiple copies of one book", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 2 }]);

    expect(getCartTotal()).toBe(20);
  });
  it("should calculate the total for fractional prices", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 20, quantity: 3 }]);

    expect(getCartTotal()).toBeCloseTo(59.97, 2);
  });
  it("should calculate the total of all books", () => {
    vi.mocked(getCart).mockReturnValue([
      { bookId: 7, quantity: 1 },
      { bookId: 10, quantity: 1 },
    ]);

    expect(getCartTotal()).toBe(30);
  });
  it("should calculate the total of all books with different quantity", () => {
    vi.mocked(getCart).mockReturnValue([
      { bookId: 7, quantity: 1 },
      { bookId: 10, quantity: 2 },
    ]);

    expect(getCartTotal()).toBe(50);
  });
  it("should return 0 for a nonexistent book", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 99999, quantity: 1 }]);

    expect(getCartTotal()).toBe(0);
  });
  it("should ignore a nonexistent book", () => {
    vi.mocked(getCart).mockReturnValue([
      { bookId: 7, quantity: 1 },
      { bookId: 99999, quantity: 1 },
    ]);

    expect(getCartTotal()).toBe(10);
  });
  it("should continue calculating after a nonexistent book", () => {
    vi.mocked(getCart).mockReturnValue([
      { bookId: 7, quantity: 1 },
      { bookId: 99999, quantity: 1 },
      { bookId: 10, quantity: 1 },
    ]);

    expect(getCartTotal()).toBe(30);
  });
});
