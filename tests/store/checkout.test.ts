import { describe, it, expect, vi, beforeEach } from "vitest";
import checkout from "../../src/store/checkout";
import { books } from "../../src/data/books";
import { getCart, clearCart } from "../../src/store/cart";

vi.mock("../../src/data/books", () => ({
  books: [
    { id: 7, stock: 5 },
    { id: 10, stock: 3 },
    { id: 15, stock: 0 },
  ],
}));

vi.mock("../../src/store/cart", () => ({
  getCart: vi.fn(),
  clearCart: vi.fn(),
}));

describe("checkout", () => {
  beforeEach(() => {
    vi.resetAllMocks();

    books[0].stock = 5;
    books[1].stock = 3;
    books[2].stock = 0;

    vi.mocked(getCart).mockReturnValue([]);
  });

  it("should return false if the cart is empty", () => {
    expect(checkout()).toBe(false);
    expect(clearCart).not.toHaveBeenCalled();
  });

  it("should successfully purchase one book", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 1 }]);

    expect(checkout()).toBe(true);
    expect(books[0].stock).toBe(4);
  });

  it("should reduce stock by purchased quantity", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 3 }]);

    expect(checkout()).toBe(true);
    expect(books[0].stock).toBe(2);
  });

  it("should successfully purchase multiple different books", () => {
    vi.mocked(getCart).mockReturnValue([
      { bookId: 7, quantity: 2 },
      { bookId: 10, quantity: 1 },
    ]);

    expect(checkout()).toBe(true);
    expect(books[0].stock).toBe(3);
    expect(books[1].stock).toBe(2);
  });

  it("should allow purchasing all available copies", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 5 }]);

    expect(checkout()).toBe(true);
    expect(books[0].stock).toBe(0);
  });

  it("should return false if the book does not exist", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 999, quantity: 1 }]);

    expect(checkout()).toBe(false);
    expect(clearCart).not.toHaveBeenCalled();
  });

  it("should return false if stock is insufficient", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 6 }]);

    expect(checkout()).toBe(false);
    expect(books[0].stock).toBe(5);
    expect(clearCart).not.toHaveBeenCalled();
  });

  it("should return false if the book is out of stock", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 15, quantity: 1 }]);

    expect(checkout()).toBe(false);
    expect(books[2].stock).toBe(0);
    expect(clearCart).not.toHaveBeenCalled();
  });

  it.each([0, -1, 1.5, NaN, Infinity])(
    "should reject invalid quantity: %s",
    (quantity) => {
      vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity }]);

      expect(checkout()).toBe(false);
      expect(books[0].stock).toBe(5);
      expect(clearCart).not.toHaveBeenCalled();
    },
  );

  it("should reject duplicate book IDs", () => {
    vi.mocked(getCart).mockReturnValue([
      { bookId: 7, quantity: 3 },
      { bookId: 7, quantity: 3 },
    ]);

    expect(checkout()).toBe(false);
    expect(books[0].stock).toBe(5);
    expect(clearCart).not.toHaveBeenCalled();
  });

  it("should clear the cart after successful checkout", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 2 }]);

    expect(checkout()).toBe(true);
    expect(clearCart).toHaveBeenCalledTimes(1);
  });

  it("should not modify stock if one of the books is unavailable", () => {
    vi.mocked(getCart).mockReturnValue([
      { bookId: 7, quantity: 2 },
      { bookId: 10, quantity: 4 },
    ]);

    expect(checkout()).toBe(false);
    expect(books[0].stock).toBe(5);
    expect(books[1].stock).toBe(3);
    expect(clearCart).not.toHaveBeenCalled();
  });

  it("should not modify stock of books that were not purchased", () => {
    vi.mocked(getCart).mockReturnValue([{ bookId: 7, quantity: 2 }]);

    expect(checkout()).toBe(true);
    expect(books[0].stock).toBe(3);
    expect(books[1].stock).toBe(3);
    expect(books[2].stock).toBe(0);
  });
});
