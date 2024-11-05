"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AUTH_LAYOUT_URLS } from "@/constants";
import { AuthRoutes } from "@/routes/auth.routes";

export const useAuthLayout = () => {
  const pathname = usePathname();
  const [isFixedWidth, setIsFixedWidth] = useState(false);

  useEffect(() => {
    const pathExists = AUTH_LAYOUT_URLS.includes(pathname as AuthRoutes);
    setIsFixedWidth(!!pathExists);
  }, [pathname]);
  return { isFixedWidth };
};
