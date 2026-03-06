/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import useFetchAppData from "@/components/DashboardLayout/hooks/useFetchAppData";
import {
  addToBusinessPantries,
  getPantries,
  getUserPantries,
  removeFromBusinessPantries,
} from "@/service/pantry.service";
import {
  getVendorDetails,
  getVendorOperationHours,
} from "@/service/vendor.service";
import { useDashboardData } from "@/utils/useDashboardData";
import { useToast } from "@/utils/useToast";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useRef } from "react";
import useUser from "@/utils/useUser";
import { getVendors } from "@/service/pantry.service";

export const useBackToPantry = () => {
  const hasFetched = useRef(false);
  const [vendorDetails, setVendorDetails] = useState<any>(null);
  const [vendorPantry, setVendorPantry] = useState<any>(null);
  const [isSelectingVendor, setIsSelectingVendor] = useState<boolean>(false);
  const [isFetchingVendorMeals, setIsFetchingVendorMeals] =
    useState<boolean>(false);
  const [isFetchingVendorData, setIsFetchingVendorData] =
    useState<boolean>(false);
  const [deliverySchedule, setDeliverySchedule] = useState<any[]>([]);
  const { successToast, errorToast } = useToast();
  const { handleFetchBusinessPantry } = useFetchAppData();
  const [vendors, setVendors] = useState([]);
  const [isLoadingVendors, setIsLoadingVendors] = useState(false);
  const { reduxDashboardData } = useDashboardData();
  const { id }: { id: string } = useParams();
  const paramsId = id;
  const { business, user, isAdmin } = useUser();

  const [bizLogo, setBizLogo] = useState(
    isAdmin ? business?.logoUrl : user.avatarUrl
  );

  async function fetchVendors() {
    setIsLoadingVendors(true);
    const { data } = await getVendors();
    setVendors(data || [{ name: "Test", value: "view" }]);
    setIsLoadingVendors(false);
  }

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendorDetails = useCallback(async () => {
    setIsFetchingVendorData(true);
    try {
      const { data } = await getVendorDetails(id);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      setVendorDetails((prev: any) => data);
    } catch (error) {
      console.log(error);
    }
    setIsFetchingVendorData(false);
  }, [id]);

  const vendorOperationHours = useCallback(async () => {
    setIsFetchingVendorData(true);
    try {
      const { data } = await getVendorOperationHours(id);
      const uniqueByDay = Object.values(
        data.reduce((acc: any, item: any) => {
          const existing = acc[item.day];

          // Keep the one with the latest updatedAt
          if (
            !existing ||
            new Date(item.updatedAt) > new Date(existing.updatedAt)
          ) {
            acc[item.day] = item;
          }
          return acc;
        }, {})
      );
      setDeliverySchedule(uniqueByDay);
    } catch (error) {
      console.log(error);
    }
    setIsFetchingVendorData(false);
  }, [id]);

  const fetchVendorPantry = useCallback(async () => {
    setIsFetchingVendorMeals(true);
    try {
      const { data } = await getPantries({ vendorBusinessId: id });
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const pantriesResponse = reduxDashboardData?.businessPantry;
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
  }, [id, reduxDashboardData]);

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
      } else {
        await addToBusinessPantries({ pantryItemIds: [id] });
      }
      handleFetchBusinessPantry();
      successToast("Changes saved successfully");
    } catch (err) {
      console.log(err);
      errorToast("Failed to save changes:");
    } finally {
      setIsSelectingVendor(false);
    }
  };

  useEffect(() => {
    vendorOperationHours();
    if (!vendorDetails) {
      fetchVendorDetails();
      fetchVendorPantry();
      hasFetched.current = true;
    }
  }, []);

  return {
    bizLogo,
    vendors,
    vendorDetails,
    vendorPantry,
    deliverySchedule,
    handleAddOrRemoveVendorPantry,
    isFetchingVendorData,
    isFetchingVendorMeals,
    paramsId,
  };
};
