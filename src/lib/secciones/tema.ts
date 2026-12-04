import { esColorHex, normalizarHex, urlImagenSegura } from "./validacion";

// El tema de la tienda (tiendas.tema) se convierte en variables CSS --tp-* que usan todas las secciones.
// Así una misma sección se ve distinta en cada tienda sin tocar código.

export interface Tema {
  primario: string;
  fondo: string;
  texto: string;
  acento: string;
  tipografia: string;
  logoUrl: string | null;
}

// Mismos valores que el default de la columna tiendas.tema.
export const TEMA_POR_DEFECTO: Tema = {
  primario: "#111111",
  fondo: "#ffffff",
  texto: "#111111",
  acento: "#e11d48",
  tipografia: "Inter",
  logoUrl: null,
};

// Lista cerrada de tipografías: el cliente elige un nombre, nunca escribe CSS.
// (Cargar fuentes web propias de cada tienda queda para una fase posterior.)
const SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
export const TIPOGRAFIAS: ReadonlyMap<string, string> = new Map([
  ["Inter", `Inter, ${SANS}`],
  ["Sistema", SANS],
  ["Serif", 'ui-serif, Georgia, Cambria, "Times New Roman", serif'],
  ["Mono", 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'],
]);

export function leerTema(crudo: unknown): Tema {
  const o: Record<string, unknown> =
    typeof crudo === "object" && crudo !== null && !Array.isArray(crudo)
      ? (crudo as Record<string, unknown>)
      : {};

  const color = (clave: string, defecto: string): string => {
    const v = o[clave];
    return esColorHex(v) ? normalizarHex(v) : defecto;
  };

  const tipografia =
    typeof o.tipografia === "string" && TIPOGRAFIAS.has(o.tipografia)
      ? o.tipografia
      : TEMA_POR_DEFECTO.tipografia;

  return {
    primario: color("primario", TEMA_POR_DEFECTO.primario),
    fondo: color("fondo", TEMA_POR_DEFECTO.fondo),
    texto: color("texto", TEMA_POR_DEFECTO.texto),
    acento: color("acento", TEMA_POR_DEFECTO.acento),
    tipografia,
    logoUrl: urlImagenSegura(o.logo_url ?? o.logoUrl),
  };
}

// Luminancia relativa (WCAG) de un color "#rrggbb".
function luminancia(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const canal = (c: number): number => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * canal((n >> 16) & 255) + 0.7152 * canal((n >> 8) & 255) + 0.0722 * canal(n & 255);
}

const NEGRO = "#111111";
const BLANCO = "#ffffff";

// Color de texto con mejor contraste sobre un fondo (para botones y banners de cualquier color).
export function textoSobre(fondoHex: string): string {
  const l = luminancia(fondoHex);
  const conBlanco = (luminancia(BLANCO) + 0.05) / (l + 0.05);
  const conNegro = (l + 0.05) / (luminancia(NEGRO) + 0.05);
  return conBlanco >= conNegro ? BLANCO : NEGRO;
}

// Variables CSS de la tienda. Se ponen en el contenedor de la página (ver PaginaTienda).
export function estilosTema(tema: Tema): Record<string, string> {
  return {
    "--tp-primario": tema.primario,
    "--tp-sobre-primario": textoSobre(tema.primario),
    "--tp-fondo": tema.fondo,
    "--tp-texto": tema.texto,
    "--tp-acento": tema.acento,
    "--tp-sobre-acento": textoSobre(tema.acento),
    "--tp-fuente": TIPOGRAFIAS.get(tema.tipografia) ?? TIPOGRAFIAS.get("Inter")!,
  };
}