/* eslint-disable @typescript-eslint/no-explicit-any */
import { getBusinessPantry } from "@/service/business.service";
import { fetchCheckout, getBusinessOrders } from "@/service/order.service";
import { FetchTeamMembers, getTeamGroups } from "@/service/team.service";
import { getUserPantry } from "@/service/user.profile.service";
import { useDashboardData } from "@/utils/useDashboardData";
import useUser from "@/utils/useUser";

const useFetchAppData = () => {
  const {
    updateUserDashboardPantry,
    updateDashboardOrders,
    updateDashboardTeamMembers,
    updateDashboardCheckout,
    updateDashboardGroup,
    updateBusinessDashboardPantry,
  } = useDashboardData();
  const { isEmployee } = useUser();

  const handleFetchUserPantry = async ({ filter }: { filter?: any }) => {
    try {
      if (isEmployee) {
        const { data } = await getUserPantry(filter);
        updateUserDashboardPantry(data);
        return data;
      }
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  const handleFetchBusinessPantry = async () => {
    try {
      const { data } = await getBusinessPantry();
      updateBusinessDashboardPantry(data);
      return data;
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  const handleFetchTeamMember = async (filter: any) => {
    try {
      const { data } = await FetchTeamMembers(filter);
      updateDashboardTeamMembers(data);
      return data;
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  const handleFetchTeamGroups = async () => {
    try {
      const { data } = await getTeamGroups();
      updateDashboardGroup(data);
      return data;
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  const handleFetchUserOrders = async (filter: any) => {
    try {
      const { data } = await getBusinessOrders(filter);
      updateDashboardOrders(data || {});
      return data;
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  const handleFetchCheckout = async () => {
    try {
      const { data } = await fetchCheckout();
      updateDashboardCheckout(data);
      return data;
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  return {
    handleFetchBusinessPantry,
    handleFetchTeamMember,
    handleFetchTeamGroups,
    handleFetchUserOrders,
    handleFetchCheckout,
    handleFetchUserPantry,
  };
};

export default useFetchAppData;
