/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { usePathname } from "next/navigation";
import { appendQueryParams, getRole, removeUserSession } from "@/utils/utils";
import useUser from "@/utils/useUser";
import { AuthRoutes } from "@/routes/auth.routes";
import { useSearchParams } from "next/navigation";
import useInitialLoad from "@/utils/useInitialLoad";

export const useDashboardLayout = () => {
  const { resetUserReduxData } = useUser();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { handleNavigation } = usePush();
  const pathname = usePathname();
  const [userTabPantry, setUserTabPantry] = useState<any>([]);
  const [teamTabGroup, setTeamTabGroup] = useState<any>([]);
  const [userTabOrder, setUserTabOrder] = useState<any>([]);
  const [userTabCheckout, setUserTabCheckout] = useState<any>([]);

  const {
    handleFetchUserPantry,
    handleFetchTeamMember,
    handleFetchUserOrders,
    handleFetchCheckout,
    handleFetchTeamGroups,
  } = useInitialLoad({
    setUserTabPantry,
    setTeamTabGroup,
    setUserTabOrder,
    setUserTabCheckout,
  });
  const [value, setValue] = useState<number | boolean>(0);

  console.log("Team Tab Group", teamTabGroup);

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

  useEffect(() => {
    handleFetchUserPantry();
    handleFetchTeamMember();
    handleFetchTeamGroups();
    handleFetchUserOrders();
    handleFetchCheckout();
  }, []);

  const logoutUser = async (data?: string) => {
    await removeUserSession();
    await resetUserReduxData();
    let link: string = AuthRoutes.login;
    if (data) {
      link = appendQueryParams(AuthRoutes.login, { role: 1 });
    }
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
    userPantry: userTabPantry?.length || 0,
    teamMember: teamTabGroup?.length || 0,
    userOrder: userTabOrder?.length || 0,
    userCheckout: userTabCheckout?.length || 0,
  };
};
