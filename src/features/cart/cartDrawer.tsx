import { useEffect } from "react";
import { useAppSelector } from "../../app/hooks";
import { selectCartItems, selectIsCartEmpty } from "./cartSelectors";
import CartLineItem from "./cartLineItem";
import CartSummary from "./cartSummary";
import EmptyState from "../../components/common/EmptyState";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const items = useAppSelector(selectCartItems);
  const isEmpty = useAppSelector(selectIsCartEmpty);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? "cart-overlay-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`cart-drawer ${isOpen ? "cart-drawer-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="cart-drawer-header">
          <h2>Your Cart</h2>
          <button
            type="button"
            className="cart-drawer-close"
            onClick={onClose}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        <div className="cart-drawer-body">
          {isEmpty ? (
            <EmptyState
              title="Your cart is empty"
              description="Add products to see them here."
            />
          ) : (
            <ul className="cart-line-item-list">
              {items.map((item) => (
                <CartLineItem key={item.productId} item={item} />
              ))}
            </ul>
          )}
        </div>

        {!isEmpty && (
          <div className="cart-drawer-footer">
            <CartSummary />
          </div>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
