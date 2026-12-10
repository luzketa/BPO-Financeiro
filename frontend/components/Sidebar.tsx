"use client";

import Link from "next/link";

export function Sidebar() {
  return (
    <aside
      className="
      w-64
      bg-slate-900
      text-white
      min-h-screen
      p-4
      "
    >
      <h2
        className="
        text-2xl
        font-bold
        mb-8
        "
      >
        BPO
      </h2>

      <nav
        className="
        flex
        flex-col
        gap-3
        "
      >
        <Link href="/dashboard">
          Dashboard
        </Link>

        <Link href="/companies">
          Empresas
        </Link>

        <Link href="/users">
          Usuários
        </Link>

        <Link href="/categories">
          Categorias
        </Link>

        <Link href="/cost_centers">
          Centros de Custo
        </Link>

        <Link href="/bank_accounts">
          Bancos
        </Link>

        <Link href="/reports">
          Relatórios
        </Link>

        <Link href="/cost_centers">
          Centros de Custo
        </Link>

        <Link href="/bank_accounts">
          Contas Bancárias
        </Link>

        <Link href="/receivables">
          Contas a Receber
        </Link>
      </nav>
    </aside>
  );
}