import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";
import { env } from "./src/config/env";

const connectionString = env?.DATABASE_URL;

const adapter = new PrismaPg({
  connectionString,
});

export const prismaClient = new PrismaClient({ adapter });

export default prismaClient;
