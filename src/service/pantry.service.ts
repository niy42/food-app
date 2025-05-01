import { request } from "./api";
import { apiMethod } from "@/constants";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";

const root = `${apiUrl}/pantry`;
const pantryUrl = {
  pantryCategory: `${root}/categories`,
  vendors: `${root}/vendors`,
  userPantries: `${apiUrl}/business/pantry`,
  businessVendors: `${apiUrl}/business/vendors`,
};

export interface FilterPantryProps {
  category?: string;
  priceTier?: string;
}

export const getSettingPantry = (data?: FilterPantryProps) => {
  return request(root, data, apiMethod.GET);
};

export const getPantryCategory = () => {
  return request(pantryUrl.pantryCategory, {}, apiMethod.GET);
};

export const getVendors = () => {
  return request(pantryUrl.vendors, {}, apiMethod.GET);
};

export const getPantries = (data: {vendorBusinessId: string | number}) => {
  return request(root, data, apiMethod.GET);
};
export const getUserPantries = () => {
  return request(pantryUrl.userPantries, {}, apiMethod.GET);
};
export const addToBusinessPantries = (data: {pantryItemIds: number[], preferred_budget?: string}) => {
  return request(pantryUrl.userPantries, data, apiMethod.POST);
};
export const removeFromBusinessPantries = (data: {pantryItemIds: number[]}) => {
  return request(pantryUrl.userPantries, data, apiMethod.DELETE);
};
export const getBusinessVendors = () => {
  return request(pantryUrl.businessVendors, {}, apiMethod.GET);
};
export const addToBusinessVendors = (data: {vendorBusinessIds: number[]}) => {
  return request(pantryUrl.businessVendors, data, apiMethod.POST);
};
