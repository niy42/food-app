"use client";

import { useState, useEffect } from "react";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { usePathname } from "next/navigation";

export const useDashboardLayout = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { handleNavigation } = usePush();
  const pathname = usePathname();
  const [value, setValue] = useState<number | boolean>(false);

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
    if (newValue === 0) {
      handleNavigation(DashboardRoutes.menu);
    } else if (newValue === 1) {
      handleNavigation(DashboardRoutes.orders);
    } else if (newValue === 2) {
      handleNavigation(DashboardRoutes.teams);
    } else {
      handleNavigation(DashboardRoutes.checkout);
    }
    setValue(newValue);
  };

  const gotoSettings = () => {
    setValue(false);
    handleNavigation(DashboardRoutes.settingProfile);
  };

  useEffect(() => {
    if (pathname === DashboardRoutes.menu) {
      setValue(0);
    } else if (
      pathname === DashboardRoutes.orders ||
      pathname === DashboardRoutes.orderDetails
    ) {
      setValue(1);
    } else if (
      pathname === DashboardRoutes.teams ||
      pathname === DashboardRoutes.teamMembers
  ) {
      setValue(2);
    } else if (pathname === DashboardRoutes.checkout) {
      setValue(3);
    } else setValue(false);
  }, [pathname]);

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
  };
};
