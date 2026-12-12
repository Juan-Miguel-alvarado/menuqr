import { Iphone } from "@/components/ui/iphone";
import type { Example } from "@/data/landing";
import { cn } from "@/lib/utils";
import { MenuScreen } from "./MenuScreen";

/** Iphone de Magic UI con un menú de ejemplo en la pantalla. El padre le da el ancho. */
export function MenuPhone({ ex, className, fontSize = 20 }: { ex: Example; className?: string; fontSize?: number }) {
  return (
    <div
      className={cn("@container drop-shadow-[0_25px_35px_rgba(0,0,0,0.3)]", className)}
      role="img"
      aria-label={`Ejemplo de menú: ${ex.name}, ${ex.tag.toLowerCase()}`}
    >
      <Iphone>
        <div className="size-full" style={{ fontSize: `min(${fontSize}px, 9cqw)` }}>
          <MenuScreen ex={ex} />
        </div>
      </Iphone>
    </div>
  );
}
