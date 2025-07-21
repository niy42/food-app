/* eslint-disable @typescript-eslint/no-explicit-any */
import { AuthRoutes } from "@/routes/auth.routes";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { getBusinessPantry, searchBusiness } from "@/service/business.service";
import { FetchTeamMembers, TeamMemberProps } from "@/service/team.service";
import { removeUserSession, setDashboardTab } from "@/utils/utils";
import { usePush } from "@/utils/usePush";
import useUser from "@/utils/useUser";
import { appendQueryParams } from "@/utils/utils";
import { useCallback, useEffect, useState } from "react";
import { getUserPantry } from "@/service/user.profile.service";
import { useDashboardCounts } from "@/utils/useDashboardCounts";
import { useFormValidator } from "@/utils/useFormValidator";

interface SearchProps {
  search: string;
}

const useDashboardMenu = () => {
  const { handleNavigation } = usePush();
  const { business, isAdmin, isEmployee, resetUserReduxData } = useUser();
  const { updateDashboardPantry, updateDashboardCheckout } =
    useDashboardCounts();

  const [teamMembers, setTeamMembers] = useState<TeamMemberProps[]>([]);
  const [businessPantry, setBusinessPantry] = useState<any | null>(null);
  const [userPantry, setUserPantry] = useState<any | null>(null);
  const [isPantryModalOpen, setIsPantryModalOpen] = useState(false);
  const [isPantryLoading, setIsPantryLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<any[] | null>(null);

  const handleFetchTeamMembers = useCallback(async () => {
    try {
      const { data } = await FetchTeamMembers({});
      const { teamMembers } = data;
      // setTeamMembers(teamMembers.filter((item: any) => !!item?.invitee));
      setTeamMembers(teamMembers);
    } catch (error) {
      console.log(error);
    }
  }, []);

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
    setDashboardTab("teams");
    handleNavigation(
      appendQueryParams(DashboardRoutes.root, { section: btoa("teams") })
    );
  };

  const fetchPantry = useCallback(async () => {
    setIsPantryLoading(true);
    try {
      const { data } = await getBusinessPantry();
      setBusinessPantry(data);
      updateDashboardPantry(data.length);
    } catch (error) {
      console.log(error);
    }
    setIsPantryLoading(false);
  }, [updateDashboardPantry]);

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

  const fetchUserPantry = useCallback(async () => {
    setIsPantryLoading(true);
    try {
      const { data } = await getUserPantry();
      setUserPantry(data);
      updateDashboardPantry(data.length);
    } catch (error) {
      console.log(error);
    }
    setIsPantryLoading(false);
  }, [updateDashboardPantry]);

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleSearchNavigate = (type: string, id: number) => {
    if (type === "user") {
      setDashboardTab("teams");
    } else {
      setDashboardTab("pantry");
    }
    setSearchValue("search", "");
    handleNavigation(DashboardRoutes.root);
  };

  useEffect(() => {
    if (isAdmin && !teamMembers?.length) {
      handleFetchTeamMembers();
      fetchPantry();
    }
    if (isEmployee && !userPantry?.length) {
      fetchUserPantry();
    }
  }, [
    fetchPantry,
    fetchUserPantry,
    isAdmin,
    isEmployee,
    teamMembers?.length,
    userPantry?.length,
    handleFetchTeamMembers,
  ]);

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
    pantry: businessPantry,
    navigateToPantrySettings,
    navigateToPantryPage,
    navigateToTeam,
    openPantryModal,
    closePantryModal,
    isPantryModalOpen,
    teamMembers,
    setTeamMembers,
    logoutUser,
    userPantry,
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
