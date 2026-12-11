import { describe, expect, it } from "vitest";
import { formatCOP, normalize, parseCOP, parseTable, slugDraft, slugify } from "@/lib/format";
import { accessibleBrand, contrast } from "@/lib/color";
import { orderTotal, whatsappLink } from "@/lib/whatsapp";
import { normalizeWhatsapp } from "@/components/panel/RestaurantForm";

describe("formato de pesos", () => {
  it("usa punto de miles y signo $", () => {
    expect(formatCOP(12000)).toBe("$12.000");
    expect(formatCOP(1500000)).toBe("$1.500.000");
    expect(formatCOP(900)).toBe("$900");
    expect(formatCOP(0)).toBe("$0");
  });
  it("lee precios escritos de cualquier forma", () => {
    expect(parseCOP("12.000")).toBe(12000);
    expect(parseCOP("$ 12 000")).toBe(12000);
    expect(parseCOP("abc")).toBeNull();
  });
});

describe("utilidades", () => {
  it("crea slugs sin tildes", () => {
    expect(slugify("Sabor Costeño")).toBe("sabor-costeno");
    expect(slugify("  Donde Mari & Cía!! ")).toBe("donde-mari-cia");
  });
  it("deja escribir guiones en la dirección", () => {
    expect(slugDraft("Sabor ")).toBe("sabor-");
    expect(slugDraft("Sabor Coste")).toBe("sabor-coste");
  });
  it("busca sin tildes ni mayúsculas", () => {
    expect(normalize("Carimañolas")).toContain("carimanolas");
  });
  it("valida el número de mesa del QR", () => {
    expect(parseTable("5", 12)).toBe(5);
    expect(parseTable("0", 12)).toBeNull();
    expect(parseTable("13", 12)).toBeNull();
    expect(parseTable("5; drop", 12)).toBeNull();
    expect(parseTable(undefined, 12)).toBeNull();
  });
  it("normaliza el WhatsApp colombiano", () => {
    expect(normalizeWhatsapp("300 123 4567")).toBe("573001234567");
    expect(normalizeWhatsapp("+57 300 123 4567")).toBe("573001234567");
  });
});

describe("contraste del color de marca", () => {
  it("oscurece colores claros hasta cumplir WCAG AA con texto blanco", () => {
    for (const c of ["#ffcc00", "#7dd3fc", "#B4361C", "#ffffff"]) {
      expect(contrast(accessibleBrand(c), "#ffffff")).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe("pedido por WhatsApp", () => {
  it("arma el mensaje con mesa, platos y total", () => {
    const lines = [
      { dishId: "a", name: "Arepa de huevo", price: 6000, quantity: 2 },
      { dishId: "b", name: "Limonada de coco", price: 9000, quantity: 1 },
    ];
    expect(orderTotal(lines)).toBe(21000);
    const text = decodeURIComponent(whatsappLink("573001234567", "Sabor Costeño", 5, lines, "").split("text=")[1]);
    expect(text).toContain("2 × Arepa de huevo ($12.000)");
    expect(text).toContain("Total: $21.000");
    expect(text).toContain("Mesa: 5");
  });
});
