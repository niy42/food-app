import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  setReduxDashboardCheckout,
  setReduxDashboardOrders,
  setReduxDashboardPantry,
  setReduxDashboardTeamMember,
} from "@/redux/slice/dashboardCounts.slice";

export const useDashboardCounts = () => {
  const dispatch = useAppDispatch();
  const reduxDashboardCount = useAppSelector((state) => state.dashboardCount);

  const updateDashboardPantry = (value: number) => {
    dispatch(setReduxDashboardPantry(value));
  };

  const updateDashboardOrders = (value: number) => {
    dispatch(setReduxDashboardOrders(value));
  };

  const updateDashboardTeamMembers = (value: number) => {
    dispatch(setReduxDashboardTeamMember(value));
  };

  const updateDashboardCheckout = (value: number) => {
    dispatch(setReduxDashboardCheckout(value));
  };

  return {
    updateDashboardPantry,
    updateDashboardOrders,
    updateDashboardTeamMembers,
    updateDashboardCheckout,
    reduxDashboardCount,
  };
};
