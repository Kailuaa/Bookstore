import { removeFromCart } from "../../store/cart";
import type IBook from "../../types/book";
import renderPage from "../utils/render-page";
import updateCartCount from "../utils/update-cart-count";

export default function renderCartItem(
  book: IBook,
  quantity: number,
): HTMLElement {
  const item = document.createElement("article");
  item.classList.add("cart-item");

  const image = document.createElement("img");
  image.classList.add("cart-item__image");
  image.src = book.image;
  image.alt = book.name;

  const info = document.createElement("div");
  info.classList.add("cart-item__info");

  const infoTitle = document.createElement("h3");
  infoTitle.classList.add("cart-item__title");
  infoTitle.textContent = book.name;

  const infoAuthor = document.createElement("p");
  infoAuthor.classList.add("cart-item__author");
  infoAuthor.textContent = book.author;

  const infoPrice = document.createElement("span");
  infoPrice.classList.add("cart-item__price");
  infoPrice.textContent = `$${book.price.toFixed(2)}`;

  const infoQuantity = document.createElement("span");
  infoQuantity.classList.add("cart-item__quantity");
  infoQuantity.textContent = `Quantity: ${quantity}`;

  info.append(infoTitle, infoAuthor, infoPrice, infoQuantity);

  const actions = document.createElement("div");
  actions.classList.add("cart-item__actions");

  const total = document.createElement("span");
  total.classList.add("cart-item__total");
  total.textContent = `$${(book.price * quantity).toFixed(2)}`;

  const removeButton = document.createElement("button");
  removeButton.classList.add("cart-item__remove");
  removeButton.type = "button";
  removeButton.textContent = "Remove";

  removeButton.addEventListener("click", () => {
    const isRemoved = removeFromCart(book.id);

    if (!isRemoved) {
      alert("Unable to remove this book from the cart");
      return;
    }

    updateCartCount();
    renderPage();
  });

  actions.append(total, removeButton);
  item.append(image, info, actions);

  return item;
}
