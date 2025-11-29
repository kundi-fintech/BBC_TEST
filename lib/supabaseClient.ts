// Browser client uses the public anon key while the server client uses the service role key.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY ?? '';

// Browser client that stores session in cookies (for SSR compatibility)
export const supabase: SupabaseClient = createBrowserClient(
  supabaseUrl,
  supabaseAnonKey,
);
const supabaseServerInternal: SupabaseClient | null =
  supabaseServiceKey && supabaseServiceKey.length > 0
    ? createClient(supabaseUrl, supabaseServiceKey)
    : null;

export function getSupabaseServer(): SupabaseClient {
  if (!supabaseServerInternal) {
    throw new Error(
      'SUPABASE_SERVICE_KEY is required for server-side Supabase access.',
    );
  }

  return supabaseServerInternal;
}

/**
 * Creates a Supabase client for server components that reads the session from cookies.
 * Use this instead of getSupabaseServer() when you need to check the current user's session.
 * This function must be called from a server component or server action.
 */
export async function createServerClient(): Promise<SupabaseClient> {
  // Dynamic import to avoid importing server-only code in client components
  const { cookies } = await import('next/headers');
  const { createServerClient: createSSRServerClient } = await import('@supabase/ssr');
  
  const cookieStore = await cookies();

  return createSSRServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // The `setAll` method was called from a Server Component.
          // This can be ignored if you have middleware refreshing
          // user sessions.
        }
      },
    },
  });
}

