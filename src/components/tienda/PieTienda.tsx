export function PieTienda({ nombre }: { nombre: string }) {
  return (
    <footer className="border-t border-[color:var(--tp-borde)] text-[color:var(--tp-suave)]">
      <div className="mx-auto max-w-6xl px-5 py-8 text-sm">
        © {new Date().getFullYear()} {nombre}
      </div>
    </footer>
  );
}