import { request } from "./api";
import { apiMethod } from "@/constants";

const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/auth` || "";

const vendorUrl = `${apiUrl}/vendor`;

const url = {
  vendorDetails: `${vendorUrl}/details`,
};

export const getVendorDetails = (id: string) => {
  return request(`${url.vendorDetails}/${id}`, {}, apiMethod.GET);
};
