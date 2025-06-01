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
import Halal from "@/assets/svg/waiterlogo.svg";
import VegetarianIcon from "@/assets/svg/vegetarian.svg";
import SugarFreeIcon from "@/assets/svg/sugar-free.svg";
import SpicyIcon from "@/assets/svg/pepper.svg";
import VeganIcon from "@/assets/svg/vegan.svg";
import { Box, Typography } from "@mui/material";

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
  const [selectedPlan, setSelectedPlan] = useState<any>(
    options.find(({ value }) => value === sub)
  );
  const [isOpen, setIsOpen] = useState(false);
  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const onSelect = async (value: any, option: any) => {
    setSelectedPlan({
      name: option.name,
      value: option.value,
    });
    await handleFetchSystemPantries({
      priceTier: option.value,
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

  const handleClickCategories = async (type: { id: number; name: string }) => {
    await setSelectedCategory(type);
    handleFetchSystemPantries({
      ...(type != pantryCategories[0] ? { category: type.name } : {}),
    });
  };

  const isIdPresent = (id: number) => {
    return (selectedPastries || []).some((item: any) => item.id === id);
  };

  const handleClickPastries = (type: {
    id: number;
    name: string;
    amount: number;
    isActive: boolean;
  }) => {
    if (type.isActive) {
      const exists = selectedPastries.some(
        (pastry: any) => pastry.id === type.id
      );

      if (exists) {
        setSelectedPastries(
          selectedPastries.filter((pastry: any) => pastry.id !== type.id)
        );
      } else {
        setSelectedPastries([...selectedPastries, type]);
      }
    } else {
      return;
    }
  };

  const handleFetchSystemPantries = async (props?: FilterPantryProps) => {
    try {
      const { data } = await getSettingPantry({
        priceTier: selectedPlan.value,
        category:
          selectedCategory && selectedCategory.name !== "All meals"
            ? selectedCategory.name
            : "",
        ...props,
      });

      setAllPantry((prevPantry: any) => {
        const newData = data.filter(
          (pantryItem: any) =>
            !prevPantry.some((appItem: any) => appItem.id === pantryItem.id)
        );
        return [...prevPantry, ...newData];
      });
    } catch (error) {
      console.log(error);
    }
  };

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
    setTempPantry(selectedPastries);
    handleNavigation(AuthRoutes.reviewPantry);
  };

  const handleInitFetches = useCallback(async () => {
    await handleFetchSystemPantries();
    await handleFetchPantryCategory();
    const tempSelectedPantry = getTempPantry();
    setSelectedPastries(tempSelectedPantry);
  }, []);

  const handleClickRadio = (vendorDetails: any) => {
    const id = vendorDetails.id;
    const ifExist = selectedVendor.includes(id);
    if (!ifExist) {
      if (selectedVendor.length === 3) {
        return;
      }
      setSelectedVendor([...selectedVendor, id]);
      setAllPantry((prevPantry: any) => {
        const filteredNewData = vendorDetails?.menu
          ?.filter(
            (pantryItem: any) =>
              !prevPantry.some((appItem: any) => appItem.id === pantryItem.id)
          )
          .map((pantryItem: any) => ({
            ...pantryItem,
            business: { name: vendorDetails.name },
          }));
        return [...prevPantry, ...filteredNewData];
      });
    } else {
      setSelectedVendor(selectedVendor.filter((item) => item !== id));
      setAllPantry((prevPantry: any[]) => {
        const vendorMealIds = new Set(
          vendorDetails?.menu?.map((meal: any) => meal.id)
        );
        return prevPantry.filter((item: any) => !vendorMealIds.has(item.id));
      });

      // setVendorMeals(
      //   vendorMeals.filter(
      //     (item: any) => item.vendorName !== vendorDetails.name
      //   )
      // );
      // setSelectedMeal(
      //   selectedMeal.filter(
      //     (item: any) => item.vendorName !== vendorDetails.name
      //   )
      // );
    }
  };

  const fetchVendors = async () => {
    try {
      setIsLoadingVendor(true);
      const { data } = await getVendors();
      setVendors(data || []);
      setIsLoadingVendor(false);
    } catch (error) {
      console.log(error);
    }
  };

  // const fetchPantries = useCallback(async () => {
  //   if (!selectedVendor?.length) {
  //     setVendorPantries([]);
  //     return;
  //   }
  //   setIsLoadingVendorPantries(true);
  //   const pantryPromises = selectedVendor.map((vendorId) =>
  //     getPantries({ vendorBusinessId: vendorId, ...filters })
  //   );
  //   const results = await Promise.all(pantryPromises);

  //   const combinedPantries = results.flatMap((result) => result.data || []);

  //   setVendorPantries(combinedPantries);

  //   setIsLoadingVendorPantries(false);
  // }, [selectedVendor, filters]);

  // useEffect(() => {
  //   fetchPantries();
  // }, []);
  // // }, [selectedVendor, filters, fetchPantries]);

  useEffect(() => {
    handleInitFetches();
    fetchVendors();
  }, []);
  // }, [handleInitFetches, fetchVendors]);

  const renderTags = (taggedMeal: any, isCustomLayout?: boolean) => {
    const tags = [];

    if (taggedMeal?.isHalal) {
      tags.push(
        <Typography
          key="halal"
          className={`flex flex-row gap-x-1 items-center text-xs text-light py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-red-500"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <Halal className="h-3.5 w-3.5" theme="primary" />
          <span style={{ fontWeight: 300 }}>Halal</span>
        </Typography>
      );
    }

    if (taggedMeal?.isDiabetesSugarFree) {
      tags.push(
        <Typography
          key="diabetes-sugar-free"
          className={`flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-red-500"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <SugarFreeIcon className="h-3.5 w-3.5" theme="primary" />
          <span style={{ fontWeight: 300 }}>Diabetes/Sugar-free</span>
        </Typography>
      );
    }

    if (taggedMeal?.isVegan) {
      tags.push(
        <Typography
          key="vegan"
          className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <VeganIcon className="h-3.5 w-3.5" theme="primary" />
          Vegan
        </Typography>
      );
    }

    if (taggedMeal?.isVegetarian) {
      tags.push(
        <Typography
          key="vegetarian"
          className={`flex flex-row gap-x-1 items-center text-xs font-light py-0.5 px-2 rounded-full ${
            isCustomLayout
              ? "bg-gray-100 text-green-600"
              : "bg-textInitialGrey text-textColor"
          }`}
        >
          <VegetarianIcon className="h-3.5 w-3.5" theme="primary" />
          Vegetarian
        </Typography>
      );
    }

    if (taggedMeal?.isSpicy) {
      tags.push(
        <Typography
          key="spicy"
          className={
            "flex flex-row gap-x-1 items-center text-xs py-0.5 px-2 rounded-full bg-textInitialGrey text-textColorGray500"
          }
        >
          <SpicyIcon className="h-3.5 w-3.5" theme="primary" />
          Spicy
        </Typography>
      );
    }

    if (tags.length === 0) {
      return (
        <Box className="flex flex-row gap-x-2 flex-wrap">
          <Typography className="text-xs text-textColor">
            No dietary tags available
          </Typography>
        </Box>
      );
    }

    return <Box className="flex flex-row gap-x-2 flex-wrap">{tags}</Box>;
  };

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
    renderTags,
  };
};

export default useCreatePantry;
