import { NextResponse } from "next/server";

const ALLOWED_ORIGINS = (
  process.env.CORS_ORIGINS ||
  "http://localhost:5173,http://127.0.0.1:5173,https://hayalkosesi.store,http://hayalkosesi.store,https://www.hayalkosesi.store"
).split(",");

export function withCors(
  origin: string | null,
  response: NextResponse
): NextResponse {
  const allowOrigin =
    origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  response.headers.set("Access-Control-Allow-Origin", allowOrigin);
  response.headers.set("Access-Control-Allow-Credentials", "true");
  response.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  response.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );
  return response;
}

export function corsPreflight(origin: string | null): NextResponse {
  const res = new NextResponse(null, { status: 204 });
  return withCors(origin, res);
}
