const COLORES = {
  acento: "bg-[color:var(--tp-acento)] text-[color:var(--tp-sobre-acento)]",
  primario: "bg-[color:var(--tp-primario)] text-[color:var(--tp-sobre-primario)]",
} as const;

// Botón de enlace que usan las secciones. Si falta el texto o el enlace, no se pinta.
export function Boton({
  texto,
  enlace,
  variante,
}: {
  texto: string;
  enlace: string | null;
  variante: keyof typeof COLORES;
}) {
  if (!texto || !enlace) return null;
  const externo = enlace.startsWith("https:");
  return (
    <a
      href={enlace}
      rel={externo ? "noopener noreferrer" : undefined}
      className={`inline-block rounded-[var(--tp-radio)] px-6 py-3 font-semibold transition-opacity hover:opacity-90 ${COLORES[variante]}`}
    >
      {texto}
    </a>
  );
}