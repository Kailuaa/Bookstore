import checkout from "../../store/checkout";
import updateCartCount from "../utils/update-cart-count";
import renderPage from "../utils/render-page";

export default function renderCartSummary(
  quantity: number,
  total: number,
): HTMLElement {
  const cartSummary = document.createElement("aside");
  cartSummary.classList.add("cart-summary");

  const cartTitle = document.createElement("h2");
  cartTitle.classList.add("cart-summary__title");
  cartTitle.textContent = "Order Summary";

  const summaryCount = document.createElement("div");
  summaryCount.classList.add("cart-summary__count");

  const infoQuantity = document.createElement("span");
  infoQuantity.classList.add("cart-summary__label");
  infoQuantity.textContent = "Items:";

  const itemsQuantity = document.createElement("span");
  itemsQuantity.classList.add("cart-summary__value");
  itemsQuantity.textContent = String(quantity);

  summaryCount.append(infoQuantity, itemsQuantity);

  const summaryTotal = document.createElement("div");
  summaryTotal.classList.add("cart-summary__total");

  const infoTotal = document.createElement("span");
  infoTotal.classList.add("cart-summary__label");
  infoTotal.textContent = "Total:";

  const countTotal = document.createElement("span");
  countTotal.classList.add("cart-summary__value");
  countTotal.textContent = `$${total.toFixed(2)}`;

  const checkoutButton = document.createElement("button");
  checkoutButton.classList.add("cart-summary__checkout");
  checkoutButton.type = "button";
  checkoutButton.textContent = "Proceed to checkout";

  checkoutButton.addEventListener("click", () => {
    const isSuccessful = checkout();

    if (!isSuccessful) {
      alert("Unable to complete your order");
      return;
    }

    updateCartCount();
    renderPage();

    alert("Your order has been successfully placed!");
  });

  summaryTotal.append(infoTotal, countTotal);
  cartSummary.append(cartTitle, summaryCount, summaryTotal, checkoutButton);

  return cartSummary;
}
