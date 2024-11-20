import { createSlice } from "@reduxjs/toolkit";

export interface User {
  first_name?: string;
  last_name?: string;
  phone_no?: string;
  email: string;
  address?: string;
  allowEmailNotification?: boolean;
  allowPushNotification?: boolean;
  isActive?: boolean;
  isEmailVerified?: boolean;
  orderPausedTill?: boolean;
  imageUrl?: string;
}

export interface UserBusiness {
  address?: string;
  allowEmailNotification?: boolean;
  allowPushNotification?: boolean;
  country?: string;
  createdAt?: string;
  deletedAt?: string;
  delivery_frequency?: number;
  delivery_window?: boolean;
  id?: number;
  logoUrl?: string;
  management_percentage?: string;
  member_percentage?: string;
  name?: string;
  owner?: { id?: number };
  preferred_budget?: string;
  state?: string;
  updatedAt?: string;
}

export interface UserStateProps {
  user: User;
  business?: UserBusiness;
}

const initialState: UserStateProps = {
  user: {
    first_name: "",
    last_name: "",
    phone_no: "",
    email: "",
    address: "",
    allowEmailNotification: false,
    allowPushNotification: false,
    isActive: false,
    isEmailVerified: false,
    orderPausedTill: false,
  },
  business: {
    address: "",
  },
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData(state, action) {
      state.user = action.payload;
    },
    setUserBusiness(state, action) {
      state.business = action.payload;
    },
  },
});

export const { setUserData, setUserBusiness } = userSlice.actions;
export default userSlice.reducer;
