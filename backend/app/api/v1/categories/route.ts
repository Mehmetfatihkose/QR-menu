import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getAuth, requireAdmin } from "@/lib/auth";
import { success, apiError } from "@/lib/api-response";
import { withCors } from "@/lib/cors";
import { categoryToApi } from "@/lib/serialize";

const createSchema = z.object({
  name: z.string().min(1).max(200),
  active: z.boolean().optional().default(true),
  sort_order: z.number().int().min(0).optional().default(0),
});

export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  const auth = await getAuth();
  const isAdmin = auth && requireAdmin(auth);
  const rows = await prisma.category.findMany({
    where: isAdmin ? undefined : { active: 1 },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return withCors(origin, success(rows.map(categoryToApi)));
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
    const { name, active, sort_order } = parsed.data;
    const row = await prisma.category.create({
      data: {
        name,
        active: active ? 1 : 0,
        sortOrder: sort_order,
      },
    });
    return withCors(origin, success(categoryToApi(row), 201));
  } catch (e) {
    console.error(e);
    return withCors(origin, apiError("INTERNAL_ERROR", "Sunucu hatası", 500));
  }
}
