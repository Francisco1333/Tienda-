import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { configBase } from "@/lib/config";

const clientes = new Map<string, SupabaseClient>();

// Cliente con la llave secreta de una base. Solo para el servidor.
export function clienteServicio(baseId: string): SupabaseClient {
  let cliente = clientes.get(baseId);
  if (!cliente) {
    const config = configBase(baseId);
    cliente = createClient(config.url, config.serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    clientes.set(baseId, cliente);
  }
  return cliente;
}