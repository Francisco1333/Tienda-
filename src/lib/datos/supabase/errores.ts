import { ErrorContrato } from "@/lib/datos/errores";

interface ErrorBase {
  message?: string;
  code?: string;
}

// OJO: los errores de crear_pedido (22023) se distinguen por el TEXTO del mensaje.
// Cuando exista la migración 4 con códigos propios, esto se cambia por los códigos.
export function traducirError(error: ErrorBase): ErrorContrato {
  const mensaje = error.message ?? "";

  switch (error.code) {
    case "42501":
      return new ErrorContrato("NO_AUTORIZADO", mensaje);
    case "23505":
      return new ErrorContrato("CONFLICTO", "Ya existe un registro con esos datos");
    case "23502":
    case "23503":
    case "23514":
    case "22P02":
    case "22003":
      return new ErrorContrato("DATOS_INVALIDOS", "Datos inválidos");
    case "22023":
      if (mensaje.startsWith("Stock insuficiente")) {
        return new ErrorContrato("STOCK_INSUFICIENTE", mensaje);
      }
      if (mensaje.startsWith("La tienda no existe")) {
        return new ErrorContrato("TIENDA_NO_DISPONIBLE", mensaje);
      }
      if (mensaje.startsWith("Algún producto no existe")) {
        return new ErrorContrato("NO_ENCONTRADO", mensaje);
      }
      return new ErrorContrato("DATOS_INVALIDOS", mensaje);
    default:
      // El detalle técnico se queda en la terminal; al cliente no se le muestra.
      console.error("Error de base sin traducir:", error.code, mensaje);
      return new ErrorContrato("ERROR_INTERNO", "Error interno");
  }
}