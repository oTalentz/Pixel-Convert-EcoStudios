import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pixel-Bench",
  description: "Redimensionador de Texturas e Pixel Art",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
