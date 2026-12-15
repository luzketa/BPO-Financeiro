"use client";

import { useEffect, useState } from "react";

import { api } from "@/services/api";

type Settings = {
  fiscal_year?: string;
  currency?: string;
};

export default function SettingsPage() {
  const [settings, setSettings] =
    useState<Settings>({});

  const [year, setYear] =
    useState("");

  const [currency, setCurrency] =
    useState("BRL");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      const response =
        await api.get(
          "/settings"
        );

      setSettings(
        response.data
      );

      setYear(
        response.data
          ?.fiscal_year ?? ""
      );

      setCurrency(
        response.data
          ?.currency
          ?? "BRL"
      );

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function saveSettings() {
    try {
      await api.post(
        "/settings",
        {
          fiscal_year: year,
          currency,
        }
      );

      alert(
        "Configurações salvas"
      );

      loadSettings();

    } catch (error) {
      console.error(error);

      alert(
        "Erro ao salvar"
      );
    }
  }

  if (loading) {
    return (
      <div>
        Carregando...
      </div>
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
        Configurações
      </h1>

      <div
        className="
        bg-white
        shadow
        rounded-lg
        p-6
        space-y-4
        "
      >

        <div>

          <label
            className="
            block
            mb-1
            "
          >
            Exercício Fiscal
          </label>

          <input
            value={year}
            onChange={(e) =>
              setYear(
                e.target.value
              )
            }
            className="
            border
            p-2
            w-full
            "
            placeholder="2026"
          />

        </div>

        <div>

          <label
            className="
            block
            mb-1
            "
          >
            Moeda
          </label>

          <select
            value={currency}
            onChange={(e) =>
              setCurrency(
                e.target.value
              )
            }
            className="
            border
            p-2
            w-full
            "
          >
            <option value="BRL">
              BRL
            </option>

            <option value="USD">
              USD
            </option>

            <option value="EUR">
              EUR
            </option>
          </select>

        </div>

        <button
          onClick={
            saveSettings
          }
          className="
          bg-blue-600
          text-white
          px-4
          py-2
          rounded
          "
        >
          Salvar
        </button>

      </div>

      {settings.currency && (

        <div
          className="
          bg-white
          shadow
          rounded-lg
          mt-6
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
            Configuração Atual
          </h2>

          <p>
            Exercício:
            {" "}
            {
              settings.fiscal_year
            }
          </p>

          <p>
            Moeda:
            {" "}
            {
              settings.currency
            }
          </p>

        </div>

      )}

    </div>
  );
}