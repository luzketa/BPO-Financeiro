"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";

export default function BankTransactionsPage() {
  const [transactions, setTransactions] =
    useState<any[]>([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  async function loadTransactions() {
    const response =
      await api.get(
        "/bank_transactions"
      );

    setTransactions(response.data);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Movimentações Bancárias
      </h1>

      <table className="w-full border">
        <thead>
          <tr>
            <th>Data</th>
            <th>Descrição</th>
            <th>Valor</th>
            <th>Tipo</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((item) => (
            <tr key={item.id}>
              <td>
                {
                  item.transaction_date
                }
              </td>

              <td>
                {item.description}
              </td>

              <td>
                {item.amount}
              </td>

              <td>
                {
                  item.transaction_type
                }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}