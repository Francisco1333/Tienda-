import { leerTexto, leerUrl } from "@/lib/secciones/ajustes";
import { Boton } from "./Boton";
import type { DefinicionSeccion, PropsSeccion } from "./definicion";
import { Imagen } from "./Imagen";

function ImagenConTexto({ ajustes }: PropsSeccion) {
  const titulo = leerTexto(ajustes, "titulo");
  const contenido = leerTexto(ajustes, "contenido");
  const textoBoton = leerTexto(ajustes, "texto_boton");
  const enlaceBoton = leerUrl(ajustes, "enlace_boton");
  const imagen = leerUrl(ajustes, "imagen");

  const hayBoton = Boolean(textoBoton && enlaceBoton);
  const hayTexto = Boolean(titulo || contenido || hayBoton);
  if (!hayTexto && !imagen) return null;

  const dosColumnas = hayTexto && Boolean(imagen);
  // En pantallas angostas la imagen va siempre arriba; "derecha" solo aplica desde tablet.
  const imagenDerecha = ajustes.posicion_imagen === "derecha";

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className={`grid gap-10${dosColumnas ? " md:grid-cols-2 md:items-center" : ""}`}>
        {imagen && (
          <Imagen
            src={imagen}
            alt={leerTexto(ajustes, "imagen_alt")}
            className={`aspect-[4/3] w-full rounded-[var(--tp-radio)] object-cover${
              imagenDerecha ? " md:order-last" : ""
            }`}
          />
        )}
        {hayTexto && (
          <div className="max-w-prose">
            {titulo && <h2 className="titulo-l">{titulo}</h2>}
            {contenido && (
              <p className={`${titulo ? "mt-4 " : ""}whitespace-pre-line text-lg leading-relaxed`}>
                {contenido}
              </p>
            )}
            {hayBoton && (
              <div className="mt-7">
                <Boton texto={textoBoton} enlace={enlaceBoton} variante="primario" />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export const seccionImagenConTexto: DefinicionSeccion = {
  tipo: "imagen_con_texto",
  etiqueta: "Imagen con texto",
  descripcion: "Una imagen junto a un título, un párrafo y un botón opcional.",
  ajustes: [
    { id: "titulo", tipo: "texto", etiqueta: "Título", porDefecto: "", max: 80 },
    { id: "contenido", tipo: "texto", etiqueta: "Contenido", porDefecto: "", max: 1000, multilinea: true },
    { id: "imagen", tipo: "imagen", etiqueta: "Imagen" },
    { id: "imagen_alt", tipo: "texto", etiqueta: "Descripción de la imagen", porDefecto: "", max: 120 },
    {
      id: "posicion_imagen",
      tipo: "opcion",
      etiqueta: "Posición de la imagen",
      porDefecto: "izquierda",
      opciones: [
        { valor: "izquierda", etiqueta: "Izquierda" },
        { valor: "derecha", etiqueta: "Derecha" },
      ],
    },
    { id: "texto_boton", tipo: "texto", etiqueta: "Texto del botón", porDefecto: "", max: 40 },
    { id: "enlace_boton", tipo: "enlace", etiqueta: "Enlace del botón" },
  ],
  Componente: ImagenConTexto,
};