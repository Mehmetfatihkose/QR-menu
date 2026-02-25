import { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  getProducts,
  updateProduct,
  deleteProduct,
} from "@/api/products";
import { getCategories } from "@/api/categories";
import { formatPrice } from "@/utils/format";
import type { Product } from "@/types";
import type { Category } from "@/types";

const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Crect fill='%23f3f4f6' width='48' height='48'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='8'%3ENo img%3C/text%3E%3C/svg%3E";

function getCategoryName(category_id: number, categories: Category[]) {
  return categories.find((c) => c.id === category_id)?.name ?? "-";
}

interface InlinePriceProps {
  value: number; // kuruş
  onSave: (kurus: number) => void;
}

function InlinePrice({ value, onSave }: InlinePriceProps) {
  const [editing, setEditing] = useState(false);
  // Gösterim için TL'ye çevir
  const [input, setInput] = useState(String(value / 100));

  const handleSubmit = () => {
    const tl = parseFloat(input.replace(",", "."));
    if (!Number.isNaN(tl) && tl >= 0) {
      onSave(Math.round(tl * 100)); // TL → kuruş
    }
    setEditing(false);
  };

  if (editing) {
    return (
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onBlur={handleSubmit}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        autoFocus
        className="w-24 min-h-[36px] px-2 border border-accent rounded-lg text-sm focus:ring-2 focus:ring-accent/20 outline-none"
      />
    );
  }
  return (
    <button
      type="button"
      onClick={() => { setInput(String(value / 100)); setEditing(true); }}
      className="text-left text-accent font-semibold hover:underline min-h-[36px] flex items-center text-sm"
    >
      {formatPrice(value / 100)}
    </button>
  );
}

export default function ProductList() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<number | "">("");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const [pRes, cRes] = await Promise.all([
      getProducts({ all: true }),
      getCategories(),
    ]);
    if (pRes.success) setProducts(pRes.data);
    if (cRes.success) setCategories(cRes.data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (categoryFilter !== "") {
      list = list.filter((p) => p.category_id === categoryFilter);
    }
    return list.sort((a, b) => a.sort_order - b.sort_order || a.id - b.id);
  }, [products, search, categoryFilter]);

  const handleUpdatePrice = async (id: number, kurus: number) => {
    await updateProduct(id, { price: kurus });
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, price: kurus } : p))
    );
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;
    const res = await deleteProduct(id);
    if (res.success) setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Ürünler</h1>
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 bg-accent text-white font-medium rounded-xl hover:bg-accent-hover transition-colors text-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Yeni Ürün
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Ürün ara..."
          className="flex-1 min-h-[42px] border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none bg-white"
        />
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value === "" ? "" : Number(e.target.value))}
          className="min-h-[42px] border border-gray-200 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-accent/20 outline-none bg-white"
        >
          <option value="">Tüm kategoriler</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {loading && (
        <p className="text-center text-gray-400 py-12 text-sm">Yükleniyor…</p>
      )}

      {/* ── Desktop Table (md+) ── */}
      {!loading && (
        <div className="hidden md:block bg-white rounded-2xl border border-gray-100 shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/80">
                  <th className="text-left p-3 text-xs font-semibold text-gray-500 uppercase tracking-wide w-16">Foto</th>
                  <th className="text-left p-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Ürün Adı</th>
                  <th className="text-left p-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Kategori</th>
                  <th className="text-left p-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Fiyat</th>
                  <th className="text-right p-3 text-xs font-semibold text-gray-500 uppercase tracking-wide w-28">İşlem</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="p-3">
                      <img
                        src={p.image_url || PLACEHOLDER}
                        alt=""
                        className="w-11 h-11 rounded-lg object-cover bg-gray-100"
                      />
                    </td>
                    <td className="p-3 font-medium text-gray-900 text-sm">{p.name}</td>
                    <td className="p-3 text-gray-500 text-sm">{getCategoryName(p.category_id, categories)}</td>
                    <td className="p-3">
                      <InlinePrice value={p.price} onSave={(kurus) => handleUpdatePrice(p.id, kurus)} />
                    </td>
                    <td className="p-3 text-right">
                      <Link
                        to={`/admin/products/${p.id}/edit`}
                        className="inline-flex items-center justify-center min-h-[34px] px-3 text-accent hover:bg-accent/10 rounded-lg text-sm font-medium transition-colors"
                      >
                        Düzenle
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id)}
                        className="inline-flex items-center justify-center min-h-[34px] px-3 text-red-500 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
                      >
                        Sil
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-12 text-sm">Ürün bulunamadı.</p>
          )}
        </div>
      )}

      {/* ── Mobile Cards (<md) ── */}
      {!loading && (
        <div className="md:hidden space-y-3">
          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-12 text-sm">Ürün bulunamadı.</p>
          )}
          {filtered.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-soft p-3 flex gap-3">
              <img
                src={p.image_url || PLACEHOLDER}
                alt=""
                className="w-16 h-16 rounded-xl object-cover bg-gray-100 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 text-sm truncate">{p.name}</p>
                <p className="text-xs text-gray-400 mt-0.5">{getCategoryName(p.category_id, categories)}</p>
                <div className="mt-1.5">
                  <InlinePrice value={p.price} onSave={(kurus) => handleUpdatePrice(p.id, kurus)} />
                </div>
              </div>
              <div className="flex flex-col gap-1 flex-shrink-0">
                <Link
                  to={`/admin/products/${p.id}/edit`}
                  className="inline-flex items-center justify-center h-9 px-3 text-accent bg-accent/10 hover:bg-accent/20 rounded-lg text-xs font-semibold transition-colors"
                >
                  Düzenle
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  className="inline-flex items-center justify-center h-9 px-3 text-red-500 bg-red-50 hover:bg-red-100 rounded-lg text-xs font-semibold transition-colors"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
