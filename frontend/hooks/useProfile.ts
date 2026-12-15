"use client";

import { useEffect } from "react";
import { useState } from "react";

import { api } from "@/services/api";

export function useProfile() {
  const [profile, setProfile] =
    useState<any>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const response =
        await api.get("/auth/me");

      setProfile(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  return profile;
}