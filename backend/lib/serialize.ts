import type { Category, Product } from "@prisma/client";

export function categoryToApi(c: Category) {
  return {
    id: c.id,
    name: c.name,
    active: c.active,
    sort_order: c.sortOrder,
    created_at: c.createdAt.toISOString(),
    updated_at: c.updatedAt.toISOString(),
  };
}

export function productToApi(p: Product) {
  return {
    id: p.id,
    category_id: p.categoryId,
    name: p.name,
    description: p.description,
    price: p.price,
    image_url: p.imageUrl,
    active: p.active,
    sort_order: p.sortOrder,
    created_at: p.createdAt.toISOString(),
    updated_at: p.updatedAt.toISOString(),
  };
}
