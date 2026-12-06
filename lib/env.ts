import "server-only";
import { z } from "zod";

const ServerEnvSchema = z.object({
  EDAMAM_APP_ID: z.string().min(1, "EDAMAM_APP_ID is required"),
  EDAMAM_APP_KEY: z.string().min(1, "EDAMAM_APP_KEY is required"),
  EDAMAM_BASE_URL: z
    .url()
    .default("https://api.edamam.com/api/recipes/v2")
    .transform((url) => url.replace(/\/+$/, "")),
});

export type ServerEnv = z.infer<typeof ServerEnvSchema>;

let cached: ServerEnv | null = null;

/**
 * Validated server-side environment. Parsed lazily so that `next build`
 * does not fail when credentials are only provided at runtime.
 */
export function getServerEnv(): ServerEnv {
  if (cached) return cached;

  const parsed = ServerEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((issue) => issue.message).join(", ");
    throw new Error(`Invalid server environment: ${issues}`);
  }

  cached = parsed.data;
  return cached;
}
