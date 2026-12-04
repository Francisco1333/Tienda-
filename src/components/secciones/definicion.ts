import type { ReactNode } from "react";
import type { DatosPublicos, Tienda } from "@/lib/datos/tipos";
import type { CampoAjuste, ValoresAjustes } from "@/lib/secciones/ajustes";

// Lo que cualquier sección puede usar para pintarse. Todo llega ya validado.
// "datos" es la capa de datos del contrato: las secciones nunca hablan con la base directamente.
export interface ContextoTienda {
  host: string;
  tienda: Tienda;
  datos: DatosPublicos;
}

export interface PropsSeccion {
  ajustes: ValoresAjustes;
  contexto: ContextoTienda;
}

// Una sección = su nombre + sus ajustes editables + el componente que la pinta.
// Para crear una sección nueva: un archivo con su DefinicionSeccion y una línea en registro.ts.
export interface DefinicionSeccion {
  tipo: string; // clave que se guarda en la base: {"tipo": "banner"}
  etiqueta: string; // nombre que verá el cliente en el editor
  descripcion: string;
  ajustes: readonly CampoAjuste[];
  // Componente de servidor: puede ser async para pedir sus propios datos.
  Componente: (props: PropsSeccion) => ReactNode | Promise<ReactNode>;
}