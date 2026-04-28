import z from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().default(3000)
})


const _env = envSchema.safeParse(process.env)

if(!_env.success) {
    console.error("Invalid environment configuration")
    process.exit(1)
}

export const env = _env.data