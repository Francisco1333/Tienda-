// Tienda suspendida o cerrada. No se explica el motivo (el contrato dice que no se revela).
export function TiendaNoDisponible() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <h1 className="titulo-l">Esta tienda no está disponible por ahora</h1>
      <p className="mt-4 text-lg">Vuelve a intentarlo más tarde.</p>
    </main>
  );
}