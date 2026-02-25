import { apiGet, apiPost, apiPut, apiPatch, apiDelete } from "./client";
import type { Product } from "@/types";

export function getProducts(options?: { all?: boolean; categoryId?: number }) {
  const params = new URLSearchParams();
  if (options?.all) params.set("all", "true");
  if (options?.categoryId != null) params.set("categoryId", String(options.categoryId));
  const q = params.toString();
  return apiGet<Product[]>(q ? "/products?" + q : "/products");
}

export function getProduct(id: number) {
  return apiGet<Product>(`/products/${id}`);
}

export function createProduct(data: {
  category_id: number;
  name: string;
  description?: string;
  price: number;
  image_url?: string | null;
  active?: boolean;
  sort_order?: number;
}) {
  return apiPost<Product>("/products", {
    ...data,
    description: data.description ?? "",
    active: data.active ?? true,
    sort_order: data.sort_order ?? 0,
  });
}

export function updateProduct(
  id: number,
  data: Partial<{
    category_id: number;
    name: string;
    description: string;
    price: number;
    image_url: string | null;
    active: boolean;
    sort_order: number;
  }>
) {
  return apiPut<Product>(`/products/${id}`, data);
}

export function deleteProduct(id: number) {
  return apiDelete<{ deleted: boolean }>(`/products/${id}`);
}

export function reorderProducts(order: { id: number; sort_order: number }[]) {
  return apiPatch<{ ok: boolean }>("/products/reorder", { order });
}
