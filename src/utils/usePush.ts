"use client"

import { useRouter } from "next/navigation";

export const usePush = () => {
  const router = useRouter();

  const handleNavigation = (data: string) => {
    router.push(data);
  };

  return {
    handleNavigation,
  };
};
