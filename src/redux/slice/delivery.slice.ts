import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DeliveryState {
  currentDate: string;
}

const initialState: DeliveryState = {
  currentDate: "",
};

const deliverySlice = createSlice({
  name: "delivery",
  initialState,
  reducers: {
    setCurrentDate: (state, action: PayloadAction<string>) => {
      state.currentDate = action.payload;
    },
  },
});

export const { setCurrentDate } = deliverySlice.actions;
export default deliverySlice.reducer;
