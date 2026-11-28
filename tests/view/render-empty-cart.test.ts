import { describe, it, expect, vi, beforeEach } from "vitest";
import renderEmptyCart from "../../src/view/components/render-empty-cart";
import navigate from "../../src/router/navigate";

vi.mock("../../src/router/navigate", () => ({
  default: vi.fn(),
}));

describe("renderEmptyCart", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should create a div element", () => {
    const cart = renderEmptyCart();

    expect(cart.tagName).toBe("DIV");
  });

  it("should contain the section title", () => {
    const cart = renderEmptyCart();
    const title = cart.querySelector("h2")!;

    expect(title.textContent).toBe("Your cart is empty");
  });

  it("should contain the section description", () => {
    const cart = renderEmptyCart();
    const text = cart.querySelector("p")!;

    expect(text.textContent).toBe("Discover your next favorite book");
  });

  it("should contain the catalog link text", () => {
    const cart = renderEmptyCart();
    const link = cart.querySelector(".empty-cart__link")!;

    expect(link.textContent).toBe("Browse catalog");
  });

  it("should contain the link href /catalog", () => {
    const cart = renderEmptyCart();
    const link = cart.querySelector(".empty-cart__link")!;

    expect(link.getAttribute("href")).toBe("/catalog");
  });

  it("should navigate to /catalog", () => {
    const cart = renderEmptyCart();
    const link = cart.querySelector(".empty-cart__link")!;

    link.dispatchEvent(
      new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        button: 0,
      }),
    );

    expect(navigate).toHaveBeenCalledExactlyOnceWith("/catalog");
  });

  it("should not trigger SPA navigation on Cmd + click", () => {
    const cart = renderEmptyCart();
    const link = cart.querySelector(".empty-cart__link")!;

    link.dispatchEvent(
      new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        button: 0,
        metaKey: true,
      }),
    );

    expect(navigate).not.toHaveBeenCalled();
  });
});
