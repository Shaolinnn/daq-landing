// app/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DAQ Essencial – Método SPQ para estudar por questões",
  description:
    "Organize seu estudo por questões com o Método SPQ, usando o TEC Concursos como base. Aumente sua % de acertos com método, dados e consistência.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-950 text-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}