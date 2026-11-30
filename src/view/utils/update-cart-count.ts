import { getCartCount } from "../../store/get-cart-count";

export default function updateCartCount(): void {
  const link = document.querySelector(".header__cart-link");
  if (!link) return;

  const count = getCartCount();

  link.textContent = `Cart (${count})`;
}
