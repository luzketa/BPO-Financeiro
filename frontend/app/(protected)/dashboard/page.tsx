"use client";

import { useEffect, useState } from "react";

import { api } from "@/services/api";

type DashboardData = {
  bank_balance: number;
  accounts_receivable: number;
  accounts_payable: number;
  projected_balance: number;
  transaction_count: number;
};

export default function DashboardPage() {
  const [data, setData] =
    useState<DashboardData | null>(
      null
    );

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const response =
        await api.get(
          "/executive_dashboard"
        );

      setData(response.data);

    } catch (error) {
      console.error(error);
    }
  }

  if (!data) {

    return (
      <div>
        Carregando...
      </div>
    );

  }

  function money(value: number) {
    return value.toLocaleString(
      "pt-BR",
      {
        style: "currency",
        currency: "BRL",
      }
    );
  }

  return (
    <div>

      <h1
        className="
        text-3xl
        font-bold
        mb-8
        "
      >
        Dashboard Executivo
      </h1>

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-5
        gap-4
        "
      >

        <div
          className="
          bg-white
          shadow
          p-5
          rounded-lg
          border-l-4
          border-blue-600
          "
        >
          <h2
            className="
            text-sm
            text-slate-500
            "
          >
            Saldo Bancário
          </h2>

          <p
            className="
            text-2xl
            font-bold
            "
          >
            {money(
              data.bank_balance
            )}
          </p>
        </div>

        <div
          className="
          bg-white
          shadow
          p-5
          rounded-lg
          border-l-4
          border-green-600
          "
        >
          <h2
            className="
            text-sm
            text-slate-500
            "
          >
            Contas a Receber
          </h2>

          <p
            className="
            text-2xl
            font-bold
            text-green-700
            "
          >
            {money(
              data.accounts_receivable
            )}
          </p>
        </div>

        <div
          className="
          bg-white
          shadow
          p-5
          rounded-lg
          border-l-4
          border-red-600
          "
        >
          <h2
            className="
            text-sm
            text-slate-500
            "
          >
            Contas a Pagar
          </h2>

          <p
            className="
            text-2xl
            font-bold
            text-red-700
            "
          >
            {money(
              data.accounts_payable
            )}
          </p>
        </div>

        <div
          className="
          bg-white
          shadow
          p-5
          rounded-lg
          border-l-4
          border-purple-600
          "
        >
          <h2
            className="
            text-sm
            text-slate-500
            "
          >
            Saldo Projetado
          </h2>

          <p
            className="
            text-2xl
            font-bold
            "
          >
            {money(
              data.projected_balance
            )}
          </p>
        </div>

        <div
          className="
          bg-white
          shadow
          p-5
          rounded-lg
          border-l-4
          border-amber-600
          "
        >
          <h2
            className="
            text-sm
            text-slate-500
            "
          >
            Movimentações
          </h2>

          <p
            className="
            text-2xl
            font-bold
            "
          >
            {
              data.transaction_count
            }
          </p>
        </div>

      </div>

      <div
        className="
        mt-8
        bg-white
        rounded-lg
        shadow
        p-6
        "
      >

        <h2
          className="
          text-xl
          font-semibold
          mb-2
          "
        >
          Resumo Executivo
        </h2>

        <p>
          O sistema possui
          {" "}
          <strong>
            {
              data.transaction_count
            }
          </strong>
          {" "}
          movimentações
          registradas.
        </p>

        <p>
          O saldo projetado
          atual é de
          {" "}
          <strong>
            {
              money(
                data.projected_balance
              )
            }
          </strong>
          .
        </p>

      </div>

    </div>
  );
}