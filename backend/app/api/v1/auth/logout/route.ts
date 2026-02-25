import { NextRequest } from "next/server";
import { clearAuthCookie } from "@/lib/auth";
import { success } from "@/lib/api-response";
import { withCors } from "@/lib/cors";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  await clearAuthCookie();
  return withCors(origin, success({ ok: true }));
}
