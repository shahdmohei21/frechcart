// src/lib/services/categoryService.ts
import request from "./apiClient";
import type { Category } from "@/types/category";
import { CategoryResponse } from "@/types/category";

export const getCategories = async (): Promise<Category[]> => {
  const response = await request<CategoryResponse>("/categories");
  return Array.isArray(response.data) ? response.data : [];
};
