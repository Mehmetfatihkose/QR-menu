import { prisma } from "../lib/db";
import https from "https";
import http from "http";
import fs from "fs";
import path from "path";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

// Ürün adı → { dosya adı, Unsplash URL }
const TARGETS: { name: string; file: string; url: string }[] = [
    { name: "Macchiato", file: "macchiato.jpg", url: "https://images.unsplash.com/photo-1485808191679-5f8c7c8606af?w=800&q=80" },
    { name: "Americano", file: "americano.jpg", url: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80" },
    { name: "Su", file: "su.jpg", url: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80" },
    { name: "Soda", file: "soda.jpg", url: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800&q=80" },
    { name: "Meyveli Soda", file: "meyveli-soda.jpg", url: "https://images.unsplash.com/photo-1564419434663-c3864a631219?w=800&q=80" },
    { name: "Classic Redbull", file: "redbull.jpg", url: "https://images.unsplash.com/photo-1623265300797-4a3646f29a87?w=800&q=80" },
    { name: "Ayran", file: "ayran.jpg", url: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80" },
    { name: "Soda Ayran", file: "soda-ayran.jpg", url: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=800&q=80" },
    { name: "Redbull Kokteyl", file: "redbull-kokteyl.jpg", url: "https://images.unsplash.com/photo-1514362545857-3bc16549766b?w=800&q=80" },
    { name: "Karışık Bazlama Tost", file: "bazlama-tost.jpg", url: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=800&q=80" },
    { name: "Patates Tabağı", file: "patates.jpg", url: "https://images.unsplash.com/photo-1576107232684-1279f39807f9?w=800&q=80" },
    { name: "Karışık Kızartma Tabağı", file: "kizartma.jpg", url: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800&q=80" },
    { name: "Fırın Sütlaç", file: "sutlac.jpg", url: "https://images.unsplash.com/photo-1488477181899-ea1e5d4a19a4?w=800&q=80" },
    { name: "Nargile", file: "nargile.jpg", url: "https://images.unsplash.com/photo-1543631927-11d76a4d3e53?w=800&q=80" },
    { name: "Ek Kafa", file: "ek-kafa.jpg", url: "https://images.unsplash.com/photo-1543631927-11d76a4d3e53?w=800&q=80" },
];

function download(url: string, dest: string): Promise<boolean> {
    return new Promise((resolve) => {
        const file = fs.createWriteStream(dest);
        const get = url.startsWith("https") ? https.get : http.get;

        const req = get(url, (res) => {
            // Redirect handling
            if ((res.statusCode === 301 || res.statusCode === 302) && res.headers.location) {
                file.close();
                fs.unlinkSync(dest);
                download(res.headers.location, dest).then(resolve);
                return;
            }
            if (res.statusCode !== 200) {
                file.close();
                fs.unlinkSync(dest);
                console.log(`    ✗ HTTP ${res.statusCode}: ${url}`);
                resolve(false);
                return;
            }
            res.pipe(file);
            file.on("finish", () => { file.close(); resolve(true); });
        });
        req.on("error", () => {
            file.close();
            try { fs.unlinkSync(dest); } catch { }
            resolve(false);
        });
    });
}

async function main() {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });

    let success = 0;
    let failed = 0;

    for (const item of TARGETS) {
        const dest = path.join(UPLOADS_DIR, item.file);
        process.stdout.write(`📥 ${item.name}... `);

        const ok = await download(item.url, dest);
        if (!ok) {
            failed++;
            continue;
        }

        // Veritabanını güncelle (adın büyük/küçük harf farklarını yoksay)
        const result = await prisma.product.updateMany({
            where: { name: { equals: item.name, mode: "insensitive" } },
            data: { imageUrl: `/uploads/${item.file}` },
        });

        if (result.count > 0) {
            console.log(`✓  (${(fs.statSync(dest).size / 1024).toFixed(0)} KB, ${result.count} ürün güncellendi)`);
            success++;
        } else {
            console.log(`⚠️  İndirme başarılı ama "${item.name}" veritabanında bulunamadı`);
        }
    }

    console.log(`\n✅ Tamamlandı: ${success} başarılı, ${failed} başarısız.`);
}

main()
    .catch((e) => { console.error(e); process.exit(1); })
    .finally(() => prisma.$disconnect());
