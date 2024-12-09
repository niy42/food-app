/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import { CountryProps } from "@/screens/ProfileSetup";
import countries from "@/assets/json/countryCodes.json";
import useUser from "@/utils/useUser";
import {
  initialValue,
  validationSchema,
  UpdateProfileProps,
} from "../settings.profile.constant";
import { useFormValidator } from "@/utils/useFormValidator";
import { updateBusinessProfile } from "@/service/business.service";
import { useToast } from "@/utils/useToast";
import { updateUserProfile } from "@/service/user.profile.service";

const useSettingsProfile = () => {
  const { successToast, errorToast } = useToast();
  const { business, user, setReduxUserBusiness, isAdmin, setReduxUser } =
    useUser();
  const [bizLogo, setBizLogo] = useState(business?.logoUrl);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryProps>({
    name: `${countries[0].dial}} `,
    value: countries[0].code,
  });

  const formInstance = useFormValidator<UpdateProfileProps>({
    validationSchema,
    defaultValues: initialValue,
    reValidateMode: "onChange",
  });

  const { setValue, getValues } = formInstance;
  const formData = getValues();
  console.log(formData);

  const alignDialog: { vertical: "top"; horizontal: "center" } = {
    vertical: "top",
    horizontal: "center",
  };

  const offset: any = {
    horizontal: 100,
    vertical: -50,
  };

  const textFieldProps: PFTextFieldProps = {
    className: "w-[80px] sm:w-[40px] !border-0 text-xs !border-b-0",
    inputClasses: "!border-b-0",
    variant: "standard",
  };

  const onSelect = (value: any, option: any) => {
    setSelectedCountry({ name: option.name, value: option.value });
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onSubmit = async (values: UpdateProfileProps) => {
    const {
      business_name,
      first_name,
      last_name,
      email,
      phone_no,
      logo_url,
      address,
    } = values;
    setIsLoading(true);
    try {
      const reqData = {
        business_name,
        first_name,
        last_name,
        email,
        phone_no,
        logo_url,
        address,
      };
      if (isAdmin) {
        const { data } = await updateBusinessProfile(reqData);
        await setReduxUserBusiness(data);
      } else {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { business_name, ...rest } = reqData;
        const { data } = await updateUserProfile(rest);
        await setReduxUser(data);
      }
      successToast(
        `${isAdmin ? "Business" : "User"} Profile Update Successful!`
      );
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  console.log(business)
  console.log(user);

  useEffect(() => {
    console.log('Here');
    console.log(business?.name);
    setValue("business_name", business?.name || "");
    setValue("address", business?.address || "");
    setValue("first_name", user?.first_name || "");
    setValue("last_name", user?.last_name || "");
    setValue("email", user?.email || "");
    setValue("phone_no", user?.phone_no || "");
    if (!bizLogo) {
      setBizLogo(business?.logoUrl);
    }
  }, [business, user]);

  return {
    alignDialog,
    offset,
    onSelect,
    textFieldProps,
    selectedCountry,
    business,
    user,
    formInstance,
    bizLogo,
    onSubmit,
    isLoading,
  };
};

export default useSettingsProfile;
