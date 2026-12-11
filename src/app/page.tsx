import Link from "next/link";

const STEPS = [
  { n: "1", title: "Registra tu restaurante", text: "Con tu correo. Escribe el nombre y cuántas mesas tienes." },
  { n: "2", title: "Agrega tus platos", text: "Nombre, precio y foto si quieres. Marca “agotado” con un toque." },
  { n: "3", title: "Imprime los QR", text: "Un código por mesa. Los pedidos te llegan con el número de la mesa." },
];

export default function Home() {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5">
        <p className="text-2xl font-bold">MenuQR</p>
        <Link href="/entrar" className="btn-outline">Entrar</Link>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-5 pt-10 pb-16 sm:pt-16">
          <p className="text-lg font-bold text-brand">Para restaurantes pequeños en Colombia</p>
          <h1 className="mt-3 max-w-3xl text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl">
            Tu menú en el celular de tus clientes.
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-muted">
            El cliente escanea el código de la mesa, ve los platos con foto y precio, y te envía el pedido. Tú lo ves llegar al
            instante. Sin instalar nada.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/registro" className="btn-primary min-h-14 text-lg">Registrar mi restaurante</Link>
            <Link href="/r/sabor-costeno?mesa=5" className="btn-outline min-h-14 text-lg">Ver un menú de ejemplo</Link>
          </div>
        </section>

        <section aria-labelledby="pasos" className="border-y border-line bg-surface">
          <div className="mx-auto max-w-5xl px-5 py-14">
            <h2 id="pasos" className="text-3xl font-bold">Listo en menos de 10 minutos</h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-3">
              {STEPS.map((s) => (
                <li key={s.n}>
                  <p className="flex size-12 items-center justify-center rounded-full bg-ink text-xl font-bold text-white" aria-hidden="true">
                    {s.n}
                  </p>
                  <h3 className="mt-4 text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-lg text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-14">
          <h2 className="text-3xl font-bold">Pruébalo como restaurante</h2>
          <p className="mt-3 max-w-2xl text-lg">
            Entra al panel de ejemplo con <strong>demo@menuqr.app</strong> y la contraseña <strong>SaborCosteno2026</strong>. Abre el
            menú de ejemplo en otro celular, haz un pedido y mira cómo llega.
          </p>
          <Link href="/entrar" className="btn-dark mt-6">Entrar al panel de ejemplo</Link>
        </section>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto max-w-5xl px-5 py-8 text-base text-muted">
          MenuQR · Hecho en Colombia ·{" "}
          <a href="https://github.com/Juan-Miguel-alvarado/menuqr" className="underline">Código abierto</a>
        </p>
      </footer>
    </div>
  );
}
