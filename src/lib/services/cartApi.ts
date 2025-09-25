import request from "./apiClient";
import { CartInfo } from "@/types/cart";
import { ApiResponse } from "@/types/api";

export const getCart = (): Promise<ApiResponse<CartInfo>> =>
  request("/cart", {}, true);

export const addToCart = (productId: string): Promise<ApiResponse<CartInfo>> =>
  request(
    "/cart",
    {
      method: "POST",
      body: JSON.stringify({ productId }),
    },
    true
  );

export const updateCartItemQuantity = (
  productId: string,
  count: number
): Promise<ApiResponse<CartInfo>> =>
  request(
    `/cart/${productId}`,
    {
      method: "PUT",
      body: JSON.stringify({ count }),
    },
    true
  );

export const removeFromCart = (
  productId: string
): Promise<ApiResponse<CartInfo>> =>
  request(`/cart/${productId}`, { method: "DELETE" }, true);

export const clearCart = (): Promise<ApiResponse<CartInfo>> =>
  request("/cart", { method: "DELETE" }, true);
