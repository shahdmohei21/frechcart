import request from "./apiClient";
import type { Product } from "@/types/product";

interface WishlistResponse {
  data: Product[];
}

// Fetch wishlist
export const getWishlist = (): Promise<WishlistResponse> =>
  request<WishlistResponse>("/wishlist", {}, true);

// Add product to wishlist
export const addToWishlist = (productId: string): Promise<Product> =>
  request<{ data: Product }>(
    "/wishlist",
    {
      method: "POST",
      body: JSON.stringify({ productId }),
    },
    true
  ).then((res) => res.data);

// Remove product from wishlist
export const removeFromWishlist = (productId: string): Promise<Product> =>
  request<{ data: Product }>(
    `/wishlist/${productId}`,
    { method: "DELETE" },
    true
  ).then((res) => res.data);
