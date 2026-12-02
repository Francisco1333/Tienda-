// Sin "server-only" a propósito: también lo usa el proxy.
export function idBasePanel(): string {
  return process.env.BASE_PANEL ?? "base-1";
}

export function credencialesPanel(): { url: string; anonKey: string } {
  const prefijo = idBasePanel().toUpperCase().replace(/-/g, "_");
  const url = process.env[`${prefijo}_URL`];
  const anonKey = process.env[`${prefijo}_ANON_KEY`];
  if (!url || !anonKey) {
    throw new Error(`Faltan ${prefijo}_URL o ${prefijo}_ANON_KEY en .env.local`);
  }
  return { url, anonKey };
}
