/* eslint-disable @typescript-eslint/no-explicit-any */
import { AuthRoutes } from "@/routes/auth.routes";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { getBusinessPantry } from "@/service/business.service";
import { FetchTeamMembers, TeamMemberProps } from "@/service/team.service";
import { removeUserSession, setDashboardTab } from "@/utils/utils";
import { usePush } from "@/utils/usePush";
import useUser from "@/utils/useUser";
import { appendQueryParams } from "@/utils/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { getUserPantry } from "@/service/user.profile.service";
import { useDashboardCounts } from "@/utils/useDashboardCounts";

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
  const hasFetched = useRef(false);

  const handleFetchTeamMembers = async () => {
    try {
      const { data } = await FetchTeamMembers({});
      const { teamMembers } = data;
      // setTeamMembers(teamMembers.filter((item: any) => !!item?.invitee));
      setTeamMembers(teamMembers);
    } catch (error) {
      console.log(error);
    }
  };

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
    handleNavigation(DashboardRoutes.root);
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

  useEffect(() => {
    if (hasFetched.current) return;
    if (isAdmin && !teamMembers?.length) {
      handleFetchTeamMembers();
      fetchPantry();
    }
    if (isEmployee && !userPantry?.length) {
      fetchUserPantry();
    }
    hasFetched.current = true;
  }, [
    fetchPantry,
    fetchUserPantry,
    isAdmin,
    isEmployee,
    teamMembers?.length,
    userPantry?.length,
  ]);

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
  };
};

export default useDashboardMenu;
