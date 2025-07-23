/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useCallback, useEffect, useState } from "react";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { usePathname, useSearchParams } from "next/navigation";
import {
  appendQueryParams,
  getDashboardTab,
  removeUserSession,
  setDashboardTab,
} from "@/utils/utils";
import useUser from "@/utils/useUser";
import { AuthRoutes } from "@/routes/auth.routes";
import { getBusinessPantry, searchBusiness } from "@/service/business.service";
import { getUserPantry } from "@/service/user.profile.service";
import { FetchTeamMembers, getTeamGroups } from "@/service/team.service";
import { fetchCheckout, getBusinessOrders } from "@/service/order.service";
import { useFormValidator } from "@/utils/useFormValidator";
import { useDashboardCounts } from "@/utils/useDashboardCounts";

interface SearchProps {
  search: string;
}

export const useDashboardLayout = () => {
  const { resetUserReduxData } = useUser();
  const {
    updateDashboardPantry,
    updateDashboardOrders,
    updateDashboardTeamMembers,
    updateDashboardCheckout,
    reduxDashboardCount,
  } = useDashboardCounts();
  const searchParams = useSearchParams();
  const routeSection = atob(searchParams.get("section") || "");

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const { handleNavigation } = usePush();
  const pathname = usePathname();
  const [searchResults, setSearchResults] = useState<any[] | null>(null);

  const { isAdmin, isEmployee } = useUser();
  const formInstance = useFormValidator<SearchProps>({
    defaultValues: { search: "" },
    reValidateMode: "onChange",
  });

  const openNotification = () => {
    setIsNotificationOpen(true);
  };

  const closeNotification = () => {
    setIsNotificationOpen(false);
  };

  const { watch, setValue: setSearchValue } = formInstance;
  const search = watch("search");

  const handleFetchUserPantry = useCallback(async () => {
    try {
      if (isEmployee) {
        const { data } = await getUserPantry({});
        updateDashboardPantry(data.length);
        return data;
      }
    } catch (error) {
      console.error(error);
    }
  }, [isEmployee]);

  const handleFetchBusinessPantry = useCallback(async () => {
    try {
      const { data } = await getBusinessPantry();
      if (isAdmin) {
        updateDashboardPantry(data.length);
      }
      return data;
    } catch (error) {
      console.error(error);
    }
  }, [isAdmin]);

  const handleFetchTeamMember = useCallback(async () => {
    try {
      const { data } = await FetchTeamMembers({});
      updateDashboardTeamMembers(data.teamMembers?.length);
      return data;
    } catch (error) {
      console.error(error);
    }
  }, []);

  const handleFetchTeamGroups = useCallback(async () => {
    try {
      const { data } = await getTeamGroups();
      return data;
    } catch (error) {
      console.error(error);
    }
  }, []);

  const handleFetchUserOrders = useCallback(async () => {
    try {
      const { data } = await getBusinessOrders({});
      updateDashboardOrders(data?.pagination?.total || 0);
      return data;
    } catch (error) {
      console.error(error);
    }
  }, [isAdmin]);

  const handleFetchCheckout = useCallback(async () => {
    try {
      const { data } = await fetchCheckout();
      updateDashboardCheckout(data.length);
      return data;
    } catch (error) {
      console.error(error);
    }
  }, []);
  const [value, setValue] = useState<number | boolean>(0);

  const section = routeSection || getDashboardTab();
  const openSearch = () => {
    setIsSearchOpen(true);
  };

  const closeSearch = () => {
    setSearchValue("search", "");
    setIsSearchOpen(false);
  };

  const toggleSearch = () => {
    if (isSearchOpen) {
      closeSearch();
    } else {
      openSearch();
    }
  };

  const handleChange = (
    event: React.SyntheticEvent | null,
    newValue: number
  ) => {
    if (pathname !== DashboardRoutes.root || !!section)
      handleNavigation(DashboardRoutes.root);
    const sections = ["menu", "orders", "team", "pantry", "checkout"];
    const result =
      (event?.target &&
        (event.target as Element).textContent?.split(" ")[0].toLowerCase()) ||
      sections[newValue] ||
      "menu";
    setDashboardTab(result);
    setValue(newValue);
  };

  const gotoSettings = () => {
    setValue(false);
    handleNavigation(DashboardRoutes.settings);
  };

  useEffect(() => {
    if (section) {
      switch (section) {
        case "menu":
          setValue((prev) => 0);
          break;
        case "orders":
          setValue((prev) => 1);
          break;
        case "teams":
          setValue((prev) => 2);
          break;
        case "pantry":
          setValue((prev) => 3);
          break;
        case "checkout":
          if (isEmployee) {
            setValue((prev) => 2);
          } else {
            setValue((prev) => 4);
          }
          break;
        default:
          break;
      }
    }
    if (pathname.includes(DashboardRoutes.settings)) setValue(false);
  }, [pathname, section, isEmployee]);

  const handleSearchFunc = useCallback(async () => {
    try {
      const { data } = await searchBusiness({ keyword: search });
      const { businessPantry, teamMembers } = data;
      const filteredData = [
        ...businessPantry.map((businessPantryItem: any) => ({
          name: businessPantryItem.pantryItem.name || "",
          id: businessPantryItem.pantryItem.id,
          image: encodeURI(businessPantryItem.pantryItem.imageUrl || ""),
          type: "pantry",
        })),
        ...teamMembers.map((member: any) => ({
          name:
            member.first_name && member.last_name
              ? `${member.first_name || ""} ${member.last_name || ""}`
              : member.email,
          image: encodeURI(member.avatarUrl || ""),
          type: "user",
          id: member.id,
        })),
      ];
      setSearchResults(filteredData);
    } catch (error) {
      console.error(error);
    }
  }, [search]);

  useEffect(() => {
    handleFetchUserPantry();
    handleFetchUserOrders();
    handleFetchCheckout();
    handleFetchTeamMember();
    handleFetchTeamGroups();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (search !== "") {
      setTimeout(() => {
        handleSearchFunc();
      }, 3000);
    } else {
      setSearchResults(null);
    }
  }, [search, handleSearchFunc]);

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
    userPantry: reduxDashboardCount?.pantry,
    teamMember: reduxDashboardCount?.teamMember,
    userOrder: reduxDashboardCount?.orders,
    userCheckout: reduxDashboardCount?.checkout,
    setValue,
    handleFetchUserPantry,
    handleFetchBusinessPantry,
    search,
    formInstance,
    searchResults,
    isNotificationOpen,
    openNotification,
    closeNotification,
  };
};
