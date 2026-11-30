import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import renderCartSummary from "../../src/view/components/render-cart-summary";
import checkout from "../../src/store/checkout";
import updateCartCount from "../../src/view/utils/update-cart-count";
import renderPage from "../../src/view/utils/render-page";

vi.mock("../../src/store/checkout", () => ({
  default: vi.fn(),
}));

vi.mock("../../src/view/utils/update-cart-count", () => ({
  default: vi.fn(),
}));

vi.mock("../../src/view/utils/render-page", () => ({
  default: vi.fn(),
}));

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

describe("checkout button", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should call checkout when the button is clicked", () => {
    vi.mocked(checkout).mockReturnValue(true);

    const summary = renderCartSummary(2, 29.98);
    const button = summary.querySelector<HTMLButtonElement>(
      ".cart-summary__checkout",
    )!;

    button.click();

    expect(checkout).toHaveBeenCalledTimes(1);
  });

  it("should update the UI and show confirmation after successful checkout", () => {
    vi.mocked(checkout).mockReturnValue(true);

    const summary = renderCartSummary(2, 29.98);
    const button = summary.querySelector<HTMLButtonElement>(
      ".cart-summary__checkout",
    )!;

    button.click();

    expect(updateCartCount).toHaveBeenCalledTimes(1);
    expect(renderPage).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalledWith(
      "Your order has been successfully placed!",
    );
  });

  it("should show an error and not update the UI if checkout fails", () => {
    vi.mocked(checkout).mockReturnValue(false);

    const summary = renderCartSummary(2, 29.98);
    const button = summary.querySelector<HTMLButtonElement>(
      ".cart-summary__checkout",
    )!;

    button.click();

    expect(window.alert).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalledWith("Unable to complete your order");

    expect(updateCartCount).not.toHaveBeenCalled();
    expect(renderPage).not.toHaveBeenCalled();
  });
});
