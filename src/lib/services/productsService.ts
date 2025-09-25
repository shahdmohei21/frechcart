import request from "./apiClient";
import { Product } from "@/types/product";
import { ProductQueryParams } from "@/types/productQuery";

interface ProductListResponse {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
  };
  data: Product[];
}

export const getAllProducts = async (
  params: ProductQueryParams = {}
): Promise<Product[]> => {
  const query = new URLSearchParams(
    Object.entries(params).reduce<Record<string, string>>(
      (acc, [key, value]) => {
        if (value !== undefined && value !== null) {
          acc[key] = String(value);
        }
        return acc;
      },
      {}
    )
  ).toString();

  const response = await request<ProductListResponse>(
    `/products${query ? `?${query}` : ""}`
  );

  return Array.isArray(response.data) ? response.data : [];
};

export const getProduct = async (id: string): Promise<Product> => {
  const response = await request<{ data: Product }>(`/products/${id}`);
  return response.data;
};
