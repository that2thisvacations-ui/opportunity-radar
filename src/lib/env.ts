import { z } from "zod";

const envSchema = z.object({
  OPENAI_API_KEY: z.string().min(20).optional(),
  OPENAI_MODEL: z.string().default("gpt-5-mini"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(20).optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20).optional(),
  NEXT_PUBLIC_SHOW_BUILD_WEEK_BADGE: z.enum(["true", "false"]).default("true"),
});

export const env = envSchema.parse({
  OPENAI_API_KEY: process.env.OPENAI_API_KEY || undefined,
  OPENAI_MODEL: process.env.OPENAI_MODEL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || undefined,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || undefined,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || undefined,
  NEXT_PUBLIC_SHOW_BUILD_WEEK_BADGE: process.env.NEXT_PUBLIC_SHOW_BUILD_WEEK_BADGE,
});
