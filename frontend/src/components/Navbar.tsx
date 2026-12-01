"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { BookOpen, Moon, Sun, Menu, X } from "lucide-react";

export function Navbar() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-navy-900/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-semibold text-navy-900 dark:text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white dark:bg-tech-600">
            <BookOpen className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight">PLN &amp; Mineração de Texto</span>
            <span className="block text-xs text-slate-500 dark:text-slate-400">Engenharia de Software</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 dark:text-slate-200 md:flex">
          <Link href="/#modulos" className="hover:text-tech-600 dark:hover:text-tech-400">Módulos</Link>
          <Link href="/#demo" className="hover:text-tech-600 dark:hover:text-tech-400">Demonstração</Link>
          <Link href="/covid-19" className="hover:text-tech-600 dark:hover:text-tech-400">Painel COVID-19</Link>
          <Link href="/laboratorio" className="hover:text-tech-600 dark:hover:text-tech-400">Laboratório</Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            aria-label="Alternar tema claro ou escuro"
            onClick={() => setDark((d) => !d)}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-navy-800"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            href="/login"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800"
          >
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-700 dark:bg-tech-600 dark:hover:bg-tech-500"
          >
            Criar conta
          </Link>
        </div>

        <button
          type="button"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="rounded-lg p-2 text-slate-700 dark:text-slate-200 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-navy-900 md:hidden">
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/#modulos" onClick={() => setMenuOpen(false)}>Módulos</Link>
            <Link href="/#demo" onClick={() => setMenuOpen(false)}>Demonstração</Link>
            <Link href="/covid-19" onClick={() => setMenuOpen(false)}>Painel COVID-19</Link>
            <Link href="/laboratorio" onClick={() => setMenuOpen(false)}>Laboratório</Link>
            <hr className="border-slate-200 dark:border-slate-800" />
            <Link href="/login" onClick={() => setMenuOpen(false)}>Entrar</Link>
            <Link href="/cadastro" onClick={() => setMenuOpen(false)} className="font-semibold text-tech-600">
              Criar conta
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
