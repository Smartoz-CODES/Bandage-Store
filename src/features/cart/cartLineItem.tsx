import { useAppDispatch } from "../../app/hooks";
import { incrementQuantity, decrementQuantity, removeItem } from "./cartSlice";
import {
  getDiscountedPrice,
  formatCurrency,
  hasDiscount,
} from "../products/utils";
import type { CartItem } from "./types";

interface CartLineItemProps {
  item: CartItem;
}

const CartLineItem = ({ item }: CartLineItemProps) => {
  const dispatch = useAppDispatch();

  const unitPrice = hasDiscount(item.discountPercentage)
    ? getDiscountedPrice(item.price, item.discountPercentage)
    : item.price;

  const lineTotal = unitPrice * item.quantity;

  return (
    <li className="cart-line-item">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="cart-line-item-image"
      />

      <div className="cart-line-item-details">
        <p className="cart-line-item-title">{item.title}</p>
        <p className="cart-line-item-price">{formatCurrency(unitPrice)} each</p>

        <div className="cart-line-item-controls">
          <div
            className="quantity-stepper quantity-stepper-sm"
            role="group"
            aria-label={`${item.title} quantity`}
          >
            <button
              type="button"
              className="quantity-btn"
              onClick={() =>
                dispatch(decrementQuantity({ productId: item.productId }))
              }
              disabled={item.quantity <= 1}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="quantity-value" aria-live="polite">
              {item.quantity}
            </span>
            <button
              type="button"
              className="quantity-btn"
              onClick={() =>
                dispatch(incrementQuantity({ productId: item.productId }))
              }
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="cart-line-item-remove"
            onClick={() => dispatch(removeItem({ productId: item.productId }))}
          >
            Remove
          </button>
        </div>
      </div>

      <span className="cart-line-item-total">{formatCurrency(lineTotal)}</span>
    </li>
  );
};

export default CartLineItem;
