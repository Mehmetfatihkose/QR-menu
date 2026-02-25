import { prisma } from "../lib/db";

async function main() {
    // Mevcut en yüksek sort_order'ı bul
    const maxCat = await prisma.category.aggregate({ _max: { sortOrder: true } });
    const maxProd = await prisma.product.aggregate({ _max: { sortOrder: true } });

    const category = await prisma.category.create({
        data: {
            name: "Nargile",
            active: 1,
            sortOrder: (maxCat._max.sortOrder ?? 0) + 1,
        },
    });
    console.log(`📂 Kategori oluşturuldu: ${category.name} (id: ${category.id})`);

    let order = (maxProd._max.sortOrder ?? 0) + 1;

    const products = [
        { name: "Nargile", description: "Özel tütün karışımı, çeşitli aromalar" },
        { name: "Ek Kafa", description: "Ekstra kafa" },
    ];

    for (const p of products) {
        const prod = await prisma.product.create({
            data: {
                categoryId: category.id,
                name: p.name,
                description: p.description,
                price: 0, // Fiyat admin panelinden eklenecek
                imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f3?w=800",
                active: 1,
                sortOrder: order++,
            },
        });
        console.log(`  ✓ ${prod.name} eklendi (id: ${prod.id}) — fiyat admin'den ekleyin`);
    }
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
