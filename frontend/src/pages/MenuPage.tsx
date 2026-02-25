import { useState, useEffect, useMemo } from "react";
import AppHeader from "@/components/AppHeader";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import CategoryTabs from "@/components/CategoryTabs";
import ProductGrid from "@/components/ProductGrid";
import ProductSheet from "@/components/ProductSheet";
import Skeletons from "@/components/Skeletons";
import { getProducts as fetchProducts } from "@/api/products";
import { getCategories } from "@/api/categories";
import type { Product, Category } from "@/data/mock";

// API product → mock Product tipi dönüşümü
// API'den fiyat kuruş olarak gelir (örn. 4500 = 45.00 TL)
function apiProductToMock(p: {
  id: number;
  category_id: number;
  name: string;
  description: string;
  price: number;
  image_url: string | null;
  active: boolean | number;
  sort_order: number;
}): Product {
  return {
    id: p.id,
    name: p.name,
    description: p.description ?? "",
    price: p.price / 100,          // kuruş → TL
    imageUrl: p.image_url ?? "",
    category: String(p.category_id), // ID'yi string kategori kimliği olarak kullan
    tags: [],
    featured: false,
  };
}

// API category → mock Category tipi dönüşümü
function apiCategoryToMock(c: {
  id: number;
  name: string;
  active: boolean | number;
  sort_order: number;
}): Category {
  return {
    id: c.id,
    name: c.name,
    slug: String(c.id), // ID'yi slug olarak kullan
  };
}

export default function MenuPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Backend API'den veri yükle — localStorage kullanılmıyor
  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        const [productRes, categoryRes] = await Promise.all([
          fetchProducts(),
          getCategories(),
        ]);

        if (cancelled) return;

        if (productRes.success) {
          setProducts(productRes.data.map(apiProductToMock));
        } else {
          setError("Ürünler yüklenemedi: " + productRes.error.message);
        }

        if (categoryRes.success) {
          const mockCategories = categoryRes.data.map(apiCategoryToMock);
          // "Hepsi" kategorisini başa ekle
          setCategories([{ id: 0, name: "Hepsi", slug: "all" }, ...mockCategories]);
        }
      } catch {
        if (!cancelled) {
          setError("Sunucuya bağlanılamadı. Lütfen sayfayı yenileyin.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadData();
    return () => { cancelled = true; };
  }, []);

  // Ürünleri filtrele
  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (activeCategory !== "all") {
      filtered = filtered.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [activeCategory, searchQuery, products]);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader />

      <main>
        <Hero />

        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />

        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
          {loading ? (
            <Skeletons />
          ) : error ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.962-.833-2.732 0L4.07 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <p className="text-red-500 font-medium">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-6 py-2 bg-accent text-white rounded-full text-sm font-medium hover:bg-accent/90 transition-colors"
              >
                Yeniden Dene
              </button>
            </div>
          ) : (
            <ProductGrid products={filteredProducts} onProductClick={setSelectedProduct} />
          )}

          {!loading && !error && filteredProducts.length === 0 && (
            <div className="text-center py-12 text-sm sm:text-base text-gray-500">
              Bu kategoride henüz ürün bulunmuyor.
            </div>
          )}
        </div>
      </main>

      <ProductSheet product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
