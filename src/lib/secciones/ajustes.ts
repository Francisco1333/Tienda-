import {
  enlaceSeguro,
  esColorHex,
  normalizarHex,
  textoLimpio,
  urlImagenSegura,
} from "./validacion";

// Cada sección declara sus ajustes con estos descriptores (como el "schema" de Shopify).
// Sirven para dos cosas con el mismo código:
//   1. normalizarAjustes(): convierte lo que hay guardado en la base en valores seguros.
//   2. El editor del panel (fase 3): genera el formulario de cada sección leyendo esta lista.

export type ValorAjuste = string | number | boolean | null;
export type ValoresAjustes = Record<string, ValorAjuste>;

interface CampoBase {
  id: string;
  etiqueta: string;
}

export type CampoAjuste =
  | (CampoBase & { tipo: "texto"; porDefecto: string; max: number; multilinea?: boolean })
  | (CampoBase & { tipo: "numero"; porDefecto: number; min: number; max: number })
  | (CampoBase & { tipo: "imagen" })
  | (CampoBase & { tipo: "enlace" })
  | (CampoBase & { tipo: "color"; porDefecto: string | null })
  | (CampoBase & {
      tipo: "opcion";
      porDefecto: string;
      opciones: readonly { valor: string; etiqueta: string }[];
    })
  | (CampoBase & { tipo: "booleano"; porDefecto: boolean });

// Tope de secciones por página (la base ya limita el JSON a 50 KB).
export const MAX_SECCIONES = 40;

function esObjeto(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// Un valor inválido o ausente cae al valor por defecto. Nunca lanza error:
// una sección mal guardada no debe tumbar la tienda.
export function normalizarAjustes(campos: readonly CampoAjuste[], crudo: unknown): ValoresAjustes {
  const origen: Record<string, unknown> = esObjeto(crudo) ? crudo : {};
  const salida: ValoresAjustes = {};

  for (const campo of campos) {
    const v = origen[campo.id];
    switch (campo.tipo) {
      case "texto": {
        if (typeof v !== "string") {
          salida[campo.id] = campo.porDefecto;
          break;
        }
        const t = textoLimpio(v, campo.max);
        salida[campo.id] = campo.multilinea ? t : t.replace(/\s*[\r\n]+\s*/g, " ");
        break;
      }
      case "numero":
        salida[campo.id] =
          typeof v === "number" && Number.isFinite(v)
            ? Math.min(Math.max(Math.trunc(v), campo.min), campo.max)
            : campo.porDefecto;
        break;
      case "imagen":
        salida[campo.id] = urlImagenSegura(v);
        break;
      case "enlace":
        salida[campo.id] = enlaceSeguro(v);
        break;
      case "color":
        salida[campo.id] = esColorHex(v) ? normalizarHex(v) : campo.porDefecto;
        break;
      case "opcion":
        salida[campo.id] =
          typeof v === "string" && campo.opciones.some((o) => o.valor === v)
            ? v
            : campo.porDefecto;
        break;
      case "booleano":
        salida[campo.id] = typeof v === "boolean" ? v : campo.porDefecto;
        break;
    }
  }
  return salida;
}

// Lectores con tipo para los componentes (los valores ya vienen normalizados).
export function leerTexto(a: ValoresAjustes, id: string): string {
  const v = a[id];
  return typeof v === "string" ? v : "";
}

export function leerNumero(a: ValoresAjustes, id: string, defecto = 0): number {
  const v = a[id];
  return typeof v === "number" ? v : defecto;
}

export function leerUrl(a: ValoresAjustes, id: string): string | null {
  const v = a[id];
  return typeof v === "string" && v !== "" ? v : null;
}

// Una sección guardada en la base tiene la forma {"id": "a1", "tipo": "banner", ...ajustes}.
// "visible": false la oculta sin borrarla (el editor la usará).
export interface SeccionLeida {
  id: string;
  tipo: string;
  visible: boolean;
  crudo: Record<string, unknown>;
}

export function leerSeccion(valor: unknown, indice: number): SeccionLeida | null {
  if (!esObjeto(valor)) return null;
  const { tipo, id, visible } = valor;
  if (typeof tipo !== "string" || !/^[a-z][a-z0-9_]{0,39}$/.test(tipo)) return null;
  return {
    id: typeof id === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(id) ? id : `s${indice}`,
    tipo,
    visible: visible !== false,
    crudo: valor,
  };
}