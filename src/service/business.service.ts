/* eslint-disable @typescript-eslint/no-explicit-any */
import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  root = `${API_URL}/business`,
  bizSetup = `${url.root}/setup`,
  deliverySettings = `${url.bizSetup}/delivery`,
  notificationSettings = `${url.bizSetup}/notifications`,
  pantry = `${url.root}/pantry`,
}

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

export interface NewPantryProps {
  preferred_budget: "STANDARD" | "DELUXE" | "DELUXE EXTRA" | "PREMIUM";
  items: number[];
}

export const deliverySettings = (data: DeliverySettingsProps) => {
  return request(url.deliverySettings, data, apiMethod.POST);
};

export const createBusinessPantry = (data: NewPantryProps) => {
  return request(url.pantry, data, apiMethod.POST);
};

export const getBusinessPantry = () => {
  return request(url.pantry, {}, apiMethod.GET);
};

export const notificationSettings = (data: NotificationSettingsProps) => {
  return request(url.notificationSettings, data, apiMethod.POST);
};
