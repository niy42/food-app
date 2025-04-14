import { request } from "./api";
import { apiMethod } from "@/constants";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";

const root = `${apiUrl}/pantry`;
const pantryCategory = `${root}/categories`;

export interface FilterPantryProps {
  category?: string;
  priceTier?: string;
}

export const getSettingPantry = (data?: FilterPantryProps) => {
  return request(root, data, apiMethod.GET);
};

export const getPantryCategory = () => {
  return request(pantryCategory, {}, apiMethod.GET);
};
