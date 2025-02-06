/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { usePathname } from "next/navigation";
import { appendQueryParams, removeUserSession } from "@/utils/utils";
import useUser from "@/utils/useUser";
import { AuthRoutes } from "@/routes/auth.routes";
import { useSearchParams } from "next/navigation";
import { getBusinessPantry } from "@/service/business.service";
import { getUserPantry } from "@/service/user.profile.service";
import { FetchTeamMembers, getTeamGroups } from "@/service/team.service";
import { fetchCheckout, getBusinessOrders } from "@/service/order.service";

export const useDashboardLayout = () => {
  const { resetUserReduxData } = useUser();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { handleNavigation } = usePush();
  const pathname = usePathname();
  const [userTabPantry, setUserTabPantry] = useState<any>(0);
  const [teamTabGroup, setTeamTabGroup] = useState<any>(0);
  const [userTabOrder, setUserTabOrder] = useState<any>(0);
  const [userTabCheckout, setUserTabCheckout] = useState<any>(0);

  const { isAdmin, isEmployee } = useUser();

  const handleFetchUserPantry = async () => {
    try {
      if (isEmployee) {
        const { data } = await getUserPantry({});
        setUserTabPantry(data.length);
        return data;
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchBusinessPantry = async () => {
    try {
      const { data } = await getBusinessPantry();
      if (isAdmin) {
        setUserTabPantry(data.length);
      }
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchTeamMember = async () => {
    try {
      const { data } = await FetchTeamMembers({});
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchTeamGroups = async () => {
    try {
      const { data } = await getTeamGroups();
      setTeamTabGroup(data.groups?.length);
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchUserOrders = async () => {
    try {
      const { data } = await getBusinessOrders();
      setUserTabOrder(data.length);
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchCheckout = async () => {
    try {
      const { data } = await fetchCheckout();
      setUserTabCheckout(data.length);
      return data;
    } catch (error) {
      console.log(error);
    }
  };
  const [value, setValue] = useState<number | boolean>(0);

  const searchParams = useSearchParams();
  const section = atob(searchParams.get("section") || "");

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
    console.log(section || pathname !== DashboardRoutes.root);
    if (section || pathname !== DashboardRoutes.root) {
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
    userPantry: userTabPantry,
    teamMember: teamTabGroup,
    userOrder: userTabOrder,
    userCheckout: userTabCheckout,
    setUserTabPantry,
    setTeamTabGroup,
    setUserTabOrder,
    setUserTabCheckout,
    handleFetchUserPantry,
    handleFetchBusinessPantry,
  };
};
