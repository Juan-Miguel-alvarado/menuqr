import { cn } from "@/lib/utils";

/** Mancha con forma de flor, hecha con círculos para que se vea orgánica. */
export function FlowerBlob({ className }: { className?: string }) {
  const petals = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return { cx: 100 + Math.cos(a) * 52, cy: 100 + Math.sin(a) * 52 };
  });
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g fill="currentColor">
        <circle cx="100" cy="100" r="62" />
        {petals.map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r="40" />
        ))}
      </g>
    </svg>
  );
}

/** Estrella de puntas, como sello. */
export function Starburst({ points = 14, className }: { points?: number; className?: string }) {
  const d = Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 === 0 ? 50 : 34;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    return `${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points={d} fill="currentColor" />
    </svg>
  );
}

/** Tres rayitas tipo "brillo" de cómic. */
export function Sparks({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("text-accent-deep", className)} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="M20 4v8M6 14l6 5M34 14l-6 5" />
      </g>
    </svg>
  );
}
