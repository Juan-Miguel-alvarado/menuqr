/** 12000 → "$12.000" (formato colombiano, sin decimales). */
export function formatCOP(value: number): string {
  const n = Math.round(Math.abs(value));
  const grouped = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${value < 0 ? "-" : ""}$${grouped}`;
}

/** "12.000" o "$ 12 000" → 12000. Devuelve null si no es un número válido. */
export function parseCOP(text: string): number | null {
  const digits = text.replace(/[^\d]/g, "");
  if (!digits) return null;
  const n = Number(digits);
  return Number.isSafeInteger(n) ? n : null;
}

/** Nombre del restaurante → slug para la URL: "Sabor Costeño" → "sabor-costeno". */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");
}

/** Versión para escribir: deja poner guiones al final mientras se escribe. */
export function slugDraft(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+/, "").slice(0, 40);
}

/** Normaliza texto para buscar sin tildes ni mayúsculas. */
export function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/** Lee ?mesa=5 de forma segura. */
export function parseTable(raw: string | string[] | undefined, max: number): number | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value || !/^\d{1,3}$/.test(value)) return null;
  const n = Number(value);
  return n >= 1 && n <= max ? n : null;
}

export const STATUS_LABEL = {
  nuevo: "Nuevo",
  en_preparacion: "En preparación",
  entregado: "Entregado",
} as const;
