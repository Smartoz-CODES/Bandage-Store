export interface CartItem {
  productId: number;
  title: string;
  price: number;
  discountPercentage: number;
  thumbnail: string;
  quantity: number;
}

export type AddToCartPayload = Omit<CartItem, "quantity">;
