import { prisma } from "../lib/db";

// Fiyatlar kuruş (TL × 100) cinsinden
const MENU = [
    {
        name: "Çay",
        products: [
            { name: "Fincan Çay", description: "Taze demlenmiş Rize çayı", price: 2500, image_url: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=800" },
            { name: "Nane Limon", description: "Taze nane ve limon ile", price: 3500, image_url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800" },
            { name: "Ihlamur", description: "Kış aylarının vazgeçilmezi", price: 3500, image_url: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800" },
            { name: "Papatya Çayı", description: "Rahatlatıcı etkisiyle", price: 3500, image_url: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800" },
            { name: "Kış Çayı", description: "Özel bitki karışımı", price: 4000, image_url: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800" },
            { name: "Ada Çayı", description: "Doğal ada çayı", price: 3500, image_url: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800" },
            { name: "Yeşil Çay", description: "Antioksidan deposu", price: 3500, image_url: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=800" },
            { name: "Oralet", description: "Limon, Portakal veya Vişne aromalı, sıcak servis", price: 3000, image_url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800" },
        ],
    },
    {
        name: "Türk Kahveleri",
        products: [
            { name: "Türk Kahvesi", description: "Geleneksel köpüklü Türk kahvesi", price: 4500, image_url: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800" },
            { name: "Duble Türk Kahvesi", description: "İki kat keyif", price: 8000, image_url: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800" },
            { name: "Menengiç", description: "Yabani fıstık ağacından", price: 5000, image_url: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800" },
            { name: "Dibek", description: "Özel karışım, yumuşak içim", price: 5000, image_url: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800" },
            { name: "Damla Sakızlı", description: "Ege esintisi", price: 5000, image_url: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800" },
            { name: "Çikolatalı Türk Kahvesi", description: "Tatlı bir dokunuş", price: 5500, image_url: "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800" },
        ],
    },
    {
        name: "Dünya Kahveleri",
        products: [
            { name: "Latte", description: "Espresso ve sıcak süt", price: 6500, image_url: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800" },
            { name: "Macchiato", description: "Süt köpüğü ile espresso", price: 6000, image_url: "https://images.unsplash.com/photo-1485808191679-5f8c7c8606af?w=800" },
            { name: "Mocha", description: "Espresso, çikolata ve süt", price: 7000, image_url: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800" },
            { name: "Americano", description: "Sıcak su ile inceltilmiş espresso", price: 5500, image_url: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800" },
            { name: "Filtre Kahve", description: "Taze demlenmiş", price: 5000, image_url: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800" },
            { name: "Nescafe", description: "Klasik lezzet", price: 4500, image_url: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800" },
            { name: "Cappuccino", description: "Espresso, sıcak süt ve bol köpük", price: 6500, image_url: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800" },
            { name: "Espresso", description: "Yoğun ve sert", price: 4000, image_url: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800" },
        ],
    },
    {
        name: "Sıcak İçecekler",
        products: [
            { name: "Sıcak Çikolata", description: "Yoğun çikolata lezzeti", price: 6000, image_url: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800" },
            { name: "Beyaz Sıcak Çikolata", description: "Beyaz çikolata ile", price: 6500, image_url: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800" },
            { name: "Aromalı Sıcak Çikolata", description: "Fındık, karamel veya vanilya aromalı", price: 7000, image_url: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800" },
            { name: "Sahlep", description: "Tarçın ile servis edilir", price: 6000, image_url: "https://images.unsplash.com/photo-1585849834997-6da3b3bc228b?w=800" },
        ],
    },
    {
        name: "Soğuk İçecekler",
        products: [
            { name: "Su", description: "0.5L", price: 1500, image_url: "https://images.unsplash.com/photo-1564419434663-c3864a631219?w=800" },
            { name: "Kola", description: "Kutu", price: 3500, image_url: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800" },
            { name: "Fanta", description: "Kutu", price: 3500, image_url: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=800" },
            { name: "Sprite", description: "Kutu", price: 3500, image_url: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=800" },
            { name: "Meyve Suyu", description: "Şeftali, Vişne, Karışık", price: 3500, image_url: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800" },
            { name: "Soda", description: "Doğal maden suyu", price: 2000, image_url: "https://images.unsplash.com/photo-1602152663957-36e676d15a44?w=800" },
            { name: "Meyveli Soda", description: "Limon, Elma, Çilek", price: 2500, image_url: "https://images.unsplash.com/photo-1602152663957-36e676d15a44?w=800" },
            { name: "Classic Redbull", description: "Enerji içeceği", price: 6000, image_url: "https://images.unsplash.com/photo-1596702581622-c2e35a133480?w=800" },
            { name: "Aromalı Redbull", description: "Enerji içeceği, çeşitli aromalar", price: 6500, image_url: "https://images.unsplash.com/photo-1596702581622-c2e35a133480?w=800" },
            { name: "El Yapımı Limonata", description: "Ev yapımı, taze nane ile", price: 4500, image_url: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800" },
            { name: "El Yapımı Portakal Suyu", description: "Taze sıkılmış", price: 5000, image_url: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800" },
            { name: "Churchill", description: "Soda, tuz, limon", price: 4000, image_url: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800" },
            { name: "Ayran", description: "Köpüklü", price: 2500, image_url: "https://images.unsplash.com/photo-1626132647523-66f5bf380063?w=800" },
            { name: "Soda Ayran", description: "Ferahlatıcı", price: 3000, image_url: "https://images.unsplash.com/photo-1626132647523-66f5bf380063?w=800" },
            { name: "Redbull Kokteyl", description: "Özel karışım", price: 8500, image_url: "https://images.unsplash.com/photo-1514362545857-3bc16549766b?w=800" },
        ],
    },
    {
        name: "Smoothie / Frozen / Milkshake",
        products: [
            { name: "Çikolatalı Milkshake", description: "Dondurma ve süt ile", price: 7500, image_url: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800" },
            { name: "Karamelli Milkshake", description: "Karamel rüyası", price: 7500, image_url: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800" },
            { name: "Vanilyalı Milkshake", description: "Klasik vanilya", price: 7500, image_url: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800" },
            { name: "Çilekli Milkshake", description: "Taze çilek ile", price: 7500, image_url: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800" },
        ],
    },
    {
        name: "Yemekler",
        products: [
            { name: "Hamburger", description: "Ev yapımı köfte, marul, domates, turşu", price: 18000, image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" },
            { name: "Şef Burger", description: "Özel sos, cheddar, karamelize soğan", price: 19500, image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" },
            { name: "Penne Alcarne", description: "Etli özel sos ile", price: 16000, image_url: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800" },
            { name: "Penne Alfredo", description: "Tavuk, mantar, krema", price: 15000, image_url: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800" },
            { name: "Köri Soslu Makarna", description: "Tavuk ve özel köri sosu", price: 15500, image_url: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800" },
            { name: "Penne Napolitan", description: "Domates soslu klasik", price: 14000, image_url: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800" },
            { name: "Karışık Bazlama Tost", description: "Sucuk, kaşar, domates", price: 11000, image_url: "https://images.unsplash.com/photo-1525351484163-7529414395d8?w=800" },
            { name: "Kavurma Kaşar Bazlama Tost", description: "Kavurma ve kaşar", price: 13000, image_url: "https://images.unsplash.com/photo-1525351484163-7529414395d8?w=800" },
            { name: "Kaşarlı Bazlama Tost", description: "Bol kaşarlı", price: 9500, image_url: "https://images.unsplash.com/photo-1525351484163-7529414395d8?w=800" },
            { name: "Special Bazlama Tost", description: "Özel malzemeler ile", price: 12500, image_url: "https://images.unsplash.com/photo-1525351484163-7529414395d8?w=800" },
            { name: "Patates Tabağı", description: "Çıtır patates kızartması", price: 8000, image_url: "https://images.unsplash.com/photo-1573080496987-aeb4d9171d55?w=800" },
            { name: "Karışık Kızartma Tabağı", description: "Sosis, patates, soğan halkası", price: 12000, image_url: "https://images.unsplash.com/photo-1573080496987-aeb4d9171d55?w=800" },
        ],
    },
    {
        name: "Tatlılar",
        products: [
            { name: "Magnolya Çeşitleri", description: "Çilekli, Muzlu, Oreolu seçenekleriyle", price: 8500, image_url: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800" },
            { name: "Cheesecake Çeşitleri", description: "Limonlu, Frambuazlı", price: 9000, image_url: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800" },
            { name: "Fırın Sütlaç", description: "Geleneksel lezzet", price: 7500, image_url: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800" },
            { name: "Meyve Tabağı", description: "Mevsim meyvelerinden oluşan taze tabak", price: 0, image_url: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800" },
            { name: "Kuruyemiş Tabağı", description: "Çeşitli kuruyemişlerden oluşan tabak", price: 0, image_url: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=800" },
        ],
    },
];

async function main() {
    console.log("🌱 Menü verisi yükleniyor...\n");

    // Mevcut veriyi temizle
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();
    console.log("🗑️  Mevcut veriler temizlendi.\n");

    let catOrder = 0;
    let prodOrder = 0;

    for (const cat of MENU) {
        const category = await prisma.category.create({
            data: { name: cat.name, active: 1, sortOrder: catOrder++ },
        });
        console.log(`📂 Kategori: ${category.name} (id: ${category.id})`);

        for (const p of cat.products) {
            await prisma.product.create({
                data: {
                    categoryId: category.id,
                    name: p.name,
                    description: p.description,
                    price: p.price,
                    imageUrl: p.image_url,
                    active: 1,
                    sortOrder: prodOrder++,
                },
            });
            const priceStr = p.price === 0 ? "Fiyat eklenecek" : `${(p.price / 100).toFixed(2)} ₺`;
            console.log(`  ✓ ${p.name} — ${priceStr}`);
        }
    }

    const totalCats = await prisma.category.count();
    const totalProds = await prisma.product.count();
    console.log(`\n✅ Tamamlandı! ${totalCats} kategori, ${totalProds} ürün yüklendi.`);
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
