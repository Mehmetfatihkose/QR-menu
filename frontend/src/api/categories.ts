import { apiGet, apiPost, apiPut, apiPatch, apiDelete } from "./client";
import type { Category } from "@/types";

export function getCategories() {
  return apiGet<Category[]>("/categories");
}

export function createCategory(data: { name: string; active?: boolean; sort_order?: number }) {
  return apiPost<Category>("/categories", {
    name: data.name,
    active: data.active ?? true,
    sort_order: data.sort_order ?? 0,
  });
}

export function updateCategory(
  id: number,
  data: { name?: string; active?: boolean; sort_order?: number }
) {
  return apiPut<Category>(`/categories/${id}`, data);
}

export function deleteCategory(id: number) {
  return apiDelete<{ deleted: boolean }>(`/categories/${id}`);
}

export function reorderCategories(order: { id: number; sort_order: number }[]) {
  return apiPatch<{ ok: boolean }>("/categories/reorder", { order });
}
