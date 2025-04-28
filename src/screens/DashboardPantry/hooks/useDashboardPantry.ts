/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { useEffect, useState } from "react";
import { options } from "@/screens/CreatePantry/create-pantry.constant";
import { getPantries, getUserPantries, getVendors } from "@/service/pantry.service";

const useDashboardPantry = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<number[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<any>(options[0]);
  const [vendorMeals, setVendorMeals] = useState<any>([]);
  const [selectedMeal, setSelectedMeal] = useState<any>([]);
  const [vendors, setVendors] = useState([]);

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const openSuccessModal = () => {
    setIsSuccessOpen(true);
  };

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

  const handleClickRadio = (vendorDetails: any) => {
    const id = vendorDetails.id;
    const ifExist = selectedVendor.includes(id);
    if (!ifExist) {
      if (selectedVendor.length === 3) {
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

  const handleSelectedMeal = (mealDetails: any) => {
    const id = mealDetails.id;
    const ifMealExist = selectedMeal.map((item: any) => item.id).includes(id);
    if (!ifMealExist) {
      setSelectedMeal([...selectedMeal, mealDetails]);
    } else {
      setSelectedMeal(
        selectedMeal.filter((item: any) => item.id !== mealDetails.id)
      );
    }
  };

  async function fetchUserPantries() {
    const { data } = await getUserPantries();
    console.log('---->',  data, '<-----')
    // setVendors(data || []);
  }


  async function fetchPantries() {
    const { data } = await getPantries({vendorBusinessId: ''});
    // console.log(data, '<-----')
    // setVendors(data || []);
  }

  async function fetchVendors() {
    const { data } = await getVendors();
    setVendors(data || []);
  }

  useEffect(() => {
    fetchVendors();
    fetchPantries()
    fetchUserPantries()
  }, []);

  return {
    openModal,
    closeModal,
    isOpen,
    vendors,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    selectedPlan,
    handleClickRadio,
    selectedVendor,
    vendorMeals,
    handleSelectedMeal,
    selectedMeal,
    openSuccessModal,
    closeSuccessModal,
    isSuccessOpen,
  };
};

export default useDashboardPantry;
