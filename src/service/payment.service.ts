import { request } from "./api";
import { API_URL } from "../env";
import { apiMethod } from "@/constants";

const enum url {
  root = `${API_URL}/busness/setup`,
  paymentSettings = `${url.root}/payment`,
}

interface PaymentSettingRequestBody {
  management_percentage: number;
  member_percentage: number;
}

export const paymentSettings = (data: PaymentSettingRequestBody) => {
  return request(url.paymentSettings, data, apiMethod.POST);
};
