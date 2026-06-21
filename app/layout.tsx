
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portal Tropicália",
  description: "Portal institucional do jogo educativo Tropicália.",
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
