import "server-only";

export type TipoBase = "supabase" | "aws";

export interface ConfigBase {
  id: string;
  tipo: TipoBase;
  url: string;
  anonKey: string;
  serviceKey: string;
}

function requerida(nombre: string): string {
  const valor = process.env[nombre];
  if (!valor) throw new Error(`Falta la variable de entorno ${nombre}`);
  return valor;
}

export function configDirectorio() {
  return {
    url: requerida("DIRECTORIO_URL"),
    serviceKey: requerida("DIRECTORIO_SERVICE_KEY"),
  };
}

// 'base-1' -> variables BASE_1_URL, BASE_1_ANON_KEY, BASE_1_SERVICE_KEY, BASE_1_TIPO (opcional)
export function configBase(baseId: string): ConfigBase {
  const prefijo = baseId.toUpperCase().replace(/-/g, "_");
  const tipo = (process.env[`${prefijo}_TIPO`] ?? "supabase") as TipoBase;
  return {
    id: baseId,
    tipo,
    url: requerida(`${prefijo}_URL`),
    anonKey: requerida(`${prefijo}_ANON_KEY`),
    serviceKey: requerida(`${prefijo}_SERVICE_KEY`),
  };
}
// Dominio de la plataforma (portada y panel). Cualquier otro dominio se trata como una tienda.
// Variable HOST_PLATAFORMA en .env.local, sin https:// ni puerto (ej. 'tuplataforma.com'). En local: 'localhost'.
export function hostPlataforma(): string {
  return (process.env.HOST_PLATAFORMA ?? "localhost").trim().toLowerCase();
}