"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";

type Payable = {
  id: string;
  supplier_name: string;
  document_number: string;
  due_date: string;
  amount: number;
  status: string;
};

export default function PayablesPage() {
  const [payables, setPayables] =
    useState<Payable[]>([]);

  const [supplierName, setSupplierName] =
    useState("");

  const [documentNumber, setDocumentNumber] =
    useState("");

  const [dueDate, setDueDate] =
    useState("");

  const [amount, setAmount] =
    useState("");

  useEffect(() => {
    loadPayables();
  }, []);

  async function loadPayables() {
    const response =
      await api.get("/payables");

    setPayables(response.data);
  }

  async function createPayable() {
    await api.post("/payables", {
      supplier_name: supplierName,
      document_number: documentNumber,
      due_date: dueDate,
      amount: Number(amount),
    });

    setSupplierName("");
    setDocumentNumber("");
    setDueDate("");
    setAmount("");

    loadPayables();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Contas a Pagar
      </h1>

      <div className="border rounded p-4 mb-8">
        <div className="grid gap-2">
          <input
            placeholder="Fornecedor"
            value={supplierName}
            onChange={(e) =>
              setSupplierName(e.target.value)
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
              setDueDate(e.target.value)
            }
            className="border p-2"
          />

          <input
            placeholder="Valor"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            className="border p-2"
          />

          <button
            onClick={createPayable}
            className="bg-blue-600 text-white p-2 rounded"
          >
            Salvar
          </button>
        </div>
      </div>

      <table className="w-full border">
        <thead>
          <tr>
            <th>Fornecedor</th>
            <th>Documento</th>
            <th>Vencimento</th>
            <th>Valor</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {payables.map((item) => (
            <tr key={item.id}>
              <td>{item.supplier_name}</td>
              <td>{item.document_number}</td>
              <td>{item.due_date}</td>
              <td>
                R${" "}
                {Number(item.amount).toFixed(
                  2
                )}
              </td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}