"use client";

import { useEffect } from "react";
import { useState } from "react";

import { api } from "@/services/api";

type DashboardData = {
  bank_balance: number;
  accounts_receivable: number;
  accounts_payable: number;
  projected_balance: number;
  transaction_count: number;
};

export default function Dashboard() {
  const [data, setData] =
    useState<DashboardData | null>(
      null
    );

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await api.get(
          "/executive_dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

      setData(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  if (!data) {
    return (
      <div className="p-10">
        Carregando...
      </div>
    );
  }

  return (
    <div className="p-10">

      <h1
        className="
        text-3xl
        font-bold
        mb-6
        "
      >
        Dashboard Executivo
      </h1>

      <div
        className="
        grid
        grid-cols-2
        gap-4
        "
      >

        <div className="border p-4 rounded">
          <h2>Saldo Bancário</h2>

          <p>
            R$ {data.bank_balance}
          </p>
        </div>

        <div className="border p-4 rounded">
          <h2>Contas a Receber</h2>

          <p>
            R$ {data.accounts_receivable}
          </p>
        </div>

        <div className="border p-4 rounded">
          <h2>Contas a Pagar</h2>

          <p>
            R$ {data.accounts_payable}
          </p>
        </div>

        <div className="border p-4 rounded">
          <h2>Saldo Projetado</h2>

          <p>
            R$ {data.projected_balance}
          </p>
        </div>

      </div>

    </div>
  );
}