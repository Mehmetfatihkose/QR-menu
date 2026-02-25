import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getAuth, requireAdmin } from "@/lib/auth";
import { success, apiError } from "@/lib/api-response";
import { withCors } from "@/lib/cors";

const bodySchema = z.object({
  order: z.array(z.object({ id: z.number(), sort_order: z.number() })),
});

export async function PATCH(request: NextRequest) {
  const origin = request.headers.get("origin");
  const auth = await getAuth();
  if (!requireAdmin(auth)) {
    return withCors(origin, apiError("FORBIDDEN", "Yetkisiz erişim", 403));
  }
  try {
    const body = await request.json();
    const parsed = bodySchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues.map((i) => i.message).join("; ") || "Geçersiz veri";
      return withCors(origin, apiError("VALIDATION_ERROR", msg, 400));
    }
    await prisma.$transaction(
      parsed.data.order.map(({ id, sort_order }) =>
        prisma.category.update({
          where: { id },
          data: { sortOrder: sort_order },
        })
      )
    );
    return withCors(origin, success({ ok: true }));
  } catch (e) {
    console.error(e);
    return withCors(origin, apiError("INTERNAL_ERROR", "Sunucu hatası", 500));
  }
}
