import { prisma } from "../lib/db";

async function main() {
    // Son 10 ürünü kontrol et
    const products = await prisma.product.findMany({
        orderBy: { updatedAt: "desc" },
        take: 10,
        select: { id: true, name: true, imageUrl: true, updatedAt: true },
    });
    console.log("Son güncellenen 10 ürün:");
    for (const p of products) {
        console.log(`  [${p.id}] ${p.name} → ${p.imageUrl ?? "NULL"} (${p.updatedAt.toISOString()})`);
    }
}

main().catch(console.error).finally(() => prisma.$disconnect());
