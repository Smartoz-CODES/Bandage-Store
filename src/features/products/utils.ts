export const getDiscountedPrice = (
  price: number,
  discountPercentage: number,
): number => {
  const discounted = price - (price * discountPercentage) / 100;
  return Math.round(discounted * 100) / 100;
};

export const formatCurrency = (value: number): string => `$${value.toFixed(2)}`;

export const hasDiscount = (discountPercentage: number): boolean =>
  discountPercentage > 0;
