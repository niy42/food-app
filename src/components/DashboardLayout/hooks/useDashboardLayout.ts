/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useCallback, useEffect, useState } from "react";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";
import { usePathname } from "next/navigation";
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
import { generateTabOptions } from "@/utils/dashboardtabOptions";

interface SearchProps {
  search: string;
}

export const useDashboardLayout = () => {
  const { resetUserReduxData } = useUser();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const { handleNavigation } = usePush();
  const pathname = usePathname();
  const [userTabPantry, setUserTabPantry] = useState<number | null>(null);
  const [teamTabGroup, setTeamTabGroup] = useState<any>(0);
  const [userTabOrder, setUserTabOrder] = useState<any>(0);
  const [userTabCheckout, setUserTabCheckout] = useState<any>(0);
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

  // // In useDashboardLayout.ts
  // useEffect(() => {
  //   const currentSection = getDashboardTab();
  //   console.log(
  //     "useEffect triggered, section:",
  //     currentSection,
  //     "pathname:",
  //     pathname
  //   );
  //   if (currentSection && pathname === DashboardRoutes.root) {
  //     const tabOptions = generateTabOptions({
  //       isAdmin,
  //       userPantry: userTabPantry ?? 0,
  //       teamMember: teamTabGroup,
  //       userOrder: userTabOrder,
  //       userCheckout: userTabCheckout,
  //       setUserTabPantry,
  //       setTeamTabGroup,
  //       setUserTabOrder,
  //       setUserTabCheckout,
  //     });
  //     const tabIndex = tabOptions.findIndex(
  //       (tab) => tab.name === currentSection
  //     );
  //     console.log(
  //       "tabOptions:",
  //       tabOptions.map((t) => t.name),
  //       "tabIndex:",
  //       tabIndex
  //     );
  //     if (tabIndex !== -1) {
  //       setValue(tabIndex);
  //     } else {
  //       setValue(0);
  //     }
  //   } else if (pathname.includes(DashboardRoutes.settings)) {
  //     setValue(0);
  //   } else {
  //     setValue(0);
  //   }
  // }, [
  //   pathname,
  //   isAdmin,
  //   userTabPantry,
  //   teamTabGroup,
  //   userTabOrder,
  //   userTabCheckout,
  // ]);

  const handleFetchUserPantry = useCallback(async () => {
    try {
      if (isEmployee) {
        const { data } = await getUserPantry({});
        setUserTabPantry(data.length);
        return data;
      }
    } catch (error) {
      console.log(error);
    }
  }, [isEmployee]);

  const handleFetchBusinessPantry = useCallback(async () => {
    try {
      const { data } = await getBusinessPantry();
      if (isAdmin) {
        setUserTabPantry(data.length);
      }
      return data;
    } catch (error) {
      console.log(error);
    }
  }, [isAdmin]);

  const handleFetchTeamMember = useCallback(async () => {
    try {
      const { data } = await FetchTeamMembers({});
      setTeamTabGroup(data.teamMembers?.length);
      return data;
    } catch (error) {
      console.log(error);
    }
  }, []);

  const handleFetchTeamGroups = useCallback(async () => {
    try {
      const { data } = await getTeamGroups();
      return data;
    } catch (error) {
      console.log(error);
    }
  }, []);

  const handleFetchUserOrders = useCallback(async () => {
    try {
      const { data } = await getBusinessOrders();
      setUserTabOrder(data.length);
      return data;
    } catch (error) {
      console.log(error);
    }
  }, []);

  const handleFetchCheckout = useCallback(async () => {
    try {
      const { data } = await fetchCheckout();
      setUserTabCheckout(data.length);
      return data;
    } catch (error) {
      console.log(error);
    }
  }, []);
  const [value, setValue] = useState<number | boolean>(0);

  const section = getDashboardTab();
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
    const sections = ["menu", "orders", "team", "pantry", "checkout"];
    const result =
      (event?.target &&
        (event.target as Element).textContent?.split(" ")[0].toLowerCase()) ||
      sections[newValue] ||
      "menu";
    console.log("handleChange called, result:", result, "newValue:", newValue);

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
          setValue(0);
          break;
        case "orders":
          setValue(1);
          break;
        case "teams":
          setValue(2);
          break;
        case "pantry":
          if (isEmployee) {
            setValue(2);
          } else {
            setValue(3);
          }

          break;
        case "checkout":
          if (isEmployee) {
            setValue(3);
          } else {
            setValue(4);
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
      console.log(error);
    }
  }, [search]);

  useEffect(() => {
    if (!userTabPantry) {
      handleFetchUserPantry();
      handleFetchTeamMember();
      handleFetchTeamGroups();
      handleFetchUserOrders();
      handleFetchCheckout();
    }
  }, [
    userTabPantry,
    handleFetchUserPantry,
    handleFetchCheckout,
    handleFetchTeamGroups,
    handleFetchTeamMember,
    handleFetchUserOrders,
  ]);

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
    userPantry: userTabPantry,
    teamMember: teamTabGroup,
    userOrder: userTabOrder,
    userCheckout: userTabCheckout,
    setValue,
    setUserTabPantry,
    setTeamTabGroup,
    setUserTabOrder,
    setUserTabCheckout,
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
