import { prisma } from "../lib/db";

async function main() {
    const result = await prisma.product.updateMany({
        where: { name: "Sahlep" },
        data: { imageUrl: "/uploads/sahlep.png" },
    });
    console.log(`✓ Güncellendi: ${result.count} ürün — imageUrl: /uploads/sahlep.png`);
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
