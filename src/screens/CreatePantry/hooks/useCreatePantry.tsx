/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { usePush } from "@/utils/usePush";
import { pantryCategories } from "@/constants";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { options } from "../create-pantry.constant";
import {
  appendQueryParams,
  getTempSub,
  setTempPantry,
  getTempPantry,
} from "@/utils/utils";
import { AuthRoutes } from "@/routes/auth.routes";
import {
  getSettingPantry,
  getPantryCategory,
  FilterPantryProps,
  getVendors,
  getPantries,
} from "@/service/pantry.service";
import { useToast } from "@/utils/useToast";

const useCreatePantry = () => {
  const searchParams = useSearchParams();
  const rawSub = searchParams.get("sub");
  const backLink = appendQueryParams(AuthRoutes.paymentType, { sub: rawSub });
  const tempSub = getTempSub();
  const sub = tempSub || atob(searchParams.get("sub") || "");

  const { infoToast } = useToast();
  const { handleNavigation } = usePush();
  const [categories, setCategories] = useState<any>([]);
  const [selectedCategory, setSelectedCategory] = useState(pantryCategories[0]);
  const [selectedPastries, setSelectedPastries] = useState<any>([]);
  const [allPantryCategories, setAllPantryCategories] = useState<any>([]);
  const [vendorPantries, setVendorPantries] = useState<any[]>([]);
  const [allPantry, setAllPantry] = useState<any>([]);
  const [selectedVendor, setSelectedVendor] = useState<number[]>([]);
  const [vendors, setVendors] = useState([]);
  const [isLoadingVendor, setIsLoadingVendor] = useState(false);
  const [filters, setFilters] = useState({});
  const [isLoadingVendorPantries, setIsLoadingVendorPantries] = useState(false);
  const [isPantryModalOpen, setIsPantryModalOpen] = useState(false);
  const handleOpenPantryModal = () => setIsPantryModalOpen(true);
  const [selectedPlan, setSelectedPlan] = useState<any>(
    options.find(({ value }) => value === sub)
  );
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const onSelect = async (value: any, option: any) => {
    setSelectedPlan({ name: option.name, value: option.value });
    await handleFetchSystemPantries({ priceTier: option.value });
  };

  const alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  } = {
    horizontal: "center",
    vertical: "bottom",
  };

  const offset = { vertical: 0, horizontal: 0 };

  const textFieldProps: PFTextFieldProps = {
    className: "!h-8",
    inputClasses: "!h-8",
  };

  const handleClickCategories = async (type: { id: number; name: string }) => {
    setSelectedCategory(type);
    await handleFetchSystemPantries({
      ...(type.name !== "All meals" ? { category: type.name } : {}),
    });
  };

  const isIdPresent = (id: number) =>
    (selectedPastries || []).some((item: any) => item.id === id);

  const handleClickPastries = (type: {
    id: string;
    name: string;
    price: number;
    isActive: boolean;
  }) => {
    if (!type.isActive) return;
    setSelectedPastries((prev: any[]) => {
      const exists = prev.some((pastry) => pastry.id === type.id);
      if (exists) {
        return prev.filter((pastry) => pastry.id !== type.id);
      }
      return [...prev, type];
    });
  };

  const handleFetchSystemPantries = useCallback(
    async (props?: FilterPantryProps) => {
      try {
        const { data } = await getSettingPantry({
          ...(selectedPlan?.value ? { priceTier: selectedPlan?.value } : {}),
          category:
            selectedCategory && selectedCategory?.name !== "All meals"
              ? selectedCategory?.name
              : "",
          ...props,
        });
        console.log("System Pantry", data);
        const newData = data.filter(
          (pantryItem: any) =>
            !allPantry.some((appItem: any) => appItem.id === pantryItem.id)
        );
        setAllPantry([...allPantry, ...newData]);
      } catch (error) {
        console.log(error);
      }
    },
    [setAllPantry, allPantry, selectedCategory, selectedPlan?.value]
  );

  const handleFetchPantryCategory = async () => {
    try {
      const { data } = await getPantryCategory();
      setAllPantryCategories([...pantryCategories, ...data]);
    } catch (error) {
      console.log(error);
    }
  };

  const handleGoToReviewPantry = () => {
    if (selectedPastries.length <= 1) {
      return infoToast(
        "Select two or more items to be added to your pantry to continue"
      );
    }
    console.log("Saving Temp Pantry:", selectedPastries);
    setTempPantry(selectedPastries);
    handleNavigation(AuthRoutes.reviewPantry);
  };

  const handleClickRadio = (vendorDetails: any) => {
    const id = vendorDetails.id;
    const ifExist = selectedVendor.includes(id);
    if (!ifExist) {
      if (selectedVendor.length >= 3) return;
      setSelectedVendor([...selectedVendor, id]);
    } else {
      setSelectedVendor(selectedVendor.filter((item) => item !== id));
    }
  };

  const fetchVendors = useCallback(async () => {
    setIsLoadingVendor(true);
    const { data } = await getVendors();
    setVendors(data || []);
    setIsLoadingVendor(false);
  }, []);

  const fetchPantries = useCallback(async () => {
    if (!selectedVendor?.length) {
      setVendorPantries([]);
      setSelectedPastries([]); // Clear selections if no vendors
      return;
    }
    setIsLoadingVendorPantries(true);
    const pantryPromises = selectedVendor.map((vendorId) =>
      getPantries({ vendorBusinessId: vendorId, ...filters })
    );
    const results = await Promise.all(pantryPromises);
    const combinedPantries = results.flatMap((result) => result.data || []);
    setVendorPantries(combinedPantries);
    // Filter selectedPastries to keep only items in new vendorPantries
    setSelectedPastries((prev: any[]) =>
      prev.filter((pastry) =>
        combinedPantries.some((item) => item.id === pastry.id)
      )
    );
    setIsLoadingVendorPantries(false);
  }, [selectedVendor, filters]);

  useEffect(() => {
    fetchPantries();
  }, [selectedVendor, filters, fetchPantries]);

  const handleInitFetches = useCallback(async () => {
    await handleFetchSystemPantries();
    await handleFetchPantryCategory();
    const tempSelectedPantry = getTempPantry();
    console.log("Temp Pantry on Init:", tempSelectedPantry);
    setSelectedPastries(tempSelectedPantry || []);
  }, []);

  useEffect(() => {
    handleInitFetches();
    fetchVendors();
  }, []);

  return {
    handleNavigation,
    vendors,
    selectedCategory,
    setSelectedCategory,
    selectedPastries,
    setSelectedPastries,
    selectedPlan,
    setSelectedPlan,
    onSelect,
    alignDialog,
    offset,
    textFieldProps,
    handleClickCategories,
    isIdPresent,
    handleClickPastries,
    backLink,
    allPantryCategories,
    allPantry,
    isLoadingVendor,
    handleGoToReviewPantry,
    categories,
    handleClickRadio,
    selectedVendor,
    vendorPantries,
    closeModal,
    isOpen,
    isLoadingVendorPantries,
    setFilters,
    openModal,
    handleOpenPantryModal,
  };
};

export default useCreatePantry;
