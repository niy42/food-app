/* eslint-disable @typescript-eslint/no-explicit-any */
import { getPantries } from "@/service/pantry.service";
import { getVendorDetails } from "@/service/vendor.service";
import { useEffect, useState } from "react";

export const useBackToPantry = ({ id }: { id: string }) => {
  const [vendorDetails, setVendorDetails] = useState<any>(null);
  const [vendorPantry, setVendorPantry] = useState<any>(null);

  const fetchVendorDetails = async () => {
    try {
      const { data } = await getVendorDetails(id);
      await fetchVendorPantry();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      setVendorDetails((prev: any) => data?.vendorDetails);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchVendorPantry = async () => {
    try {
      const { data } = await getPantries({ vendorBusinessId: id });
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      setVendorPantry((prev: any) => data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchVendorDetails();
  }, []);

  return {
    vendorDetails,
    vendorPantry,
  };
};
