import { PRODUCTS as DEFAULT_PRODUCTS, CATEGORIES as DEFAULT_CATEGORIES } from "@/data/mock";
import type { Product, Category } from "@/data/mock";

const PRODUCTS_KEY = "hayal_kosesi_products_v7";
const CATEGORIES_KEY = "hayal_kosesi_categories_v7";

// Eski versiyonları tek seferlik temizle
if (typeof window !== "undefined") {
    ["v1", "v2", "v3", "v4", "v5", "v6"].forEach(v => {
        localStorage.removeItem(`hayal_kosesi_products_${v}`);
        localStorage.removeItem(`hayal_kosesi_categories_${v}`);
    });
}


// --- Products ---

export function getProducts(): Product[] {
    if (typeof window === "undefined") return DEFAULT_PRODUCTS;
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (!stored) {
        localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
        return DEFAULT_PRODUCTS;
    }
    try {
        return JSON.parse(stored);
    } catch {
        return DEFAULT_PRODUCTS;
    }
}

export function saveProducts(products: Product[]) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    // Dispatch event for reactive updates in same tab
    window.dispatchEvent(new Event("storage_updated"));
}

export function addProduct(product: Omit<Product, "id">) {
    const products = getProducts();
    const maxId = Math.max(0, ...products.map((p) => p.id));
    const newProduct = { ...product, id: maxId + 1 };
    saveProducts([...products, newProduct]);
    return newProduct;
}

export function updateProduct(id: number, updates: Partial<Product>) {
    const products = getProducts();
    const updated = products.map((p) => (p.id === id ? { ...p, ...updates } : p));
    saveProducts(updated);
}

export function deleteProduct(id: number) {
    const products = getProducts();
    const filtered = products.filter((p) => p.id !== id);
    saveProducts(filtered);
}

// --- Categories ---

export function getCategories(): Category[] {
    if (typeof window === "undefined") return DEFAULT_CATEGORIES;
    const stored = localStorage.getItem(CATEGORIES_KEY);
    if (!stored) {
        const validDefault = DEFAULT_CATEGORIES.filter(c => c.id !== 0);
        localStorage.setItem(CATEGORIES_KEY, JSON.stringify(validDefault));
        return validDefault; // Return only valid categories (excluding "All")
    }
    try {
        return JSON.parse(stored);
    } catch {
        return DEFAULT_CATEGORIES.filter(c => c.id !== 0);
    }
}

// Helper to get all categories including "All" for filters
export function getAllCategories(): Category[] {
    const custom = getCategories();
    return [{ id: 0, name: "Hepsi", slug: "all" }, ...custom];
}

export function saveCategories(categories: Category[]) {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    window.dispatchEvent(new Event("storage_updated"));
}

export function addCategory(name: string, slug: string) {
    const categories = getCategories();
    const maxId = Math.max(0, ...categories.map((c) => c.id));
    const newCategory = { id: maxId + 1, name, slug };
    saveCategories([...categories, newCategory]);
    return newCategory;
}

export function deleteCategory(id: number) {
    const categories = getCategories();
    const filtered = categories.filter((c) => c.id !== id);
    saveCategories(filtered);
}

// --- Reset ---
export function resetData() {
    if (typeof window === "undefined") return;
    localStorage.removeItem(PRODUCTS_KEY);
    localStorage.removeItem(CATEGORIES_KEY);
    window.location.reload();
}
