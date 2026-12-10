"use client";

import { useEffect } from "react";
import { useState } from "react";

import { api } from "@/services/api";

type CostCenter = {
  id: string;
  name: string;
};

export default function CostCentersPage() {
  const [costCenters, setCostCenters] =
    useState<CostCenter[]>([]);

  const [name, setName] =
    useState("");

  useEffect(() => {
    loadCostCenters();
  }, []);

  async function loadCostCenters() {
    try {
      const response =
        await api.get(
          "/cost_centers"
        );

      setCostCenters(
        response.data
      );

    } catch (error) {
      console.error(error);
    }
  }

  async function createCostCenter() {
    try {

      await api.post(
        "/cost_centers",
        {
          name
        }
      );

      setName("");

      loadCostCenters();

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
        Centros de Custo
      </h1>

      <div
        className="
        border
        rounded
        p-4
        mb-8
        "
      >

        <h2
          className="
          text-xl
          mb-4
          "
        >
          Novo Centro de Custo
        </h2>

        <div
          className="
          flex
          gap-2
          "
        >

          <input
            placeholder="Nome"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
            className="
            border
            p-2
            flex-1
            "
          />

          <button
            onClick={
              createCostCenter
            }
            className="
            bg-blue-600
            text-white
            px-4
            rounded
            "
          >
            Salvar
          </button>

        </div>

      </div>

      <div
        className="
        border
        rounded
        "
      >

        <table
          className="
          w-full
          "
        >

          <thead>

            <tr
              className="
              border-b
              "
            >

              <th
                className="
                text-left
                p-2
                "
              >
                Nome
              </th>

            </tr>

          </thead>

          <tbody>

            {costCenters.map(
              (
                costCenter
              ) => (

                <tr
                  key={
                    costCenter.id
                  }
                  className="
                  border-b
                  "
                >

                  <td
                    className="
                    p-2
                    "
                  >
                    {
                      costCenter.name
                    }
                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}