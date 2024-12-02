"use client";

import { useEffect, useState } from "react";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { usePathname } from "next/navigation";
import { removeUserSession } from "@/utils/utils";
import useUser from "@/utils/useUser";
import { AuthRoutes } from "@/routes/auth.routes";

export const useDashboardLayout = () => {
  const { resetUserReduxData } = useUser();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { handleNavigation } = usePush();
  const pathname = usePathname();
  const [value, setValue] = useState<number | boolean>(0);

  const openSearch = () => {
    setIsSearchOpen(true);
  };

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
    if (!value) {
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
    //   if (pathname === DashboardRoutes.menu) {
    //     setValue(0);
    //   } else if (
    //     pathname === DashboardRoutes.orders ||
    //     pathname === DashboardRoutes.orderDetails
    //   ) {
    //     setValue(1);
    //   } else if (
    //     pathname === DashboardRoutes.teams ||
    //     pathname === DashboardRoutes.teamMembers
    // ) {
    //     setValue(2);
    //   } else if (pathname === DashboardRoutes.checkout) {
    //     setValue(3);
    //   } else setValue(false);
  }, [pathname]);

  const logoutUser = async () => {
    await removeUserSession();
    await resetUserReduxData();
    handleNavigation(AuthRoutes.login);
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
