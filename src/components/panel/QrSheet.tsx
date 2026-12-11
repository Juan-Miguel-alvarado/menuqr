"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { qrDataUrl, tableCardPng, tablesPdf, tableUrl } from "@/lib/qr";

type Props = { name: string; slug: string; tablesCount: number; brand: string };

function download(href: string, filename: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function QrSheet({ name, slug, tablesCount, brand }: Props) {
  const [origin, setOrigin] = useState("");
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const tables: (number | null)[] = [...Array.from({ length: tablesCount }, (_, i) => i + 1), null];

  useEffect(() => {
    const o = window.location.origin;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- el origen solo se conoce en el navegador
    setOrigin(o);
    Promise.all(tables.map(async (t) => [String(t), await qrDataUrl(tableUrl(o, slug, t), 300)] as const)).then((list) =>
      setCodes(Object.fromEntries(list)),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, tablesCount]);

  async function png(table: number | null) {
    setBusy(String(table));
    const url = await tableCardPng({ origin, slug, name, table, brand });
    download(url, `${slug}-${table ? `mesa-${table}` : "general"}.png`);
    setBusy(null);
  }

  async function pdf() {
    setBusy("pdf");
    const doc = await tablesPdf({ origin, slug, name, tables, brand });
    doc.save(`${slug}-codigos-qr.pdf`);
    setBusy(null);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">Códigos QR de tus mesas</h1>
      <p className="mt-1 max-w-2xl text-lg text-muted">
        Cada mesa tiene su propio código. Cuando un cliente lo escanea, el pedido te llega con el número de mesa.
      </p>

      <div className="card mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-bold">Imprimir todos ({tables.length} códigos)</p>
          <p className="text-base text-muted">Un PDF tamaño carta/A4 con 4 códigos por hoja, listos para recortar.</p>
        </div>
        <button className="btn-primary min-h-14 text-lg" onClick={pdf} disabled={!origin || busy === "pdf"}>
          {busy === "pdf" ? "Preparando PDF…" : "Descargar PDF para imprimir"}
        </button>
      </div>

      <p className="mt-6 text-base text-muted">
        ¿Quieres más o menos mesas? Cámbialo en <Link href="/panel/restaurante" className="font-bold text-ink underline">Mi restaurante</Link>.
      </p>

      <ul className="mt-4 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {tables.map((t) => {
          const key = String(t);
          const label = t ? `Mesa ${t}` : "General (sin mesa)";
          return (
            <li key={key} className="card flex flex-col items-center gap-3 p-4">
              <p className="text-xl font-bold">{label}</p>
              {codes[key] ? (
                // eslint-disable-next-line @next/next/no-img-element -- data URL generada en el navegador
                <img src={codes[key]} alt={`Código QR de ${label}`} width={180} height={180} className="size-44" />
              ) : (
                <div className="size-44 animate-pulse rounded-lg bg-line" aria-hidden="true" />
              )}
              <a href={tableUrl(origin, slug, t)} target="_blank" rel="noopener noreferrer" className="text-base font-bold underline">
                Probar este código
              </a>
              <button className="btn-outline w-full" onClick={() => png(t)} disabled={!origin || busy === key}>
                {busy === key ? "Preparando…" : "Descargar PNG"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
