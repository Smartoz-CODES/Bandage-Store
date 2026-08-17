import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ProductsResponse, ProductsQueryArgs } from "./types";

const PRODUCTS_PER_PAGE = 10;

export const productsApi = createApi({
  reducerPath: "productsApi",

  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),

  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, ProductsQueryArgs>({
      query: ({ limit, skip }) => `/products?limit=${limit}&skip=${skip}`,

      serializeQueryArgs: ({ endpointName }) => endpointName,

      // Append the next page's products onto what's already cached.
      merge: (currentCache, newResponse) => {
        currentCache.products.push(...newResponse.products);
        currentCache.skip = newResponse.skip;
        currentCache.total = newResponse.total;
      },

      // Only refetch when the page actually changes.
      forceRefetch: ({ currentArg, previousArg }) =>
        currentArg?.skip !== previousArg?.skip,
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;
export { PRODUCTS_PER_PAGE };
