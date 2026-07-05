import { z } from 'zod';

/**
 * Validates all required environment variables once, at boot.
 * Fails fast with a clear message instead of a mysterious runtime error
 * deep inside a service call the first time someone hits a feature.
 */
const envSchema = z.object({
  VITE_RAWG_API_KEY: z
    .string()
    .min(1, 'VITE_RAWG_API_KEY is required (get one at rawg.io/apidocs)'),
  VITE_SUPABASE_URL: z.string().url('VITE_SUPABASE_URL must be a valid URL'),
  VITE_SUPABASE_ANON_KEY: z.string().min(1, 'VITE_SUPABASE_ANON_KEY is required'),
});

function loadEnv() {
  const result = envSchema.safeParse(import.meta.env);

  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  - ${i.path.join('.')}: ${i.message}`)
      .join('\n');
    console.error(
      `\n[env] Missing or invalid environment variables:\n${issues}\n\nCopy .env.example to .env and fill in real values.\n`,
    );
    // In dev we throw loudly; in a deployed build this should never happen
    // because the platform's env vars are configured ahead of the build.
    if (import.meta.env.DEV) {
      throw new Error('Invalid environment configuration. See console for details.');
    }
  }

  return result.success
    ? result.data
    : ({
        VITE_RAWG_API_KEY: '',
        VITE_SUPABASE_URL: '',
        VITE_SUPABASE_ANON_KEY: '',
      } as z.infer<typeof envSchema>);
}

export const env = loadEnv();
