/* eslint-disable @typescript-eslint/no-explicit-any */
import { request } from "./api";
import { apiMethod } from "@/constants";

const apiUrl = process.env.API_URL || "";

const bizSetup = `${apiUrl}/setup`;
const url = {
  root: `${apiUrl}/business`,
  profile: `${apiUrl}/profile`,
  deliverySettings: `${bizSetup}/delivery`,
  notificationSettings: `${bizSetup}/notifications`,
  pantry: `${apiUrl}/pantry`,
  search: `${apiUrl}/search`,
};

interface DeliverySettingsProps {
  address?: string;
  state?: string;
  country?: string;
  delivery_frequency?: string[];
  delivery_window?: string[];
}

interface NotificationSettingsProps {
  allowEmailNotification: boolean;
  allowPushNotification: boolean;
  orderNotificationTime: number;
}

interface UpdateBusinessProfile {
  first_name?: string;
  last_name?: string;
  email?: string;
  business_name?: string;
  phone_no?: string;
  logo_url?: string;
  address?: string;
  state?: string;
  country?: string;
  delivery_frequency?: string[];
  delivery_window?: string[];
}

export interface NewPantryProps {
  preferred_budget?: "STANDARD" | "DELUXE" | "DELUXE EXTRA" | "PREMIUM";
  pantryItemIds: number[];
}

export interface DeletePantryProps {
  pantryItemIds: number[];
}

export const deliverySettings = (data: DeliverySettingsProps) => {
  return request(url.deliverySettings, data, apiMethod.POST);
};

export const createBusinessPantry = (data: NewPantryProps) => {
  return request(url.pantry, data, apiMethod.POST);
};

export const updateBusinessProfile = (data: UpdateBusinessProfile) => {
  return request(url.profile, data, apiMethod.PATCH);
};

export const getBusinessPantry = () => {
  return request(url.pantry, {}, apiMethod.GET);
};

export const notificationSettings = (data: NotificationSettingsProps) => {
  return request(url.notificationSettings, data, apiMethod.POST);
};

export const deleteBusinessPantry = (data: DeletePantryProps) => {
  return request(url.pantry, data, apiMethod.DELETE);
};

export const searchBusiness = (data: { keyword?: string }) => {
  return request(url.search, data, apiMethod.GET);
};
