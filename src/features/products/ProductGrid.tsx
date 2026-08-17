import { useState } from "react";
import { useGetProductsQuery, PRODUCTS_PER_PAGE } from "./productsApi";
import ProductCard from "./ProductCard";
import LoadingState from "../../components/common/LoadingState";
import ErrorState from "../../components/common/ErrorState";
import EmptyState from "../../components/common/EmptyState";

const ProductGrid = () => {
  const [skip, setSkip] = useState(0);
  const { data, isLoading, isFetching, isError, refetch } = useGetProductsQuery(
    {
      limit: PRODUCTS_PER_PAGE,
      skip,
    },
  );

  if (isLoading) {
    return <LoadingState />;
  }

  if (isError) {
    return (
      <ErrorState
        message="We couldn't load products right now. Please check your connection and try again."
        onRetry={refetch}
      />
    );
  }

  if (!data || data.products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description="There are no products available at the moment."
      />
    );
  }

  const hasMore = data.products.length < data.total;

  return (
    <>
      <div className="product-grid">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {hasMore && (
        <div className="product-grid-footer">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setSkip((prev) => prev + PRODUCTS_PER_PAGE)}
            disabled={isFetching}
          >
            {isFetching ? "Loading..." : "Load More Products"}
          </button>
        </div>
      )}
    </>
  );
};

export default ProductGrid;
