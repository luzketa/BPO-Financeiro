"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";

type DRE = {
  receitas: number;
  despesas: number;
  resultado: number;
};

type Cashflow = {
  recebimentos: number;
  pagamentos: number;
  saldo: number;
};

export default function ReportsPage() {
  const [dre, setDre] =
    useState<DRE | null>(null);

  const [cashflow, setCashflow] =
    useState<Cashflow | null>(null);

  useEffect(() => {
    loadReports();
  }, []);

  async function loadReports() {
    try {
      const [dreResponse, cashResponse] =
        await Promise.all([
          api.get("/reports/dre"),
          api.get("/reports/cashflow"),
        ]);

      setDre(
        dreResponse.data
      );

      setCashflow(
        cashResponse.data
      );

    } catch (error) {
      console.error(error);
    }
  }

  function money(
    value: number
  ) {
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
        Relatórios Financeiros
      </h1>

      <div
        className="
        grid
        md:grid-cols-2
        gap-6
        "
      >

        <div
          className="
          bg-white
          shadow
          rounded-lg
          p-6
          "
        >
          <h2
            className="
            text-xl
            font-semibold
            mb-4
            "
          >
            DRE
          </h2>

          <p>
            Receitas:
            {" "}
            <strong>
              {
                dre
                  ? money(
                      dre.receitas
                    )
                  : "-"
              }
            </strong>
          </p>

          <p>
            Despesas:
            {" "}
            <strong>
              {
                dre
                  ? money(
                      dre.despesas
                    )
                  : "-"
              }
            </strong>
          </p>

          <p>
            Resultado:
            {" "}
            <strong>
              {
                dre
                  ? money(
                      dre.resultado
                    )
                  : "-"
              }
            </strong>
          </p>

        </div>

        <div
          className="
          bg-white
          shadow
          rounded-lg
          p-6
          "
        >
          <h2
            className="
            text-xl
            font-semibold
            mb-4
            "
          >
            Fluxo de Caixa
          </h2>

          <p>
            Recebimentos:
            {" "}
            <strong>
              {
                cashflow
                  ? money(
                      cashflow.recebimentos
                    )
                  : "-"
              }
            </strong>
          </p>

          <p>
            Pagamentos:
            {" "}
            <strong>
              {
                cashflow
                  ? money(
                      cashflow.pagamentos
                    )
                  : "-"
              }
            </strong>
          </p>

          <p>
            Saldo:
            {" "}
            <strong>
              {
                cashflow
                  ? money(
                      cashflow.saldo
                    )
                  : "-"
              }
            </strong>
          </p>

        </div>

      </div>

    </div>
  );
}