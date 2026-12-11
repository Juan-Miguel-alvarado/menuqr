import QRCode from "qrcode";

export function tableUrl(origin: string, slug: string, table: number | null) {
  return `${origin}/r/${slug}${table ? `?mesa=${table}` : ""}`;
}

export function qrDataUrl(text: string, size = 600) {
  return QRCode.toDataURL(text, { width: size, margin: 1, errorCorrectionLevel: "M", color: { dark: "#000000", light: "#ffffff" } });
}

/** Tarjeta PNG lista para imprimir: nombre, mesa, QR e instrucción. */
export async function tableCardPng(opts: { origin: string; slug: string; name: string; table: number | null; brand: string }) {
  const W = 1200;
  const H = 1600;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = opts.brand;
  ctx.fillRect(0, 0, W, 24);
  ctx.textAlign = "center";
  ctx.fillStyle = "#1a1714";
  ctx.font = "bold 72px system-ui, sans-serif";
  ctx.fillText(fit(ctx, opts.name, W - 120), W / 2, 170);
  ctx.font = "bold 120px system-ui, sans-serif";
  ctx.fillStyle = opts.brand;
  ctx.fillText(opts.table ? `Mesa ${opts.table}` : "Menú", W / 2, 320);
  const img = new Image();
  img.src = await qrDataUrl(tableUrl(opts.origin, opts.slug, opts.table), 900);
  await img.decode();
  ctx.drawImage(img, (W - 900) / 2, 400, 900, 900);
  ctx.fillStyle = "#1a1714";
  ctx.font = "bold 56px system-ui, sans-serif";
  ctx.fillText("Escanea con la cámara", W / 2, 1410);
  ctx.fillText("para ver el menú y pedir", W / 2, 1480);
  return canvas.toDataURL("image/png");
}

function fit(ctx: CanvasRenderingContext2D, text: string, max: number) {
  let t = text;
  while (ctx.measureText(t).width > max && t.length > 4) t = t.slice(0, -2) + "…";
  return t;
}

/** PDF A4 con 4 tarjetas por hoja (líneas de corte punteadas). */
export async function tablesPdf(opts: { origin: string; slug: string; name: string; tables: (number | null)[]; brand: string }) {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "mm", format: "a4", compress: true });
  const [PW, PH] = [210, 297];
  const [CW, CH] = [PW / 2, PH / 2];
  const rgb = [1, 3, 5].map((i) => parseInt(opts.brand.slice(i, i + 2), 16)) as [number, number, number];
  for (let i = 0; i < opts.tables.length; i++) {
    if (i > 0 && i % 4 === 0) pdf.addPage();
    const table = opts.tables[i];
    const x = (i % 2) * CW;
    const y = (Math.floor(i / 2) % 2) * CH;
    if (i % 4 === 0) {
      pdf.setLineDashPattern([2, 2], 0);
      pdf.setDrawColor(160);
      pdf.line(CW, 0, CW, PH);
      pdf.line(0, CH, PW, CH);
      pdf.setLineDashPattern([], 0);
    }
    const cx = x + CW / 2;
    pdf.setTextColor(26, 23, 20);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.text(pdf.splitTextToSize(opts.name, CW - 16)[0], cx, y + 18, { align: "center" });
    pdf.setTextColor(...rgb);
    pdf.setFontSize(30);
    pdf.text(table ? `Mesa ${table}` : "Menú", cx, y + 32, { align: "center" });
    drawQrVector(pdf, tableUrl(opts.origin, opts.slug, table), cx - 40, y + 38, 80);
    pdf.setTextColor(26, 23, 20);
    pdf.setFontSize(13);
    pdf.text("Escanea con la cámara", cx, y + 128, { align: "center" });
    pdf.text("para ver el menú y pedir", cx, y + 134, { align: "center" });
  }
  return pdf;
}

/** Dibuja el QR como cuadros vectoriales: nítido al imprimir y liviano. */
function drawQrVector(pdf: import("jspdf").jsPDF, text: string, x: number, y: number, size: number) {
  const qr = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  const quiet = 2;
  const cell = size / (n + quiet * 2);
  pdf.setFillColor(0, 0, 0);
  for (let r = 0; r < n; r++) {
    let c = 0;
    while (c < n) {
      if (!qr.modules.get(r, c)) {
        c++;
        continue;
      }
      const start = c;
      while (c < n && qr.modules.get(r, c)) c++;
      pdf.rect(x + (start + quiet) * cell, y + (r + quiet) * cell, (c - start) * cell + 0.01, cell + 0.01, "F");
    }
  }
}
