/* eslint-disable @typescript-eslint/no-explicit-any */
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { options } from "@/screens/CreatePantry/create-pantry.constant";
import { paymentSettings } from "@/service/payment.service";
import { useToast } from "@/utils/useToast";
import useUser from "@/utils/useUser";
import { useState } from "react";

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

  const openPaymentModal = () => setIsPaymentModalOpen(true);
  const closePaymentModal = () => setIsPaymentModalOpen(false);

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
    label: "When do you want to be notified before an order takes place",
    labelOnTop: true,
    labelClassName: "text-xs text-textColorGray500 font-medium",
    errorText:
      "Please note that your pantry would be updated when your budget is changed",
    errorTextClassName: "!mt-0 text-xs !text-textColorGray500 !font-light sm:hidden",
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
  };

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
  };
};

export default useSettingSubscription;
