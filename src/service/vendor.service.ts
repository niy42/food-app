import { request } from "./api";
import { apiMethod } from "@/constants";

const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}` || "";

const vendorUrl = `${apiUrl}/vendor`;

const url = {
  vendorDetails: `${vendorUrl}/details`,
  vendorOperationHours: `${apiUrl}/operating-hours`
};

export const getVendorDetails = (id: string) => {
  return request(`${url.vendorDetails}/${id}`, {}, apiMethod.GET);
};

export const getVendorOperationHours = (id: string | number) => {
  return request(`${url.vendorOperationHours}/${id}`, {}, apiMethod.GET);
};
