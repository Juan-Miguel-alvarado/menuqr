import { ClipboardList, QrCode, Store, UtensilsCrossed } from "lucide-react";
import { cn } from "@/lib/utils";

const STATS = [
  { label: "Pedidos hoy", value: "24", sub: "+6 vs. ayer", tint: "bg-orange-50 text-orange-700" },
  { label: "Ventas hoy", value: "$1.245.000", sub: "en 24 pedidos", tint: "bg-emerald-50 text-emerald-700" },
  { label: "Mesas activas", value: "7", sub: "de 12", tint: "bg-sky-50 text-sky-700" },
];

const ORDERS = [
  { mesa: 5, items: "2 × Arepa de huevo, 1 × Limonada", total: "$21.000", status: "Nuevo", chip: "border-amber-200 bg-amber-50 text-amber-800" },
  { mesa: 9, items: "1 × Mojarra frita, 2 × Jugo de lulo", total: "$52.000", status: "Preparando", chip: "border-sky-200 bg-sky-50 text-sky-800" },
  { mesa: 2, items: "3 × Carimañolas", total: "$15.000", status: "Entregado", chip: "border-emerald-200 bg-emerald-50 text-emerald-800" },
];

const NAV = [
  { label: "Pedidos", icon: ClipboardList, active: true },
  { label: "Menú", icon: UtensilsCrossed },
  { label: "Códigos QR", icon: QrCode },
  { label: "Mi restaurante", icon: Store },
];

/** Vista previa del panel, dibujada con HTML (no es una foto). */
export function PanelPreview({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]", className)} aria-hidden="true">
      <div className="flex items-center gap-2 border-b border-line bg-sidebar px-4 py-2.5">
        <span className="size-3 rounded-full bg-[#e5e3de]" />
        <span className="size-3 rounded-full bg-[#e5e3de]" />
        <span className="size-3 rounded-full bg-[#e5e3de]" />
        <span className="ml-3 rounded-md bg-surface px-3 py-0.5 font-mono text-xs text-muted">menuqr.app/panel/pedidos</span>
      </div>
      <div className="flex text-[13px]">
        <div className="hidden w-44 shrink-0 border-r border-line bg-sidebar p-3 sm:block">
          <p className="px-2 pb-3 font-semibold">Fogón de la Abuela</p>
          {NAV.map(({ label, icon: Icon, active }) => (
            <p key={label} className={cn("mb-1 flex items-center gap-2 rounded-md px-2 py-1.5", active ? "bg-surface font-semibold shadow-card" : "text-muted")}>
              <Icon className="size-4" />
              {label}
            </p>
          ))}
        </div>
        <div className="min-w-0 flex-1 p-4">
          <p className="text-muted">
            Panel / <span className="font-semibold text-ink">Pedidos</span>
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-lg border border-line p-2.5 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="text-muted">{s.label}</span>
                  <span className={cn("size-5 rounded-md", s.tint)} />
                </div>
                <p className="mt-1 text-base font-bold tabular-nums">{s.value}</p>
                <p className="text-[11px] text-muted">{s.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 divide-y divide-line rounded-lg border border-line">
            {ORDERS.map((o) => (
              <div key={o.mesa} className="flex items-center justify-between gap-3 p-2.5">
                <div className="min-w-0">
                  <p className="font-semibold">Mesa {o.mesa}</p>
                  <p className="truncate text-muted">{o.items}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className={cn("rounded-md border px-2 py-0.5 text-[11px] font-semibold", o.chip)}>{o.status}</span>
                  <span className="font-semibold tabular-nums">{o.total}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
