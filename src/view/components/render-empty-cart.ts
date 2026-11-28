import { handleLinkClick } from "../../router/handle-link-click";
import { ROUTES } from "../../router/routes";

export default function renderEmptyCart(): HTMLElement {
  const emptyCart = document.createElement("div");
  emptyCart.classList.add("empty-cart");

  const cartTitle = document.createElement("h2");
  cartTitle.classList.add("empty-cart__title");
  cartTitle.textContent = "Your cart is empty";

  const cartDescription = document.createElement("p");
  cartDescription.classList.add("empty-cart__description");
  cartDescription.textContent = "Discover your next favorite book";

  const catalogLink = document.createElement("a");
  catalogLink.classList.add("empty-cart__link");
  catalogLink.href = ROUTES.CATALOG;
  catalogLink.textContent = "Browse catalog";

  catalogLink.addEventListener("click", (event) => {
    handleLinkClick(event, ROUTES.CATALOG);
  });

  emptyCart.append(cartTitle, cartDescription, catalogLink);

  return emptyCart;
}
