"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";

export default function ReconciliationPage() {
  const [items, setItems] =
    useState<any[]>([]);

  const [entryId, setEntryId] =
    useState("");

  useEffect(() => {
    loadPending();
  }, []);

  async function loadPending() {
    const response =
      await api.get(
        "/reconciliation/pending"
      );

    setItems(response.data);
  }

  async function reconcile(
    bankTransactionId: string
  ) {
    await api.post(
      "/reconciliation/confirm",
      {
        bank_transaction_id:
          bankTransactionId,
        entry_id: entryId,
      }
    );

    loadPending();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Conciliação Bancária
      </h1>

      <input
        placeholder="Entry ID"
        value={entryId}
        onChange={(e) =>
          setEntryId(
            e.target.value
          )
        }
        className="
        border
        p-2
        mb-4
        "
      />

      <table className="w-full border">

        <tbody>

          {items.map((item) => (

            <tr key={item.id}>

              <td>
                {
                  item.description
                }
              </td>

              <td>
                {item.amount}
              </td>

              <td>

                <button
                  onClick={() =>
                    reconcile(item.id)
                  }
                  className="
                  bg-green-600
                  text-white
                  p-2
                  rounded
                  "
                >
                  Conciliar
                </button>

              </td>

            </tr>

          ))}
        </tbody>

      </table>

    </div>
  );
}