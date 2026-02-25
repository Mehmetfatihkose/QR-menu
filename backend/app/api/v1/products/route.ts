import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getAuth, requireAdmin } from "@/lib/auth";
import { success, apiError } from "@/lib/api-response";
import { withCors } from "@/lib/cors";
import { productToApi } from "@/lib/serialize";

const createSchema = z.object({
  category_id: z.number().int().positive(),
  name: z.string().min(1).max(200),
  description: z.string().max(2000).optional().default(""),
  price: z.number().int().min(0),
  image_url: z.string().max(500).optional().nullable(),
  active: z.boolean().optional().default(true),
  sort_order: z.number().int().min(0).optional().default(0),
});

export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  const { searchParams } = new URL(request.url);
  const all = searchParams.get("all") === "true";
  const categoryId = searchParams.get("categoryId");
  const auth = await getAuth();
  const isAdmin = auth && requireAdmin(auth);

  const where: { active?: number; categoryId?: number } = {};
  if (!isAdmin || !all) where.active = 1;
  if (categoryId) {
    const catId = parseInt(categoryId, 10);
    if (!Number.isNaN(catId)) where.categoryId = catId;
  }
  const rows = await prisma.product.findMany({
    where: Object.keys(where).length ? where : undefined,
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return withCors(origin, success(rows.map(productToApi)));
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const auth = await getAuth();
  if (!requireAdmin(auth)) {
    return withCors(origin, apiError("FORBIDDEN", "Yetkisiz erişim", 403));
  }
  try {
    const body = await request.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues.map((i) => i.message).join("; ") || "Geçersiz veri";
      return withCors(origin, apiError("VALIDATION_ERROR", msg, 400));
    }
    const cat = await prisma.category.findUnique({
      where: { id: parsed.data.category_id },
    });
    if (!cat) {
      return withCors(origin, apiError("BAD_REQUEST", "Kategori bulunamadı", 400));
    }
    const row = await prisma.product.create({
      data: {
        categoryId: parsed.data.category_id,
        name: parsed.data.name,
        description: parsed.data.description ?? "",
        price: parsed.data.price,
        imageUrl: parsed.data.image_url ?? null,
        active: parsed.data.active ? 1 : 0,
        sortOrder: parsed.data.sort_order,
      },
    });
    return withCors(origin, success(productToApi(row), 201));
  } catch (e) {
    console.error(e);
    return withCors(origin, apiError("INTERNAL_ERROR", "Sunucu hatası", 500));
  }
}
