import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Portada } from "@/components/plataforma/Portada";
import { PaginaTienda } from "@/components/tienda/PaginaTienda";
import { TiendaNoDisponible } from "@/components/tienda/TiendaNoDisponible";
import { hostPlataforma } from "@/lib/config";
import { datosPublicos } from "@/lib/datos";
import { normalizarHost } from "@/lib/datos/directorio";
import { ErrorContrato } from "@/lib/datos/errores";
import type { DatosPublicos, Tienda } from "@/lib/datos/tipos";
import { DESCRIPCION_PLATAFORMA, NOMBRE_PLATAFORMA } from "@/lib/plataforma";

// Una sola página para todo el sistema: el dominio que se visita decide qué se muestra.
//   - el dominio de la plataforma (HOST_PLATAFORMA)  -> portada con el botón de iniciar sesión
//   - cualquier otro dominio                         -> la tienda de ese dominio

async function hostActual(): Promise<string> {
  const h = await headers();
  const crudo = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  return normalizarHost(crudo.split(",")[0] ?? "");
}

function esDominioDePlataforma(host: string): boolean {
  const plataforma = normalizarHost(hostPlataforma());
  return host === plataforma || host === `www.${plataforma}`;
}

type Carga =
  | { tipo: "no_existe" }
  | { tipo: "no_disponible" }
  | { tipo: "ok"; tienda: Tienda; datos: DatosPublicos };

// cache(): generateMetadata y la página comparten el resultado dentro de la misma petición.
const cargarTienda = cache(async (host: string): Promise<Carga> => {
  let datos: DatosPublicos;
  try {
    datos = await datosPublicos(host);
  } catch (e) {
    if (e instanceof ErrorContrato && e.codigo === "TIENDA_NO_DISPONIBLE") return { tipo: "no_existe" };
    throw e;
  }

  const estado = await datos.obtenerEstadoTienda(host);
  if (estado === null) return { tipo: "no_existe" };
  if (estado !== "activa") return { tipo: "no_disponible" };

  const tienda = await datos.obtenerTienda(host);
  if (!tienda) return { tipo: "no_existe" };
  return { tipo: "ok", tienda, datos };
});

export async function generateMetadata(): Promise<Metadata> {
  const host = await hostActual();
  if (esDominioDePlataforma(host)) {
    return { title: NOMBRE_PLATAFORMA, description: DESCRIPCION_PLATAFORMA };
  }
  const carga = await cargarTienda(host);
  return { title: carga.tipo === "ok" ? carga.tienda.nombre : NOMBRE_PLATAFORMA };
}

export default async function Inicio() {
  const host = await hostActual();
  if (esDominioDePlataforma(host)) return <Portada />;

  const carga = await cargarTienda(host);
  if (carga.tipo === "no_existe") notFound();
  if (carga.tipo === "no_disponible") return <TiendaNoDisponible />;

  return <PaginaTienda contexto={{ host, tienda: carga.tienda, datos: carga.datos }} />;
}