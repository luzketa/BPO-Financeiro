"use client";

import { useEffect } from "react";
import { useState } from "react";

import { api } from "@/services/api";

type User = {
  id: string;
  full_name: string;
  email: string;
  role: string;
};

export default function UsersPage() {
  const [users, setUsers] =
    useState<User[]>([]);

  const [fullName, setFullName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [role, setRole] =
    useState("user");

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await api.get(
          "/users",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      setUsers(
        response.data
      );

    } catch (error) {
      console.error(error);
    }
  }

  async function createUser() {
    try {
      const token =
        localStorage.getItem(
          "token"
        );

      await api.post(
        "/users",
        {
          full_name: fullName,
          email,
          password,
          role,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      setFullName("");
      setEmail("");
      setPassword("");
      setRole("user");

      loadUsers();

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
        Usuários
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
          Novo Usuário
        </h2>

        <div
          className="
          grid
          gap-2
          "
        >

          <input
            placeholder="Nome"
            value={
              fullName
            }
            onChange={(e) =>
              setFullName(
                e.target.value
              )
            }
            className="
            border
            p-2
            "
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="
            border
            p-2
            "
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="
            border
            p-2
            "
          />

          <select
            value={role}
            onChange={(e) =>
              setRole(
                e.target.value
              )
            }
            className="
            border
            p-2
            "
          >
            <option value="user">
              Usuário
            </option>

            <option value="admin">
              Administrador
            </option>

            <option value="owner">
              Proprietário
            </option>
          </select>

          <button
            onClick={
              createUser
            }
            className="
            bg-blue-600
            text-white
            p-2
            rounded
            "
          >
            Salvar Usuário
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

              <th>Email</th>

              <th>Perfil</th>

            </tr>

          </thead>

          <tbody>

            {users.map(
              (user) => (

                <tr
                  key={user.id}
                  className="
                  border-b
                  "
                >

                  <td>
                    {
                      user.full_name
                    }
                  </td>

                  <td>
                    {
                      user.email
                    }
                  </td>

                  <td>
                    {
                      user.role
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