# QR Menü – Frontend (Premium UI)

React (Vite) + TypeScript + TailwindCSS + **Framer Motion** ile premium, mobil uyumlu arayüz. Koyu tema, glassmorphism, mikro animasyonlar. **Backend yok;** veriler mock; mimari ileride API’ye bağlanmaya uygun.

## Kurulum ve çalıştırma

```bash
cd frontend
npm install
npm run dev
```

- **Menü:** http://localhost:5173/menu  
- **Admin giriş:** http://localhost:5173/admin/login (herhangi e-posta/şifre)  
- **Admin ürünler:** http://localhost:5173/admin/products  

Build: `npm run build`  
Önizleme: `npm run preview`

## Klasör yapısı

```
src/
├── components/
│   ├── menu/           # Public menü bileşenleri
│   │   ├── Header.tsx
│   │   ├── SearchBar.tsx
│   │   ├── CategoryChips.tsx
│   │   ├── ProductCard.tsx
│   │   └── ProductModal.tsx
│   └── ProtectedRoute.tsx
├── data/
│   └── mock.ts         # Mock kategoriler ve ürünler
├── pages/
│   ├── MenuPage.tsx    # Public menü sayfası
│   └── admin/
│       ├── AdminLayout.tsx   # Sidebar + main
│       ├── AdminLogin.tsx
│       ├── AdminDashboard.tsx
│       ├── ProductList.tsx   # Tablo, inline fiyat, toggle
│       ├── ProductForm.tsx   # Yeni/düzenle, 2 kolon, foto alanı
│       └── CategoryList.tsx
├── types/
│   └── index.ts
├── utils/
│   └── format.ts       # formatPrice, truncate
├── App.tsx
├── main.tsx
└── index.css
```

## Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda: http://localhost:5173

- **Public menü:** http://localhost:5173/menu  
- **Admin giriş:** http://localhost:5173/admin/login (mock: herhangi bir e-posta/şifre)  
- **Admin panel:** http://localhost:5173/admin (Dashboard, Ürünler, Kategoriler)

## Özellikler

### Public menü (/menu)

- Header: işletme adı, "Menü", WhatsApp butonu
- Sticky arama alanı
- Yatay scroll kategori chipleri (mock filtre)
- Ürün kartları: küçük görsel, ad, kısa açıklama, fiyat
- Ürün tıklanınca bottom sheet/modal: büyük görsel, tam açıklama, fiyat

### Admin panel

- **Sidebar:** Dashboard, Ürünler, Kategoriler, Çıkış (masaüstü sabit, mobil drawer)
- **Ürünler:** Arama, kategori filtre, "Yeni Ürün", tablo (foto, ad, kategori, fiyat inline edit, aktif toggle, düzenle/sil)
- **Ürün formu:** 2 kolon (alanlar | foto upload), drag & drop alanı, kaydet/iptal
- **Kategoriler:** Yeni kategori inputu, liste, aktif toggle, sırala ikonu (mock)

## Tasarım

- Vurgu rengi: turuncu (`accent`)
- Soft shadow, rounded corner
- Mobil: min 44px dokunma alanları, sticky header/arama/chipleri
