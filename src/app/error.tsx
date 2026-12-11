"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-6 px-6">
      <h1 className="text-3xl font-bold">Algo salió mal</h1>
      <p className="text-lg text-muted">Puede ser la conexión a internet. Inténtalo otra vez.</p>
      <button className="btn-dark self-start" onClick={reset}>Intentar otra vez</button>
    </main>
  );
}
