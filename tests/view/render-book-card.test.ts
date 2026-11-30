import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import renderBookCard from "../../src/view/utils/render-book-card";
import { addToCart } from "../../src/store/cart";
import updateCartCount from "../../src/view/utils/update-cart-count";
import type IBook from "../../src/types/book";

vi.mock("../../src/store/cart", () => ({
  addToCart: vi.fn(),
}));

vi.mock("../../src/view/utils/update-cart-count", () => ({
  default: vi.fn(),
}));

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

describe("renderBookCard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should call addToCart with the correct book id", () => {
    vi.mocked(addToCart).mockReturnValue(true);

    const card = renderBookCard(book);
    const button = card.querySelector<HTMLButtonElement>(".book-card__button")!;

    button.click();

    expect(addToCart).toHaveBeenCalledTimes(1);
    expect(addToCart).toHaveBeenCalledWith(book.id);
  });

  it("should update the cart count after successful addition", () => {
    vi.mocked(addToCart).mockReturnValue(true);

    const card = renderBookCard(book);
    const button = card.querySelector<HTMLButtonElement>(".book-card__button")!;

    button.click();

    expect(updateCartCount).toHaveBeenCalledTimes(1);
    expect(window.alert).not.toHaveBeenCalled();
  });

  it("should show an alert and not update the cart count if addition fails", () => {
    vi.mocked(addToCart).mockReturnValue(false);

    const card = renderBookCard(book);
    const button = card.querySelector<HTMLButtonElement>(".book-card__button")!;

    button.click();

    expect(window.alert).toHaveBeenCalledTimes(1);
    expect(updateCartCount).not.toHaveBeenCalled();
  });
});
