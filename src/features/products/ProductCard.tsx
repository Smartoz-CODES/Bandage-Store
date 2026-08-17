import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  addItem,
  incrementQuantity,
  decrementQuantity,
} from "../cart/cartSlice";
import { getDiscountedPrice, formatCurrency, hasDiscount } from "./utils";
import type { Product } from "./types";

interface ProductCardProps {
  product: Product;
}

const formatCategory = (category: string) =>
  category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const ProductCard = ({ product }: ProductCardProps) => {
  const dispatch = useAppDispatch();

  const cartItem = useAppSelector((state) =>
    state.cart.items.find((item) => item.productId === product.id),
  );

  const discounted = hasDiscount(product.discountPercentage);
  const discountedPrice = getDiscountedPrice(
    product.price,
    product.discountPercentage,
  );

  const handleAdd = () => {
    dispatch(
      addItem({
        productId: product.id,
        title: product.title,
        price: product.price,
        discountPercentage: product.discountPercentage,
        thumbnail: product.thumbnail,
      }),
    );
  };

  return (
    <article className="product-card">
      <div className="product-card-image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {discounted && (
          <span className="product-card-badge">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>

      <div className="product-card-body">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-category">
          {formatCategory(product.category)}
        </p>

        <div className="product-card-price">
          {discounted && (
            <span className="product-card-price-original">
              {formatCurrency(product.price)}
            </span>
          )}
          <span className="product-card-price-current">
            {formatCurrency(discounted ? discountedPrice : product.price)}
          </span>
        </div>

        {!cartItem ? (
          <button
            type="button"
            className="btn btn-outline btn-block"
            onClick={handleAdd}
            disabled={product.stock === 0}
          >
            {product.stock === 0 ? "Out of stock" : "Add to Cart"}
          </button>
        ) : (
          <div
            className="quantity-stepper"
            role="group"
            aria-label={`${product.title} quantity`}
          >
            <button
              type="button"
              className="quantity-btn"
              onClick={() =>
                dispatch(decrementQuantity({ productId: product.id }))
              }
              disabled={cartItem.quantity <= 1}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="quantity-value" aria-live="polite">
              {cartItem.quantity}
            </span>
            <button
              type="button"
              className="quantity-btn"
              onClick={() =>
                dispatch(incrementQuantity({ productId: product.id }))
              }
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        )}
      </div>
    </article>
  );
};

export default ProductCard;
