export default function Loading() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-10" aria-busy="true">
      <p className="text-lg text-muted">Cargando el menú…</p>
      <div className="mt-6 space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-line/60" />
        ))}
      </div>
    </main>
  );
}
