import "server-only";
import { configBase } from "@/lib/config";
import { baseDeLaTienda } from "@/lib/datos/directorio";
import { ErrorContrato } from "@/lib/datos/errores";
import { clienteServicio } from "@/lib/datos/supabase/cliente";
import { crearDatosPublicosSupabase } from "@/lib/datos/supabase/publico";
import { crearSesionSupabase } from "@/lib/datos/supabase/sesion";
import type { DatosPublicos, DatosSesion } from "@/lib/datos/tipos";
import { idBasePanel } from "@/lib/panel/credenciales";

// host -> base -> adaptador correcto (regla 3 y 4b del contrato).
export async function datosPublicos(host: string): Promise<DatosPublicos> {
  const baseId = await baseDeLaTienda(host);
  if (!baseId) {
    throw new ErrorContrato("TIENDA_NO_DISPONIBLE", "Este dominio no pertenece a ninguna tienda");
  }
  const config = configBase(baseId);
  if (config.tipo === "supabase") {
    return crearDatosPublicosSupabase(clienteServicio(baseId));
  }
  throw new ErrorContrato("ERROR_INTERNO", `Tipo de base no soportado: ${config.tipo}`);
}

// Sesión del dueño. Hoy los usuarios viven en una sola base (BASE_PANEL, por defecto base-1).
export function datosSesion(): DatosSesion {
  const config = configBase(idBasePanel());
  if (config.tipo === "supabase") {
    return crearSesionSupabase();
  }
  throw new ErrorContrato("ERROR_INTERNO", `Tipo de base no soportado: ${config.tipo}`);
}
