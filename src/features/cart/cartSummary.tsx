import { useAppSelector } from "../../app/hooks";
import { selectCartSubtotal, selectCartItemCount } from "./cartSelectors";
import { formatCurrency } from "../products/utils";

const CartSummary = () => {
  const subtotal = useAppSelector(selectCartSubtotal);
  const itemCount = useAppSelector(selectCartItemCount);

  return (
    <div className="cart-summary">
      <div className="cart-summary-row">
        <span>Items</span>
        <span>{itemCount}</span>
      </div>
      <div className="cart-summary-row cart-summary-total">
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>
    </div>
  );
};

export default CartSummary;
