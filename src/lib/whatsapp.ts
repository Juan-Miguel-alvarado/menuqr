import { formatCOP } from "./format";
import type { CartLine } from "./types";

export function orderTotal(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
}

export function whatsappLink(phone: string, restaurant: string, table: number | null, lines: CartLine[], note: string) {
  const text = [
    `Hola, ${restaurant}. Quiero pedir:`,
    ...lines.map((l) => `• ${l.quantity} × ${l.name} (${formatCOP(l.price * l.quantity)})`),
    `Total: ${formatCOP(orderTotal(lines))}`,
    table ? `Mesa: ${table}` : "",
    note ? `Nota: ${note}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}
