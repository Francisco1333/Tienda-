export type EstadoTienda = "activa" | "suspendida" | "cerrada";

export interface Tienda {
  nombre: string;
  slug: string;
  moneda: string;
  tasaImpuesto: number;
  preciosIncluyenImpuesto: boolean;
  telefonoWhatsapp: string | null;
  tema: Record<string, unknown>;
  seccionesInicio: Record<string, unknown>[];
  dominioPrincipal: string | null;
}

export interface Categoria {
  id: number;
  nombre: string;
  slug: string;
  orden: number;
}

export interface Producto {
  id: number;
  nombre: string;
  slug: string;
  descripcion: string | null;
  precio: number;
  imagenUrl: string | null;
  disponible: boolean;
  destacado: boolean;
  categoriaSlug: string | null;
}

export interface OpcionesProductos {
  categoriaSlug?: string;
  soloDestacados?: boolean;
  limite?: number;
  desde?: number;
}

export interface DatosPedido {
  nombreCliente: string;
  items: { productoId: number; cantidad: number }[];
  telefono?: string;
  email?: string;
  direccion?: string;
  referenciaEnvio?: string;
  latitud?: number;
  longitud?: number;
  notas?: string;
  canal?: string;
  metodoPago?: string;
  descuento?: number;
  costoEnvio?: number;
}

export interface ResultadoPedido {
  pedidoId: number;
  numero: number;
  total: number;
}

// Sección A del contrato: lo que las pantallas pueden llamar sin sesión.
export interface DatosPublicos {
  obtenerEstadoTienda(host: string): Promise<EstadoTienda | null>;
  obtenerTienda(host: string): Promise<Tienda | null>;
  listarCategorias(host: string): Promise<Categoria[]>;
  listarProductos(host: string, opciones?: OpcionesProductos): Promise<Producto[]>;
  obtenerProducto(host: string, slug: string): Promise<Producto | null>;
  crearPedido(host: string, datos: DatosPedido): Promise<ResultadoPedido>;
}
export interface UsuarioSesion {
  id: string;
  email: string;
}

// Sección B del contrato: sesión.
export interface DatosSesion {
  iniciarSesion(email: string, clave: string): Promise<{ usuario: UsuarioSesion }>;
  cerrarSesion(): Promise<void>;
  usuarioActual(): Promise<UsuarioSesion | null>;
}