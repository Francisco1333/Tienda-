import { leerTexto } from "@/lib/secciones/ajustes";
import type { DefinicionSeccion, PropsSeccion } from "./definicion";

function Texto({ ajustes }: PropsSeccion) {
  const titulo = leerTexto(ajustes, "titulo");
  const contenido = leerTexto(ajustes, "contenido");
  if (!titulo && !contenido) return null;

  const centrado = ajustes.alineacion === "centro";

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className={centrado ? "mx-auto max-w-prose text-center" : "max-w-prose"}>
        {titulo && <h2 className="titulo-l">{titulo}</h2>}
        {contenido && (
          <p className={`${titulo ? "mt-4 " : ""}whitespace-pre-line text-lg leading-relaxed`}>
            {contenido}
          </p>
        )}
      </div>
    </section>
  );
}

export const seccionTexto: DefinicionSeccion = {
  tipo: "texto",
  etiqueta: "Texto",
  descripcion: "Un título y un párrafo: quiénes son, horarios, cómo comprar.",
  ajustes: [
    { id: "titulo", tipo: "texto", etiqueta: "Título", porDefecto: "", max: 80 },
    { id: "contenido", tipo: "texto", etiqueta: "Contenido", porDefecto: "", max: 2000, multilinea: true },
    {
      id: "alineacion",
      tipo: "opcion",
      etiqueta: "Alineación",
      porDefecto: "izquierda",
      opciones: [
        { valor: "izquierda", etiqueta: "Izquierda" },
        { valor: "centro", etiqueta: "Centro" },
      ],
    },
  ],
  Componente: Texto,
};