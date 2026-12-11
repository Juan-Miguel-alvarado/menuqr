import Link from "next/link";

export function AuthShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 py-10">
      <Link href="/" className="self-start text-lg font-bold underline">MenuQR</Link>
      <div className="my-auto pt-10">
        <h1 className="text-3xl font-bold leading-tight">{title}</h1>
        <p className="mt-2 mb-8 text-lg text-muted">{intro}</p>
        {children}
      </div>
    </main>
  );
}
