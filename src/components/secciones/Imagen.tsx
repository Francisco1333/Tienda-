/* eslint-disable @next/next/no-img-element */
// Las imágenes de las tiendas son direcciones https que el cliente sube desde el panel (Storage de cada base).
// Se usa <img> a propósito: next/image obligaría a declarar en next.config cada host de cada base.
export function Imagen({
  src,
  alt,
  className,
  prioridad = false,
}: {
  src: string;
  alt: string;
  className?: string;
  prioridad?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={prioridad ? "eager" : "lazy"}
      decoding="async"
    />
  );
}