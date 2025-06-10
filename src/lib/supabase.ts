import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

// Server-side client untuk Server Components dan API Routes
export async function createClient() {
  const cookieStore = await cookies();

  const supabase = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      auth: {
        storage: {
          getItem: (key: string) => {
            const cookie = cookieStore.get(key);
            return cookie?.value || null;
          },
          setItem: (key: string, value: string) => {
            try {
              cookieStore.set(key, value, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                path: "/",
                maxAge: 60 * 60 * 24 * 7, // 7 days
              });
            } catch (error) {
              // Ignore errors when setting cookies in Server Components
              if (process.env.NODE_ENV === "development") {
                console.warn(
                  "Failed to set cookie in Server Component:",
                  error
                );
              }
            }
          },
          removeItem: (key: string) => {
            try {
              cookieStore.delete(key);
            } catch (error) {
              // Ignore errors when removing cookies in Server Components
              if (process.env.NODE_ENV === "development") {
                console.warn(
                  "Failed to remove cookie in Server Component:",
                  error
                );
              }
            }
          },
        },
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    }
  );

  return supabase;
}
