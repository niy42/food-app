/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  addToBusinessPantries,
  getPantries,
  getUserPantries,
  removeFromBusinessPantries,
} from "@/service/pantry.service";
import { getVendorDetails } from "@/service/vendor.service";
import { useDashboardCounts } from "@/utils/useDashboardCounts";
import { useToast } from "@/utils/useToast";
import { useEffect, useState } from "react";

export const useBackToPantry = ({ id }: { id: string }) => {
  const [vendorDetails, setVendorDetails] = useState<any>(null);
  const [vendorPantry, setVendorPantry] = useState<any>(null);
  const [isSelectingVendor, setIsSelectingVendor] = useState<boolean>(false);
  const [isFetchingVendorMeals, setIsFetchingVendorMeals] =
    useState<boolean>(false);
  const [isFetchingVendorData, setIsFetchingVendorData] =
    useState<boolean>(false);
  const { successToast, errorToast } = useToast();
  const { updateDashboardPantry, reduxDashboardCount } = useDashboardCounts();

  const fetchVendorDetails = async () => {
    setIsFetchingVendorData(true);
    try {
      const { data } = await getVendorDetails(id);
      await fetchVendorPantry();
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      setVendorDetails((prev: any) => data);
    } catch (error) {
      console.log(error);
    }
    setIsFetchingVendorData(false);
  };

  const fetchVendorPantry = async () => {
    setIsFetchingVendorMeals(true);
    try {
      const { data } = await getPantries({ vendorBusinessId: id });
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { data: pantriesResponse } = await getUserPantries();
      const userPantryIds = pantriesResponse
        ?.filter((item: any) => item?.business?.id.toString() === id)
        ?.map((item: any) => item?.id);
      const userPantrySet = new Set(userPantryIds);
      setVendorPantry((prev: any) =>
        data?.map((item: any) => ({
          ...item,
          isSelected: !!userPantrySet?.has(item?.id),
        }))
      );
    } catch (error) {
      console.log(error);
    }
    setIsFetchingVendorMeals(false);
  };

  const handleAddOrRemoveVendorPantry = async (
    id: number,
    isSelected: boolean
  ) => {
    setIsSelectingVendor(true);
    try {
      setVendorPantry((prev: any) =>
        prev?.map((item: any) => ({
          ...item,
          isSelected: item?.id === id ? !item?.isSelected : item?.isSelected,
        }))
      );
      if (isSelected) {
        await removeFromBusinessPantries({ pantryItemIds: [id] });
        updateDashboardPantry(
          reduxDashboardCount?.pantry ? reduxDashboardCount?.pantry - 1 : 0
        );
      } else {
        await addToBusinessPantries({ pantryItemIds: [id] });
        updateDashboardPantry(
          reduxDashboardCount?.pantry ? reduxDashboardCount?.pantry + 1 : 0
        );
      }
      successToast("Changes saved successfully");
    } catch (err) {
      console.log(err);
      errorToast("Failed to save changes:");
    } finally {
      setIsSelectingVendor(false);
    }
  };

  useEffect(() => {
    fetchVendorDetails();
  }, []);

  return {
    vendorDetails,
    vendorPantry,
    handleAddOrRemoveVendorPantry,
    isFetchingVendorData,
    isFetchingVendorMeals,
  };
};
