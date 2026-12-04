import { Imagen } from "@/components/secciones/Imagen";
import { enlaceWhatsapp } from "@/lib/formato";

export function EncabezadoTienda({
  nombre,
  logoUrl,
  telefonoWhatsapp,
}: {
  nombre: string;
  logoUrl: string | null;
  telefonoWhatsapp: string | null;
}) {
  const whatsapp = enlaceWhatsapp(telefonoWhatsapp);

  return (
    <header className="border-b border-[color:var(--tp-borde)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="/" className="text-lg font-semibold">
          {logoUrl ? (
            <Imagen src={logoUrl} alt={nombre} prioridad className="h-9 w-auto max-w-40 object-contain" />
          ) : (
            nombre
          )}
        </a>
        {whatsapp && (
          <a
            href={whatsapp}
            rel="noopener noreferrer"
            className="rounded-[var(--tp-radio)] border border-[color:var(--tp-borde)] px-4 py-2 text-sm font-medium hover:bg-[color:var(--tp-superficie)]"
          >
            Escribir por WhatsApp
          </a>
        )}
      </div>
    </header>
  );
}