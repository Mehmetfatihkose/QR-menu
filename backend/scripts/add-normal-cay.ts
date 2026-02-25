import { prisma } from "../lib/db";

async function main() {
    const cat = await prisma.category.findFirst({ where: { name: "Çay" } });
    if (!cat) { console.log("Çay kategorisi bulunamadı!"); return; }

    const maxOrder = await prisma.product.aggregate({ _max: { sortOrder: true } });

    const p = await prisma.product.create({
        data: {
            categoryId: cat.id,
            name: "Normal Çay",
            description: "Bardakta taze demleme çay",
            price: 2000,
            imageUrl: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=800",
            active: 1,
            sortOrder: (maxOrder._max.sortOrder ?? 0) + 1,
        },
    });
    console.log(`✓ Eklendi: ${p.name} (id: ${p.id}) — ${p.price / 100} ₺`);
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
