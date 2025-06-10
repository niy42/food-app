/* eslint-disable @typescript-eslint/no-explicit-any */
import { getVendorDetails } from "@/service/vendor.service";
import { useEffect, useState } from "react";

export const useBackToPantry = ({ id }: { id: string }) => {
  const [vendorDetails, setVendorDetails] = useState<any>(null);
  console.log(id);
  const fetchVendorDetails = async () => {
    try {
      const { data } = await getVendorDetails(id);
      setVendorDetails(data)
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchVendorDetails();
  }, []);

  return {
    vendorDetails,
  };
};
