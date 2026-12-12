"use client";

import { useEffect, useState } from "react";
import { AnimatedList } from "@/components/ui/animated-list";

const ORDERS = [
  { mesa: 4, items: "2 × Arepa de huevo · 1 × Limonada de coco", total: "$21.000", hace: "ahora mismo" },
  { mesa: 9, items: "1 × Mojarra frita · 2 × Jugo de corozo", total: "$52.000", hace: "hace 1 min" },
  { mesa: 2, items: "3 × Carimañolas · 1 × Agua de panela", total: "$31.000", hace: "hace 2 min" },
  { mesa: 7, items: "1 × Sancocho de pescado", total: "$32.000", hace: "hace 3 min" },
  { mesa: 1, items: "2 × Cocadas · 1 × Enyucado", total: "$16.000", hace: "hace 5 min" },
];

/** Demostración: pedidos que van llegando al panel (se repite). */
export function LiveOrders() {
  const [round, setRound] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setRound((r) => r + 1), 12000);
    return () => clearInterval(t);
  }, []);
  return (
    <AnimatedList key={round} delay={1600} className="w-full" aria-hidden="true">
      {[...ORDERS].reverse().map((o) => (
        <div key={o.mesa} className="w-full rounded-2xl border border-line bg-surface p-4 shadow-[0_8px_30px_-12px_rgba(22,18,14,0.25)]">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-xl font-extrabold">Mesa {o.mesa}</p>
            <p className="text-sm text-muted">{o.hace}</p>
          </div>
          <p className="mt-1 text-base text-muted">{o.items}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="rounded-full bg-mango/15 px-3 py-1 text-sm font-bold text-[#9a3d00]">Nuevo</span>
            <span className="text-lg font-extrabold">{o.total}</span>
          </div>
        </div>
      ))}
    </AnimatedList>
  );
}
