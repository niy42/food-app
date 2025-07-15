import { createSlice } from "@reduxjs/toolkit";

export interface DashboardCountProps {
  pantry: number | null;
  orders: number | null;
  teamMember: number | null;
  checkout: number | null;
}

const initialState: DashboardCountProps = {
  pantry: null,
  orders: null,
  teamMember: null,
  checkout: null,
};

const dashboardCount = createSlice({
  name: "dashboardCount",
  initialState,
  reducers: {
    setReduxDashboardPantry(state, action) {
      state.pantry = action.payload;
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
  },
});

export const {
  setReduxDashboardPantry,
  setReduxDashboardOrders,
  setReduxDashboardTeamMember,
  setReduxDashboardCheckout,
} = dashboardCount.actions;
export default dashboardCount.reducer;
