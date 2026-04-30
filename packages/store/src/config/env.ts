import { config } from "dotenv";
import path from "path";
import z from "zod";

const envPath = path.resolve(import.meta.dir, "../../.env");

config({ path: envPath });
const envSchema = z.object({
  DATABASE_URL: z.coerce.string().default(""),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error("Invalid environment configuration");
}

export const env = _env.data;
