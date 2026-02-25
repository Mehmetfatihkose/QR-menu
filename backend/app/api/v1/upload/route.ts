import { NextRequest } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { getAuth, requireAdmin } from "@/lib/auth";
import { success, apiError } from "@/lib/api-response";
import { withCors } from "@/lib/cors";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 3 * 1024 * 1024; // 3MB

function safeFilename(mime: string): string {
  const ext = mime === "image/png" ? ".png" : mime === "image/webp" ? ".webp" : ".jpg";
  const base = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  return base + ext;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const auth = await getAuth();
  if (!requireAdmin(auth)) {
    return withCors(origin, apiError("FORBIDDEN", "Yetkisiz erişim", 403));
  }
  try {
    const formData = await request.formData();
    const file = formData.get("file") ?? formData.get("image");
    if (!file || typeof file === "string") {
      return withCors(origin, apiError("BAD_REQUEST", "Dosya gerekli", 400));
    }
    const blob = file as Blob;
    if (!ALLOWED_TYPES.includes(blob.type)) {
      return withCors(origin, apiError("BAD_REQUEST", "Sadece jpg, png, webp kabul edilir", 400));
    }
    if (blob.size > MAX_SIZE) {
      return withCors(origin, apiError("BAD_REQUEST", "Dosya boyutu 3MB'dan küçük olmalı", 400));
    }
    const uploadDir = process.env.UPLOAD_DIR || path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    const finalName = safeFilename(blob.type);
    const filePath = path.join(uploadDir, finalName);
    const buffer = Buffer.from(await blob.arrayBuffer());
    await writeFile(filePath, buffer);
    const url = "/uploads/" + finalName;
    return withCors(origin, success({ url }));
  } catch (e) {
    console.error(e);
    return withCors(origin, apiError("INTERNAL_ERROR", "Yükleme hatası", 500));
  }
}
