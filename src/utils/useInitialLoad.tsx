/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch, SetStateAction } from "react";
import useUser from "./useUser";
import { getBusinessPantry } from "@/service/business.service";
import { getUserPantry } from "@/service/user.profile.service";
import { FetchTeamMembers } from "@/service/team.service";
import { fetchCheckout, getBusinessOrders } from "@/service/order.service";

const useInitialLoad = () => {
  const { isAdmin } = useUser();

  const handleFetchUserPantry = async (
    setUserPantry: Dispatch<SetStateAction<any>>
  ) => {
    try {
      if (isAdmin) {
        const { data } = await getBusinessPantry();
        setUserPantry(data);
      } else {
        const { data } = await getUserPantry({});
        setUserPantry(data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleFetchTeamMember = async (
    setTeamMember: Dispatch<SetStateAction<any>>
  ) => {
    try {
      const { data } = await FetchTeamMembers({});
      const { teamMembers } = data;
      setTeamMember(teamMembers);
    } catch (error) {
      console.log(error);
    }
  };
  const handleFetchUserOrders = async (
    setUserOrder: Dispatch<SetStateAction<any>>
  ) => {
    try {
      const { data } = await getBusinessOrders();
      setUserOrder(data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleFetchCheckout = async (
    setUserCheckout: Dispatch<SetStateAction<any>>
  ) => {
    try {
      const { data } = await fetchCheckout();
      setUserCheckout(data);
    } catch (error) {
      console.log(error);
    }
  };

  return {
    handleFetchUserPantry,
    handleFetchTeamMember,
    handleFetchUserOrders,
    handleFetchCheckout,
  };
};

export default useInitialLoad;
