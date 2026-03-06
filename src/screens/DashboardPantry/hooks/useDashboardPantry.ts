/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { Dispatch, useCallback, useEffect, useState } from "react";
import { options } from "@/screens/CreatePantry/create-pantry.constant";
import {
  addToBusinessPantries,
  getPantries,
  // getUserPantries,
  getVendors,
  removeFromBusinessPantries,
} from "@/service/pantry.service";
import { useToast } from "@/utils/useToast";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { appendQueryParams, removeUserSession } from "@/utils/utils";
import { usePush } from "@/utils/usePush";
import useUser from "@/utils/useUser";
import { AuthRoutes } from "@/routes/auth.routes";
import { useDashboardData } from "@/utils/useDashboardData";
import { getBusinessPantry } from "@/service/business.service";

type DashboardPantryHook = {
  openModal: () => void;
  closeModal: () => void;
  logoutUser: () => void;
  navigateToSettings: () => void;
  isOpen: boolean;
  handleClickRadio: (vendor: any) => void;
  selectedVendor: any[];
  isSaving: boolean;
  vendors: any[];
  selectedMeal: any[];
  closeSuccessModal: () => void;
  isSuccessOpen: boolean;
  isLoadingVendors: boolean;
  setFilters: (filters: any) => void;
  onSaveChanges: () => void;
  alignDialog: {
    vertical?: "top" | "bottom" | "center" | "screen";
    horizontal?: "left" | "right" | "center" | "screen";
  };
  offset: {
    vertical: number;
    horizontal: number;
  };
  textFieldProps: PFTextFieldProps;
  onSelect: (value: any, option: any) => Promise<void>;
  selectedPlan: any;
  vendorMeals: any[];
  handleSelectedMeal: (mealDetails: any) => void;
  isLoadingVendorPantries: boolean;
  business?: any;
};

const useDashboardPantry = (): DashboardPantryHook => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<number[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<any>(options[0]);
  const [vendorMeals, setVendorMeals] = useState<any>([]);
  const [selectedMeal, setSelectedMeal] = useState<any[]>([]);
  const [vendors, setVendors] = useState([]);
  const [isLoadingVendorPantries, setIsLoadingVendorPantries] = useState(false);
  const [isLoadingVendors, setIsLoadingVendors] = useState(false);
  const [filters, setFilters] = useState({});
  const [savedMeals, setSaveMeals] = useState<any[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const { successToast, errorToast } = useToast();
  const { handleNavigation } = usePush();
  const { business, resetUserReduxData } = useUser();
  const { reduxDashboardData, updateBusinessDashboardPantry } =
    useDashboardData();

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  // const openSuccessModal = () => {
  //   setIsSuccessOpen(true);
  // };

  const closeSuccessModal = () => {
    setIsSuccessOpen(false);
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

  const onSelect = async (value: any, option: any) => {
    setSelectedPlan({
      name: option.name,
      value: option.value,
    });
    // await handleFetchSystemPantries({
    //   priceTier: option.value,
    // });
  };

  const handleFetchBusinessPantry = useCallback(async () => {
    try {
      const { data } = await getBusinessPantry();
      updateBusinessDashboardPantry(data);
      return data;
    } catch (error) {
      console.error(error);
    }
  }, []);

  const handleClickRadio = (vendorDetails: any) => {
    const id = vendorDetails.id;
    const ifExist = selectedVendor.includes(id);
    if (!ifExist) {
      if (selectedVendor.length >= 3) {
        errorToast("Maximum number of vendors selected");
        return;
      }
      setSelectedVendor([...selectedVendor, id]);
      setVendorMeals([...vendorMeals, ...vendorDetails.meals]);
    } else {
      setSelectedVendor(selectedVendor.filter((item) => item !== id));

      setVendorMeals(
        vendorMeals.filter(
          (item: any) => item.vendorName !== vendorDetails.name
        )
      );
      setSelectedMeal(
        selectedMeal.filter(
          (item: any) => item.vendorName !== vendorDetails.name
        )
      );
    }
  };

  const handleSelectedMeal = async (mealDetails: any) => {
    const id = mealDetails.id;
    const ifMealExist = selectedMeal.map((item: any) => item.id).includes(id);
    if (!ifMealExist) {
      setSelectedMeal((prev) => [mealDetails, ...selectedMeal]);
    } else {
      setSelectedMeal((prev) =>
        selectedMeal.filter((item: any) => item.id !== mealDetails.id)
      );
      await removeFromBusinessPantries({ pantryItemIds: [id] });
    }
  };

  useEffect(() => {
    const loadMeals = async () => {
      const response = await getBusinessPantry();
      // console.log("Response: ", response);
      setSelectedMeal(response?.data);
    };
    loadMeals();
  }, []);

  const fetchPantries = useCallback(async () => {
    if (!selectedVendor?.length) {
      setVendorMeals([]);
      return;
    }

    setIsLoadingVendorPantries(true);
    const pantryPromises = selectedVendor.map(
      async (vendorId) =>
        await getPantries({ vendorBusinessId: vendorId, ...filters })
    );
    const results = await Promise.all(pantryPromises);

    const combinedPantries = results.flatMap((result) => result.data || []);
    setVendorMeals(combinedPantries);

    setIsLoadingVendorPantries(false);
  }, [filters, selectedVendor]);

  useEffect(() => {
    fetchPantries();
  }, [selectedVendor, filters]);

  async function fetchUserPantries() {
    const pantriesResponse = reduxDashboardData?.businessPantry || [];

    setSelectedMeal(pantriesResponse || []);
    setSaveMeals(pantriesResponse);

    const uniqueBusinesses = pantriesResponse
      ?.filter((item: any) => !!item?.business)
      ?.map((meal1: any) => meal1?.business?.id);
    const vendorBusiness = uniqueBusinesses.filter(
      (value: number, index: number, self: any) => self.indexOf(value) === index
    );
    setSelectedVendor((prev) => vendorBusiness);
  }

  async function fetchVendors() {
    setIsLoadingVendors(true);
    const { data } = await getVendors();
    setVendors(data || [{ name: "Test", value: "view" }]);
    setIsLoadingVendors(false);
  }

  useEffect(() => {
    fetchVendors();
    fetchUserPantries();
  }, []);

  const logoutUser = async (data?: string) => {
    await removeUserSession();
    await resetUserReduxData();
    let link: string = AuthRoutes.login;
    if (data) {
      link = appendQueryParams(AuthRoutes.login, { role: "employee" });
    }
    handleNavigation(link);
  };

  const navigateToSettings = () => {
    handleNavigation(DashboardRoutes.settings);
  };

  async function onSaveChanges() {
    // Ensure each item has a unique identifier (e.g., `id`)
    const savedIds = new Set(savedMeals.map((item) => item.id));
    const selectedIds = new Set(selectedMeal.map((item) => item.id));

    // Items to add (selected but not yet saved)
    const toAdd = selectedMeal.filter((item) => !savedIds.has(item.id));

    // Items to remove (saved before but now unselected)
    const toRemove = savedMeals.filter((item) => !selectedIds.has(item.id));

    setIsSaving(true);

    try {
      // Handle adding new items - collect all IDs to add
      const idsToAdd = toAdd.map((item) => item.id);
      if (idsToAdd.length > 0) {
        await addToBusinessPantries({ pantryItemIds: idsToAdd });
        handleFetchBusinessPantry();
      }

      // Handle removing unselected items - collect all IDs to remove
      const idsToRemove = toRemove.map((item) => item.id);
      if (idsToRemove.length > 0) {
        await removeFromBusinessPantries({ pantryItemIds: idsToRemove });
        // updateDashboardPantry(selectedMeal?.length);
      }

      successToast("Changes saved successfully");
      setSaveMeals(selectedMeal);
    } catch (err) {
      console.log(err);
      errorToast("Failed to save changes:");
    } finally {
      setIsSaving(false);
    }
  }

  return {
    business,
    openModal,
    closeModal,
    isOpen,
    vendors,
    alignDialog,
    offset,
    textFieldProps,
    isSaving,
    onSelect,
    selectedPlan,
    handleClickRadio,
    selectedVendor,
    vendorMeals,
    handleSelectedMeal,
    selectedMeal,
    closeSuccessModal,
    isSuccessOpen,
    isLoadingVendorPantries,
    isLoadingVendors,
    setFilters,
    onSaveChanges,
    logoutUser,
    navigateToSettings,
  };
};

export default useDashboardPantry;
