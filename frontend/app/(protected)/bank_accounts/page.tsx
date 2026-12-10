"use client";

import { useEffect } from "react";
import { useState } from "react";

import { api } from "@/services/api";

type BankAccount = {
  id: string;
  bank_name: string;
  bank_code: string;
  agency: string;
  account_number: string;
  current_balance: number;
};

export default function BankAccountsPage() {
  const [accounts, setAccounts] =
    useState<BankAccount[]>([]);

  const [bankName, setBankName] =
    useState("");

  const [bankCode, setBankCode] =
    useState("");

  const [agency, setAgency] =
    useState("");

  const [accountNumber, setAccountNumber] =
    useState("");

  const [currentBalance, setCurrentBalance] =
    useState("");

  useEffect(() => {
    loadAccounts();
  }, []);

  async function loadAccounts() {
    try {
      const response =
        await api.get(
          "/bank_accounts"
        );

      setAccounts(
        response.data
      );

    } catch (error) {
      console.error(error);
    }
  }

  async function createAccount() {
    try {

      await api.post(
        "/bank_accounts",
        {
          bank_name:
            bankName,

          bank_code:
            bankCode,

          agency,

          account_number:
            accountNumber,

          current_balance:
            Number(
              currentBalance
            )
        }
      );

      setBankName("");
      setBankCode("");
      setAgency("");
      setAccountNumber("");
      setCurrentBalance("");

      loadAccounts();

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
        Contas Bancárias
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
          Nova Conta
        </h2>

        <div
          className="
          grid
          gap-2
          "
        >

          <input
            placeholder="Banco"
            value={bankName}
            onChange={(e) =>
              setBankName(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="Código"
            value={bankCode}
            onChange={(e) =>
              setBankCode(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="Agência"
            value={agency}
            onChange={(e) =>
              setAgency(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="Conta"
            value={
              accountNumber
            }
            onChange={(e) =>
              setAccountNumber(
                e.target.value
              )
            }
            className="border p-2"
          />

          <input
            placeholder="Saldo Inicial"
            value={
              currentBalance
            }
            onChange={(e) =>
              setCurrentBalance(
                e.target.value
              )
            }
            className="border p-2"
          />

          <button
            onClick={
              createAccount
            }
            className="
            bg-blue-600
            text-white
            p-2
            rounded
            "
          >
            Salvar Conta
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

              <th>Banco</th>
              <th>Agência</th>
              <th>Conta</th>
              <th>Saldo</th>

            </tr>

          </thead>

          <tbody>

            {accounts.map(
              (
                account
              ) => (

                <tr
                  key={
                    account.id
                  }
                  className="
                  border-b
                  "
                >

                  <td>
                    {
                      account.bank_name
                    }
                  </td>

                  <td>
                    {
                      account.agency
                    }
                  </td>

                  <td>
                    {
                      account.account_number
                    }
                  </td>

                  <td>
                    R$ {
                      Number(
                        account.current_balance
                      ).toLocaleString(
                        "pt-BR",
                        {
                          minimumFractionDigits:
                            2
                        }
                      )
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