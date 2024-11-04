"use client";

import { useSearchParams } from "next/navigation";

export const useVerifyEmail = () => {
  const searchParams = useSearchParams();
  const login = searchParams.get("login");

  return {
    login,
  };
};
