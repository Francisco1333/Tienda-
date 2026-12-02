import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { configDirectorio } from "@/lib/config";
import { ErrorContrato } from "@/lib/datos/errores";

const TTL_ENCONTRADO_MS = 5 * 60 * 1000; // dominio conocido: 5 minutos
const TTL_VACIO_MS = 30 * 1000;           // dominio desconocido: 30 s
const MAX_ENTRADAS = 1000;                // tope para que hosts inventados no llenen la memoria

interface Entrada {
  baseId: string | null;
  expira: number;
}

const cache = new Map<string, Entrada>();
let cliente: SupabaseClient | null = null;

function clienteDirectorio(): SupabaseClient {
  if (!cliente) {
    const { url, serviceKey } = configDirectorio();
    cliente = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return cliente;
}

// Limpieza ligera; la normalización definitiva la hace normalizar_host() en el directorio.
export function normalizarHost(host: string): string {
  return host.trim().toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
}

// Regla 4b del contrato: dominio -> base_id. Solo se toma base_id.
export async function baseDeLaTienda(host: string): Promise<string | null> {
  const clave = normalizarHost(host);
  if (!clave || clave.length > 253) return null;

  const ahora = Date.now();
  const guardada = cache.get(clave);
  if (guardada && guardada.expira > ahora) return guardada.baseId;

  const { data, error } = await clienteDirectorio().rpc("resolver_base", { p_host: clave });

    if (error) {
    console.error("Directorio falló:", error.message, error.code);
    // Directorio caído: si hay una respuesta anterior (aunque vencida), se usa.
    if (guardada) return guardada.baseId;
    throw new ErrorContrato("ERROR_INTERNO", "No se pudo consultar el directorio");
  }

  const baseId = typeof data === "string" && data.length > 0 ? data : null;
  if (cache.size >= MAX_ENTRADAS) cache.clear();
  cache.set(clave, { baseId, expira: ahora + (baseId ? TTL_ENCONTRADO_MS : TTL_VACIO_MS) });
  return baseId;
}
