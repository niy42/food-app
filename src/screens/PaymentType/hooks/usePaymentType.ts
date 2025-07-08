/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { usePush } from "@/utils/usePush";
import { useSearchParams } from "next/navigation";
import { AuthRoutes } from "@/routes/auth.routes";
import { appendQueryParams, getTempSub } from "@/utils/utils";
import { paymentSettings } from "@/service/payment.service";
import useUser from "@/utils/useUser";
import { useToast } from "@/utils/useToast";

const usePaymentType = () => {
  const { successToast, errorToast } = useToast();
  const { setReduxUserBusiness } = useUser();
  const [selectedValue, setSelectedValue] = useState(0);
  const [selectedSubValue, setSelectedSubValue] = useState(0);
  const [firstValue, setFirstValue] = useState<number | "">("");
  const [secondValue, setSecondValue] = useState<number | "">("");
  const [isSoloManagement, setIsSoloManagement] = useState<boolean>(false);
  const { handleNavigation } = usePush();

  const searchParams = useSearchParams();
  const tempSub = getTempSub() || "";
  const sub = btoa(tempSub) || searchParams.get("sub");
  const backLink = appendQueryParams(AuthRoutes.inviteMembers, { sub });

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
      const link = appendQueryParams(AuthRoutes.createPantry, { sub });
      successToast("Payment Setup Successful!");
      handleNavigation(AuthRoutes.createPantry);
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
  };

  return {
    handleNavigation,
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
    backLink,
  };
};

export default usePaymentType;
