"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { useProfile } from "@/hooks/useProfile";

export function Sidebar() {
  const router = useRouter();

  const profile =
    useProfile();

  function logout() {
    localStorage.removeItem(
      "token"
    );

    router.push("/login");
  }

  return (
    <aside
      className="
      w-64
      bg-slate-900
      text-white
      min-h-screen
      p-4
      flex
      flex-col
      "
    >
      <h2
        className="
        text-2xl
        font-bold
        mb-4
        "
      >
        BPO Financeiro
      </h2>

      <div
        className="
        mb-8
        border-b
        border-slate-700
        pb-4
        "
      >
        <p className="text-sm">
          {profile?.email}
        </p>

        <p
          className="
          text-xs
          text-slate-300
          "
        >
          Perfil: {profile?.role}
        </p>
      </div>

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

        <Link href="/cashflow">
          Fluxo de Caixa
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
          Contas Bancárias
        </Link>

        <Link href="/receivables">
          Contas a Receber
        </Link>

        <Link href="/payables">
          Contas a Pagar
        </Link>

        <Link href="/entries">
          Lançamentos
        </Link>

        <Link href="/bank_transactions">
          Movimentações Bancárias
        </Link>

        <Link href="/uploads">
          Upload OFX
        </Link>

        <Link href="/reconciliation">
          Conciliação
        </Link>

        <Link href="/settings">
          Configurações
        </Link>

        <Link href="/reports">
          Relatórios
        </Link>
      </nav>

      <button
        onClick={
          logout
        }
        className="
        mt-auto
        bg-red-600
        hover:bg-red-700
        text-white
        p-2
        rounded
        "
      >
        Sair
      </button>
    </aside>
  );
}