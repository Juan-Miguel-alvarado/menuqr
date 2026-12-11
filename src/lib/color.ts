// Ayudas de contraste (WCAG) para el color de marca del restaurante.

function channel(c: number) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function luminance(hex: string): number {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return 0;
  const n = parseInt(m[1], 16);
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
}

export function contrast(a: string, b: string): number {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Oscurece el color hasta que el texto blanco encima cumpla 4.5:1 (WCAG AA). */
export function accessibleBrand(hex: string): string {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return "#B4361C";
  let [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  let out = hex;
  for (let i = 0; i < 40 && contrast(out, "#ffffff") < 4.5; i++) {
    r = Math.floor(r * 0.92);
    g = Math.floor(g * 0.92);
    b = Math.floor(b * 0.92);
    out = "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  return out;
}
