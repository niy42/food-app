/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setReduxDashboardCheckout,
  setReduxDashboardOrders,
  setReduxUserDashboardPantry,
  setReduxBusinessDashboardPantry,
  setReduxDashboardTeamGroups,
  setReduxDashboardTeamMember,
  resetDashboardData,
} from "@/redux/slice/dashboardData.slice";

export const useDashboardData = () => {
  const dispatch = useAppDispatch();
  const reduxDashboardData = useAppSelector((state) => state.dashboardData);

  const updateUserDashboardPantry = (data: any) => {
    dispatch(setReduxUserDashboardPantry(data));
  };

  const updateBusinessDashboardPantry = (data: any) => {
    dispatch(setReduxBusinessDashboardPantry(data));
  };

  const updateDashboardOrders = (data: any) => {
    dispatch(setReduxDashboardOrders(data));
  };

  const updateDashboardTeamMembers = (data: any) => {
    dispatch(setReduxDashboardTeamMember(data));
  };

  const updateDashboardCheckout = (data: any) => {
    dispatch(setReduxDashboardCheckout(data));
  };

  const updateDashboardGroup = (data: any) => {
    dispatch(setReduxDashboardTeamGroups(data));
  };

  const resetReduxDashboardData = () => {
    dispatch(resetDashboardData());
  };

  return {
    updateUserDashboardPantry,
    updateDashboardOrders,
    updateDashboardTeamMembers,
    updateDashboardCheckout,
    reduxDashboardData,
    updateDashboardGroup,
    resetReduxDashboardData,
    updateBusinessDashboardPantry,
  };
};
