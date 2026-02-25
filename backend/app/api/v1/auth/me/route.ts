import { NextRequest } from "next/server";
import { getAuth } from "@/lib/auth";
import { success, apiError } from "@/lib/api-response";
import { withCors } from "@/lib/cors";

export async function GET(request: NextRequest) {
  const origin = request.headers.get("origin");
  const payload = await getAuth();
  if (!payload) {
    return withCors(origin, apiError("UNAUTHORIZED", "Oturum bulunamadı", 401));
  }
  return withCors(
    origin,
    success({
      id: Number(payload.sub),
      email: payload.email,
      role: payload.role,
    })
  );
}
