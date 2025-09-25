// src/lib/services/brandService.ts
import request from "./apiClient";
import type { brand } from "@/types/brand";

interface BrandResponse {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
    nextPage?: number;
  };
  data: brand[];
}

export const getbrands = async (): Promise<brand[]> => {
  const response = await request<BrandResponse>("/brands");
  return Array.isArray(response.data) ? response.data : [];
};


