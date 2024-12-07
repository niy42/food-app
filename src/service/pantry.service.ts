import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";
// import { appendQueryParams } from "@/utils/utils";

const enum url {
  root = `${API_URL}/pantry`,
  pantryCategory = `${url.root}/categories`,
}

export interface FilterPantryProps { category?: string }

export const getSettingPantry = (data?: FilterPantryProps) => {
  return request(url.root, data, apiMethod.GET);
};

export const getPantryCategory = () => {
  return request(url.pantryCategory, {}, apiMethod.GET);
};
