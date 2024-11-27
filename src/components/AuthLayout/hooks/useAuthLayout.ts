"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AUTH_LAYOUT_URLS, CENTERED_LAYOUT_URLS } from "@/constants";
import { AuthRoutes } from "@/routes/auth.routes";

export const useAuthLayout = () => {
  const pathname = usePathname();
  const [isFixedWidth, setIsFixedWidth] = useState(false);
  const [isImgCentered, setIsImgCentered] = useState(false);

  useEffect(() => {
    const pathExists = AUTH_LAYOUT_URLS.includes(pathname as AuthRoutes);
    const centeredPathExists = CENTERED_LAYOUT_URLS.includes(pathname as AuthRoutes);
    setIsFixedWidth(!!pathExists);
    setIsImgCentered(!!centeredPathExists);
  }, [pathname]);
  return { isFixedWidth, isImgCentered };
};
