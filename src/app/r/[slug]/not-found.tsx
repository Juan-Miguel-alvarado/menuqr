import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 px-6">
      <h1 className="text-3xl font-bold">No encontramos este menú</h1>
      <p className="text-lg text-muted">
        Revisa que el código QR sea el del restaurante, o pídele ayuda al mesero.
      </p>
      <Link href="/" className="btn-dark self-start">Ir al inicio</Link>
    </main>
  );
}
