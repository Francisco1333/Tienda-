import { redirect } from "next/navigation";
import { datosSesion } from "@/lib/datos";
import { ErrorContrato } from "@/lib/datos/errores";

const MENSAJES: Record<string, string> = {
  credenciales: "Correo o contraseña incorrectos.",
  interno: "No se pudo iniciar sesión. Intenta de nuevo.",
};

export default async function Ingresar({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  if (await datosSesion().usuarioActual()) redirect("/panel");

  async function entrar(formData: FormData) {
    "use server";
    const email = String(formData.get("email") ?? "").trim();
    const clave = String(formData.get("clave") ?? "");
    let destino = "/panel";
    try {
      await datosSesion().iniciarSesion(email, clave);
    } catch (e) {
      if (!(e instanceof ErrorContrato)) throw e;
      destino = `/ingresar?error=${e.codigo === "NO_AUTORIZADO" ? "credenciales" : "interno"}`;
    }
    redirect(destino);
  }

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="text-2xl font-bold">Iniciar sesión</h1>
      {error && MENSAJES[error] && <p className="mt-4 text-red-600">{MENSAJES[error]}</p>}
      <form action={entrar} className="mt-6 space-y-4">
        <input
          name="email"
          type="email"
          required
          placeholder="Correo"
          className="w-full rounded border p-2"
        />
        <input
          name="clave"
          type="password"
          required
          placeholder="Contraseña"
          className="w-full rounded border p-2"
        />
        <button type="submit" className="w-full rounded bg-black p-2 text-white">
          Entrar
        </button>
      </form>
    </main>
  );
}
