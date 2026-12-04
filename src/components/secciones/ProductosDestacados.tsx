import { TarjetaProducto } from "@/components/tienda/TarjetaProducto";
import type { Producto } from "@/lib/datos/tipos";
import { leerNumero, leerTexto } from "@/lib/secciones/ajustes";
import type { DefinicionSeccion, PropsSeccion } from "./definicion";

async function ProductosDestacados({ ajustes, contexto }: PropsSeccion) {
  const titulo = leerTexto(ajustes, "titulo");
  const cantidad = leerNumero(ajustes, "cantidad", 4);
  const soloDestacados = ajustes.mostrar !== "todos";

  let productos: Producto[];
  try {
    productos = await contexto.datos.listarProductos(contexto.host, { soloDestacados, limite: cantidad });
  } catch (e) {
    // Si el catálogo falla, la sección se omite: el resto de la tienda sigue funcionando.
    console.error("Sección productos_destacados: no se pudo cargar el catálogo", e);
    return null;
  }
  if (productos.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      {titulo && <h2 className="titulo-l mb-8">{titulo}</h2>}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        {productos.map((p) => (
          <li key={p.id}>
            <TarjetaProducto producto={p} moneda={contexto.tienda.moneda} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export const seccionProductosDestacados: DefinicionSeccion = {
  tipo: "productos_destacados",
  etiqueta: "Productos",
  descripcion: "Cuadrícula con los productos destacados (o los más recientes) de la tienda.",
  ajustes: [
    { id: "titulo", tipo: "texto", etiqueta: "Título", porDefecto: "Destacados", max: 80 },
    { id: "cantidad", tipo: "numero", etiqueta: "Cantidad de productos", porDefecto: 4, min: 1, max: 24 },
    {
      id: "mostrar",
      tipo: "opcion",
      etiqueta: "Qué mostrar",
      porDefecto: "destacados",
      opciones: [
        { valor: "destacados", etiqueta: "Solo los marcados como destacados" },
        { valor: "todos", etiqueta: "Todos los productos" },
      ],
    },
  ],
  Componente: ProductosDestacados,
};