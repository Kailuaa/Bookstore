import type ICartItemDetails from "../../types/cart-item-details";
import renderCartItem from "../components/render-cart-item";
import renderCartSummary from "../components/render-cart-summary";
import renderEmptyCart from "../components/render-empty-cart";

export default function renderCart(
  cart: ICartItemDetails[],
  quantity: number,
  total: number,
): HTMLElement {
  const page = document.createElement("section");
  page.classList.add("cart");

  const cartTitle = document.createElement("h1");
  cartTitle.classList.add("cart__title");
  cartTitle.textContent = "Cart";

  page.append(cartTitle);

  if (cart.length === 0) {
    page.append(renderEmptyCart());

    return page;
  }

  const content = document.createElement("div");
  content.classList.add("cart__content");

  const items = document.createElement("div");
  items.classList.add("cart__items");

  cart.forEach((el) => {
    const item = renderCartItem(el.book, el.quantity);

    items.append(item);
  });

  const summary = renderCartSummary(quantity, total);

  content.append(items, summary);
  page.append(content);

  return page;
}
