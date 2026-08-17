import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import { getDiscountedPrice } from "../products/utils";

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartItemCount = createSelector(selectCartItems, (items) =>
  items.reduce((count, item) => count + item.quantity, 0),
);

export const selectCartSubtotal = createSelector(selectCartItems, (items) =>
  items.reduce((subtotal, item) => {
    const unitPrice = getDiscountedPrice(item.price, item.discountPercentage);
    return subtotal + unitPrice * item.quantity;
  }, 0),
);

export const selectIsCartEmpty = createSelector(
  selectCartItems,
  (items) => items.length === 0,
);
