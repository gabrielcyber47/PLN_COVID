import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PLN & Mineração de Texto — Análise da Informação na COVID-19",
  description:
    "Plataforma educacional institucional para a disciplina de Mineração de Texto e Processamento de Linguagem Natural.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} min-h-screen flex flex-col antialiased`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-white py-8 text-sm text-slate-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-400">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
            <p>
              Plataforma Educacional — Mineração de Texto e Linguagem Natural (Engenharia de Software).
            </p>
            <div className="flex gap-6">
              <a href="/sobre" className="hover:text-tech-600">Sobre o Projeto</a>
              <a href="/privacidade" className="hover:text-tech-600">Privacidade (LGPD)</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
