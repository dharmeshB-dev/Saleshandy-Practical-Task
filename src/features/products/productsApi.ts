import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "../../types";

const BASE = "https://fakestoreapi.com";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: BASE }),
  tagTypes: ["Product"],
  endpoints: (build) => ({
    getAllProducts: build.query<Product[], void>({
      query: () => "/products",
    }),
    getProductById: build.query<Product, number>({
      query: (id) => `/products/${id}`,
      providesTags: (_res, _err, id) => [{ type: "Product", id }],
    }),
    getCategories: build.query<string[], void>({
      query: () => "/products/categories",
    }),
    getByCategory: build.query<Product[], string>({
      query: (cat) => `/products/category/${encodeURIComponent(cat)}`,
    }),
  }),
});

export const {
  useGetAllProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useGetByCategoryQuery,
} = productsApi;
