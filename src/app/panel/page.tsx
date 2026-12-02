import { redirect } from "next/navigation";
import { datosSesion } from "@/lib/datos";

export default async function Panel() {
  const usuario = await datosSesion().usuarioActual();
  if (!usuario) redirect("/ingresar");

  async function salir() {
    "use server";
    await datosSesion().cerrarSesion();
    redirect("/ingresar");
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">Panel</h1>
      <p className="mt-2">Sesión iniciada como {usuario.email}</p>
      <form action={salir} className="mt-6">
        <button type="submit" className="rounded border px-4 py-2">
          Cerrar sesión
        </button>
      </form>
    </main>
  );
}
