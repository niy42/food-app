"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AUTH_LAYOUT_URLS, CENTERED_LAYOUT_URLS } from "@/constants";
import { AuthRoutes } from "@/routes/auth.routes";

export const useAuthLayout = () => {
  const pathname = usePathname();
  const [isImgCentered, setIsImgCentered] = useState(false);
  const [noLayout, setNoLayout] = useState(false);

  useEffect(() => {
    const pathExists = AUTH_LAYOUT_URLS.includes(pathname as AuthRoutes);
    const centeredPathExists = CENTERED_LAYOUT_URLS.includes(pathname as AuthRoutes);
    setNoLayout(!!pathExists);
    setIsImgCentered(!!centeredPathExists);
  }, [pathname]);
  return { noLayout, isImgCentered };
};
