/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { options } from "@/screens/CreatePantry/create-pantry.constant";
import { paymentSettings } from "@/service/payment.service";
import { getTeamGroups, updateTeamGroup } from "@/service/team.service";
import { useToast } from "@/utils/useToast";
import useUser from "@/utils/useUser";
import { useEffect, useState } from "react";

export interface GroupProps {
  name: string;
  member_percentage: number;
  management_percentage: number;
  groupId: number;
}

const useSettingSubscription = () => {
  const { business } = useUser();
  const [selectedPlan, setSelectedPlan] = useState(options[0]);
  const { successToast, errorToast } = useToast();
  const { setReduxUserBusiness } = useUser();
  const [selectedValue, setSelectedValue] = useState(0);
  const [selectedSubValue, setSelectedSubValue] = useState(0);
  const [firstValue, setFirstValue] = useState<number | "">("");
  const [secondValue, setSecondValue] = useState<number | "">("");
  const [isSoloManagement, setIsSoloManagement] = useState<boolean>(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedGroupPlan, setSelectedGroupPlan] = useState<GroupProps | null>(
    null
  );
  const [groups, setGroups] = useState<GroupProps[] | null>(null);

  const openPaymentModal = () => {
    setSelectedGroupPlan(null);
    if (
      business?.member_percentage === 100 ||
      business?.management_percentage === 100
    ) {
      setSelectedValue(2);
      setFirstValue("");
      setSecondValue("");
      if (business?.member_percentage === 100) {
        setSelectedSubValue(2);
      } else {
        setSelectedSubValue(1);
      }
    } else {
      setSelectedValue(1);
      setSelectedSubValue(0);
      setFirstValue(business?.management_percentage || 0);
      setSecondValue(business?.member_percentage || 0);
    }
    setIsPaymentModalOpen(true);
  };
  const closePaymentModal = () => setIsPaymentModalOpen(false);

  const openGroupPaymentModal = async (item: GroupProps) => {
    await setSelectedGroupPlan(item);

    if (
      item?.member_percentage === 100 ||
      item?.management_percentage === 100
    ) {
      setSelectedValue(2);
      setFirstValue("");
      setSecondValue("");
      if (item?.member_percentage === 100) {
        setSelectedSubValue(2);
      } else {
        setSelectedSubValue(1);
      }
    } else {
      setSelectedValue(1);
      setSelectedSubValue(0);
      setFirstValue(item?.management_percentage || 0);
      setSecondValue(item?.member_percentage || 0);
    }
    setIsPaymentModalOpen(true);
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
    label: "Preferred budget",
    labelOnTop: true,
    labelClassName: "text-xs text-textColorGray500 font-medium !mb-1",
    errorText:
      "Please note that your pantry would be updated when your budget is changed",
    errorTextClassName:
      "!mt-0 !sm:mt-1 text-xs !text-textColorGray500 !font-light",
  };

  const onSelect = (value: any, option: any) => {
    setSelectedPlan({ name: option.name, value: option.value });
  };

  const handleSoloPercentage = (id: number) => {
    setFirstValue("");
    setSecondValue("");
    setSelectedSubValue(id);
    setIsSoloManagement(id === 1);
  };

  const handlePayment = async () => {
    if (selectedValue === 0 && selectedSubValue === 0) return;
    setIsLoading(true);
    try {
      const reqData = {
        management_percentage:
          selectedValue === 1 ? Number(firstValue) : isSoloManagement ? 100 : 0,
        member_percentage:
          selectedValue === 1
            ? Number(secondValue)
            : isSoloManagement
            ? 0
            : 100,
      };
      const { data: responseData } = await paymentSettings(reqData);
      setReduxUserBusiness(responseData);
      closePaymentModal();
      successToast("Payment Setup Successful!");
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  const fetchGroups = async () => {
    try {
      const { data } = await getTeamGroups();
      const resData = data
        .filter((item: any) => item.name !== "Others")
        .map((item: any) => ({
          name: item.name || "",
          member_percentage: parseInt(item.member_percentage),
          management_percentage: parseInt(item.management_percentage),
          groupId: item.id,
        }));
      setGroups(resData);
    } catch (error) {
      console.log(error);
    }
  };

  const handleGroupPayment = async () => {
    setIsLoading(true);
    try {
      const reqData: GroupProps = {
        name: selectedGroupPlan?.name || "",
        groupId: selectedGroupPlan?.groupId || 0,
        management_percentage:
          selectedValue === 1 ? Number(firstValue) : isSoloManagement ? 100 : 0,
        member_percentage:
          selectedValue === 1
            ? Number(secondValue)
            : isSoloManagement
            ? 0
            : 100,
      };
      await updateTeamGroup(reqData);
      closePaymentModal();
      await fetchGroups();
      successToast("Update Group Successful!");
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (!selectedGroupPlan) {
      if (
        business?.member_percentage === 100 ||
        business?.management_percentage === 100
      ) {
        setSelectedValue(2);
        setFirstValue("");
        setSecondValue("");
        if (business?.member_percentage === 100) {
          setSelectedSubValue(2);
        } else {
          setSelectedSubValue(1);
        }
      } else {
        setSelectedSubValue(0);
        setSelectedValue(1);
        setFirstValue(business?.management_percentage || 0);
        setSecondValue(business?.member_percentage || 0);
      }
    }
    fetchGroups();
  }, [
    business?.management_percentage,
    business?.member_percentage,
    selectedGroupPlan,
  ]);

  return {
    selectedPlan,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    business,
    selectedValue,
    setSelectedValue,
    selectedSubValue,
    setSelectedSubValue,
    firstValue,
    secondValue,
    setFirstValue,
    setSecondValue,
    handleSoloPercentage,
    handlePayment,
    openPaymentModal,
    closePaymentModal,
    isPaymentModalOpen,
    groups,
    openGroupPaymentModal,
    selectedGroupPlan,
    handleGroupPayment,
    isLoading,
  };
};

export default useSettingSubscription;
