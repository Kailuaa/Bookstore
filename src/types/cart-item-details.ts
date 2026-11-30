import type IBook from "./book";

export default interface ICartItemDetails {
  book: IBook;
  quantity: number;
}
