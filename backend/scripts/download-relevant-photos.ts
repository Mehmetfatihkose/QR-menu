import { prisma } from "../lib/db";
import https from "https";
import fs from "fs";
import path from "path";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

// Her ürün için ürüne uygun arama terimi → dosya adı
// source.unsplash.com: API key gerekmeden anahtar kelimeyle arama yapar
const TARGETS: { name: string; file: string; keywords: string }[] = [
    { name: "Macchiato", file: "macchiato.jpg", keywords: "macchiato,espresso,coffee" },
    { name: "Americano", file: "americano.jpg", keywords: "americano,black,coffee,cup" },
    { name: "Su", file: "su.jpg", keywords: "water,glass,drink,mineral" },
    { name: "Soda", file: "soda.jpg", keywords: "soda,carbonated,drink,can" },
    { name: "Meyveli Soda", file: "meyveli-soda.jpg", keywords: "fruit,soda,drink,berry,colorful" },
    { name: "Classic Redbull", file: "redbull.jpg", keywords: "energy,drink,can,red,bull" },
    { name: "Ayran", file: "ayran.jpg", keywords: "yogurt,drink,milk,white,glass" },
    { name: "Soda Ayran", file: "soda-ayran.jpg", keywords: "milk,yogurt,foam,white,drink" },
    { name: "Redbull Kokteyl", file: "redbull-kokteyl.jpg", keywords: "cocktail,mixed,drink,glass,bar" },
    { name: "Karışık Bazlama Tost", file: "bazlama-tost.jpg", keywords: "toast,sandwich,turkish,bread" },
    { name: "Patates Tabağı", file: "patates.jpg", keywords: "french,fries,potato,crispy,food" },
    { name: "Karışık Kızartma Tabağı", file: "kizartma.jpg", keywords: "fried,food,plate,restaurant,mix" },
    { name: "Fırın Sütlaç", file: "sutlac.jpg", keywords: "rice,pudding,turkish,dessert,milk" },
    { name: "Nargile", file: "nargile.jpg", keywords: "hookah,shisha,smoke,nargile" },
    { name: "Ek Kafa", file: "ek-kafa.jpg", keywords: "hookah,shisha,coals,nargile" },
];

function downloadUrl(url: string, dest: string, redirectCount = 0): Promise<boolean> {
    return new Promise((resolve) => {
        if (redirectCount > 5) { resolve(false); return; }
        const file = fs.createWriteStream(dest);
        https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
            if (res.statusCode === 301 || res.statusCode === 302) {
                file.close();
                try { fs.unlinkSync(dest); } catch { }
                downloadUrl(res.headers.location!, dest, redirectCount + 1).then(resolve);
                return;
            }
            if (res.statusCode !== 200) {
                file.close();
                try { fs.unlinkSync(dest); } catch { }
                resolve(false);
                return;
            }
            res.pipe(file);
            file.on("finish", () => { file.close(); resolve(true); });
        }).on("error", () => {
            file.close();
            try { fs.unlinkSync(dest); } catch { }
            resolve(false);
        });
    });
}

async function main() {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });

    let success = 0;

    for (const item of TARGETS) {
        const dest = path.join(UPLOADS_DIR, item.file);
        // source.unsplash.com — anahtar kelimeye göre uygun fotoğraf döndürür
        const srcUrl = `https://source.unsplash.com/800x800/?${encodeURIComponent(item.keywords)}`;

        process.stdout.write(`📥 ${item.name}... `);

        const ok = await downloadUrl(srcUrl, dest);
        if (!ok) {
            console.log("✗ İndirilemedi");
            continue;
        }

        const sizeKB = Math.round(fs.statSync(dest).size / 1024);

        const product = await prisma.product.findFirst({ where: { name: item.name } });
        if (!product) {
            console.log(`✗ DB'de bulunamadı (dosya indirildi: ${sizeKB}KB)`);
            continue;
        }

        await prisma.product.update({
            where: { id: product.id },
            data: { imageUrl: `/uploads/${item.file}` },
        });

        console.log(`✓ (${sizeKB}KB)`);
        success++;
    }

    console.log(`\n✅ ${success}/${TARGETS.length} ürün güncellendi.`);
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
