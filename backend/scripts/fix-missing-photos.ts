import { prisma } from "../lib/db";

// Picsum.photos: açık CDN, indirip güncelleme — seed ID'leri gerçek resimler
// https://picsum.photos/id/{N}/800/800
const UPDATES: { name: string; url: string }[] = [
    // Macchiato - kahve
    { name: "Macchiato", url: "https://picsum.photos/id/766/800/800" },
    // Americano - siyah kahve
    { name: "Americano", url: "https://picsum.photos/id/425/800/800" },
    // Su - su şişesi
    { name: "Su", url: "https://picsum.photos/id/427/800/800" },
    // Soda - içecek
    { name: "Soda", url: "https://picsum.photos/id/602/800/800" },
    // Meyveli Soda
    { name: "Meyveli Soda", url: "https://picsum.photos/id/429/800/800" },
    // Classic Redbull
    { name: "Classic Redbull", url: "https://picsum.photos/id/1080/800/800" },
    // Ayran - süt bazlı
    { name: "Ayran", url: "https://picsum.photos/id/493/800/800" },
    // Soda Ayran
    { name: "Soda Ayran", url: "https://picsum.photos/id/493/800/800" },
    // Redbull Kokteyl
    { name: "Redbull Kokteyl", url: "https://picsum.photos/id/1060/800/800" },
    // Karışık Bazlama Tost - sandviç
    { name: "Karışık Bazlama Tost", url: "https://picsum.photos/id/1040/800/800" },
    // Patates Tabağı
    { name: "Patates Tabağı", url: "https://picsum.photos/id/292/800/800" },
    // Karışık Kızartma Tabağı
    { name: "Karışık Kızartma Tabağı", url: "https://picsum.photos/id/823/800/800" },
    // Fırın Sütlaç - tatlı
    { name: "Fırın Sütlaç", url: "https://picsum.photos/id/999/800/800" },
    // Nargile
    { name: "Nargile", url: "https://picsum.photos/id/225/800/800" },
    // Ek Kafa
    { name: "Ek Kafa", url: "https://picsum.photos/id/225/800/800" },
];

async function main() {
    let updated = 0;

    for (const item of UPDATES) {
        // SQLite'da LIKE ile büyük/küçük harf yok sayarak ara
        const product = await prisma.product.findFirst({
            where: { name: item.name },
        });

        if (!product) {
            console.log(`  ⚠️  Bulunamadı: "${item.name}"`);
            continue;
        }

        await prisma.product.update({
            where: { id: product.id },
            data: { imageUrl: item.url },
        });

        console.log(`  ✓  ${item.name} → güncellendi`);
        updated++;
    }

    console.log(`\n✅ ${updated}/${UPDATES.length} ürün güncellendi.`);
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
