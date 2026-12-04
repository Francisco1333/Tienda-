import type { CSSProperties } from "react";
import type { ContextoTienda } from "@/components/secciones/definicion";
import { RenderizadorSecciones } from "@/components/secciones/RenderizadorSecciones";
import { estilosTema, leerTema } from "@/lib/secciones/tema";
import { EncabezadoTienda } from "./EncabezadoTienda";
import { PieTienda } from "./PieTienda";

// La página pública de una tienda: encabezado + secciones configuradas + pie.
// Todo el diseño sale de los datos de la tienda (tema y seccionesInicio); aquí no hay nada escrito para una tienda en particular.
export function PaginaTienda({ contexto }: { contexto: ContextoTienda }) {
  const { tienda } = contexto;
  const tema = leerTema(tienda.tema);
  const sinContenido = !Array.isArray(tienda.seccionesInicio) || tienda.seccionesInicio.length === 0;

  return (
    <div className="tienda flex min-h-screen flex-col" style={estilosTema(tema) as CSSProperties}>
      <EncabezadoTienda
        nombre={tienda.nombre}
        logoUrl={tema.logoUrl}
        telefonoWhatsapp={tienda.telefonoWhatsapp}
      />
      <main className="flex-1">
        <h1 className="sr-only">{tienda.nombre}</h1>
        {sinContenido ? (
          <p className="mx-auto max-w-6xl px-5 py-16 text-[color:var(--tp-suave)]">
            Esta tienda aún no tiene contenido.
          </p>
        ) : (
          <RenderizadorSecciones secciones={tienda.seccionesInicio} contexto={contexto} />
        )}
      </main>
      <PieTienda nombre={tienda.nombre} />
    </div>
  );
}