import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  user = `${API_URL}/user`,
  business = `${API_URL}/business`,
  businessProfile = `${url.business}/profile`,
  userProfile = `${url.user}/profile`,
  uploadPhoto = `${API_URL}/upload-photo`,
  changePassword = `${url.user}/change-password`,
  pantry = `${url.user}/pantry`,
  schedulePantry = `${url.pantry}/schedule`,
}

export interface CreateBusinessProps {
  first_name?: string;
  last_name?: string;
  business_name?: string;
  phone_no?: string;
  logo_url?: string;
  address?: string;
}

export interface UpdateUserProps {
  first_name?: string;
  last_name?: string;
  phone_no?: string;
  photo_url?: string;
  address?: string;
}

export interface ChangePasswordProps {
  oldPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
}

export interface GetUserPantry {
  category?: string;
  favorites?: string;
}

export interface AddUserPantry {
  preferred_budget?: string;
  pantryItemIds: number[];
}

export interface MealSchedulePantry {
  id: number;
  schedules: { delivery_frequency: string[]; delivery_window: string[] }[];
}

export interface MealScheduleUserPantry {
  userPantry: MealSchedulePantry[];
}

export const createBusinessProfile = (data: CreateBusinessProps) => {
  return request(url.businessProfile, data, apiMethod.POST);
};

export const getUserProfile = () => {
  return request(url.user, {}, apiMethod.GET);
};

export const getUserPantry = (data?: GetUserPantry) => {
  return request(url.pantry, { ...data }, apiMethod.GET);
};

export const uploadPhoto = (data: FormData) => {
  return request(url.uploadPhoto, data, apiMethod.PUT, { isFormData: true });
};

export const updateUserProfile = (data: UpdateUserProps) => {
  return request(url.userProfile, data, apiMethod.PATCH);
};

export const updateBusinessProfile = (data: CreateBusinessProps) => {
  return request(url.businessProfile, data, apiMethod.PATCH);
};

export const changePassword = (data: ChangePasswordProps) => {
  return request(url.changePassword, data, apiMethod.POST);
};

export const addToUserPantry = (data: AddUserPantry) => {
  return request(url.pantry, data, apiMethod.POST);
};

export const removeFromUserPantry = (data: AddUserPantry) => {
  return request(url.pantry, data, apiMethod.DELETE);
};

export const scheduleUserPantry = (data: MealScheduleUserPantry) => {
  return request(url.schedulePantry, data, apiMethod.POST);
};

// export const
