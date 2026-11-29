import { removeFromCart } from "../../src/store/cart";
import updateCartCount from "../../src/view/utils/update-cart-count";
import renderPage from "../../src/view/utils/render-page";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import renderCartItem from "../../src/view/components/render-cart-item";
import type IBook from "../../src/types/book";

const book: IBook = {
  id: 1,
  name: "1984",
  author: "George Orwell",
  description:
    "A dystopian novel about surveillance, totalitarianism, and the struggle for individual freedom.",
  price: 14.99,
  rating: 4.8,
  stock: 12,
  image: "/images/1984.jpg",
  genre: "Dystopian",
};

vi.mock("../../src/store/cart", () => ({
  removeFromCart: vi.fn(),
}));

vi.mock("../../src/view/utils/update-cart-count", () => ({
  default: vi.fn(),
}));

vi.mock("../../src/view/utils/render-page", () => ({
  default: vi.fn(),
}));

describe("renderCartItem", () => {
  it("should create an article", () => {
    const article = renderCartItem(book, 1);

    expect(article.tagName).toBe("ARTICLE");
  });
  it("should contain the book name", () => {
    const article = renderCartItem(book, 1);
    const title = article.querySelector("h3")!;

    expect(title.textContent).toBe(book.name);
  });
  it("should contain the book author", () => {
    const article = renderCartItem(book, 1);
    const author = article.querySelector("p")!;

    expect(author.textContent).toBe(book.author);
  });
  it("should contain the book image", () => {
    const article = renderCartItem(book, 1);
    const image = article.querySelector("img")!;

    expect(image.getAttribute("src")).toBe(book.image);
  });
  it("should contain the book price", () => {
    const article = renderCartItem(book, 1);
    const infoPrice = article.querySelector(".cart-item__price")!;

    expect(infoPrice.textContent).toBe("$14.99");
  });
  it("should calculate the total price of the book price", () => {
    const article = renderCartItem(book, 3);
    const total = article.querySelector(".cart-item__total")!;

    expect(total.textContent).toBe("$44.97");
  });
  it("should contain the book quantity", () => {
    const article = renderCartItem(book, 2);
    const infoQuantity = article.querySelector(".cart-item__quantity")!;

    expect(infoQuantity.textContent).toBe("Quantity: 2");
  });
  it("should have the remove button", () => {
    const article = renderCartItem(book, 2);
    const removeButton = article.querySelector("button");

    expect(removeButton).not.toBeNull();
  });
  describe("renderCartItem remove button", () => {
    beforeEach(() => {
      vi.clearAllMocks();
      vi.spyOn(window, "alert").mockImplementation(() => {});
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("should call removeFromCart with the correct book id", () => {
      vi.mocked(removeFromCart).mockReturnValue(true);

      const item = renderCartItem(book, 2);
      const button =
        item.querySelector<HTMLButtonElement>(".cart-item__remove")!;

      button.click();

      expect(removeFromCart).toHaveBeenCalledTimes(1);
      expect(removeFromCart).toHaveBeenCalledWith(book.id);
    });

    it("should update the interface after successful removal", () => {
      vi.mocked(removeFromCart).mockReturnValue(true);

      const item = renderCartItem(book, 2);
      const button =
        item.querySelector<HTMLButtonElement>(".cart-item__remove")!;

      button.click();

      expect(updateCartCount).toHaveBeenCalledTimes(1);
      expect(renderPage).toHaveBeenCalledTimes(1);
      expect(window.alert).not.toHaveBeenCalled();
    });

    it("should show an alert and not update the interface if removal fails", () => {
      vi.mocked(removeFromCart).mockReturnValue(false);

      const item = renderCartItem(book, 2);
      const button =
        item.querySelector<HTMLButtonElement>(".cart-item__remove")!;

      button.click();

      expect(window.alert).toHaveBeenCalledTimes(1);
      expect(updateCartCount).not.toHaveBeenCalled();
      expect(renderPage).not.toHaveBeenCalled();
    });
  });
});
