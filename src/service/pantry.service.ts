import { request } from "./api";
import { apiMethod } from "@/constants";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";

const root = `${apiUrl}/pantry`;
const pantryUrl = {
  pantryCategory: `${root}/categories`,
  vendors: `${root}/vendors`,
  userPantries: `${apiUrl}/user/pantry`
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
