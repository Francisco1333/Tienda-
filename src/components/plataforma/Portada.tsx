import { DESCRIPCION_PLATAFORMA, NOMBRE_PLATAFORMA } from "@/lib/plataforma";

// Portada PROVISIONAL de la plataforma: lo mínimo para entrar al panel.
// El diseño real de la portada (y el botón de registro) llegan en la última fase.
export function Portada() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-8">
      <header className="flex items-center justify-between">
        <span className="text-lg font-bold tracking-tight">{NOMBRE_PLATAFORMA}</span>
        <a
          href="/ingresar"
          className="rounded-md border border-current px-4 py-2 text-sm font-medium hover:bg-foreground hover:text-background"
        >
          Iniciar sesión
        </a>
      </header>

      <section className="flex flex-1 flex-col justify-center py-16">
        <h1 className="titulo-xl max-w-3xl">Abre tu tienda en línea y empieza a recibir pedidos</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">
          {DESCRIPCION_PLATAFORMA} Elige una plantilla, ajusta el diseño desde tu panel y publica en tu
          propio dominio.
        </p>
      </section>
    </main>
  );
}