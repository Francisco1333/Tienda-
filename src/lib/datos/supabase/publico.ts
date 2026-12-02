import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ErrorContrato } from "@/lib/datos/errores";
import type {
  Categoria, DatosPedido, DatosPublicos, EstadoTienda,
  OpcionesProductos, Producto, ResultadoPedido, Tienda,
} from "@/lib/datos/tipos";
import { traducirError } from "./errores";

interface FilaTienda {
  nombre: string;
  slug: string;
  moneda: string;
  tasa_impuesto: number | string;
  precios_incluyen_impuesto: boolean;
  telefono_whatsapp: string | null;
  tema: Record<string, unknown> | null;
  secciones_inicio: Record<string, unknown>[] | null;
  dominio_principal: string | null;
}

interface FilaCategoria {
  id: number;
  nombre: string;
  slug: string;
  orden: number;
}

interface FilaProducto {
  id: number;
  nombre: string;
  slug: string;
  descripcion: string | null;
  precio: number | string;
  imagen_url: string | null;
  disponible: boolean;
  destacado: boolean;
  categoria_slug: string | null;
}

interface FilaPedido {
  pedido_id: number;
  numero: number;
  total: number | string;
}

function aProducto(f: FilaProducto): Producto {
  return {
    id: f.id,
    nombre: f.nombre,
    slug: f.slug,
    descripcion: f.descripcion,
    precio: Number(f.precio),
    imagenUrl: f.imagen_url,
    disponible: f.disponible,
    destacado: f.destacado,
    categoriaSlug: f.categoria_slug,
  };
}

function invalido(mensaje: string): never {
  throw new ErrorContrato("DATOS_INVALIDOS", mensaje);
}

// Validación rápida antes de ir a la base. La base sigue siendo la que decide.
function validarPedido(datos: DatosPedido): void {
  if (!datos.nombreCliente || datos.nombreCliente.trim() === "") invalido("Falta el nombre del cliente");
  if (!Array.isArray(datos.items) || datos.items.length < 1 || datos.items.length > 200) {
    invalido("El pedido debe traer entre 1 y 200 líneas");
  }
  for (const item of datos.items) {
    if (!Number.isInteger(item.productoId) || item.productoId < 1) invalido("Producto inválido");
    if (!Number.isInteger(item.cantidad) || item.cantidad < 1) invalido("Cantidad inválida");
  }
  if ((datos.latitud == null) !== (datos.longitud == null)) {
    invalido("Latitud y longitud van juntas o ninguna");
  }
}

async function llamar<T>(
  cliente: SupabaseClient,
  funcion: string,
  parametros: Record<string, unknown>,
): Promise<T> {
  const { data, error } = await cliente.rpc(funcion, parametros);
  if (error) throw traducirError(error);
  return data as T;
}

export function crearDatosPublicosSupabase(cliente: SupabaseClient): DatosPublicos {
  return {
    async obtenerEstadoTienda(host) {
      const estado = await llamar<string | null>(cliente, "vitrina_estado", { p_host: host });
      return estado === "activa" || estado === "suspendida" || estado === "cerrada"
        ? (estado as EstadoTienda)
        : null;
    },

    async obtenerTienda(host) {
      const filas = await llamar<FilaTienda[] | null>(cliente, "vitrina_tienda", { p_host: host });
      const f = filas?.[0];
      if (!f) return null;
      const tienda: Tienda = {
        nombre: f.nombre,
        slug: f.slug,
        moneda: f.moneda,
        tasaImpuesto: Number(f.tasa_impuesto),
        preciosIncluyenImpuesto: f.precios_incluyen_impuesto,
        telefonoWhatsapp: f.telefono_whatsapp,
        tema: f.tema ?? {},
        seccionesInicio: f.secciones_inicio ?? [],
        dominioPrincipal: f.dominio_principal,
      };
      return tienda;
    },

    async listarCategorias(host) {
      const filas = await llamar<FilaCategoria[] | null>(cliente, "vitrina_categorias", { p_host: host });
      return (filas ?? []).map((f): Categoria => ({
        id: f.id, nombre: f.nombre, slug: f.slug, orden: f.orden,
      }));
    },

    async listarProductos(host, opciones: OpcionesProductos = {}) {
      const limite = Math.min(Math.max(Math.trunc(opciones.limite ?? 24), 1), 100); // máx. 100 (contrato)
      const desde = Math.max(Math.trunc(opciones.desde ?? 0), 0);
      const filas = await llamar<FilaProducto[] | null>(cliente, "vitrina_productos", {
        p_host: host,
        p_categoria_slug: opciones.categoriaSlug ?? null,
        p_solo_destacados: opciones.soloDestacados ?? false,
        p_limite: limite,
        p_desde: desde,
      });
      return (filas ?? []).map(aProducto);
    },

    async obtenerProducto(host, slug) {
      const filas = await llamar<FilaProducto[] | null>(cliente, "vitrina_producto", {
        p_host: host,
        p_slug: slug,
      });
      const f = filas?.[0];
      return f ? aProducto(f) : null;
    },

    async crearPedido(host, datos): Promise<ResultadoPedido> {
      validarPedido(datos);

      const tiendaId = await llamar<number | null>(cliente, "resolver_tienda", { p_host: host });
      if (tiendaId === null || tiendaId === undefined) {
        throw new ErrorContrato("TIENDA_NO_DISPONIBLE", "La tienda no está disponible");
      }

      const r = await llamar<FilaPedido>(cliente, "crear_pedido", {
        p_tienda_id: tiendaId,
        p_nombre_cliente: datos.nombreCliente,
        p_items: datos.items.map((i) => ({ producto_id: i.productoId, cantidad: i.cantidad })),
        p_telefono_cliente: datos.telefono ?? null,
        p_email_cliente: datos.email ?? null,
        p_direccion_envio: datos.direccion ?? null,
        p_notas: datos.notas ?? null,
        p_canal: datos.canal ?? "web",
        p_metodo_pago: datos.metodoPago ?? "efectivo",
        p_descuento: datos.descuento ?? 0,
        p_costo_envio: datos.costoEnvio ?? 0,
        p_latitud: datos.latitud ?? null,
        p_longitud: datos.longitud ?? null,
        p_referencia_envio: datos.referenciaEnvio ?? null,
      });
      return { pedidoId: r.pedido_id, numero: r.numero, total: Number(r.total) };
    },
  };
}