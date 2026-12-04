import { Imagen } from "@/components/secciones/Imagen";
import type { Producto } from "@/lib/datos/tipos";
import { formatearPrecio } from "@/lib/formato";
import { urlImagenSegura } from "@/lib/secciones/validacion";

// Fase 2: aquí la tarjeta pasa a ser un enlace a la página del producto (/producto/[slug]).
export function TarjetaProducto({ producto, moneda }: { producto: Producto; moneda: string }) {
  // imagen_url la escribe el cliente: se valida antes de pintarla.
  const imagen = urlImagenSegura(producto.imagenUrl);

  return (
    <article>
      <div className="aspect-[4/5] overflow-hidden rounded-[var(--tp-radio)] bg-[color:var(--tp-superficie)]">
        {imagen && (
          <Imagen src={imagen} alt={producto.nombre} className="h-full w-full object-cover" />
        )}
      </div>
      <h3 className="mt-3 font-medium leading-snug">{producto.nombre}</h3>
      <p className="mt-1 text-[color:var(--tp-suave)]">{formatearPrecio(producto.precio, moneda)}</p>
      {!producto.disponible && (
        <p className="mt-1 text-sm font-medium text-[color:var(--tp-suave)]">Agotado</p>
      )}
    </article>
  );
}