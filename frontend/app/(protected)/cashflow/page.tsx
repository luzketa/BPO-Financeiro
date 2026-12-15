"use client";

import { useEffect, useState } from "react";

import { api } from "@/services/api";

type CashflowRow = {
  due_date: string;
  amount: number;
  type: string;
};

export default function CashflowPage() {
  const [rows, setRows] =
    useState<CashflowRow[]>([]);

  const [total, setTotal] =
    useState(0);

  useEffect(() => {
    loadCashflow();
  }, []);

  async function loadCashflow() {
    try {
      const response =
        await api.get(
          "/cashflow"
        );

      setRows(
        response.data
      );

      let runningTotal = 0;

      response.data.forEach(
        (
          item: CashflowRow
        ) => {
          runningTotal +=
            Number(item.amount);
        }
      );

      setTotal(
        runningTotal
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
        Fluxo de Caixa
      </h1>

      <div
        className="
        bg-white
        shadow
        rounded-lg
        p-6
        mb-8
        "
      >
        <h2
          className="
          text-lg
          text-slate-500
          mb-2
          "
        >
          Saldo Projetado
        </h2>

        <p
          className={`
            text-3xl
            font-bold
            ${
              total >= 0
                ? "text-green-600"
                : "text-red-600"
            }
          `}
        >
          {money(total)}
        </p>
      </div>

      <div
        className="
        bg-white
        shadow
        rounded-lg
        overflow-hidden
        "
      >

        <table
          className="
          w-full
          "
        >

          <thead
            className="
            bg-slate-100
            "
          >
            <tr>

              <th className="p-3 text-left">
                Data
              </th>

              <th className="p-3 text-left">
                Tipo
              </th>

              <th className="p-3 text-right">
                Valor
              </th>

            </tr>
          </thead>

          <tbody>

            {rows.map(
              (
                row,
                index
              ) => (

                <tr
                  key={index}
                  className="
                  border-t
                  "
                >

                  <td className="p-3">
                    {new Date(
                      row.due_date
                    ).toLocaleDateString(
                      "pt-BR"
                    )}
                  </td>

                  <td className="p-3">

                    <span
                      className={`
                        px-2
                        py-1
                        rounded
                        text-xs
                        font-semibold
                        ${
                          row.type ===
                          "income"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }
                      `}
                    >
                      {row.type ===
                      "income"
                        ? "Receita"
                        : "Despesa"}
                    </span>

                  </td>

                  <td
                    className={`
                    p-3
                    text-right
                    font-semibold
                    ${
                      Number(
                        row.amount
                      ) >= 0
                        ? "text-green-700"
                        : "text-red-700"
                    }
                    `}
                  >
                    {money(
                      Number(
                        row.amount
                      )
                    )}
                  </td>

                </tr>

              )
            )}

            {rows.length ===
              0 && (

              <tr>

                <td
                  colSpan={3}
                  className="
                  text-center
                  p-10
                  text-slate-500
                  "
                >
                  Nenhum dado
                  encontrado
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}