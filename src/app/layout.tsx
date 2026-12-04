import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DESCRIPCION_PLATAFORMA, NOMBRE_PLATAFORMA } from "@/lib/plataforma";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Título por defecto; cada página (por ejemplo la tienda) lo reemplaza con el suyo.
export const metadata: Metadata = {
  title: NOMBRE_PLATAFORMA,
  description: DESCRIPCION_PLATAFORMA,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}