export default function NoEncontrado() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6">
      <h1 className="titulo-l">No encontramos esta página</h1>
      <p className="mt-4 text-lg">Revisa la dirección o vuelve al inicio.</p>
      <a href="/" className="mt-6 underline">
        Ir al inicio
      </a>
    </main>
  );
}