import { prisma } from "../lib/db";

// Her ürün için özel Unsplash URL'leri
// Anahtar: ürün adı (küçük harf, trim) → URL
const PHOTO_MAP: Record<string, string> = {
    // ─── ÇAY ───
    "fincan çay": "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=800",
    "normal çay": "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=800",
    "nane limon": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800",
    "ihlamur": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800",
    "papatya çayı": "https://images.unsplash.com/photo-1567922045116-2a00fae2ed03?w=800",
    "kış çayı": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800",
    "ada çayı": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800",
    "yeşil çay": "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=800",
    "oralet": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800",

    // ─── TÜRK KAHVELERİ ───
    "türk kahvesi": "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800",
    "duble türk kahvesi": "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800",
    "menengiç": "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800",
    "dibek": "https://images.unsplash.com/photo-1610632380989-680fe40816c6?w=800",
    "damla sakızlı": "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800",
    "çikolatalı türk kahvesi": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800",

    // ─── DÜNYA KAHVELERİ ───
    "latte": "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800",
    "macchiato": "https://images.unsplash.com/photo-1485808191679-5f8c7c8606af?w=800",
    "mocha": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800",
    "americano": "https://images.unsplash.com/photo-1521302200778-33500795e128?w=800",
    "filtre kahve": "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800",
    "nescafe": "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800",
    "cappuccino": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800",
    "espresso": "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800",

    // ─── SICAK İÇECEKLER ───
    "sıcak çikolata": "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800",
    "beyaz sıcak çikolata": "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800",
    "aromalı sıcak çikolata": "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800",
    "sahlep": "/uploads/sahlep.png",

    // ─── SOĞUK İÇECEKLER ───
    "su": "https://images.unsplash.com/photo-1564419434663-c3864a631219?w=800",
    "kola": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800",
    "fanta": "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=800",
    "sprite": "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=800",
    "meyve suyu": "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800",
    "soda": "https://images.unsplash.com/photo-1602152663957-36e676d15a44?w=800",
    "meyveli soda": "https://images.unsplash.com/photo-1512452884025-e5b5f3c45b7c?w=800",
    "classic redbull": "https://images.unsplash.com/photo-1596702581622-c2e35a133480?w=800",
    "aromalı redbull": "https://images.unsplash.com/photo-1596702581622-c2e35a133480?w=800",
    "el yapımı limonata": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800",
    "el yapımı portakal suyu": "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=800",
    "churchill": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800",
    "ayran": "https://images.unsplash.com/photo-1626132647523-66f5bf380063?w=800",
    "soda ayran": "https://images.unsplash.com/photo-1626132647523-66f5bf380063?w=800",
    "redbull kokteyl": "https://images.unsplash.com/photo-1514362545857-3bc16549766b?w=800",

    // ─── SMOOTHIE / FROZEN / MİLKSHAKE ───
    "çikolatalı milkshake": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",
    "karamelli milkshake": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",
    "vanilyalı milkshake": "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",
    "çilekli milkshake": "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800",

    // ─── YEMEKLER ───
    "hamburger": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    "şef burger": "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=800",
    "penne alcarne": "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800",
    "penne alfredo": "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800",
    "köri soslu makarna": "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
    "penne napolitan": "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=800",
    "karışık bazlama tost": "https://images.unsplash.com/photo-1525351484163-7529414395d8?w=800",
    "kavurma kaşar bazlama tost": "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=800",
    "kaşarlı bazlama tost": "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=800",
    "special bazlama tost": "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=800",
    "patates tabağı": "https://images.unsplash.com/photo-1573080496987-aeb4d9171d55?w=800",
    "karışık kızartma tabağı": "https://images.unsplash.com/photo-1573080496987-aeb4d9171d55?w=800",

    // ─── TATLILAR ───
    "magnolya çeşitleri": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800",
    "cheesecake çeşitleri": "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800",
    "fırın sütlaç": "https://images.unsplash.com/photo-1488477181899-ea1e5d4a19a4?w=800",
    "meyve tabağı": "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800",
    "kuruyemiş tabağı": "https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=800",

    // ─── NARGİLE ───
    "nargile": "https://images.unsplash.com/photo-1555670083-21b9d6fa2cce?w=800",
    "ek kafa": "https://images.unsplash.com/photo-1555670083-21b9d6fa2cce?w=800",
};

async function main() {
    const products = await prisma.product.findMany();
    let updated = 0;
    let skipped = 0;

    for (const p of products) {
        const key = p.name.toLowerCase().trim();
        const photoUrl = PHOTO_MAP[key];

        if (!photoUrl) {
            console.log(`  ⚠️  Eşleşme yok: "${p.name}"`);
            skipped++;
            continue;
        }

        // Sahlep zaten /uploads/sahlep.png, tekrar yazma
        if (p.imageUrl === photoUrl) {
            console.log(`  ─  Zaten güncel: "${p.name}"`);
            continue;
        }

        await prisma.product.update({
            where: { id: p.id },
            data: { imageUrl: photoUrl },
        });
        console.log(`  ✓  Güncellendi: "${p.name}"`);
        updated++;
    }

    console.log(`\n✅ Tamamlandı! ${updated} güncellendi, ${skipped} eşleşme bulunamadı.`);
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
