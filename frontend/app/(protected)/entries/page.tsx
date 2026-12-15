"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";

type Entry = {
  id: string;
  description: string;
  entry_type: string;
  amount: number;
  competence_date: string;
  status: string;
};

type Category = {
  id: string;
  name: string;
};

type CostCenter = {
  id: string;
  name: string;
};

export default function EntriesPage() {
  const [entries, setEntries] =
    useState<Entry[]>([]);

  const [categories, setCategories] =
    useState<Category[]>([]);

  const [costCenters, setCostCenters] =
    useState<CostCenter[]>([]);

  const [categoryId, setCategoryId] =
    useState("");

  const [costCenterId, setCostCenterId] =
    useState("");

  const [entryType, setEntryType] =
    useState("income");

  const [description, setDescription] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [date, setDate] =
    useState("");

  const [status, setStatus] =
    useState("pending");

  useEffect(() => {
    loadEntries();
    loadCategories();
    loadCostCenters();
  }, []);

  async function loadEntries() {
    try {
      const response =
        await api.get("/entries");

      setEntries(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function loadCategories() {
    try {
      const response =
        await api.get("/categories");

      setCategories(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function loadCostCenters() {
    try {
      const response =
        await api.get("/cost_centers");

      setCostCenters(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function createEntry() {
    try {
      await api.post("/entries", {
        category_id: categoryId,
        cost_center_id: costCenterId,
        entry_type: entryType,
        description,
        amount: Number(amount),
        competence_date: date,
        status,
      });

      setDescription("");
      setAmount("");
      setDate("");

      loadEntries();

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>

      <h1
        className="
        text-3xl
        font-bold
        mb-6
        "
      >
        Lançamentos Financeiros
      </h1>

      <div
        className="
        border
        rounded
        p-4
        space-y-2
        mb-8
        "
      >

        <select
          value={categoryId}
          onChange={(e) =>
            setCategoryId(
              e.target.value
            )
          }
          className="
          border
          p-2
          w-full
          "
        >
          <option value="">
            Selecione a categoria
          </option>

          {categories.map(
            (item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {item.name}
              </option>
            )
          )}
        </select>

        <select
          value={costCenterId}
          onChange={(e) =>
            setCostCenterId(
              e.target.value
            )
          }
          className="
          border
          p-2
          w-full
          "
        >
          <option value="">
            Selecione o centro
          </option>

          {costCenters.map(
            (item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {item.name}
              </option>
            )
          )}
        </select>

        <select
          value={entryType}
          onChange={(e) =>
            setEntryType(
              e.target.value
            )
          }
          className="
          border
          p-2
          w-full
          "
        >
          <option value="income">
            Receita
          </option>

          <option value="expense">
            Despesa
          </option>
        </select>

        <input
          placeholder="Descrição"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          className="
          border
          p-2
          w-full
          "
        />

        <input
          placeholder="Valor"
          value={amount}
          onChange={(e) =>
            setAmount(
              e.target.value
            )
          }
          className="
          border
          p-2
          w-full
          "
        />

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(
              e.target.value
            )
          }
          className="
          border
          p-2
          w-full
          "
        />

        <button
          onClick={createEntry}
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

      <table
        className="
        w-full
        border
        "
      >
        <thead>

          <tr>

            <th>
              Descrição
            </th>

            <th>
              Tipo
            </th>

            <th>
              Valor
            </th>

            <th>
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          {entries.map(
            (entry) => (

              <tr
                key={entry.id}
              >

                <td>
                  {
                    entry.description
                  }
                </td>

                <td>
                  {
                    entry.entry_type
                  }
                </td>

                <td>
                  R$
                  {" "}
                  {
                    Number(
                      entry.amount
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
                    entry.status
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