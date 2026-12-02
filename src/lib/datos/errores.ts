export type CodigoError =
  | "NO_AUTORIZADO"
  | "NO_ENCONTRADO"
  | "DATOS_INVALIDOS"
  | "STOCK_INSUFICIENTE"
  | "TIENDA_NO_DISPONIBLE"
  | "CONFLICTO"
  | "ERROR_INTERNO";

export class ErrorContrato extends Error {
  readonly codigo: CodigoError;

  constructor(codigo: CodigoError, mensaje: string) {
    super(mensaje);
    this.name = "ErrorContrato";
    this.codigo = codigo;
  }
}