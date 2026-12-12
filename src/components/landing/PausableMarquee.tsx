"use client";

import { useState } from "react";
import { Marquee } from "@/components/ui/marquee";

/** Cinta de platos que se mueve sola, con botón para detenerla. */
export function PausableMarquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative border-y-2 border-ink bg-accent text-ink">
      <div aria-hidden="true" className={paused ? "py-4 [&_*]:[animation-play-state:paused]" : "py-4"}>
        <Marquee className="[--duration:35s] [--gap:2.5rem]" repeat={3}>
          {items.map((d) => (
            <span key={d} className="flex items-center gap-10 text-2xl font-extrabold tracking-tight whitespace-nowrap md:text-3xl">
              {d} <span className="text-accent-dark">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        className="btn absolute top-1/2 right-3 min-h-12 -translate-y-1/2 border-2 border-ink bg-crema px-4 text-base text-ink motion-reduce:hidden"
      >
        {paused ? "Mover cinta" : "Pausar cinta"}
      </button>
    </div>
  );
}
