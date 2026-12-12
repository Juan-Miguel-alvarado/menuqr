import type { Example } from "@/data/landing";

/** Pantalla de un menú de ejemplo. Todo se mide en `em` para que escale con el celular. */
export function MenuScreen({ ex }: { ex: Example }) {
  return (
    <div className="flex size-full flex-col text-left" style={{ background: ex.bg, color: ex.fg }}>
      <div className="relative h-[34%] shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- imagen decorativa pequeña dentro de la maqueta */}
        <img src={ex.photo} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute inset-x-[0.9em] bottom-[0.7em] text-white">
          <p className="text-[1.35em] leading-tight font-extrabold">{ex.name}</p>
          <p className="text-[0.55em] opacity-90">{ex.schedule}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-[0.9em] pt-[0.7em]">
        <span
          className="self-start rounded-full px-[0.7em] py-[0.25em] text-[0.55em] font-bold"
          style={{ background: ex.accent, color: ex.onAccent }}
        >
          Estás en la mesa {ex.table}
        </span>
        <div className="mt-[0.7em] flex gap-[0.35em]">
          {ex.categories.map((c, i) => (
            <span
              key={c}
              className="rounded-full border px-[0.6em] py-[0.2em] text-[0.5em] font-bold whitespace-nowrap"
              style={i === 0 ? { background: ex.fg, color: ex.bg, borderColor: ex.fg } : { borderColor: ex.fg }}
            >
              {c}
            </span>
          ))}
        </div>
        <ul className="mt-[0.6em] flex flex-col">
          {ex.dishes.map((d) => (
            <li key={d.name} className="flex items-baseline justify-between gap-[0.5em] border-b py-[0.45em]" style={{ borderColor: `${ex.fg}22` }}>
              <span className="text-[0.62em] font-bold">{d.name}</span>
              <span className="text-[0.62em] font-extrabold">{d.price}</span>
            </li>
          ))}
        </ul>
        <div
          className="mt-auto mb-[1.1em] flex items-center justify-between rounded-[0.6em] px-[0.7em] py-[0.55em] text-[0.58em] font-bold"
          style={{ background: ex.accent, color: ex.onAccent }}
        >
          <span>Ver mi pedido</span>
          <span>{ex.total}</span>
        </div>
      </div>
    </div>
  );
}
