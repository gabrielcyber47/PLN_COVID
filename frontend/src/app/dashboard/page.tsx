"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen, FlaskConical, CheckCircle2, LogOut } from "lucide-react";
import { clearAuth, getToken } from "@/lib/api";

interface StoredUser {
  name: string;
  email: string;
  role: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    const token = getToken();
    const rawUser = localStorage.getItem("pln_user");
    if (!token || !rawUser) {
      router.push("/login");
      return;
    }
    setUser(JSON.parse(rawUser));
  }, [router]);

  function handleLogout() {
    clearAuth();
    router.push("/login");
  }

  if (!user) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Olá, {user.name}</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Painel de acompanhamento da disciplina de Mineração de Texto e PLN.
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-navy-800"
        >
          <LogOut className="h-4 w-4" /> Sair
        </button>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-800">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500">Progresso Geral</span>
            <CheckCircle2 className="h-5 w-5 text-tech-600" />
          </div>
          <p className="mt-3 text-3xl font-bold">10%</p>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-200 dark:bg-navy-900">
            <div className="h-2 w-[10%] rounded-full bg-tech-600" />
          </div>
          <p className="mt-2 text-xs text-slate-500">1 de 10 módulos iniciados</p>
        </div>

        <Link
          href="/modulos"
          className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-tech-500 dark:border-slate-800 dark:bg-navy-800"
        >
          <BookOpen className="h-6 w-6 text-tech-600" />
          <h2 className="mt-4 text-lg font-semibold">Próxima Aula Recomendada</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Módulo 1 — Introdução à Mineração de Texto
          </p>
        </Link>

        <Link
          href="/laboratorio"
          className="rounded-xl border border-slate-200 bg-white p-6 transition hover:border-tech-500 dark:border-slate-800 dark:bg-navy-800"
        >
          <FlaskConical className="h-6 w-6 text-tech-600" />
          <h2 className="mt-4 text-lg font-semibold">Laboratório de Texto</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Execute tokenização, TF-IDF, sentimentos e NER em textos da COVID-19.
          </p>
        </Link>
      </div>
    </div>
  );
}
