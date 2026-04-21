import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

export const db = globalThis.prisma || new PrismaClient({
  adapter: new PrismaPg(process.env.DATABASE_URL),
});

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db;
}
