"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";

type Receivable = {
  id: string;
  customer_name: string;
  document_number: string;
  due_date: string;
  amount: number;
  status: string;
};

export default function ReceivablesPage() {
  const [receivables, setReceivables] =
    useState<Receivable[]>([]);

  const [customerName, setCustomerName] =
    useState("");

  const [documentNumber, setDocumentNumber] =
    useState("");

  const [dueDate, setDueDate] =
    useState("");

  const [amount, setAmount] =
    useState("");

  useEffect(() => {
    loadReceivables();
  }, []);

  async function loadReceivables() {
    try {
      const response =
        await api.get(
          "/receivables"
        );

      setReceivables(
        response.data
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function createReceivable() {
    try {
      await api.post(
        "/receivables",
        {
          customer_name:
            customerName,

          document_number:
            documentNumber,

          due_date:
            dueDate,

          amount:
            Number(amount)
        }
      );

      setCustomerName("");
      setDocumentNumber("");
      setDueDate("");
      setAmount("");

      loadReceivables();

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>

      <h1 className="text-3xl font-bold mb-6">
        Contas a Receber
      </h1>

      <div className="border rounded p-4 mb-8">

        <h2 className="text-xl mb-4">
          Novo Recebível
        </h2>

        <div className="grid gap-2">

          <input
            placeholder="Cliente"
            value={customerName}
            onChange={(e) =>
              setCustomerName(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="Documento"
            value={documentNumber}
            onChange={(e) =>
              setDocumentNumber(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) =>
              setDueDate(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="Valor"
            value={amount}
            onChange={(e) =>
              setAmount(
                e.target.value
              )
            }
            className="border p-2"
          />

          <button
            onClick={
              createReceivable
            }
            className="
            bg-blue-600
            text-white
            p-2
            rounded
            "
          >
            Salvar
          </button>

        </div>

      </div>

      <table className="w-full border">

        <thead>

          <tr>
            <th>Cliente</th>
            <th>Documento</th>
            <th>Vencimento</th>
            <th>Valor</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {receivables.map(
            (
              receivable
            ) => (

              <tr
                key={
                  receivable.id
                }
              >
                <td>
                  {
                    receivable.customer_name
                  }
                </td>

                <td>
                  {
                    receivable.document_number
                  }
                </td>

                <td>
                  {
                    receivable.due_date
                  }
                </td>

                <td>
                  R$ {
                    Number(
                      receivable.amount
                    ).toLocaleString(
                      "pt-BR",
                      {
                        minimumFractionDigits: 2
                      }
                    )
                  }
                </td>

                <td>
                  {
                    receivable.status
                  }
                </td>
              </tr>

            )
          )}

        </tbody>

      </table>

    </div>
  );
}