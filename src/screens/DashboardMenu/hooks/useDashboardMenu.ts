/* eslint-disable @typescript-eslint/no-explicit-any */
import { AuthRoutes } from "@/routes/auth.routes";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { searchBusiness } from "@/service/business.service";
import { removeUserSession, setDashboardTab } from "@/utils/utils";
import { usePush } from "@/utils/usePush";
import useUser from "@/utils/useUser";
import { appendQueryParams } from "@/utils/utils";
import { useCallback, useEffect, useState } from "react";
import { useDashboardData } from "@/utils/useDashboardData";
import { useFormValidator } from "@/utils/useFormValidator";

interface SearchProps {
  search: string;
}

const useDashboardMenu = () => {
  const { handleNavigation } = usePush();
  const { business, isAdmin, isEmployee, resetUserReduxData } = useUser();
  const { updateDashboardCheckout, reduxDashboardData } = useDashboardData();
  const [isPantryModalOpen, setIsPantryModalOpen] = useState(false);
  const [isPantryLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<any[] | null>(null);

  const formInstance = useFormValidator<SearchProps>({
    defaultValues: { search: "" },
    reValidateMode: "onChange",
  });
  const { watch, setValue: setSearchValue } = formInstance;
  const search = watch("search");

  const navigateToPantrySettings = () => {
    setDashboardTab("pantry");
    handleNavigation(DashboardRoutes.settings);
  };

  const navigateToPantryPage = () => {
    setDashboardTab("pantry");
    handleNavigation(DashboardRoutes.dashboardPantry);
  };

  const navigateToSettings = () => {
    handleNavigation(DashboardRoutes.settings);
  };

  const openPantryModal = () => {
    setIsPantryModalOpen(true);
  };

  const closePantryModal = () => {
    setIsPantryModalOpen(false);
  };

  const navigateToTeam = () => {
    handleNavigation(DashboardRoutes.teams);
  };

  const logoutUser = async (data?: string) => {
    await removeUserSession();
    await resetUserReduxData();

    console.log("Logout triggered, but redirect disabled");
    let link: string = AuthRoutes.login;
    if (data) {
      link = appendQueryParams(AuthRoutes.login, { role: "employee" });
    }
    handleNavigation(link);
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleSearchNavigate = (type: string, id: number) => {
    if (type === "user") {
      setDashboardTab("teams");
    } else {
      setDashboardTab("pantry");
    }
    setSearchValue("search", "");
    handleNavigation(DashboardRoutes.menu);
  };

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
    if (search !== "") {
      setTimeout(() => {
        handleSearchFunc();
      }, 3000);
    } else {
      setSearchResults(null);
    }
  }, [search, handleSearchFunc]);

  return {
    business,
    isAdmin,
    isEmployee,
    pantry: reduxDashboardData?.businessPantry,
    navigateToPantrySettings,
    navigateToPantryPage,
    navigateToTeam,
    openPantryModal,
    closePantryModal,
    isPantryModalOpen,
    teamMembers: reduxDashboardData?.teamMember?.teamMembers,
    logoutUser,
    userPantry: reduxDashboardData?.userPantry,
    navigateToSettings,
    isPantryLoading,
    updateDashboardCheckout,
    formInstance,
    searchResults,
    search,
    handleSearchNavigate,
    setSearchValue,
  };
};

export default useDashboardMenu;
