"use client";

import { useEffect } from "react";
import { useState } from "react";

import { api } from "@/services/api";

type Company = {
  id: string;
  legal_name: string;
  trade_name: string;
  tax_id: string;
  email: string;
  phone: string;
};

export default function CompaniesPage() {
  const [companies, setCompanies] =
    useState<Company[]>([]);

  const [legalName, setLegalName] =
    useState("");

  const [tradeName, setTradeName] =
    useState("");

  const [taxId, setTaxId] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [phone, setPhone] =
    useState("");

  useEffect(() => {
    loadCompanies();
  }, []);

  async function loadCompanies() {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await api.get(
          "/companies",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      setCompanies(
        response.data
      );

    } catch (error) {
      console.error(error);
    }
  }

  async function createCompany() {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      await api.post(
        "/companies",
        {
          legal_name: legalName,
          trade_name: tradeName,
          tax_id: taxId,
          email: email,
          phone: phone,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setLegalName("");
      setTradeName("");
      setTaxId("");
      setEmail("");
      setPhone("");

      loadCompanies();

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
        Empresas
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
          Nova Empresa
        </h2>

        <div
          className="
          grid
          gap-2
          "
        >

          <input
            placeholder="Razão Social"
            value={legalName}
            onChange={(e) =>
              setLegalName(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="Nome Fantasia"
            value={tradeName}
            onChange={(e) =>
              setTradeName(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="CNPJ"
            value={taxId}
            onChange={(e) =>
              setTaxId(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="Telefone"
            value={phone}
            onChange={(e) =>
              setPhone(
                e.target.value
              )
            }
            className="border p-2"
          />

          <button
            onClick={
              createCompany
            }
            className="
            bg-blue-600
            text-white
            p-2
            rounded
            "
          >
            Salvar Empresa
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
              <th>Razão Social</th>
              <th>Fantasia</th>
              <th>CNPJ</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>

            {companies.map(
              (company) => (

                <tr
                  key={company.id}
                  className="
                  border-b
                  "
                >
                  <td>
                    {
                      company.legal_name
                    }
                  </td>

                  <td>
                    {
                      company.trade_name
                    }
                  </td>

                  <td>
                    {
                      company.tax_id
                    }
                  </td>

                  <td>
                    {
                      company.email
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