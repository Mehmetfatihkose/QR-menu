import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { createToken, setAuthCookie } from "@/lib/auth";
import { success, apiError } from "@/lib/api-response";
import { withCors } from "@/lib/cors";

const bodySchema = z.object({
  email: z.string().min(1),
  password: z.string().min(1),
});

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  let res: ReturnType<typeof success>;

  try {
    const body = await request.json();
    const parsed = bodySchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues.map((i) => i.message).join("; ") || "Geçersiz giriş bilgileri";
      return withCors(origin, apiError("VALIDATION_ERROR", msg, 400));
    }
    const { email, password } = parsed.data;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return withCors(
        origin,
        apiError("UNAUTHORIZED", "Geçersiz e-posta veya şifre", 401)
      );
    }

    if (user.role !== "ADMIN") {
      return withCors(
        origin,
        apiError("FORBIDDEN", "Yetkisiz erişim", 403)
      );
    }

    const token = await createToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });
    await setAuthCookie(token);
    res = success({
      user: { id: user.id, email: user.email, role: user.role },
      token,
    });
  } catch (e) {
    console.error(e);
    return withCors(
      origin,
      apiError("INTERNAL_ERROR", "Sunucu hatası", 500)
    );
  }
  return withCors(origin, res);
}
