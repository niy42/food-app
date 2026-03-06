/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice } from "@reduxjs/toolkit";

export interface DashboardDataProps {
  userPantry: any | null;
  businessPantry: any | null;
  orders: any | null;
  teamMember: any | null;
  teamGroup: any | null;
  checkout: any | null;
}

const initialState: DashboardDataProps = {
  userPantry: null,
  businessPantry: null,
  orders: null,
  teamMember: null,
  teamGroup: null,
  checkout: null,
};

const dashboardData = createSlice({
  name: "dashboardData",
  initialState,
  reducers: {
    setReduxUserDashboardPantry(state, action) {
      state.userPantry = action.payload;
    },
    setReduxBusinessDashboardPantry(state, action) {
      state.businessPantry = action.payload;
    },
    setReduxDashboardOrders(state, action) {
      state.orders = action.payload;
    },
    setReduxDashboardTeamMember(state, action) {
      state.teamMember = action.payload;
    },
    setReduxDashboardCheckout(state, action) {
      state.checkout = action.payload;
    },
    setReduxDashboardTeamGroups(state, action) {
      state.teamGroup = action.payload;
    },
    resetDashboardData(state) {
      state.userPantry = null;
      state.businessPantry = null;
      state.orders = null;
      state.teamMember = null;
      state.teamGroup = null;
      state.checkout = null;
    },
  },
});

export const {
  setReduxDashboardOrders,
  setReduxUserDashboardPantry,
  setReduxBusinessDashboardPantry,
  setReduxDashboardCheckout,
  setReduxDashboardTeamMember,
  setReduxDashboardTeamGroups,
  resetDashboardData,
} = dashboardData.actions;

export default dashboardData.reducer;
