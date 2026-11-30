import { describe, it, expect } from "vitest";
import renderCartSummary from "../../src/view/components/render-cart-summary";

describe("renderCartSummary", () => {
  it("should create an aside element", () => {
    const cartSummary = renderCartSummary(1, 12);

    expect(cartSummary.tagName).toBe("ASIDE");
  });

  it("should contain the section title", () => {
    const cartSummary = renderCartSummary(1, 12);
    const title = cartSummary.querySelector("h2")!;

    expect(title.textContent).toBe("Order Summary");
  });

  it("should contain the quantity", () => {
    const cartSummary = renderCartSummary(3, 12);

    const quantity = cartSummary.querySelector(
      ".cart-summary__count .cart-summary__value",
    )!;

    expect(quantity.textContent).toBe("3");
  });

  it("should format the integer total price", () => {
    const cartSummary = renderCartSummary(1, 12);

    const total = cartSummary.querySelector(
      ".cart-summary__total .cart-summary__value",
    )!;

    expect(total.textContent).toBe("$12.00");
  });

  it("should format the decimal total price", () => {
    const cartSummary = renderCartSummary(1, 12.5);

    const total = cartSummary.querySelector(
      ".cart-summary__total .cart-summary__value",
    )!;

    expect(total.textContent).toBe("$12.50");
  });

  it("should display the total price with two decimal places", () => {
    const cartSummary = renderCartSummary(3, 44.97);

    const total = cartSummary.querySelector(
      ".cart-summary__total .cart-summary__value",
    )!;

    expect(total.textContent).toBe("$44.97");
  });

  it("should have the checkout button", () => {
    const cartSummary = renderCartSummary(1, 12);

    const checkoutButton = cartSummary.querySelector(
      ".cart-summary__checkout",
    )!;

    expect(checkoutButton.tagName).toBe("BUTTON");
    expect(checkoutButton.textContent).toBe("Proceed to checkout");
    expect(checkoutButton.getAttribute("type")).toBe("button");
  });
});
