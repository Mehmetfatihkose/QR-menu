import { useState, useEffect } from "react";
import {
  getCategories,
  createCategory,
  deleteCategory,
} from "@/api/categories";
import type { Category } from "@/types";

export default function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  async function loadCategories() {
    const res = await getCategories();
    if (res.success) setCategories(res.data);
    setLoading(false);
  }

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAdd = async () => {
    const name = newName.trim();
    if (!name || saving) return;
    setSaving(true);
    const res = await createCategory({ name });
    if (res.success) {
      setCategories((prev) => [...prev, res.data]);
      setNewName("");
    }
    setSaving(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleAdd();
  };

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(`"${name}" kategorisini silmek istediğinize emin misiniz?`)) return;
    const res = await deleteCategory(id);
    if (res.success) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Kategoriler</h1>

      {/* Add form */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Kategori adı yaz ve Enter'a bas…"
          className="flex-1 min-h-[48px] border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
          autoFocus
        />
        <button
          type="button"
          onClick={handleAdd}
          disabled={!newName.trim() || saving}
          className="min-h-[48px] px-6 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          {saving ? "Ekleniyor…" : "+ Ekle"}
        </button>
      </div>

      {/* Category list */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-soft overflow-hidden">
        {loading ? (
          <p className="text-center text-gray-400 py-16 text-sm">Yükleniyor…</p>
        ) : categories.length === 0 ? (
          <p className="text-center text-gray-400 py-16 text-sm">
            Henüz kategori yok. Yukarıdan ekleyin.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {categories.map((c, index) => (
              <li
                key={c.id}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <span className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {index + 1}
                </span>
                <span className="flex-1 font-medium text-gray-900 text-sm">{c.name}</span>
                <button
                  type="button"
                  onClick={() => handleDelete(c.id, c.name)}
                  className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                  title="Sil"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
