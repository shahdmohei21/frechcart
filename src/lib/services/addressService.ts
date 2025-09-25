import request from "./apiClient";
import { Address } from "@/types/address";
import { ApiResponse } from "@/types/api";

export const getAddresses = async (): Promise<ApiResponse<Address[]>> => {
  return request("/addresses", {}, true);
};

export const addAddress = async (
  address: Omit<Address, "_id">
): Promise<ApiResponse<Address>> => {
  return request(
    "/addresses",
    {
      method: "POST",
      body: JSON.stringify(address),
      headers: { "Content-Type": "application/json" },
    },
    true
  );
};

export const removeAddress = async (
  addressId: string
): Promise<ApiResponse<null>> => {
  return request(`/addresses/${addressId}`, { method: "DELETE" }, true);
};
