import { request } from "./api";
import { apiMethod } from "@/constants";

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";

const root = `${apiUrl}/business/setup`;
const paymentSettingsUrl = `${root}/payment`;

interface PaymentSettingRequestBody {
  management_percentage: number;
  member_percentage: number;
}

export const paymentSettings = (data: PaymentSettingRequestBody) => {
  return request(paymentSettingsUrl, data, apiMethod.POST);
};
