/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch, SetStateAction } from "react";
import useUser from "./useUser";
import { getBusinessPantry } from "@/service/business.service";
import { getUserPantry } from "@/service/user.profile.service";
import { FetchTeamMembers, getTeamGroups } from "@/service/team.service";
import { fetchCheckout, getBusinessOrders } from "@/service/order.service";

const useInitialLoad = ({
  setUserTabPantry,
  setTeamTabGroup,
  setUserTabOrder,
  setUserTabCheckout,
  setTeamTabMember,
}: {
  setUserTabPantry?: Dispatch<SetStateAction<any>>;
  setTeamTabGroup?: Dispatch<SetStateAction<any>>;
  setUserTabOrder?: Dispatch<SetStateAction<any>>;
  setUserTabCheckout?: Dispatch<SetStateAction<any>>;
  setTeamTabMember?: Dispatch<SetStateAction<any>>;
}) => {
  const { isAdmin } = useUser();

  const handleFetchUserPantry = async () => {
    try {
      const { data } = isAdmin
        ? await getBusinessPantry()
        : await getUserPantry({});
      setUserTabPantry?.(data);
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchTeamMember = async () => {
    try {
      const { data } = await FetchTeamMembers({});
      setTeamTabMember?.(data.teamMembers);
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchTeamGroups = async () => {
    try {
      const { data } = await getTeamGroups();
      setTeamTabGroup?.(data);
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchUserOrders = async () => {
    try {
      const { data } = await getBusinessOrders({});
      setUserTabOrder?.(data);
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const handleFetchCheckout = async () => {
    try {
      const { data } = await fetchCheckout();
      setUserTabCheckout?.(data);
      return data;
    } catch (error) {
      console.log(error);
    }
  };

  return {
    handleFetchUserPantry,
    handleFetchTeamMember,
    handleFetchUserOrders,
    handleFetchCheckout,
    handleFetchTeamGroups,
  };
};

export default useInitialLoad;