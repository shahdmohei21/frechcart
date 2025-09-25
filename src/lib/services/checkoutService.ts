import request from "./apiClient";
import { Address } from "@/types/address";
import  {CheckoutSessionResponse } from "@/types/CheckoutResponse ";


export const createCheckoutSession = async (
  cartId: string,
  shippingAddress: Address,
  returnUrl: string
): Promise<CheckoutSessionResponse> => {
  return request<CheckoutSessionResponse>(
    `/orders/checkout-session/${cartId}?url=${returnUrl}`,
    {
      method: "POST",
      body: JSON.stringify({ shippingAddress }),
    },
    true
  );
};