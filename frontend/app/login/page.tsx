"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { api } from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const router = useRouter();

  const { login } = useAuth();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  async function handleLogin() {
    try {
      setLoading(true);

      const response =
        await api.post(
          "/auth/login",
          {
            email,
            password,
          }
        );

      console.log(
        "LOGIN OK",
        response.data
      );

      login(
        response.data.access_token
      );

      router.push(
        "/dashboard"
      );
    } catch (error: any) {
      console.error(
        "ERRO LOGIN",
        error
      );

      console.error(
        error?.response?.data
      );

      alert(
        JSON.stringify(
          error?.response?.data ??
            "Erro desconhecido"
        )
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gray-100
      "
    >
      <div
        className="
        bg-white
        shadow-lg
        rounded-lg
        p-8
        w-96
        "
      >
        <h1
          className="
          text-3xl
          font-bold
          mb-6
          text-center
          text-black
          "
        >
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          className="
          w-full
          border
          p-2
          mb-4
          rounded
          text-black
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
          w-full
          border
          p-2
          mb-4
          rounded
          text-black
          "
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="
          bg-blue-600
          text-white
          w-full
          p-2
          rounded
          hover:bg-blue-700
          "
        >
          {loading
            ? "Entrando..."
            : "Entrar"}
        </button>
      </div>
    </div>
  );
}