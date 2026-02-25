import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getAuth, requireAdmin } from "@/lib/auth";
import { success, apiError } from "@/lib/api-response";
import { withCors } from "@/lib/cors";
import { productToApi } from "@/lib/serialize";

const updateSchema = z.object({
  category_id: z.number().int().positive().optional(),
  name: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  price: z.number().int().min(0).optional(),
  image_url: z.string().max(500).optional().nullable(),
  active: z.boolean().optional(),
  sort_order: z.number().int().min(0).optional(),
});

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const origin = request.headers.get("origin");
  const auth = await getAuth();
  if (!requireAdmin(auth)) {
    return withCors(origin, apiError("FORBIDDEN", "Yetkisiz erişim", 403));
  }
  const { id } = await params;
  const idNum = parseInt(id, 10);
  if (Number.isNaN(idNum)) {
    return withCors(origin, apiError("BAD_REQUEST", "Geçersiz ID", 400));
  }
  const row = await prisma.product.findUnique({ where: { id: idNum } });
  if (!row) {
    return withCors(origin, apiError("NOT_FOUND", "Ürün bulunamadı", 404));
  }
  return withCors(origin, success(productToApi(row)));
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const origin = request.headers.get("origin");
  const auth = await getAuth();
  if (!requireAdmin(auth)) {
    return withCors(origin, apiError("FORBIDDEN", "Yetkisiz erişim", 403));
  }
  const { id } = await params;
  const idNum = parseInt(id, 10);
  if (Number.isNaN(idNum)) {
    return withCors(origin, apiError("BAD_REQUEST", "Geçersiz ID", 400));
  }
  try {
    const body = await request.json();
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues.map((i) => i.message).join("; ") || "Geçersiz veri";
      return withCors(origin, apiError("VALIDATION_ERROR", msg, 400));
    }
    const existing = await prisma.product.findUnique({ where: { id: idNum } });
    if (!existing) {
      return withCors(origin, apiError("NOT_FOUND", "Ürün bulunamadı", 404));
    }
    if (parsed.data.category_id !== undefined) {
      const cat = await prisma.category.findUnique({
        where: { id: parsed.data.category_id },
      });
      if (!cat) {
        return withCors(origin, apiError("BAD_REQUEST", "Kategori bulunamadı", 400));
      }
    }
    const data: {
      categoryId?: number;
      name?: string;
      description?: string;
      price?: number;
      imageUrl?: string | null;
      active?: number;
      sortOrder?: number;
    } = {};
    if (parsed.data.category_id !== undefined) data.categoryId = parsed.data.category_id;
    if (parsed.data.name !== undefined) data.name = parsed.data.name;
    if (parsed.data.description !== undefined) data.description = parsed.data.description;
    if (parsed.data.price !== undefined) data.price = parsed.data.price;
    if (parsed.data.image_url !== undefined) data.imageUrl = parsed.data.image_url;
    if (parsed.data.active !== undefined) data.active = parsed.data.active ? 1 : 0;
    if (parsed.data.sort_order !== undefined) data.sortOrder = parsed.data.sort_order;
    const row =
      Object.keys(data).length > 0
        ? await prisma.product.update({ where: { id: idNum }, data })
        : await prisma.product.findUniqueOrThrow({ where: { id: idNum } });
    return withCors(origin, success(productToApi(row)));
  } catch (e) {
    console.error(e);
    return withCors(origin, apiError("INTERNAL_ERROR", "Sunucu hatası", 500));
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const origin = request.headers.get("origin");
  const auth = await getAuth();
  if (!requireAdmin(auth)) {
    return withCors(origin, apiError("FORBIDDEN", "Yetkisiz erişim", 403));
  }
  const { id } = await params;
  const idNum = parseInt(id, 10);
  if (Number.isNaN(idNum)) {
    return withCors(origin, apiError("BAD_REQUEST", "Geçersiz ID", 400));
  }
  const existing = await prisma.product.findUnique({ where: { id: idNum } });
  if (!existing) {
    return withCors(origin, apiError("NOT_FOUND", "Ürün bulunamadı", 404));
  }
  await prisma.product.delete({ where: { id: idNum } });
  return withCors(origin, success({ deleted: true }));
}
