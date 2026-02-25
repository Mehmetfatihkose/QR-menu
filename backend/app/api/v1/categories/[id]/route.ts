import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getAuth, requireAdmin } from "@/lib/auth";
import { success, apiError } from "@/lib/api-response";
import { withCors } from "@/lib/cors";
import { categoryToApi } from "@/lib/serialize";

const updateSchema = z.object({
  name: z.string().min(1).max(200).optional(),
  active: z.boolean().optional(),
  sort_order: z.number().int().min(0).optional(),
});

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
    const existing = await prisma.category.findUnique({ where: { id: idNum } });
    if (!existing) {
      return withCors(origin, apiError("NOT_FOUND", "Kategori bulunamadı", 404));
    }
    const data: { name?: string; active?: number; sortOrder?: number } = {};
    if (parsed.data.name !== undefined) data.name = parsed.data.name;
    if (parsed.data.active !== undefined) data.active = parsed.data.active ? 1 : 0;
    if (parsed.data.sort_order !== undefined) data.sortOrder = parsed.data.sort_order;
    const row =
      Object.keys(data).length > 0
        ? await prisma.category.update({ where: { id: idNum }, data })
        : await prisma.category.findUniqueOrThrow({ where: { id: idNum } });
    return withCors(origin, success(categoryToApi(row)));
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
  const existing = await prisma.category.findUnique({ where: { id: idNum } });
  if (!existing) {
    return withCors(origin, apiError("NOT_FOUND", "Kategori bulunamadı", 404));
  }
  await prisma.category.delete({ where: { id: idNum } });
  return withCors(origin, success({ deleted: true }));
}
