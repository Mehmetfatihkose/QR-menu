import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
      <p className="text-gray-500 mb-6">QR Menü yönetim paneline hoş geldiniz.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/admin/products"
          className="block p-5 bg-white rounded-2xl border border-gray-100 shadow-soft hover:shadow-card hover:border-accent/20 transition-all"
        >
          <h2 className="font-semibold text-gray-900">Ürünler</h2>
          <p className="text-sm text-gray-500 mt-1">Ürün ekle, düzenle, fiyat güncelle.</p>
        </Link>
        <Link
          to="/admin/categories"
          className="block p-5 bg-white rounded-2xl border border-gray-100 shadow-soft hover:shadow-card hover:border-accent/20 transition-all"
        >
          <h2 className="font-semibold text-gray-900">Kategoriler</h2>
          <p className="text-sm text-gray-500 mt-1">Kategori ekle, sırala, aktif/pasif yap.</p>
        </Link>
      </div>
      <div className="mt-6 p-4 bg-accent-light rounded-xl border border-accent/20">
        <p className="text-sm text-gray-700">
          Müşteri menüsü: <a href="/menu" target="_blank" rel="noopener noreferrer" className="text-accent font-medium underline">/menu</a>
        </p>
      </div>
    </div>
  );
}
