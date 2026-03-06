/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { useCallback, useEffect, useState } from "react";
import { options } from "../setting-pantry.constant";
import useUser from "@/utils/useUser";
import {
  createBusinessPantry,
  deleteBusinessPantry,
} from "@/service/business.service";
import { useToast } from "@/utils/useToast";
import {
  addToUserPantry,
  removeFromUserPantry,
} from "@/service/user.profile.service";
import { getSettingPantry } from "@/service/pantry.service";
import { useDashboardLayout } from "@/components/DashboardLayout/hooks/useDashboardLayout";
import { usePush } from "@/utils/usePush";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { RefObject } from "react";
// import { appendQueryParams } from "@/utils/utils";

const useSettingPantry = (ref: RefObject<HTMLDivElement>) => {
  const { business, isAdmin, isEmployee } = useUser();

  const { errorToast, successToast } = useToast();
  const { handleNavigation } = usePush();

  if (!business) {
    errorToast(
      "You need to be a business owner or employee to access this page."
    );
    handleNavigation(DashboardRoutes.root);
  }

  const [selectedPlan, setSelectedPlan] = useState<any>(
    business
      ? options.find((item) => item.value === business?.preferred_budget) ||
          options[0]
      : []
  );
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [businessPantry, setBusinessPantry] = useState<any | null>(null);
  const [selectedPantry, setSelectedPantry] = useState<any | null>(null);
  const [selectedBusinessPantry, setSelectedBusinessPantry] = useState<any>([]);
  const [userPantry, setUserPantry] = useState<any | null>(null);
  const [savedUserPantry, setSavedUserPantry] = useState<any | null>(null);
  const [isPantryLoading, setIsPantryLoading] = useState(false);
  const { handleFetchBusinessPantry, handleFetchUserPantry } =
    useDashboardLayout();

  const openModal = () => {
    setIsDeleteModalOpen(true);
  };

  const openPantryModal = (item: any) => {
    setIsDeleteModalOpen(true);
    setSelectedPantry(item);
  };

  const closeModal = () => {
    setIsDeleteModalOpen(false);
  };

  const onSelect = (value: any, option: any) => {
    if (value === selectedPlan.value) return;
    setSelectedPlan({
      name: option.name,
      value: option.value,
    });
  };

  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    horizontal: "center",
    vertical: "bottom",
  };

  const offset = {
    vertical: 0,
    horizontal: 0,
  };

  const textFieldProps: PFTextFieldProps = {
    className: "!h-8",
    inputClasses: "!h-8",
  };

  const fetchPantry = useCallback(async () => {
    try {
      const data = await handleFetchBusinessPantry();
      if (isAdmin) {
        setUserPantry(data.map((item: any) => item.pantryItem));
        setSelectedBusinessPantry(data.map((item: any) => item.pantryItem));
        setSavedUserPantry(data.map((item: any) => item.pantryItem));
      } else {
        setBusinessPantry(data);
      }
    } catch (error) {
      console.log(error);
    }
  }, [handleFetchBusinessPantry, isAdmin]);

  const fetchSystemPantryWithCategories = useCallback(async () => {
    try {
      const reqData = {
        priceTier: selectedPlan.value,
      };
      const { data } = await getSettingPantry(reqData);
      setBusinessPantry(data);
    } catch (error) {
      console.log(error);
    }
  }, [selectedPlan.value]);

  const handleDeletePantry = async () => {
    try {
      const reqData = {
        pantryItemIds: [selectedPantry.id],
      };
      if (isAdmin) {
        await deleteBusinessPantry(reqData);
        await fetchPantry();
      } else {
        await removeFromUserPantry(reqData);
      }
      await fetchUserPantry();
      setSelectedBusinessPantry(
        selectedBusinessPantry.filter(
          (item: any) => item.id !== selectedPantry.id
        )
      );
      successToast("Pantry has been deleted!");
      closeModal();
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
  };

  const fetchUserPantry = useCallback(async () => {
    try {
      const data = await handleFetchUserPantry();
      setUserPantry(data.map((item: any) => item.pantryItem));
      setSavedUserPantry(data.map((item: any) => item.pantryItem));
      setSelectedBusinessPantry(data.map((item: any) => item.pantryItem));
    } catch (error) {
      console.log(error);
    }
  }, [handleFetchUserPantry]);

  const handleAddToUserPantry = async () => {
    setIsPantryLoading(true);
    try {
      const reqData = {
        pantryItemIds: selectedBusinessPantry.map((item: any) => item.id),
      };
      if (isEmployee) {
        await addToUserPantry(reqData);
        await fetchUserPantry();
        // handleNavigation(
        //   appendQueryParams(DashboardRoutes.settings, { tab: btoa("schedule") })
        // );
      } else {
        await createBusinessPantry(reqData);
        await fetchPantry();
      }

      successToast("Meals added to your pantry successfully");
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsPantryLoading(false);
  };

  const handleToggleMenu = async (item: any) => {
    try {
      const itemExists = selectedBusinessPantry?.some(
        (i: any) => i.id === item.id
      );
      const userItemExists = (savedUserPantry || [])?.some(
        (i: any) => i.id === item.id
      );
      if (isEmployee) {
        setSelectedBusinessPantry(
          userItemExists
            ? selectedBusinessPantry
            : itemExists
            ? selectedBusinessPantry?.filter((i: any) => i.id !== item.id)
            : [...(selectedBusinessPantry || []), item]
        );
        setUserPantry(
          userItemExists
            ? userPantry
            : itemExists
            ? userPantry?.filter((i: any) => i.id !== item.id)
            : [...(userPantry || []), item]
        );
      } else {
        setSelectedBusinessPantry(
          userItemExists
            ? selectedBusinessPantry
            : itemExists
            ? selectedBusinessPantry?.filter((i: any) => i.id !== item.id)
            : [...(selectedBusinessPantry || []), item]
        );
        setUserPantry(
          userItemExists
            ? userPantry
            : itemExists
            ? userPantry?.filter((i: any) => i.id !== item.id)
            : [...(userPantry || []), item]
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchSystemPantryWithCategories();
    }
    if (isEmployee) {
      fetchUserPantry();
    }
    fetchPantry();
  }, [
    selectedPlan,
    fetchPantry,
    fetchSystemPantryWithCategories,
    fetchUserPantry,
    isAdmin,
    isEmployee,
  ]);

  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const { scrollLeft, scrollWidth, clientWidth } = ref.current;
        setShowLeftArrow(scrollLeft > 0);
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 1);
      }
    };

    const container = ref.current;
    container?.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => container?.removeEventListener("scroll", handleScroll);
  }, [userPantry?.length]);

  return {
    onSelect,
    alignDialog,
    offset,
    textFieldProps,
    selectedPlan,
    options,
    isDeleteModalOpen,
    openModal,
    openPantryModal,
    closeModal,
    pantry: businessPantry,
    handleDeletePantry,
    selectedPantry,
    userPantry,
    handleToggleMenu,
    selectedBusinessPantry,
    handleAddToUserPantry,
    isPantryLoading,
    showLeftArrow,
    showRightArrow,
  };
};

export default useSettingPantry;
