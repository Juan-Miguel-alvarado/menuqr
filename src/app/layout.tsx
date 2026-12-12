import type { Metadata, Viewport } from "next";
import { DM_Mono, Urbanist } from "next/font/google";
import "./globals.css";

const font = Urbanist({
  variable: "--font-main",
  subsets: ["latin"],
  display: "swap",
});
const mono = DM_Mono({
  variable: "--font-mono-dm",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "MenuQR — Menú digital con QR", template: "%s · MenuQR" },
  description: "Menú digital con código QR para restaurantes pequeños en Colombia.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5efe7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${font.variable} ${mono.variable} h-full antialiased`}>
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
