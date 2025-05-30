/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { usePush } from "@/utils/usePush";
import { useEffect, useRef, useState } from "react";
import countries from "@/assets/json/countryCodes.json";
import { PFTextFieldProps } from "@/components/PFTextField/pfTextField";
import {
  createBusinessProfile,
  updateUserProfile,
  uploadPhoto,
} from "@/service/user.profile.service";
import { useFormValidator } from "@/utils/useFormValidator";
import {
  initialValue,
  validationSchema,
  ProfileFieldProps,
  rolesValidationSchema,
} from "../profile.setup.constant";
import useUser from "@/utils/useUser";
import { AuthRoutes } from "@/routes/auth.routes";
import { useToast } from "@/utils/useToast";
import { useSearchParams } from "next/navigation";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { setRole } from "@/utils/utils";
import { teamRoles } from "@/constants";

export interface CountryProps {
  name: string;
  value: string;
}

const useProfileSetup = () => {
  const { successToast, errorToast } = useToast();
  const { setReduxUser, setReduxUserBusiness, user, isEmployee } = useUser();
  const { handleNavigation } = usePush();
  const [bizLogo, setBizLogo] = useState("");
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [defaultValue, setDefaultValue] = useState<CountryProps>({
    name: "",
    value: "",
  });
  const [rolesOptions, setRolesOptions] = useState(teamRoles);

  const searchParams = useSearchParams();
  const role = searchParams.get("role");

  const formInstance = useFormValidator<ProfileFieldProps>({
    validationSchema:
      role && role === "employee" ? rolesValidationSchema : validationSchema,
    defaultValues: initialValue,
    reValidateMode: "onChange",
  });

  const fileInputRef = useRef<any | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<
    CountryProps | undefined
  >(
    countries
      .map((item) => ({ name: item.dial, value: item.code }))
      .find(({ value }) => value === "NG")
  );

  const handleUploadClick = () => {
    fileInputRef?.current?.click?.();
  };

  const handleImageChange = async (event: any) => {
    setIsImageLoading(true);
    try {
      const formData = new FormData();
      const file = event.target.files[0];
      const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
      if (file) {
        if (file.size >= MAX_FILE_SIZE) {
          setIsImageLoading(false);
          errorToast("File size must be less than 5MB.");
          return;
        }
        formData.append("photo", file);
        formData.append(
          "target",
          role && role === "employee" ? "USER" : "BUSINESS"
        );
        const { data } = await uploadPhoto(formData);
        setBizLogo(data.imageUrl);
        setReduxUser({ avatarUrl: data.imageUrl });
      }
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsImageLoading(false);
  };

  const alignDialog: { vertical: "top"; horizontal: "center" } = {
    vertical: "top",
    horizontal: "center",
  };

  const offset: any = {
    horizontal: 100,
    vertical: -50,
  };

  const textFieldProps: PFTextFieldProps = {
    className: "w-[80px] !border-0 text-xs !border-b-0",
    inputClasses: "!border-b-0",
    variant: "standard",
  };

  const userTextFieldProps: PFTextFieldProps = {
    className: "w-[60px] !border-0 text-xs !border-b-0",
    inputClasses: "!border-b-0",
    variant: "standard",
  };

  const rolesTextFieldProps: PFTextFieldProps = {
    placeholder: "Role",
  };

  const rolesAlignDialog: {
    vertical: "screen";
    horizontal: "screen";
  } = {
    vertical: "screen",
    horizontal: "screen",
  };
  // const rolesOffset: {
  //   vertical: number;
  //   horizontal: number;
  // } = {};

  const onSelect = (value: any, option: any) => {
    setSelectedCountry({ name: option.name, value: option.value });
  };

  const onSubmit = async (values: ProfileFieldProps) => {
    setIsLoading(true);
    const { first_name, last_name, business_name, phone_no } = values;
    try {
      const reqData: any = {
        first_name,
        last_name,
        phone_no,
      };
      console.log(role);
      if (role && role === "employee") {
        reqData.photo_url = bizLogo;
      } else {
        reqData.business_name = business_name;
        reqData.logo_url = bizLogo;
      }
      const { data } =
        role && role === "employee"
          ? await updateUserProfile(reqData)
          : await createBusinessProfile(reqData);
      await setReduxUserBusiness(data);
      successToast("Profile Setup Successful!");
      const link =
        role && role === "employee"
          ? DashboardRoutes.root
          : AuthRoutes.inviteMembers;
      if (role && role === "employee") {
        setRole("employee");
      }
      handleNavigation(link);
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (isEmployee) {
      const dataValue = {
        value: user?.role?.name || "",
        name: user?.role?.name || "",
      };
      const checkIfRoleExists = teamRoles.find(
        (item: any) =>
          item.name.toLowerCase() === user?.role?.name.toLowerCase()
      );
      setRolesOptions(
        checkIfRoleExists ? teamRoles : [...teamRoles, dataValue]
      );
      if (checkIfRoleExists) {
        setDefaultValue(checkIfRoleExists);
      } else {
        setDefaultValue(dataValue);
      }
    }
  }, [user?.role?.name, isEmployee]);

  return {
    selectedCountry,
    handleNavigation,
    handleImageChange,
    handleUploadClick,
    alignDialog,
    offset,
    textFieldProps,
    onSelect,
    fileInputRef,
    isImageLoading,
    formInstance,
    bizLogo,
    onSubmit,
    isLoading,
    role,
    userTextFieldProps,
    rolesTextFieldProps,
    rolesAlignDialog,
    defaultValue,
    rolesOptions,
  };
};

export default useProfileSetup;
