import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";
// import { appendQueryParams } from "@/utils/utils";

const enum url {
  root = `${API_URL}/pantry`,
}

export const getSettingPantry = () => {
  return request(url.root, {}, apiMethod.GET);
};
