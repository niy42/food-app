"use client";

import { useEffect, useState } from "react";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { usePathname } from "next/navigation";
import { appendQueryParams, getRole, removeUserSession } from "@/utils/utils";
import useUser from "@/utils/useUser";
import { AuthRoutes } from "@/routes/auth.routes";
import { useSearchParams } from "next/navigation";

export const useDashboardLayout = () => {
  const { resetUserReduxData } = useUser();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { handleNavigation } = usePush();
  const pathname = usePathname();
  const [value, setValue] = useState<number | boolean>(0);

  const searchParams = useSearchParams();
  const section = atob(searchParams.get("section") || "");

  const openSearch = () => {
    setIsSearchOpen(true);
  };

  const isEmployee = getRole() === "employee";

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  const toggleSearch = () => {
    if (isSearchOpen) {
      closeSearch();
    } else {
      openSearch();
    }
  };

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    if (!value || section) {
      handleNavigation(DashboardRoutes.root);
    }
    setValue(newValue);
  };

  const gotoSettings = () => {
    setValue(false);
    handleNavigation(DashboardRoutes.settings);
  };

  useEffect(() => {
    if (pathname.includes(DashboardRoutes.settings)) setValue(false);
    if (section) {
      switch (section) {
        case "menu":
          setValue(0);
          break;
        case "orders":
          setValue(1);
          break;
        case "team":
          setValue(2);
          break;
        case "checkout":
          if (isEmployee) {
            setValue(2);
          } else {
            setValue(3);
          }
          break;
        default:
          break;
      }
    }
  }, [pathname, section]);

  const logoutUser = async (data?: string) => {
    await removeUserSession();
    await resetUserReduxData();
    let link: string = AuthRoutes.login;
    if (data) {
      link = appendQueryParams(AuthRoutes.login, { role: 1 });
    }
    console.log(link);
    handleNavigation(link);
  };

  return {
    isSearchOpen,
    openSearch,
    closeSearch,
    value,
    handleNavigation,
    handleChange,
    toggleSearch,
    pathname,
    gotoSettings,
    logoutUser,
  };
};
