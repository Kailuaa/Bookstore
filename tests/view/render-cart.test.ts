import { describe, it, expect } from "vitest";
import renderCart from "../../src/view/pages/render-cart";
import IBook from "../../src/types/book";
import ICartItemDetails from "../../src/types/cart-item-details";

const book1: IBook = {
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

const cart: ICartItemDetails[] = [
  { book: book1, quantity: 2 },
  { book: book2, quantity: 1 },
];

describe("renderCart", () => {
  it("should create a section element", () => {
    const cart = renderCart([], 1, 12);

    expect(cart.tagName).toBe("SECTION");
  });

  it("should render the empty-cart", () => {
    const page = renderCart([], 0, 0);

    expect(page.querySelector(".empty-cart")).not.toBeNull();
    expect(page.querySelector(".cart-summary")).toBeNull();
  });
  it("should not contain the summary-cart", () => {
    const cart = renderCart([], 3, 44.97);
    const summary = cart.querySelector(".cart-summary")!;

    expect(summary).toBeNull();
  });
  it("should render the cart items", () => {
    const page = renderCart(cart, 3, 44.97);
    const items = page.querySelectorAll(".cart-item")!;

    expect(items.length).toBe(2);
  });
  it("should render the cart summary", () => {
    const page = renderCart(cart, 3, 44.97);

    expect(page.querySelector(".cart-summary")).not.toBeNull();
  });
  it("should display the total quantity", () => {
    const page = renderCart(cart, 3, 44.97);

    const quantity = page.querySelector(
      ".cart-summary__count .cart-summary__value",
    );

    expect(quantity?.textContent).toBe("3");
  });
  it("should display the total price", () => {
    const page = renderCart(cart, 3, 44.97);

    const total = page.querySelector(
      ".cart-summary__total .cart-summary__value",
    );

    expect(total?.textContent).toBe("$44.97");
  });
});
