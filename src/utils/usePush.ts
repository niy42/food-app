"use client";
import { useRouter } from "next/navigation";

const usePush = () => {
  const router = useRouter();

  const handleNavigation = (data: string) => {
    router.push(data);
  };

  return {
    handleNavigation,
  };
};

export default usePush;
