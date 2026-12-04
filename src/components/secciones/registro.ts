import { seccionBanner } from "./Banner";
import type { DefinicionSeccion } from "./definicion";
import { seccionImagenConTexto } from "./ImagenConTexto";
import { seccionProductosDestacados } from "./ProductosDestacados";
import { seccionTexto } from "./Texto";

// Todas las secciones que existen. Para agregar una: crear su archivo y sumarla a esta lista.
// Es un Map (no un objeto) para que un "tipo" guardado en la base como "constructor" no encuentre nada.
const DEFINICIONES: readonly DefinicionSeccion[] = [
  seccionBanner,
  seccionProductosDestacados,
  seccionTexto,
  seccionImagenConTexto,
];

export const REGISTRO: ReadonlyMap<string, DefinicionSeccion> = new Map(
  DEFINICIONES.map((d) => [d.tipo, d]),
);

// El editor del panel (fase 3) usará esta lista para ofrecer "Agregar sección".
export function listarDefiniciones(): readonly DefinicionSeccion[] {
  return DEFINICIONES;
}