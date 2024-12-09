import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";
import { appendQueryParams } from "@/utils/utils";
// import { appendQueryParams } from "@/utils/utils";

const enum url {
  root = `${API_URL}/pantry`,
  pantryCategory = `${url.root}/categories`,
}

export const getSettingPantry = (category?: string) => {
  let formattedUrl: string = url.root;
  if(category){
    formattedUrl = appendQueryParams(formattedUrl, { category });
  }
  return request(formattedUrl, {}, apiMethod.GET);
};

export const getPantryCategory = () => {
  return request(url.pantryCategory, {}, apiMethod.GET);
};
