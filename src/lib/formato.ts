// Solo para MOSTRAR. El cliente nunca calcula dinero: los totales los calcula la base (regla 7 del contrato).
export function formatearPrecio(valor: number, moneda: string): string {
  try {
    return new Intl.NumberFormat("es-GT", { style: "currency", currency: moneda }).format(valor);
  } catch {
    return `${moneda} ${valor.toFixed(2)}`;
  }
}

// "50255550001" -> "https://wa.me/50255550001". Devuelve null si no parece un teléfono.
export function enlaceWhatsapp(telefono: string | null): string | null {
  if (!telefono) return null;
  const digitos = telefono.replace(/\D/g, "");
  return digitos.length >= 8 && digitos.length <= 15 ? `https://wa.me/${digitos}` : null;
}