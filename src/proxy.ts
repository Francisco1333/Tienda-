import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { credencialesPanel } from "@/lib/panel/credenciales";

export async function proxy(request: NextRequest) {
  let respuesta = NextResponse.next({ request });
  const { url, anonKey } = credencialesPanel();

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers?: Record<string, string>) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        respuesta = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          respuesta.cookies.set(name, value, options),
        );
        Object.entries(headers ?? {}).forEach(([k, v]) => respuesta.headers.set(k, v));
      },
    },
  });

  await supabase.auth.getClaims(); // renueva el token si hace falta
  return respuesta;
}

// Solo rutas del panel: las tiendas públicas no pasan por aquí.
export const config = {
  matcher: ["/panel/:path*", "/ingresar", "/registro"],
};
