import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { ErrorContrato } from "@/lib/datos/errores";
import type { DatosSesion } from "@/lib/datos/tipos";
import { credencialesPanel } from "@/lib/panel/credenciales";

async function cliente() {
  const almacen = await cookies();
  const { url, anonKey } = credencialesPanel();
  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return almacen.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => almacen.set(name, value, options));
        } catch {
          // Desde un componente de servidor no se pueden escribir cookies: lo hace el proxy.
        }
      },
    },
  });
}

function traducir(error: { code?: string; message?: string }): ErrorContrato {
  switch (error.code) {
    case "invalid_credentials":
      return new ErrorContrato("NO_AUTORIZADO", "Correo o contraseña incorrectos");
    case "email_not_confirmed":
      return new ErrorContrato("NO_AUTORIZADO", "Confirma tu correo antes de entrar");
    default:
      console.error("Error de sesión sin traducir:", error.code, error.message);
      return new ErrorContrato("ERROR_INTERNO", "No se pudo completar la operación");
  }
}

export function crearSesionSupabase(): DatosSesion {
  return {
    async iniciarSesion(email, clave) {
      const supabase = await cliente();
      const { data, error } = await supabase.auth.signInWithPassword({ email, password: clave });
      if (error) throw traducir(error);
      return { usuario: { id: data.user.id, email: data.user.email ?? email } };
    },

    async cerrarSesion() {
      const supabase = await cliente();
      await supabase.auth.signOut();
    },

    async usuarioActual() {
      const supabase = await cliente();
      const { data } = await supabase.auth.getClaims();
      const claims = data?.claims;
      if (!claims?.sub) return null;
      return { id: claims.sub, email: typeof claims.email === "string" ? claims.email : "" };
    },
  };
}
