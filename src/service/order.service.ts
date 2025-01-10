/* eslint-disable @typescript-eslint/no-explicit-any */
import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  root = `${API_URL}/orders`,
}

export const getBusinessOrders = () => {
  return request(url.root, {}, apiMethod.GET);
};
