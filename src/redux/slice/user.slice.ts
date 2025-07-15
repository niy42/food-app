/* eslint-disable @typescript-eslint/no-explicit-any */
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
  avatarUrl?: string;
  role?: any;
}

export interface UserBusiness {
  address?: string;
  allowEmailNotification?: boolean;
  allowPushNotification?: boolean;
  country?: string;
  createdAt?: string;
  deletedAt?: string;
  delivery_frequency?: string[];
  delivery_window?: string[];
  id?: number;
  logoUrl?: string;
  management_percentage?: number;
  member_percentage?: number;
  name?: string;
  owner?: { id?: number };
  preferred_budget?: string;
  state?: string;
  updatedAt?: string;
  orderNotificationTime?: any;
  delivery_schedule?: {
    MON: string[];
    TUE: string[];
    WED: string[];
    THUR: string[];
    FRI: string[];
    SAT: string[];
    SUN: string[];
  };
}

export interface PantryItem {
  id: number;
  bd_product_id?: number | string;
  name?: string;
  vendor?: any;
  price?: number;
  imageUrl?: string;
  category: string;
  price_tier?: Array<string>;
}

export interface BusinessPantry {
  id: number;
  is_favorite?: boolean;
  pantryItem: PantryItem;
  delivery_frequency?: Array<string>;
  delivery_window?: Array<string>;
}

export interface UserPantry {
  id: number;
  is_favorite?: boolean;
  pantryItem: PantryItem;
}

export interface UserStateProps {
  user: User;
  business?: UserBusiness;
  pantry?: BusinessPantry[] | UserPantry[] | null;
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
    delivery_window: [],
  },
  pantry: null,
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
    setUserPantry(state, action) {
      state.pantry = action.payload;
    },
    resetUserData(state) {
      state.user = {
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
      };
      state.business = {
        address: "",
      };
      state.pantry = null;
    },
  },
});

export const { setUserData, setUserBusiness, setUserPantry, resetUserData } =
  userSlice.actions;
export default userSlice.reducer;
