/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react";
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
import {
  removePhoto,
  updateUserProfile,
  uploadPhoto,
} from "@/service/user.profile.service";
import { DashboardRoutes } from "@/routes/dashboard.routes";
import { usePush } from "@/utils/usePush";

const useSettingsProfile = () => {
  const { successToast, errorToast } = useToast();
  const [isImageLoading, setIsImageLoading] = useState(false);
  const [isImageDeletingLoading, setIsImageDeletingLoading] = useState(false);
  const fileInputRef = useRef<any | null>(null);
  const {
    business,
    user,
    setReduxUserBusiness,
    isAdmin,
    setReduxUser,
    handleFetchUser,
  } = useUser();

    const { handleNavigation } = usePush();
  
    if(!business){
      errorToast("You need to be a business owner to access this page.");
      handleNavigation(DashboardRoutes.root);
    }

  const [bizLogo, setBizLogo] = useState(
    isAdmin ? business?.logoUrl : user.avatarUrl
  );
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
        formData.append("target", isAdmin ? "BUSINESS" : "USER");
        const { data } = await uploadPhoto(formData);
        if (isAdmin) {
          setReduxUserBusiness({ logoUrl: data.imageUrl });
        } else {
          setReduxUser({ avatarUrl: data.imageUrl });
        }
        setBizLogo(data.imageUrl);
        successToast(
          `${
            isAdmin ? "Business logo" : "Profile picture"
          } uploaded successfully!`
        );
      }
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsImageLoading(false);
  };

  const handleRemoveImage = async () => {
    setIsImageDeletingLoading(true);
    try {
      const formData = new FormData();
      formData.append("photo", "");
      formData.append("target", isAdmin ? "BUSINESS" : "USER");
      await removePhoto({ target: isAdmin ? "BUSINESS" : "USER" });
      setBizLogo("");
      setReduxUser({ avatarUrl: "" });
      setReduxUserBusiness({ logoUrl: "" });
      successToast(
        `${isAdmin ? "Business logo" : "Profile picture"} removed successfully!`
      );
    } catch (error: any) {
      console.log(error);
      errorToast(error.message);
    }
    setIsImageDeletingLoading(false);
  };

  const { setValue } = formInstance;

  const alignDialog: { vertical: "bottom"; horizontal: "left" } = {
    vertical: "bottom",
    horizontal: "left",
  };

  const offset: any = { vertical: 4, horizontal: 0 };

  const textFieldProps: PFTextFieldProps = {
    className: "w-[80px] sm:w-[60px] !border-0 text-xs !border-b-0",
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
        handleFetchUser();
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

  useEffect(() => {
    setValue("business_name", business?.name || "");
    setValue("address", business?.address || "");
    setValue("first_name", user?.first_name || "");
    setValue("last_name", user?.last_name || "");
    setValue("email", user?.email || "");
    setValue("phone_no", user?.phone_no || "");
    if (!bizLogo) {
      setBizLogo(isAdmin ? business?.logoUrl : user.avatarUrl);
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
    handleUploadClick,
    handleImageChange,
    isImageLoading,
    fileInputRef,
    handleRemoveImage,
    isImageDeletingLoading,
  };
};

export default useSettingsProfile;
