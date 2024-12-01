import { FetchTeamMembers } from "@/service/team.service";
import useUser from "@/utils/useUser";
import { useEffect } from "react";

const useDashboardMenu = () => {
  const { business, isAdmin, isEmployee } = useUser();

  const handleFetchTeamMembers = async () => {
    try {
      const { data } = await FetchTeamMembers();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleFetchTeamMembers();
  }, []);

  return {
    business,
    isAdmin,
    isEmployee,
  };
};

export default useDashboardMenu;
