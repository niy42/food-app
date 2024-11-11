"use client";

import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { useState } from "react";

export const useDashboardLayout = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [value, setValue] = useState(0);
  const { handleNavigation } = usePush();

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

  return {
    isSearchOpen,
    openSearch,
    closeSearch,
    value,
    handleNavigation,
    handleChange,
    toggleSearch,
  };
};
