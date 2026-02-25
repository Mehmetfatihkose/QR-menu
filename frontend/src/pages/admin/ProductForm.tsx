import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getProducts, createProduct, updateProduct } from "@/api/products";
import { getCategories } from "@/api/categories";
import { uploadImage, uploadsUrl } from "@/api/client";
import type { Category } from "@/types";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = id !== "new" && id != null;
  const editId = isEdit ? parseInt(id!, 10) : null;

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState<number | "">("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(""); // TL cinsinden gösterilir
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loadingData, setLoadingData] = useState(true);

  // Kategorileri ve (varsa) mevcut ürünü yükle
  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [catRes, prodListRes] = await Promise.all([
        getCategories(),
        // Tek ürün endpoint'i (admin auth) yerine listeyi kullan
        isEdit ? getProducts({ all: true }) : Promise.resolve(null),
      ]);

      if (cancelled) return;

      let cats: Category[] = [];
      if (catRes.success) {
        cats = catRes.data;
        setCategories(cats);
      }

      if (isEdit && prodListRes && prodListRes.success) {
        const existing = prodListRes.data.find((p) => p.id === editId);
        if (existing) {
          setName(existing.name);
          setCategoryId(existing.category_id);
          setDescription(existing.description ?? "");
          setPrice(String(existing.price / 100)); // kuruş → TL
          setImageUrl(existing.image_url ?? null);
        }
      } else if (!isEdit && cats.length > 0) {
        // Yeni ürün: ilk kategoriyi seç
        setCategoryId(cats[0].id);
      }

      setLoadingData(false);
    }

    load();
    return () => { cancelled = true; };
  }, [isEdit, editId]);

  const handleFile = async (file: File | null) => {
    if (!file || !file.type.startsWith("image/")) return;
    setUploading(true);
    const res = await uploadImage(file);
    if ("url" in res) {
      setImageUrl(res.url);
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (saving || categoryId === "") return;

    const priceStr = price.replace(",", ".").trim();
    const priceTL = priceStr === "" ? 0 : parseFloat(priceStr);
    if (Number.isNaN(priceTL) || priceTL < 0) {
      setErrorMsg("Geçerli bir fiyat girin (örn: 45 veya 45.50)");
      return;
    }
    const priceKurus = Math.round(priceTL * 100);

    setSaving(true);
    let res;
    if (isEdit && editId) {
      res = await updateProduct(editId, {
        category_id: categoryId as number,
        name,
        description,
        price: priceKurus,
        image_url: imageUrl,
      });
    } else {
      res = await createProduct({
        category_id: categoryId as number,
        name,
        description,
        price: priceKurus,
        image_url: imageUrl,
      });
    }
    setSaving(false);

    if (!res.success) {
      setErrorMsg(res.error?.message ?? "Kayıt sırasında bir hata oluştu.");
      return;
    }
    navigate("/admin/products");
  };

  if (loadingData) {
    return <p className="text-center text-gray-400 py-20 text-sm">Yükleniyor…</p>;
  }

  const previewSrc = imageUrl ? uploadsUrl(imageUrl) : null;

  return (
    <div>
      <div className="mb-4">
        <Link
          to="/admin/products"
          className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline font-medium"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Ürün listesine dön
        </Link>
      </div>
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5">
        {isEdit ? "Ürün düzenle" : "Yeni ürün"}
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Sol: Form alanları */}
          <div className="space-y-4 order-2 lg:order-1">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Ürün adı</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full min-h-[44px] border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Kategori</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(Number(e.target.value))}
                className="w-full min-h-[44px] border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-accent/20 outline-none bg-white"
                required
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Açıklama</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none resize-y"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Fiyat (₺)</label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                required
                className="w-full min-h-[44px] border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-accent/20 focus:border-accent outline-none"
              />
            </div>
          </div>

          {/* Sağ: Fotoğraf yükleme */}
          <div className="order-1 lg:order-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Fotoğraf</label>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0] ?? null); }}
              className={`border-2 border-dashed rounded-2xl flex items-center justify-center transition-colors ${dragOver ? "border-accent bg-accent/5" : "border-gray-200 bg-gray-50"}`}
              style={{ aspectRatio: "1 / 1", maxHeight: "280px" }}
            >
              <label className="cursor-pointer w-full h-full flex flex-col items-center justify-center gap-2 p-4">
                {uploading ? (
                  <span className="text-sm text-gray-500">Yükleniyor…</span>
                ) : previewSrc ? (
                  <div className="relative w-full h-full flex items-center justify-center">
                    <img
                      src={previewSrc}
                      alt=""
                      className="max-w-full max-h-full object-contain rounded-xl"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                    <button
                      type="button"
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); setImageUrl(null); }}
                      className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white rounded-full shadow-md transition-colors"
                      title="Fotoğrafı sil"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="w-14 h-14 rounded-2xl bg-gray-200 flex items-center justify-center">
                      <svg className="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-sm text-gray-500 font-medium">Sürükle bırak veya tıkla</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              📐 Önerilen: <strong>800 × 800 px</strong> · Maks. <strong>5 MB</strong> · JPG veya PNG
            </p>
          </div>
        </div>

        {/* Hata mesajı */}
        {errorMsg && (
          <div className="mt-4 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 font-medium">
            ⚠️ {errorMsg}
          </div>
        )}

        {/* Butonlar */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 sm:flex-none min-h-[48px] px-8 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover disabled:opacity-40 transition-colors text-sm"
          >
            {saving ? "Kaydediliyor…" : "Kaydet"}
          </button>
          <Link
            to="/admin/products"
            className="flex-1 sm:flex-none min-h-[48px] px-8 flex items-center justify-center border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700"
          >
            İptal
          </Link>
        </div>
      </form>
    </div>
  );
}
