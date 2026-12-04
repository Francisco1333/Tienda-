import { leerTexto, leerUrl } from "@/lib/secciones/ajustes";
import { Boton } from "./Boton";
import type { DefinicionSeccion, PropsSeccion } from "./definicion";
import { Imagen } from "./Imagen";

function Banner({ ajustes }: PropsSeccion) {
  const titulo = leerTexto(ajustes, "titulo");
  const subtitulo = leerTexto(ajustes, "subtitulo");
  const textoBoton = leerTexto(ajustes, "texto_boton");
  const enlaceBoton = leerUrl(ajustes, "enlace_boton");
  const imagen = leerUrl(ajustes, "imagen");

  const hayBoton = Boolean(textoBoton && enlaceBoton);
  const hayTexto = Boolean(titulo || subtitulo || hayBoton);
  if (!hayTexto && !imagen) return null;

  const dosColumnas = hayTexto && Boolean(imagen);
  const centrado = ajustes.alineacion === "centro" && !imagen;

  return (
    <section className="bg-[color:var(--tp-primario)] text-[color:var(--tp-sobre-primario)]">
      <div
        className={`mx-auto grid max-w-6xl gap-10 px-5 py-14 md:py-20${
          dosColumnas ? " md:grid-cols-2 md:items-center" : ""
        }`}
      >
        {hayTexto && (
          <div className={centrado ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
            {titulo && <h2 className="titulo-xl">{titulo}</h2>}
            {subtitulo && (
              <p
                className={`mt-5 max-w-prose whitespace-pre-line text-lg leading-relaxed${
                  centrado ? " mx-auto" : ""
                }`}
              >
                {subtitulo}
              </p>
            )}
            {hayBoton && (
              <div className="mt-8">
                <Boton texto={textoBoton} enlace={enlaceBoton} variante="acento" />
              </div>
            )}
          </div>
        )}
        {imagen && (
          <Imagen
            src={imagen}
            alt={leerTexto(ajustes, "imagen_alt")}
            prioridad
            className="aspect-[4/3] w-full rounded-[var(--tp-radio)] object-cover"
          />
        )}
      </div>
    </section>
  );
}

export const seccionBanner: DefinicionSeccion = {
  tipo: "banner",
  etiqueta: "Banner",
  descripcion: "Mensaje principal con imagen y botón. Va al inicio de la página.",
  ajustes: [
    { id: "titulo", tipo: "texto", etiqueta: "Título", porDefecto: "", max: 120 },
    { id: "subtitulo", tipo: "texto", etiqueta: "Subtítulo", porDefecto: "", max: 300, multilinea: true },
    { id: "imagen", tipo: "imagen", etiqueta: "Imagen" },
    { id: "imagen_alt", tipo: "texto", etiqueta: "Descripción de la imagen", porDefecto: "", max: 120 },
    { id: "texto_boton", tipo: "texto", etiqueta: "Texto del botón", porDefecto: "", max: 40 },
    { id: "enlace_boton", tipo: "enlace", etiqueta: "Enlace del botón" },
    {
      id: "alineacion",
      tipo: "opcion",
      etiqueta: "Alineación del texto (sin imagen)",
      porDefecto: "izquierda",
      opciones: [
        { valor: "izquierda", etiqueta: "Izquierda" },
        { valor: "centro", etiqueta: "Centro" },
      ],
    },
  ],
  Componente: Banner,
};