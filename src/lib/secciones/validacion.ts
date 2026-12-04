// Lo que llega de la base (tema y secciones) lo escribe el cliente desde el panel:
// se trata SIEMPRE como dato no confiable. Aquí vive toda la validación.
// Regla: nada de esto se pinta como HTML; React escapa el texto y las URLs pasan por estos filtros.

// Caracteres de control (se deja pasar tabulador, salto de línea y retorno).
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g;

export function textoLimpio(valor: string, max: number): string {
  return valor.replace(CONTROL, "").trim().slice(0, max);
}

export function esColorHex(valor: unknown): valor is string {
  return typeof valor === "string" && /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(valor);
}

// "#ABC" -> "#aabbcc". Siempre 6 dígitos y en minúsculas.
export function normalizarHex(hex: string): string {
  const h = hex.slice(1).toLowerCase();
  const completo = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return `#${completo}`;
}

// Sin espacios, sin controles y sin "\" (el navegador trata "/\x" como "//x").
const PROHIBIDOS_EN_URL = /[\u0000-\u001f\u007f\\\s]/;

function limpiarUrl(valor: unknown): string | null {
  if (typeof valor !== "string") return null;
  const t = valor.trim();
  if (t === "" || t.length > 2000 || PROHIBIDOS_EN_URL.test(t)) return null;
  return t;
}

// "/ruta" sí; "//otro-sitio.com" no (es una dirección absoluta disfrazada).
function esRutaRelativa(t: string): boolean {
  return t.startsWith("/") && !t.startsWith("//");
}

function soloProtocolos(t: string, permitidos: readonly string[]): string | null {
  try {
    const u = new URL(t);
    return permitidos.includes(u.protocol) ? u.toString() : null;
  } catch {
    return null;
  }
}

// Imágenes: https o una ruta propia. Nunca javascript:, data: ni http plano.
export function urlImagenSegura(valor: unknown): string | null {
  const t = limpiarUrl(valor);
  if (!t) return null;
  if (esRutaRelativa(t)) return t;
  return soloProtocolos(t, ["https:"]);
}

// Enlaces de botones: https, ruta propia, ancla, teléfono o correo.
export function enlaceSeguro(valor: unknown): string | null {
  const t = limpiarUrl(valor);
  if (!t) return null;
  if (esRutaRelativa(t) || t.startsWith("#")) return t;
  return soloProtocolos(t, ["https:", "tel:", "mailto:"]);
}