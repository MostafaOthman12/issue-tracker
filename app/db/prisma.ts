import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

const host = process.env.DB_HOST ?? "localhost";
const port = Number(process.env.DB_PORT ?? 3306);
const isLocalDb = host === "localhost" || host === "127.0.0.1";
const useSsl =
  process.env.DB_SSL === "true" ||
  (process.env.DB_SSL !== "false" && (!isLocalDb || port === 4000));

const adapter = new PrismaMariaDb({
  host,
  port,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5,
  connectTimeout: 10000,
  ...(useSsl ? { ssl: { rejectUnauthorized: true } } : {}),
});

// Singleton pattern to prevent multiple PrismaClient instances in development
// (Next.js hot-reload creates new module instances on each refresh)
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
