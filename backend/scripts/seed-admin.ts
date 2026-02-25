import bcrypt from "bcryptjs";
import { prisma } from "../lib/db";

const email = process.env.ADMIN_SEED_EMAIL || "admin@qrmenu.local";
const password = process.env.ADMIN_SEED_PASSWORD || "Admin123!";

async function main() {
  const existing = await prisma.user.findFirst();
  if (existing) {
    console.log("Users table already has data. Skipping seed.");
    return;
  }
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.create({
    data: { email, passwordHash, role: "ADMIN" },
  });
  console.log("Admin user created:", email);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
