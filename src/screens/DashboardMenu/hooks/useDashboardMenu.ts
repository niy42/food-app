import { DashboardRoutes } from "@/routes/dashboard.routes";
import { FetchTeamMembers, TeamMemberProps } from "@/service/team.service";
import { usePush } from "@/utils/usePush";
import useUser from "@/utils/useUser";
import { appendQueryParams } from "@/utils/utils";
import { useEffect, useState } from "react";

const useDashboardMenu = () => {
  const { handleNavigation } = usePush();
  const { business, isAdmin, isEmployee, pantry } =
    useUser();
  const [teamMembers, setTeamMembers] = useState<TeamMemberProps[]>([]);
  const [isPantryModalOpen, setIsPantryModalOpen] = useState(false);

  const handleFetchTeamMembers = async () => {
    try {
      const { data } = await FetchTeamMembers();
      setTeamMembers(data);
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };
  console.log(pantry);

  const navigateToPantrySettings = () => {
    handleNavigation(
      appendQueryParams(DashboardRoutes.settings, { tab: btoa("pantry") })
    );
  };

  const openPantryModal = () => {
    setIsPantryModalOpen(true);
  };

  const closePantryModal = () => {
    setIsPantryModalOpen(false);
  };

  const navigateToTeam = appendQueryParams(DashboardRoutes.root, {
    section: btoa("team"),
  });

  useEffect(() => {
    if (isAdmin && !teamMembers?.length) {
      handleFetchTeamMembers();
    }
  }, []);

  return {
    business,
    isAdmin,
    isEmployee,
    pantry,
    navigateToPantrySettings,
    navigateToTeam,
    openPantryModal,
    closePantryModal,
    isPantryModalOpen,
    teamMembers,
    setTeamMembers
  };
};

export default useDashboardMenu;
