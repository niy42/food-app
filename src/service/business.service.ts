import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  root = `${API_URL}/busness`,
  bizSetup = `${API_URL}/busness/setup`,
  deliverySettings = `${url.bizSetup}/delivery`,
}

interface DeliverySettingsProps {
  address?: string;
  state?: string;
  country?: string;
  delivery_frequency?: string[];
  delivery_window?: string[];
}

export const deliverySettings = (data: DeliverySettingsProps) => {
  return request(url.deliverySettings, data, apiMethod.POST);
};
