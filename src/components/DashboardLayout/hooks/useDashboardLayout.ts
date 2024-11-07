"use client";

import { useState } from "react";

export const useDashboardLayout = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const openSearch = () => {
    setIsSearchOpen(true);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
  };

  return {
    isSearchOpen,
    openSearch,
    closeSearch,
  };
};
