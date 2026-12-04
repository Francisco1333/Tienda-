import { leerSeccion, MAX_SECCIONES, normalizarAjustes } from "@/lib/secciones/ajustes";
import type { ContextoTienda } from "./definicion";
import { REGISTRO } from "./registro";

// El motor: recibe la lista guardada en la base y pinta cada sección con su componente.
// Lo que no se reconoce (tipo desconocido, sección oculta, dato roto) se omite en silencio:
// una sección mal guardada nunca debe tumbar la tienda.
export function RenderizadorSecciones({
  secciones,
  contexto,
}: {
  secciones: unknown;
  contexto: ContextoTienda;
}) {
  const lista = Array.isArray(secciones) ? secciones.slice(0, MAX_SECCIONES) : [];

  return (
    <>
      {lista.map((valor, i) => {
        const leida = leerSeccion(valor, i);
        if (!leida || !leida.visible) return null;

        const definicion = REGISTRO.get(leida.tipo);
        if (!definicion) return null;

        const ajustes = normalizarAjustes(definicion.ajustes, leida.crudo);
        const Componente = definicion.Componente;
        return <Componente key={`${leida.id}-${i}`} ajustes={ajustes} contexto={contexto} />;
      })}
    </>
  );
}