# QR Menü Sistemi

Müşterilerin QR kod ile menüyü görüntülediği, admin panelden ürün ve kategori yönetimi yapılan full-stack uygulama.

## Mimari

- **Monorepo**: Tek repo içinde `backend` ve `frontend` workspace'leri.
- **Backend**: Next.js (App Router) — sadece REST API, port 3000.
- **Frontend**: React (Vite) + TypeScript + TailwindCSS, port 5173.
- **Veritabanı**: SQLite3 (Prisma ORM ile; Windows’ta ek derleme gerekmez).
- **Kimlik doğrulama**: JWT, httpOnly cookie ile saklanır; admin endpointleri sadece ADMIN rolü ile erişilebilir.

## Klasör yapısı

```
qr-menu/
├── package.json          # Workspace root, dev/build scriptleri
├── backend/
│   ├── app/
│   │   └── api/v1/       # Auth, categories, products, upload
│   ├── lib/              # db, auth, api-response, cors
│   ├── scripts/          # init-db, seed-admin
│   ├── public/uploads/    # Yüklenen görseller (oluşturulur)
│   └── data/             # SQLite DB (oluşturulur)
├── frontend/
│   └── src/
│       ├── api/          # client, auth, categories, products
│       ├── components/
│       ├── hooks/
│       ├── pages/        # Menu (public), admin/*
│       ├── types/
│       └── utils/
└── README.md
```

## Kurulum ve çalıştırma

### Gereksinimler

- Node.js 18+
- npm veya yarn

### 1. Bağımlılıkları yükleme

```bash
npm install
```

### 2. Backend ortam değişkenleri

```bash
cd backend
cp .env.example .env
```

`.env` içinde en azından şunlar olmalı:

- `DATABASE_URL`: SQLite dosya yolu (örn. `file:../data/qrmenu.db`)
- `JWT_SECRET`: Güçlü bir secret (production’da mutlaka değiştirin)
- İsteğe bağlı: `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD` (seed için)

### 3. Veritabanı ve ilk admin

Backend klasöründen (veya root’tan `-w backend` ile):

```bash
npm run db:init    # Prisma schema’yı uygular, tabloları oluşturur
npm run db:seed    # users boşsa admin kullanıcısı ekler
```

Root’tan: `npm run db:init` ve `npm run db:seed`.

### 4. Geliştirme modu

Aynı anda backend ve frontend:

```bash
npm run dev
```

- Backend: http://localhost:3000  
- Frontend: http://localhost:5173 (API ve uploads proxy ile backend’e gider)

Sadece backend:

```bash
npm run dev:backend
```

Sadece frontend:

```bash
npm run dev:frontend
```

### 5. Production build ve çalıştırma

```bash
npm run build
npm run start
```

Frontend build çıktısı `frontend/dist` içindedir. Production’da frontend’i aynı domain’den (örn. Next.js `public` veya ayrı bir static host) servis edip, API’yi `/api` ile aynı origin’e yönlendirmeniz yeterli.

## API Özeti (base: `/api/v1`)

| Method | Endpoint | Auth | Açıklama |
|--------|----------|------|----------|
| POST | /auth/login | Hayır | email, password → JWT (cookie set) |
| POST | /auth/logout | Hayır | Cookie temizler |
| GET | /auth/me | Cookie | Mevcut admin bilgisi |
| GET | /categories | Hayır | Public: sadece aktif; Admin: tümü |
| POST | /categories | Admin | Yeni kategori |
| PUT | /categories/:id | Admin | Kategori güncelle |
| DELETE | /categories/:id | Admin | Kategori sil |
| PATCH | /categories/reorder | Admin | Sıralama (body: { order: [{ id, sort_order }] }) |
| GET | /products | Hayır | Public: sadece active; Admin: ?all=true ile hepsi, ?categoryId= ile filtre |
| GET | /products/:id | Admin | Tek ürün |
| POST | /products | Admin | Yeni ürün |
| PUT | /products/:id | Admin | Ürün güncelle |
| DELETE | /products/:id | Admin | Ürün sil |
| PATCH | /products/reorder | Admin | Sıralama |
| POST | /upload | Admin | multipart image (jpg/png/webp, max 3MB) → { url } |

- Fiyat: API’de kuruş bazlı integer (örn. 12500 = 125.00 ₺).
- Kategoriler: Public GET sadece `active=1` kategorileri döner; admin girişi ile tüm kategoriler döner.

## Örnek test senaryosu

1. **Backend’i başlatın**  
   `npm run dev` (veya sadece `npm run dev:backend`).

2. **DB ve seed**  
   `npm run db:init` ve `npm run db:seed` (henüz yapmadıysanız).  
   Varsayılan admin: `admin@qrmenu.local` / `Admin123!`

3. **Frontend’i açın**  
   http://localhost:5173

4. **Public menü**  
   - http://localhost:5173/menu  
   - Başta boş; admin panelden kategori ve ürün ekledikten sonra sadece aktif kategoriler ve aktif ürünler listelenir.

5. **Admin panel**  
   - http://localhost:5173/admin/login  
   - E-posta: `admin@qrmenu.local`, şifre: `Admin123!`  
   - Dashboard → Kategoriler: "İçecekler", "Yemekler" ekleyin, sıralayın.  
   - Ürünler → Yeni ürün: kategori seçin, ad, açıklama, fiyat (₺), fotoğraf yükleyin (opsiyonel), aktif işaretleyin.  
   - Bir ürünü pasif yapın → /menu’da görünmemeli.  
   - Ürün listesinde arama ve kategori/durum filtresi deneyin.  
   - Kategori veya ürün silerken confirm modal çıkmalı.

6. **API ile doğrulama (opsiyonel)**  
   - Login:  
     `POST http://localhost:3000/api/v1/auth/login`  
     Body: `{ "email": "admin@qrmenu.local", "password": "Admin123!" }`  
     Cookie: `qr_menu_token` set edilir.  
   - Kategoriler:  
     `GET http://localhost:3000/api/v1/categories` (cookie ile admin tümünü görür).  
   - Ürünler:  
     `GET http://localhost:3000/api/v1/products?all=true` (cookie ile).

Bu adımlarla public menü, admin CRUD, sıralama, filtre ve silme onayı akışı test edilmiş olur.
