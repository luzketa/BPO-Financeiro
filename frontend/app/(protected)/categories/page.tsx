"use client";

import { useEffect } from "react";
import { useState } from "react";

import { api } from "@/services/api";

type Category = {
  id: string;
  name: string;
  direction: string;
  dre_group: string;
};

export default function CategoriesPage() {
  const [categories, setCategories] =
    useState<Category[]>([]);

  const [name, setName] =
    useState("");

  const [direction, setDirection] =
    useState("income");

  const [dreGroup, setDreGroup] =
    useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await api.get(
          "/categories",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      setCategories(
        response.data
      );

    } catch (error) {
      console.error(error);
    }
  }

  async function createCategory() {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      await api.post(
        "/categories",
        {
          name,
          direction,
          dre_group: dreGroup,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setName("");
      setDirection("income");
      setDreGroup("");

      loadCategories();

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
        Categorias
      </h1>

      <div
        className="
        border
        p-4
        rounded
        mb-8
        "
      >

        <h2
          className="
          text-xl
          mb-4
          "
        >
          Nova Categoria
        </h2>

        <div
          className="
          grid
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
            "
          />

          <select
            value={direction}
            onChange={(e) =>
              setDirection(
                e.target.value
              )
            }
            className="
            border
            p-2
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
            placeholder="Grupo DRE"
            value={dreGroup}
            onChange={(e) =>
              setDreGroup(
                e.target.value
              )
            }
            className="
            border
            p-2
            "
          />

          <button
            onClick={
              createCategory
            }
            className="
            bg-blue-600
            text-white
            p-2
            rounded
            "
          >
            Salvar Categoria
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
              <th>Nome</th>
              <th>Tipo</th>
              <th>Grupo DRE</th>
            </tr>

          </thead>

          <tbody>

            {categories.map(
              (category) => (

                <tr
                  key={category.id}
                  className="
                  border-b
                  "
                >

                  <td>
                    {
                      category.name
                    }
                  </td>

                  <td>
                    {
                      category.direction
                    }
                  </td>

                  <td>
                    {
                      category.dre_group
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