import { PrismaClient } from "@prisma/client";
const globalDb = globalThis as unknown as { collegeDb?: PrismaClient };
export const db = globalDb.collegeDb ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalDb.collegeDb = db;
